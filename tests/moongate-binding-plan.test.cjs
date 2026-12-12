const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'), 'public/assets/moongate-setup.js'),'utf8');
const fixture = id => ({app:{id,label:id},binding:{installed:true,bound:true,bindingMode:'single',bindingState:'bound',currentProviderId:'old'}, providers:[{id:'new',enabled:true,baseUrl:'https://fixture.invalid',apiKey:'SECRET',modelMapping:{defaultModel:'test'}}]});
function harness() {
 const nodes = new Map(); const element = () => ({children:[],appendChild(n){this.children.push(n)},set innerHTML(v){this.markup=v;this.children=[]}});
 const panel=element(); nodes.set('binding-change-plan',panel);
 const calls=[]; const rows=[fixture('a'),fixture('b')];
 const context=vm.createContext({escapeHtml: x=>String(x), uiLabel:x=>x, document:{createElement:element,querySelector:()=>null}, $:id=>nodes.get(id), firstString:(x,keys,f='')=>keys.map(k=>x?.[k]).find(v=>typeof v==='string')||f,
 refresh:async()=>{},rows,calls, selected:'new', showError:e=>{throw e}, endpoints:{appBinding:'/bindings'},
 read:async app=>structuredClone(rows.find(r=>r.app.id===app.id)),
 write:async (_,p)=>{calls.push(p); rows.find(r=>r.app.id===p.appType).binding.currentProviderId=p.providerId;},
 });
 const run=s=>vm.runInContext(s,context);
 run(source); run('bindingRows=rows; selectedBindingProvider=()=>selected; loadBindingRow=app=>read(app); postJson=(...args)=>write(...args)');
 return {run,rows,calls,context,panel,nodes,state:()=>JSON.parse(run('JSON.stringify(bindingPlan)'))};
}
test('stage two exact changes without writing; apply once preserves order and verifies',async()=>{
 const h=harness();h.run("stageBindingChange('a');stageBindingChange('b')");assert.equal(h.calls.length,0);assert.equal(h.state().length,2);
 assert.ok(!JSON.stringify(h.state()).includes('SECRET'));await h.run('applyBindingPlan()');assert.deepEqual(h.calls.map(x=>x.appType),['a','b']);assert.deepEqual(h.state().map(x=>x.status),['applied','applied']);await h.run('applyBindingPlan()');assert.equal(h.calls.length,2);
});
test('staging same app replaces prior draft; discard does not write',()=>{const h=harness();h.run("stageBindingChange('a');stageBindingChange('a')");assert.equal(h.state().length,1);h.run('discardBindingPlan()');assert.equal(h.state().length,0);assert.equal(h.calls.length,0)});
test('fresh configuration drift blocks before write',async()=>{const h=harness();h.run("stageBindingChange('a')");h.rows[0].providers[0].modelMapping.defaultModel='changed';await h.run('applyBindingPlan()');assert.equal(h.calls.length,0);assert.equal(h.state()[0].status,'stale')});
test('manual, missing, disabled, duplicate and unavailable providers cannot stage',()=>{
 for(const modify of [r=>r.binding.bindingMode='manual',r=>r.binding.installed=false,r=>r.providers[0].enabled=false,r=>r.providers.push({...r.providers[0]}),r=>r.warning=true]){const h=harness();modify(h.rows[0]);assert.throws(()=>h.run("stageBindingChange('a')"));assert.equal(h.state().length,0)}
});
test('uncertain write stops wave and reconcile reads without retry',async()=>{const h=harness();h.run("stageBindingChange('a');stageBindingChange('b')");h.context.write=async(_,p)=>{h.calls.push(p);h.rows[0].binding.currentProviderId='new';throw Error('lost acknowledgement')};await h.run('applyBindingPlan()');assert.deepEqual(h.state().map(x=>x.status),['uncertain','staged']);await h.run('applyBindingPlan()');assert.equal(h.calls.length,1);h.run('discardBindingPlan()');assert.equal(h.state().length,1);assert.throws(()=>h.run("stageBindingChange('a')"),/Reconcile/);await h.run('reconcileBindingPlan()');assert.equal(h.state()[0].status,'applied');assert.equal(h.calls.length,1)});
test('failed read-back never calls result verified; recovery requires new staging',async()=>{const h=harness();h.run("stageBindingChange('a')");h.context.write=async(_,p)=>h.calls.push(p);await h.run('applyBindingPlan()');assert.equal(h.state()[0].status,'uncertain');await h.run('reconcileBindingPlan()');assert.equal(h.state()[0].status,'stale');assert.equal(h.calls.length,1)});
test('unavailable reconcile retains uncertainty and disables Apply',async()=>{const h=harness();h.run("stageBindingChange('a')");h.context.write=async()=>{throw Error()};await h.run('applyBindingPlan()');h.context.read=async()=>({...fixture('a'),warning:true});await h.run('reconcileBindingPlan()');assert.equal(h.state()[0].status,'uncertain');assert.equal(h.panel.children.find(x=>x.textContent==='Apply staged changes').disabled,true)});
test('duplicate Apply and ordinary binding mutation are guarded in flight',async()=>{const h=harness();h.run("stageBindingChange('a')");let release;h.context.read=()=>new Promise(r=>release=r);const pending=h.run('applyBindingPlan()');await h.run('applyBindingPlan()');assert.throws(()=>h.run("stageBindingChange('b')"),/Wait/);await assert.rejects(h.run("bindApp('b')"),/Wait/);await assert.rejects(h.run("unbindApp('b')"),/Wait/);release({...fixture('a'),warning:true});await pending;assert.equal(h.calls.length,0)});
test('UI offers staging and plan buttons invoke real controller',async()=>{const h=harness();h.run("stageBindingChange('a')");assert.match(h.run('bindingActions(rows[0])'),/data-binding-action="stage"/);const b=h.panel.children.find(x=>x.textContent==='Apply staged changes');await b.onclick();assert.equal(h.calls.length,1)});

test('legacy direct actions cannot bypass uncertain state for the same app',async()=>{const h=harness();h.run("stageBindingChange('a')");h.context.write=async()=>{throw Error('lost')};await h.run('applyBindingPlan()');await assert.rejects(h.run("bindApp('a')"),/Reconcile/);await assert.rejects(h.run("unbindApp('a')"),/Reconcile/);assert.equal(h.state()[0].status,'uncertain')});

test('manual checks and saved credentials are separate from active wiring',()=>{
 const h=harness();
 h.run(fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'),'public/assets/moongate-connections.js'),'utf8'));
 h.run("const readinessState={healthOk:true,proxyRunning:true};const savedProviderTestResult=()=>null");
 const row=h.rows[0];
 row.providers=[{id:'old',builtIn:true}];
 row.binding.bound=false;
 assert.equal(h.run("configuredConnectionProvider(rows[0])"),undefined);
 row.providers.push({id:'new',enabled:true});
 assert.equal(h.run("connectionState(rows[0],configuredConnectionProvider(rows[0])).label"),"Not connected");
 row.binding.currentProviderId='new';row.binding.bound=true;
 assert.equal(h.run("connectionState(rows[0],configuredConnectionProvider(rows[0])).label"),"Connected");
 assert.equal(h.run("connectionState(rows[0],configuredConnectionProvider(rows[0])).tested"),false);
 row.binding.next={error:'moongate_provider_quota_exhausted'};
 const blocked=h.run("connectionState(rows[0],configuredConnectionProvider(rows[0]))");
 assert.equal(blocked.wired,true);
 assert.equal(blocked.ready,false);
 assert.equal(blocked.label,'Route blocked');
 row.binding.takeoverEnabled=false;
 assert.equal(h.run("connectionState(rows[0],configuredConnectionProvider(rows[0])).label"),"Needs repair");
});
test('graph separates a candidate, a saved default, priority and actual delivery',()=>{
 const h=harness();
 h.run(fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'),'public/assets/moongate-connections.js'),'utf8'));
 h.run(`const readinessState={healthOk:true,proxyRunning:true};
   const savedProviderTestResult=()=>null, content=String, billingLabel=String, routeTime=()=>'noon'`);
 const graph={querySelectorAll:()=>[],querySelector:()=>null};
 h.nodes.set('connection-graph-routes',graph);
 const row=h.rows[0];
 row.binding.bound=false;
 row.providers[0].billingSource='plan';
 const first={id:'priority',name:'Metered',billing:'metered'};
 row.providers.push(first);
 row.binding.next={queue:true,first};
 const paint=()=>{h.run('renderConnectionGraph([rows[0]])');return graph.innerHTML};
 assert.doesNotMatch(paint(),/route-line solid|Default provider|First choice|Last sent to/);
 Object.assign(row.binding,{bound:true,currentProviderId:'new'});
 assert.match(paint(),/Default provider/);
 assert.match(paint(),/pay-per-use account goes before your plan/);
 assert.match(paint(),/First choice/);
 assert.doesNotMatch(paint(),/Last sent to/);
 row.activity={latest:{providerId:'priority',model:'actual'}};
 assert.match(paint(),/First choice · Last sent to/);
 assert.match(paint(),/route-line solid observed/);
 row.binding.next={policy:true,first};
 assert.doesNotMatch(paint(),/First choice/);
 row.activity.latest.providerId='unknown';
 assert.doesNotMatch(paint(),/Last sent to/);
 row.warning=true;
 assert.doesNotMatch(paint(),/route-line solid|Default provider/);
});

test('only an explicit promotion sends the preview; a queue readback mismatch is not success',async()=>{
 const h=harness();
 const preview={queueOrder:['old','new'],priority:{first:{id:'new'}}};
 let mode;
 const select={sameDefault:false,preview,nextElementSibling:{querySelector:()=>mode && {value:mode}}};
 h.context.document.querySelector=()=>select;
 h.context.invalidateSharedReads=()=>{};
 const verified=[];
 h.context.showToast=message=>verified.push(message);
 const apply=()=>h.run("bindApp('a')");
 await assert.rejects(apply(),/Choose what changes/);
 assert.equal(h.calls.length,0);
 mode='default';
 await apply();
 assert.deepEqual({...h.calls[0]},{appType:'a',providerId:'new'});
 mode='promote';
 select.sameDefault=true;
 await assert.rejects(apply(),/Could not verify/);
 assert.equal(verified.length,1);
 assert.deepEqual({...h.calls[1]},{appType:'a',providerId:'new',promote:true,priorityOnly:true,preview});
 h.rows[0].binding.queueHead='new';
 await apply();
 assert.equal(verified.length,2);
});

function healthHarness() {
 const h=harness();
 h.run(fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'),'public/assets/moongate-connections.js'),'utf8'));
 h.run('const readinessState={healthOk:true,proxyRunning:true}; const savedProviderTestResult=()=>({networkRequestPerformed:true,success:true})');
 const row=h.rows[0];
 row.binding.currentProviderId='new';
 const latest={createdAt:99990,providerId:'new',selectedProvider:'new',requestId:'r',success:true,statusCode:200};
 row.activity={latest};
 return {h,row,latest,health:()=>h.run('appHealth(rows[0],undefined,100000)')};
}

test('working needs a recent successful receipt, not a manual test, old route or shared scope',()=>{
 const {row,latest,health}=healthHarness();
 assert.equal(health().label,'Working');
 latest.createdAt=13600;
 assert.equal(health().label,'Setup verified');
 latest.createdAt=99990;
 latest.selectedProvider='old';
 assert.equal(health().label,'Setup verified');
 latest.selectedProvider='new';
 row.app.providerAppType='openclaw';
 assert.equal(health().label,'Setup verified');
 latest.success=false;
 latest.outcome='missing_terminal';
 assert.equal(health().label,'Shared request failed');
 delete row.activity;
 assert.equal(health().label,'Setup verified');
 row.activity={failed:true};
 assert.equal(health().label,'Cannot verify');
});

test('a paused default can still route through another account; a local refusal is not delivery',()=>{
 const {h,row,latest,health}=healthHarness();
 row.providers[0].enabled=false;
 row.binding.next={queue:true,first:{id:'other',billing:'metered'}};
 assert.equal(health().label,'Default paused; backup active');
 row.binding.next={queue:true,error:'moongate_provider_paused'};
 assert.equal(health().section,'paused');
 Object.assign(latest,{success:false,statusCode:503,providerId:'unknown',selectionError:'moongate_provider_paused'});
 assert.equal(h.run('connectionFacts(rows[0]).sent'),null);
 row.providers[0].enabled=true;
 row.binding.next={first:{id:'new'}};
 assert.equal(health().label,'Setup verified');
 row.binding.next.error='moongate_provider_quota_exhausted';
 assert.equal(health().label,'Route blocked');
 h.run('readinessState.proxyRunning=false');
 assert.equal(health().label,'Setup verified');
});

test('triage puts errors before healthy routes with one action for both Moon apps',()=>{
 const {h,row}=healthHarness();
 row.app.label='MoonDesk';
 row.binding.bindingTarget='moon-workspace';
 const claw=structuredClone(row);
 claw.app={id:'moonclaw',label:'MoonClaw'};
 h.rows.splice(1,0,claw);
 h.rows[2].binding.bindingState='stale';
 const html=h.run('connectionSections(rows,({names}) => names,new Set())');
 assert.match(html,/Needs attention.*b.*Connected apps.*MoonDesk \+ MoonClaw/);
});

test('paused, missing choice and stale files lead to different app actions',()=>{
 const h=harness();
 h.run(fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'),'public/assets/moongate-connections.js'),'utf8'));
 h.run("const readinessState={healthOk:true,proxyRunning:true};const savedProviderTestResult=()=>null");
 const row=h.rows[0], actions=()=>h.run("bindingActions(rows[0])");
 const state=()=>h.run("connectionState(rows[0],configuredConnectionProvider(rows[0]))");
 Object.assign(row.binding,{managedBindingFound:true,currentProviderId:'new'});
 row.providers[0].enabled=false;
 assert.equal(state().wired,true);
 assert.equal(state().ready,false);
 assert.equal(state().label,'Provider paused');
 assert.match(h.run("connectionRecovery(connectionFacts(rows[0]), 'a')"),/Resume provider/);
 assert.doesNotMatch(actions(),/Resume provider/);
 Object.assign(row.binding,{bound:false,bindingState:'stale'});
 assert.equal(state().label,'Needs repair');
 assert.match(actions(),/Repair Connection/);
 Object.assign(row.binding,{currentProviderId:'',selectionRequired:true});
 assert.equal(state().label,'Choose a default provider');
 assert.doesNotMatch(actions(),/Repair Connection|Resume provider/);
 row.providers=[];
 assert.match(actions(),/Add Provider First/);
 assert.match(actions(),/Disconnect/);
});
test('workspace plans merge equivalent requests and reject a conflict before writing',async()=>{
 const h=harness();
 for (const row of h.rows) {
   row.binding.bindingTarget='moon-workspace';
   row.providers.push({...row.providers[0],id:'other'});
 }
 h.run("stageBindingChange('a');stageBindingChange('b')");
 assert.equal(h.state().length,1);
 assert.equal(h.state()[0].affected,'a + b');
 h.context.selected='other';
 assert.throws(()=>h.run("stageBindingChange('b')"),/different staged/);
 assert.equal(h.calls.length,0);
 await h.run('applyBindingPlan()');
 assert.equal(h.calls.length,1);
});
test('shipped dashboard click handler stages from actual app row and mounts controls',()=>{
 const h=harness();let listener;
 h.nodes.set('binding-rows',{addEventListener:(type,fn)=>{if(type==='click')listener=fn}});
 const dashboard=fs.readFileSync(path.join(process.env.MOONGATE_TEST_ROOT || path.resolve(__dirname,'..'),'public/assets/moongate.js'),'utf8');
 const start=dashboard.indexOf('$("binding-rows")?.addEventListener');
 const end=dashboard.indexOf('$("usage-apply")',start);
 h.run(dashboard.slice(start,end));
 listener({target:{closest:()=>({dataset:{app:'a',bindingAction:'stage'}})}});
 assert.equal(h.state()[0].app.id,'a');assert.equal(h.calls.length,0);
 assert.equal(h.panel.hidden,false);
 assert.ok(h.nodes.get('binding-change-plan').children.find(n=>n.textContent==='Apply staged changes'));
});
