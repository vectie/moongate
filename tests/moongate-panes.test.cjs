const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dashboard = fs.readFileSync(path.join(__dirname, "../public/assets/moongate.js"), "utf8");
const attachDivider = dashboard.slice(dashboard.indexOf("function attachDivider("),
  dashboard.indexOf('document.querySelectorAll(".pane-divider")'));

test("pane drag, keyboard and reset store independent widths and heights", () => {
  const media = {matches:false, addEventListener(_, cb) { this.restore = cb; }};
  const saved = new Map();
  const style = {};
  const events = {};
  const pane = {
    clientWidth:1000,
    style:{
      setProperty: (k,v) => { style[k] = v; },
      removeProperty: k => { delete style[k]; },
    },
    firstElementChild:{
      get offsetWidth() { return parseInt(style["--split-x"]) || 440; },
      get offsetHeight() { return parseInt(style["--split-y"]) || 250; },
    },
  };
  const handle = {
    parentElement:pane, dataset:{resize:"providers"},
    setPointerCapture: id => assert.equal(id, 3),
    addEventListener: (name, cb) => { events[name] = cb; },
  };
  vm.runInNewContext(attachDivider + "\nattachDivider(handle)", {
    window:{matchMedia:()=>media, innerHeight:800}, handle,
    localStorage:{getItem:k=>saved.get(k), setItem:(k,v)=>saved.set(k,v)},
  });
  const press = key => events.keydown({key,preventDefault(){}});
  const drag = (x, y) => {
    const start = {pointerId:3, button:0, clientX:615, clientY:400};
    events.pointerdown(start);
    events.pointermove({...start,clientX:615+x,clientY:400+y});
    events.lostpointercapture();
  };
  drag(41, 5);
  assert.equal(style["--split-x"], "481px");
  press("ArrowRight");
  assert.equal(style["--split-x"], "505px");
  media.matches = true;
  media.restore();
  drag(100, -55);
  assert.equal(style["--split-y"], "195px");
  press("ArrowDown");
  assert.equal(style["--split-y"], "219px");
  media.matches = false;
  delete style["--split-x"];
  media.restore();
  assert.equal(style["--split-x"], "505px");
  events.dblclick();
  assert.equal(style["--split-x"], undefined);
  handle.dataset.resize = "activity";
  media.matches = true;
  media.restore();
  assert.equal(style["--split-y"], undefined);
});
