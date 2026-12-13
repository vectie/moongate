// Generated from MoonBit in browser/binding_test. See browser/README.md.
(() => {
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
    this.coro_id = param0;
    this.curr_coro = param1;
    this.run_later = param2;
    this.all_coros = param3;
  }
  function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $oob() {
    throw new Error("Index out of bounds");
  }
  class $PanicError extends Error {}
  function $panic(message) {
    throw new $PanicError(message);
  }
  function _M0TPB13StringBuilder(param0) {
    this.val = param0;
  }
  var _M0FPB12random__seed = () => {
    const cryptoObj = globalThis.crypto;
    if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
      try {
        const array = new Uint32Array(1);
        cryptoObj.getRandomValues(array);
        return array[0] | 0; // Convert to signed 32
      } catch (_) {
        // The host refuses Web Crypto here, e.g. Workers at module load
      }
    }
    return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
  };
  function _M0TPB6Hasher(param0) {
    this.acc = param0;
  }
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  var _M0FPB20uint__to__string__js = (x, radix) => {
    return (x >>> 0).toString(radix);
  };
  function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
  _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
  var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
  function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 1;
  function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0TPB4IterGsE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  var _M0FPB13js__index__of = (s, start, end, p) => {
    if (end - start < p.length) return -1;
    if (end === s.length) return s.indexOf(p, start);
    const i = s.substring(start, end).indexOf(p);
    return i < 0 ? i : start + i;
  };
  var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
  var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  function _M0TPB9ArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGRPC16string10StringViewE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPC15float17FloatingDecimal32(param0, param1) {
    this.mantissa = param0;
    this.exponent = param1;
  }
  var $reinterpret_view = new DataView(new ArrayBuffer(8));
  function $i32_reinterpret_f32(a) {
    $reinterpret_view.setFloat32(0, a, true);
    return $reinterpret_view.getInt32(0, true);
  }
  function _M0TPB5ArrayGRPC15debug4ReprE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC15debug4Repr7UnitLit() {}
  _M0DTPC15debug4Repr7UnitLit.prototype.$tag = 0;
  function _M0DTPC15debug4Repr7Integer(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7Integer.prototype.$tag = 1;
  function _M0DTPC15debug4Repr9DoubleLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr9DoubleLit.prototype.$tag = 2;
  function _M0DTPC15debug4Repr8FloatLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr8FloatLit.prototype.$tag = 3;
  function _M0DTPC15debug4Repr7BoolLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7BoolLit.prototype.$tag = 4;
  function _M0DTPC15debug4Repr7CharLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7CharLit.prototype.$tag = 5;
  function _M0DTPC15debug4Repr9StringLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr9StringLit.prototype.$tag = 6;
  function _M0DTPC15debug4Repr5Tuple(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr5Tuple.prototype.$tag = 7;
  function _M0DTPC15debug4Repr5Array(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr5Array.prototype.$tag = 8;
  function _M0DTPC15debug4Repr6Record(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr6Record.prototype.$tag = 9;
  function _M0DTPC15debug4Repr4Enum(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr4Enum.prototype.$tag = 10;
  function _M0DTPC15debug4Repr3Map(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr3Map.prototype.$tag = 11;
  function _M0DTPC15debug4Repr11RecordField(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr11RecordField.prototype.$tag = 12;
  function _M0DTPC15debug4Repr14EnumLabeledArg(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr14EnumLabeledArg.prototype.$tag = 13;
  function _M0DTPC15debug4Repr6Opaque(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr6Opaque.prototype.$tag = 14;
  function _M0DTPC15debug4Repr7Literal(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7Literal.prototype.$tag = 15;
  function _M0DTPC15debug4Repr8MapEntry(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr8MapEntry.prototype.$tag = 16;
  function _M0DTPC15debug4Repr7Omitted() {}
  _M0DTPC15debug4Repr7Omitted.prototype.$tag = 17;
  var _M0DTPC15debug4Repr7Omitted__ = new _M0DTPC15debug4Repr7Omitted();
  function _M0TPC15debug13ContentParens(param0, param1) {
    this.size = param0;
    this.lines = param1;
  }
  function _M0TPC15debug7Content(param0, param1, param2) {
    this.size = param0;
    this.lines = param1;
    this.needs_parens = param2;
  }
  function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRPC15debug9ReprDeltaE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC15debug9ReprDelta4Same(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug9ReprDelta4Same.prototype.$tag = 0;
  function _M0DTPC15debug9ReprDelta9Different(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug9ReprDelta9Different.prototype.$tag = 1;
  function _M0DTPC15debug9ReprDelta6Extra1(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug9ReprDelta6Extra1.prototype.$tag = 2;
  function _M0DTPC15debug9ReprDelta6Extra2(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug9ReprDelta6Extra2.prototype.$tag = 3;
  function _M0DTPC16option6OptionGdE4None() {}
  _M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
  function _M0DTPC16option6OptionGdE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
  function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.len = param1;
    this.head = param2;
  }
  function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
    this.val = param0;
  }
  function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
  var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
  function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
  var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
  function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
  var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
  function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
  function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
  function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
  function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
    this.coro_id = param0;
    this.state = param1;
    this.shielded = param2;
    this.cancelled = param3;
    this.ready = param4;
    this.downstream = param5;
    this.loc = param6;
  }
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
  function _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16option6OptionGOuE4None() {}
  _M0DTPC16option6OptionGOuE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGOuE4None__ = new _M0DTPC16option6OptionGOuE4None();
  function _M0DTPC16option6OptionGOuE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGOuE4Some.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1.prototype.$tag = 1;
  var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
  var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
  var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
  function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
    this.coro = param0;
    this.ret = param1;
    this.err = param2;
  }
  var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
  var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
  var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
  var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
     const err = new Error()
     err.name = 'AbortError'
     return err
   };
  var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
  function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE19_2adefer__try_2f148(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE19_2adefer__try_2f148.prototype.$tag = 0;
  function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__1(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__1.prototype.$tag = 1;
  function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153.prototype.$tag = 2;
  function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3.prototype.$tag = 3;
  var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0FP319moonbit_2dcommunity7rabbita2js12require__ffi = (path) => require(path);
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP36vectie18moongate_2dbrowser13binding__test7Harness(param0, param1, param2, param3, param4) {
    this.ctx = param0;
    this.rows = param1;
    this.panel = param2;
    this.elements = param3;
    this.writes = param4;
  }
  function _M0DTP36vectie18moongate_2dbrowser13binding__test67_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3aapplyL5StateS2218State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test67_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3aapplyL5StateS2218State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test54_24vectie_2fmoongate_2dbrowser_2fbinding__test_2edriftL5StateS2628State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test54_24vectie_2fmoongate_2dbrowser_2fbinding__test_2edriftL5StateS2628State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test71_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3areconcileL5StateS2778State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test71_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3areconcileL5StateS2778State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__2(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2erejectsL5StateS3848State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2erejectsL5StateS3848State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__1(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3989_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3989_2afor__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__4(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__4.prototype.$tag = 4;
  function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
    this.val = param0;
  }
  function _M0DTP36vectie18moongate_2dbrowser13binding__test57_24vectie_2fmoongate_2dbrowser_2fbinding__test_2econtrolsL5StateS4598State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test57_24vectie_2fmoongate_2dbrowser_2fbinding__test_2econtrolsL5StateS4598State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4749_2afor__1(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4749_2afor__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__2(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__3(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__1(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eworkspaceL5StateS5768State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eworkspaceL5StateS5768State__0.prototype.$tag = 0;
  var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  function _M0FP15Error22_2ato__string__default(_e) {
    return _M0FP15Error10_2amethods[_e.$tag]._0;
  }
  function _M0FP15Error10to__string(_e) {
    const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
    return _f(_e);
  }
  var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
  var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
  var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2];
  var _M0MPB4Iter4nextN6constrS298GsE = 0;
  var _M0MPB4Iter4nextN6constrS299GsE = 0;
  var _M0MPB4Iter4IterN6constrS332GsE = 0;
  var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
  var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string10StringView4findN6constrS488 = 0;
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2072 = new _M0TPC16string10StringView("/", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2073 = new _M0TPC16string10StringView("..", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2074 = new _M0TPC16string10StringView(".js", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser8testhost6scriptN6recordS2089 = new _M0TPC16string10StringView("// Generated from MoonBit in browser/", 0, 37);
  var _M0FPC15debug14print__contentN6recordS1231 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0MPC16string6String4trimN6recordS710 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FPC15debug15compact__middleN6recordS1113 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug15compact__middleN6recordS1114 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug15compact__middleN6recordS1115 = new _M0TPC16string10StringView(",", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1124 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1125 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1126 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug14compact__linesN6recordS1127 = new _M0TPC16string10StringView("(", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1128 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0IPC15float5FloatPB4Show10to__stringN6constrS1018 = 1;
  var _M0FPC15debug19bracket__seq__linesN6recordS1176 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug10assert__eqN6constrS1469GiE = false;
  var _M0FPC15debug10assert__eqN6constrS1458GsE = false;
  var _M0FPB4seed = _M0FPB12random__seed();
  const _bind = [];
  const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
  var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
  var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS1736 = 1;
  var _M0FPC15debug10assert__eqN6constrS1480GRPB5ArrayGsEE = false;
  var _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN6recordS2158 = new _M0TPC16string10StringView("SECRET", 0, 6);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8controlsN6recordS2424 = new _M0TPC16string10StringView("data-binding-action=\"stage\"", 0, 27);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2629 = new _M0TPC16string10StringView("Resume provider", 0, 15);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2630 = new _M0TPC16string10StringView("Resume provider", 0, 15);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2631 = new _M0TPC16string10StringView("Repair Connection", 0, 17);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2632 = new _M0TPC16string10StringView("Repair Connection", 0, 17);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2633 = new _M0TPC16string10StringView("Resume provider", 0, 15);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2634 = new _M0TPC16string10StringView("Add Provider First", 0, 18);
  var _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2635 = new _M0TPC16string10StringView("Disconnect", 0, 10);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2583 = new _M0TPC16string10StringView("Default provider", 0, 16);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2584 = new _M0TPC16string10StringView("pay-per-use account goes before your plan", 0, 41);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2585 = new _M0TPC16string10StringView("First choice", 0, 12);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2586 = new _M0TPC16string10StringView("Last sent to", 0, 12);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2587 = new _M0TPC16string10StringView("First choice · Last sent to", 0, 27);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2588 = new _M0TPC16string10StringView("route-line solid observed", 0, 25);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2589 = new _M0TPC16string10StringView("First choice", 0, 12);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2590 = new _M0TPC16string10StringView("Last sent to", 0, 12);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2591 = new _M0TPC16string10StringView("route-line solid", 0, 16);
  var _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2592 = new _M0TPC16string10StringView("Default provider", 0, 16);
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPB6Hasher8consume4(self, input) {
    self.acc = _M0FPB13consume4__acc(self.acc, input);
  }
  function _M0MPB6Hasher13combine__uint(self, value) {
    self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
    _M0MPB6Hasher8consume4(self, value);
  }
  function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
    const len = self.length;
    const lo = start < 0 ? 0 : start > len ? len : start;
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _end = _Some;
      hi = _end < 0 ? 0 : _end > len ? len : _end;
    }
    const hi$2 = hi > lo ? hi : lo;
    return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPC16string10StringViewE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
    const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
    _p.method_table.method_2(_p.self, obj);
  }
  function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
    const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
    _p.method_table.method_0(_p.self, obj);
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPC16string10StringViewE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
    return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
  }
  function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
    self.val = `${self.val}${String.fromCodePoint(ch)}`;
  }
  function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
    self.val = `${self.val}${str}`;
  }
  function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
    return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
  }
  function _M0MPC16string6String16unsafe__char__at(self, index) {
    const c1 = self.charCodeAt(index);
    if (c1 >= 55296 && c1 <= 56319) {
      const c2 = self.charCodeAt(index + 1 | 0);
      return _M0FPB32code__point__of__surrogate__pair(c1, c2);
    } else {
      return c1;
    }
  }
  function _M0MPC14byte4Byte7to__hexN14to__hex__digitS209(i) {
    if (i < 10) {
      const _p = (i + 48 | 0) & 255;
      return _p;
    } else {
      const _p = (i + 97 | 0) & 255;
      const _p$2 = (_p - 10 | 0) & 255;
      return _p$2;
    }
  }
  function _M0MPC14byte4Byte7to__hex(b) {
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS209((b / 16 | 0) & 255));
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS209((b % 16 | 0) & 255));
    const _p = _self;
    return _p.val;
  }
  function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
    const len = self.end - self.start | 0;
    const str = self.str;
    const base = self.start;
    let lo;
    if (start <= 0) {
      lo = 0;
    } else {
      if (start >= len) {
        lo = len;
      } else {
        let _tmp$2;
        const _p = str.charCodeAt(base + start | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          lo = start + 1 | 0;
        } else {
          lo = start;
        }
      }
    }
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _e = _Some;
      if (_e <= 0) {
        hi = 0;
      } else {
        if (_e >= len) {
          hi = len;
        } else {
          let _tmp$2;
          const _p = str.charCodeAt(base + _e | 0);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
            _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            hi = _e - 1 | 0;
          } else {
            hi = _e;
          }
        }
      }
    }
    return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
  }
  function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i) {
    const logger = _env._1;
    const self = _env._0;
    if (i > seg) {
      logger.method_table.method_2(logger.self, _M0MPC16string10StringView21clamped__view_2einner(self, seg, i));
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
    }
    const len = self.end - self.start | 0;
    const _env = { _0: self, _1: logger };
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    _L: while (true) {
      const i = _tmp$2;
      const seg = _tmp$3;
      if (i >= len) {
        _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
        break;
      }
      const code = self.str.charCodeAt(self.start + i | 0);
      let c;
      _L$2: {
        switch (code) {
          case 34: {
            c = code;
            break _L$2;
          }
          case 92: {
            c = code;
            break _L$2;
          }
          case 10: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\n");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 13: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\r");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 8: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\b");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 9: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\t");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          default: {
            if (code < 32) {
              _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
              logger.method_table.method_0(logger.self, "\\u{");
              logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
              logger.method_table.method_0(logger.self, "}");
              _tmp$2 = i + 1 | 0;
              _tmp$3 = i + 1 | 0;
              continue _L;
            } else {
              _tmp$2 = i + 1 | 0;
              continue _L;
            }
          }
        }
      }
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS223(_env, seg, i);
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, c);
      _tmp$2 = i + 1 | 0;
      _tmp$3 = i + 1 | 0;
      continue;
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string6String14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPB6Hasher12combine__int(self, value) {
    _M0MPB6Hasher13combine__uint(self, value);
  }
  function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
    _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
  }
  function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
    _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
    return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGRPB5ArrayGsEE(x, y) {
    return !_M0IPC15array5ArrayPB2Eq5equalGsE(x, y);
  }
  function _M0MPB6Hasher14Hasher_2einner(seed) {
    return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
  }
  function _M0MPB6Hasher6Hasher(seed$46$opt) {
    let seed;
    if (seed$46$opt === undefined) {
      seed = _M0FPB4seed;
    } else {
      const _Some = seed$46$opt;
      seed = _Some;
    }
    return _M0MPB6Hasher14Hasher_2einner(seed);
  }
  function _M0FPB14avalanche__acc(acc) {
    let acc$2 = acc;
    acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
    acc$2 = Math.imul(acc$2, -2048144777) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
    acc$2 = Math.imul(acc$2, -1028477379) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
    return acc$2;
  }
  function _M0FPB13finalize__acc(acc) {
    return _M0FPB14avalanche__acc(acc);
  }
  function _M0MPB6Hasher8finalize(self) {
    return _M0FPB13finalize__acc(self.acc);
  }
  function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
    return _M0MPB6Hasher8finalize(h);
  }
  function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
    return _M0MPB6Hasher8finalize(h);
  }
  function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
    const len = self.length;
    let lo;
    if (start <= 0) {
      lo = 0;
    } else {
      if (start >= len) {
        lo = len;
      } else {
        let _tmp$2;
        const _p = self.charCodeAt(start);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(start - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          lo = start + 1 | 0;
        } else {
          lo = start;
        }
      }
    }
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _e = _Some;
      if (_e <= 0) {
        hi = 0;
      } else {
        if (_e >= len) {
          hi = len;
        } else {
          let _tmp$2;
          const _p = self.charCodeAt(_e);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = self.charCodeAt(_e - 1 | 0);
            _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            hi = _e - 1 | 0;
          } else {
            hi = _e;
          }
        }
      }
    }
    return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
  }
  function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
    _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
  }
  function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
    logger.method_table.method_0(logger.self, self ? "true" : "false");
  }
  function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0MPB4Iter4nextGsE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS299GsE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS298GsE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
    return _M0FPB20uint__to__string__js(self, radix);
  }
  function _M0FPB4failGuE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0FPB12assert__true(x, msg, loc) {
    if (!x) {
      let fail_msg;
      if (msg === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGbE(_string_builder, x);
        const _p$2 = "` is not true";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _bind$3 = _string_builder.val;
        const msg$2 = new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length);
        fail_msg = msg$2;
      } else {
        const _Some = msg;
        const _msg = _Some;
        fail_msg = _msg;
      }
      return _M0FPB4failGuE(fail_msg, loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPB4Iter4IterGsE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS332GsE;
    }
    return new _M0TPB4IterGsE(f, size_hint$2);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
        } else {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
    const len = self.end - self.start | 0;
    if (len === (other.end - other.start | 0)) {
      if (self.str === other.str && self.start === other.start) {
        return true;
      }
      return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
    } else {
      return false;
    }
  }
  function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
    let _tmp$2 = end_offset;
    let _tmp$3 = 0;
    while (true) {
      const utf16_offset = _tmp$2;
      const char_count = _tmp$3;
      if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset - 1 | 0);
        if (c >= 56320 && c <= 57343) {
          _tmp$2 = utf16_offset - 2 | 0;
          _tmp$3 = char_count + 1 | 0;
          continue;
        } else {
          _tmp$2 = utf16_offset - 1 | 0;
          _tmp$3 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
      }
    }
  }
  function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
    if (start_offset >= 0 && start_offset <= end_offset) {
      let _tmp$2 = start_offset;
      let _tmp$3 = 0;
      while (true) {
        const utf16_offset = _tmp$2;
        const char_count = _tmp$3;
        if (utf16_offset < end_offset && char_count < n) {
          const c = self.charCodeAt(utf16_offset);
          if (c >= 55296 && c <= 56319) {
            _tmp$2 = utf16_offset + 2 | 0;
            _tmp$3 = char_count + 1 | 0;
            continue;
          } else {
            _tmp$2 = utf16_offset + 1 | 0;
            _tmp$3 = char_count + 1 | 0;
            continue;
          }
        } else {
          return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
        }
      }
    } else {
      return $panic("Invalid start index");
    }
  }
  function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
    let end$2;
    if (end === undefined) {
      end$2 = self.length;
    } else {
      const _Some = end;
      end$2 = _Some;
    }
    return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
  }
  function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
    self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
  }
  function _M0FPB19kmp__failure__table(pattern) {
    const m = pattern.end - pattern.start | 0;
    const table = $make_array_len_and_init(m, 0);
    let k = 0;
    let _tmp$2 = 1;
    while (true) {
      const i = _tmp$2;
      if (i < m) {
        const c = pattern.str.charCodeAt(pattern.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$3 = k - 1 | 0;
            k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (i >>> 0 < table.length) {
          table[i] = k;
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return table;
  }
  function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
    const n = target.end - target.start | 0;
    const m = pattern.end - pattern.start | 0;
    const table = _M0FPB19kmp__failure__table(pattern);
    let k = 0;
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < n) {
        const c = target.str.charCodeAt(target.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$3 = k - 1 | 0;
            k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (k === m) {
          return (i - m | 0) + 1 | 0;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      if (pos < candidate_end) {
        if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
          return pos;
        }
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
    return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
  }
  function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < length) {
        if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FPB22find__by__two__anchors(target, pattern) {
    const target_len = target.end - target.start | 0;
    const pattern_len = pattern.end - pattern.start | 0;
    const target_start = target.start;
    const pattern_start = pattern.start;
    const last_offset = pattern_len - 1 | 0;
    const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
    const first = pattern.str.charCodeAt(pattern.start);
    const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
    const middle_len = last_offset - 1 | 0;
    let _tmp$2 = target_start;
    let _tmp$3 = 0;
    while (true) {
      const pos = _tmp$2;
      const failures = _tmp$3;
      if (pos < candidate_end) {
        const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
        if (found < 0) {
          return undefined;
        }
        if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
          return found - target_start | 0;
        }
        const failures$2 = failures + 1 | 0;
        const scanned = found - target_start | 0;
        if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
          return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
        }
        _tmp$2 = found + 1 | 0;
        _tmp$3 = failures$2;
        continue;
      } else {
        return undefined;
      }
    }
  }
  function _M0FPB13find__pattern(target, pattern) {
    if ((pattern.end - pattern.start | 0) <= 250) {
      const target_start = target.start;
      const pattern_start = pattern.start;
      const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
      return found < 0 ? undefined : found - target_start | 0;
    } else {
      return _M0FPB22find__by__two__anchors(target, pattern);
    }
  }
  function _M0FPB24find__code__unit__scalar(data, start, end, code) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      if (pos < end) {
        if (data.charCodeAt(pos) === code) {
          return pos;
        }
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB30find__code__unit__from__string(data, start, end, code) {
    return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
  }
  function _M0FPB28find__code__unit__from__view(target, start, end, code) {
    const target_start = target.start;
    const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
    return found < 0 ? -1 : found - target_start | 0;
  }
  function _M0MPC16string10StringView16find__code__unit(self, code) {
    const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
    return found < 0 ? undefined : found;
  }
  function _M0MPC16string10StringView4find(self, str) {
    const pattern_len = str.end - str.start | 0;
    switch (pattern_len) {
      case 0: {
        return _M0MPC16string10StringView4findN6constrS488;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
      }
    }
  }
  function _M0IPC16string6StringPB4Show10to__string(self) {
    return self;
  }
  function _M0MPC16string6String6repeat(self, n) {
    if (n < 0) {
      return $panic("negative repeat count");
    } else {
      if (n === 0) {
        return "";
      } else {
        if (n === 1) {
          return self;
        } else {
          const len = self.length;
          const total = Math.imul(len, n) | 0;
          if (len === 0 || (total / n | 0) === len) {
            const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
            const str = self;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < n) {
                buf.val = `${buf.val}${str}`;
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return buf.val;
          } else {
            return $panic("repeat result too large");
          }
        }
      }
    }
  }
  function _M0MPC16string10StringView11has__suffix(self, str) {
    const self_len = self.end - self.start | 0;
    const str_len = str.end - str.start | 0;
    if (str_len <= self_len) {
      const start = self_len - str_len | 0;
      return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
    } else {
      return false;
    }
  }
  function _M0MPC16string6String11has__suffix(self, str) {
    return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0MPC16string10StringView11has__prefix(self, str) {
    const str_len = str.end - str.start | 0;
    return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
  }
  function _M0MPC16string6String11has__prefix(self, str) {
    return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0FPB13assert__false(x, msg, loc) {
    if (x) {
      let fail_msg;
      if (msg === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGbE(_string_builder, x);
        const _p$2 = "` is not false";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _bind$3 = _string_builder.val;
        const msg$2 = new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length);
        fail_msg = msg$2;
      } else {
        const _Some = msg;
        const _msg = _Some;
        fail_msg = _msg;
      }
      return _M0FPB4failGuE(fail_msg, loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPC16string10StringView13strip__suffix(self, suffix) {
    const self_len = self.end - self.start | 0;
    const suffix_len = suffix.end - suffix.start | 0;
    return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
  }
  function _M0MPC16string6String13strip__suffix(self, suffix) {
    return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
  }
  function _M0MPC16string10StringView13strip__prefix(self, prefix) {
    const prefix_len = prefix.end - prefix.start | 0;
    return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
  }
  function _M0FPB23array__growth__capacity(current, len, required) {
    if (required < len) {
      $panic("Array capacity overflow");
    }
    const start = current === 0 ? 8 : current;
    let _tmp$2 = start;
    while (true) {
      const space = _tmp$2;
      if (space < required) {
        const next = Math.imul(space, 2) | 0;
        if (next <= space) {
          return required;
        }
        _tmp$2 = next;
        continue;
      } else {
        return space;
      }
    }
  }
  function _M0MPC15array5Array8capacityGRPC16string10StringViewE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRPC16string10StringViewE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGRPC16string10StringViewE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRPC16string10StringViewE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRPC16string10StringViewE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRPC16string10StringViewE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRPC16string10StringViewE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < end) {
        if (str.charCodeAt(i) === code) {
          return true;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  function _M0FPB28string__contains__code__unit(str, start, end, code) {
    return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
  }
  function _M0MPC16string10StringView20contains__code__unit(self, code) {
    return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
  }
  function _M0MPC16string10StringView8contains(self, str) {
    const _bind$3 = str.end - str.start | 0;
    switch (_bind$3) {
      case 0: {
        return true;
      }
      case 1: {
        return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        const _bind$4 = _M0MPC16string10StringView4find(self, str);
        return !(_bind$4 === undefined);
      }
    }
  }
  function _M0MPC16string6String8contains(self, str) {
    return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0FPB23build__ascii__char__set(chars) {
    let bits0 = 0;
    let bits1 = 0;
    let bits2 = 0;
    let bits3 = 0;
    const _bind$3 = chars.str;
    const _bind$4 = chars.start;
    const _bind$5 = chars.end;
    let _tmp$2 = _bind$4;
    while (true) {
      const _string_index = _tmp$2;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$3 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$3 = _string_index + 1 | 0;
              const _p = _bind$6;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$6;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        }
        const code = _decoded_char;
        if (code >>> 0 < 128 >>> 0) {
          const bit = 1 << (code & 31);
          const _bind$6 = code >>> 5 | 0;
          switch (_bind$6) {
            case 0: {
              bits0 = bits0 | bit;
              break;
            }
            case 1: {
              bits1 = bits1 | bit;
              break;
            }
            case 2: {
              bits2 = bits2 | bit;
              break;
            }
            default: {
              bits3 = bits3 | bit;
            }
          }
        } else {
          return undefined;
        }
        _tmp$2 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
  }
  function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
    if (code >>> 0 < 128 >>> 0) {
      const bit = 1 << (code & 31);
      const _bind$3 = code >>> 5 | 0;
      switch (_bind$3) {
        case 0: {
          return (bits0 & bit) !== 0;
        }
        case 1: {
          return (bits1 & bit) !== 0;
        }
        case 2: {
          return (bits2 & bit) !== 0;
        }
        default: {
          return (bits3 & bit) !== 0;
        }
      }
    } else {
      return false;
    }
  }
  function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      let _tmp$3;
      if (pos < end) {
        const _p = str.charCodeAt(pos);
        _tmp$3 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return pos;
      }
    }
  }
  function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
    let _tmp$2 = end;
    while (true) {
      const pos = _tmp$2;
      let _tmp$3;
      if (pos > start) {
        const _p = str.charCodeAt(pos - 1 | 0);
        _tmp$3 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _tmp$2 = pos - 1 | 0;
        continue;
      } else {
        return pos;
      }
    }
  }
  function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
    return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
  }
  function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
    return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
  }
  function _M0MPC16string10StringView14contains__char(self, c) {
    const len = self.end - self.start | 0;
    if (len > 0) {
      const c$2 = c;
      if (c$2 >= 0 && c$2 <= 65535) {
        return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
      } else {
        if (c$2 < 0) {
          return false;
        } else {
          if (len >= 2) {
            const adj = c$2 - 65536 | 0;
            const high = 55296 + (adj >> 10) | 0;
            if (high <= 65535) {
              const high$2 = high & 65535;
              const low = (56320 + (adj & 1023) | 0) & 65535;
              let _tmp$2 = 0;
              while (true) {
                const i = _tmp$2;
                if (i < (len - 1 | 0)) {
                  if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                    if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                      return true;
                    }
                    _tmp$2 = i + 2 | 0;
                    continue;
                  }
                  _tmp$2 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            } else {
              return false;
            }
          } else {
            return false;
          }
        }
      }
      return false;
    } else {
      return false;
    }
  }
  function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
    let _tmp$2 = self;
    while (true) {
      const x = _tmp$2;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
        const _tmp$3 = x.str;
        const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
        let _tmp$4;
        if (_bind$3 === undefined) {
          _tmp$4 = x.end;
        } else {
          const _Some = _bind$3;
          _tmp$4 = _Some;
        }
        const _x = new _M0TPC16string10StringView(_tmp$3, _tmp$4, x.end);
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp$2 = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
    let _tmp$2 = self;
    while (true) {
      const x = _tmp$2;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp$2 = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView12trim_2einner(self, chars) {
    const _bind$3 = _M0FPB23build__ascii__char__set(chars);
    if (_bind$3 === undefined) {
      return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      const _bits0 = _x._0;
      const _bits1 = _x._1;
      const _bits2 = _x._2;
      const _bits3 = _x._3;
      const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
      const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
      return new _M0TPC16string10StringView(self.str, start, end);
    }
  }
  function _M0MPC16string6String12trim_2einner(self, chars) {
    return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
  }
  function _M0MPC16string6String4trim(self, chars$46$opt) {
    let chars;
    if (chars$46$opt === undefined) {
      chars = _M0MPC16string6String4trimN6recordS710;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0IPC14char4CharPB4Show10to__string(self) {
    return String.fromCodePoint(self);
  }
  function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
    return new _M0TPC16string10StringView(self, 0, self.length);
  }
  function _M0FPB19join__string__viewsGRPC16string10StringViewE(parts, separator) {
    if ((parts.end - parts.start | 0) === 0) {
      return "";
    } else {
      if ((parts.end - parts.start | 0) === 1) {
        const _one = parts.buf[parts.start];
        return _M0MPC16string10StringView9to__owned(_one);
      } else {
        const _first = parts.buf[parts.start];
        const _x_buf = parts.buf;
        const _x_start = 1 + parts.start | 0;
        const _x_end = parts.end;
        const separator$2 = _M0MPC16string10StringView9to__owned(separator);
        let result = _M0MPC16string10StringView9to__owned(_first);
        const _bind$3 = _x_end - _x_start | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(part)}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      }
    }
  }
  function _M0FPB19join__string__viewsGsE(parts, separator) {
    if ((parts.end - parts.start | 0) === 0) {
      return "";
    } else {
      if ((parts.end - parts.start | 0) === 1) {
        const _one = parts.buf[parts.start];
        return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
      } else {
        const _first = parts.buf[parts.start];
        const _x_buf = parts.buf;
        const _x_start = 1 + parts.start | 0;
        const _x_end = parts.end;
        const separator$2 = _M0MPC16string10StringView9to__owned(separator);
        let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
        const _bind$3 = _x_end - _x_start | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      }
    }
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MPC15array9ArrayView4iterGsE(self) {
    const i = new _M0TPB8MutLocalGiE(0);
    const len = self.end - self.start | 0;
    return _M0MPB4Iter4IterGsE(() => {
      if (i.val < len) {
        const elem = self.buf[self.start + i.val | 0];
        i.val = i.val + 1 | 0;
        return elem;
      } else {
        return undefined;
      }
    }, len);
  }
  function _M0MPC15array5Array4iterGsE(self) {
    return _M0MPC15array9ArrayView4iterGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len));
  }
  function _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(len) {
    return new _M0TPB5ArrayGRPC15debug13ContentParensE(new Array(len), len);
  }
  function _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(self, separator) {
    return _M0FPB19join__string__viewsGRPC16string10StringViewE(self, separator);
  }
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    if (self.$tag === 0) {
      return $panic();
    } else {
      const _Some = self;
      return _Some._0;
    }
  }
  function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
    if (self === undefined) {
      return default$$;
    } else {
      const _Some = self;
      const _t = _Some;
      return _t;
    }
  }
  function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
    return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
  }
  function _M0MPC13int3Int20next__power__of__two(self) {
    if (self >= 0) {
      if (self <= 1) {
        return 1;
      }
      if (self > 1073741824) {
        return 1073741824;
      }
      return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
    } else {
      return $panic();
    }
  }
  function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
    _M0MPB6Hasher12combine__int(hasher, self);
  }
  function _M0IPB7FailurePB4Show6output(self, logger) {
    const _Failure = self;
    const _msg = _Failure._0;
    logger.method_table.method_0(logger.self, "Failure: ");
    logger.method_table.method_0(logger.self, _msg);
  }
  function _M0MPC16double6Double3max(self, other) {
    return self !== self ? other : other !== other ? self : self > other ? self : other;
  }
  function _M0MPC14char4Char7to__hex(char) {
    const code = char;
    return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
  }
  function _M0MPC14char4Char11is__control(self) {
    return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
  }
  function _M0MPC14char4Char13is__printable(self) {
    if (_M0MPC14char4Char11is__control(self)) {
      return false;
    }
    const self$2 = self;
    _L: {
      _L$2: {
        if (self$2 >= 57344 && self$2 <= 63743) {
          break _L$2;
        } else {
          if (self$2 >= 983040 && self$2 <= 1048573) {
            break _L$2;
          } else {
            if (self$2 >= 1048576 && self$2 <= 1114109) {
              break _L$2;
            }
          }
        }
        break _L;
      }
      return false;
    }
    _L$2: {
      _L$3: {
        if (self$2 === 173) {
          break _L$3;
        } else {
          if (self$2 >= 1536 && self$2 <= 1541) {
            break _L$3;
          } else {
            if (self$2 === 1564) {
              break _L$3;
            } else {
              if (self$2 === 1757) {
                break _L$3;
              } else {
                if (self$2 === 1807) {
                  break _L$3;
                } else {
                  if (self$2 >= 2192 && self$2 <= 2193) {
                    break _L$3;
                  } else {
                    if (self$2 === 2274) {
                      break _L$3;
                    } else {
                      if (self$2 === 6158) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8203 && self$2 <= 8207) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8234 && self$2 <= 8238) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8288 && self$2 <= 8292) {
                              break _L$3;
                            } else {
                              if (self$2 >= 8294 && self$2 <= 8303) {
                                break _L$3;
                              } else {
                                if (self$2 === 65279) {
                                  break _L$3;
                                } else {
                                  if (self$2 >= 65529 && self$2 <= 65531) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69821) {
                                      break _L$3;
                                    } else {
                                      if (self$2 === 69837) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 78896 && self$2 <= 78911) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 113824 && self$2 <= 113827) {
                                            break _L$3;
                                          } else {
                                            if (self$2 >= 119155 && self$2 <= 119162) {
                                              break _L$3;
                                            } else {
                                              if (self$2 === 917505) {
                                                break _L$3;
                                              } else {
                                                if (self$2 >= 917536 && self$2 <= 917631) {
                                                  break _L$3;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$2;
      }
      return false;
    }
    if (55296 <= self$2 && self$2 <= 57343) {
      return false;
    }
    if (self$2 === 8232 || self$2 === 8233) {
      return false;
    }
    _L$3: {
      _L$4: {
        if (self$2 >= 64976 && self$2 <= 65007) {
          break _L$4;
        } else {
          if (self$2 >= 65534 && self$2 <= 65535) {
            break _L$4;
          } else {
            if (self$2 >= 131070 && self$2 <= 131071) {
              break _L$4;
            } else {
              if (self$2 >= 196606 && self$2 <= 196607) {
                break _L$4;
              } else {
                if (self$2 >= 262142 && self$2 <= 262143) {
                  break _L$4;
                } else {
                  if (self$2 >= 327678 && self$2 <= 327679) {
                    break _L$4;
                  } else {
                    if (self$2 >= 393214 && self$2 <= 393215) {
                      break _L$4;
                    } else {
                      if (self$2 >= 458750 && self$2 <= 458751) {
                        break _L$4;
                      } else {
                        if (self$2 >= 524286 && self$2 <= 524287) {
                          break _L$4;
                        } else {
                          if (self$2 >= 589822 && self$2 <= 589823) {
                            break _L$4;
                          } else {
                            if (self$2 >= 655358 && self$2 <= 655359) {
                              break _L$4;
                            } else {
                              if (self$2 >= 720894 && self$2 <= 720895) {
                                break _L$4;
                              } else {
                                if (self$2 >= 786430 && self$2 <= 786431) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 851966 && self$2 <= 851967) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 917502 && self$2 <= 917503) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 983038 && self$2 <= 983039) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1048574 && self$2 <= 1048575) {
                                          break _L$4;
                                        } else {
                                          if (self$2 >= 1114110 && self$2 <= 1114111) {
                                            break _L$4;
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$3;
      }
      return false;
    }
    return true;
  }
  function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
    }
    _L: {
      _L$2: {
        if (self === 39) {
          break _L$2;
        } else {
          if (self === 92) {
            break _L$2;
          } else {
            if (self === 10) {
              logger.method_table.method_0(logger.self, "\\n");
            } else {
              if (self === 13) {
                logger.method_table.method_0(logger.self, "\\r");
              } else {
                if (self === 8) {
                  logger.method_table.method_0(logger.self, "\\b");
                } else {
                  if (self === 9) {
                    logger.method_table.method_0(logger.self, "\\t");
                  } else {
                    if (self >= 32 && self <= 126) {
                      logger.method_table.method_3(logger.self, self);
                    } else {
                      if (!_M0MPC14char4Char13is__printable(self)) {
                        logger.method_table.method_0(logger.self, "\\u{");
                        logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                        logger.method_table.method_0(logger.self, "}");
                      } else {
                        logger.method_table.method_3(logger.self, self);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, self);
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
      return;
    } else {
      return;
    }
  }
  function _M0MPC14char4Char14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPC15array5Array17reserve__capacityGsE(self, capacity) {
    if (_M0MPC15array5Array8capacityGRPC16string10StringViewE(self) >= capacity) {
      return undefined;
    }
    _M0MPC15array5Array14resize__bufferGRPC16string10StringViewE(self, capacity);
  }
  function _M0MPC15array5Array6appendGsE(self, other) {
    const src = other.buf;
    const src_offset = other.start;
    const append_len = other.end - other.start | 0;
    const old_len = self.len;
    const new_len = old_len + append_len | 0;
    if (new_len >= old_len) {
      if (new_len > self.buf.length) {
        _M0MPC15array5Array7reallocGRPC16string10StringViewE(self, new_len);
      }
      self.len = new_len;
      _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(self.buf, old_len, src, src_offset, append_len);
      return;
    } else {
      $panic();
      return;
    }
  }
  function _M0IPC15array5ArrayPB2Eq5equalGsE(self, other) {
    const self_len = self.len;
    const other_len = other.len;
    if (self_len === other_len) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < self_len) {
          if (self.buf[i] === other.buf[i]) {
          } else {
            return false;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return true;
        }
      }
    } else {
      return false;
    }
  }
  function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
    const len_self = self.len;
    const len_other = other.len;
    if (len_self === 0) {
      return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
    } else {
      const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
      _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(result.buf, len_self, other.buf, 0, len_other);
      return result;
    }
  }
  function _M0MPC15array5Array10push__iterGsE(self, iter) {
    const _bind$3 = iter.size_hint;
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      _M0MPC15array5Array17reserve__capacityGsE(self, self.len + _n | 0);
    }
    while (true) {
      const _bind$4 = _M0MPB4Iter4nextGsE(iter);
      if (_bind$4 === undefined) {
        return;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        _M0MPC15array5Array4pushGRPC16string10StringViewE(self, _x);
        continue;
      }
    }
  }
  function _M0MPC15array5Array4joinGRPC16string10StringViewE(self, separator) {
    return _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(new _M0TPB9ArrayViewGRPC16string10StringViewE(self.buf, 0, self.len), separator);
  }
  function _M0MPC15array5Array4joinGsE(self, separator) {
    return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
  }
  function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
    let value$2 = value;
    let count = 0;
    while (true) {
      if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
        value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
        count = count + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return count >= p;
  }
  function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
    const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
    const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
    const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
    const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
    const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
    const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
    return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
  }
  function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
    return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
  }
  function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
    return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
  }
  function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
    const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
    const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
    const even = (m2 & 1) === 0;
    const mv = Math.imul(4, m2) | 0;
    const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
    const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
    const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
    let vr = 0;
    let vp = 0;
    let vm = 0;
    let e10 = 0;
    let vm_is_trailing_zeros = false;
    let vr_is_trailing_zeros = false;
    let last_removed_digit = 0;
    if (e2 >= 0) {
      const q = Math.imul(e2, 78913) >> 18;
      e10 = q;
      const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      const i = ((-e2 | 0) + q | 0) + k | 0;
      vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
      vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
      vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
      if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        const _p = q - 1 | 0;
        const l = (61 + ((Math.imul(_p, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
        last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
      }
      if (q <= 9) {
        if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
        } else {
          if (even) {
            vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
          } else {
            if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
              vp = (vp >>> 0) - (1 >>> 0) | 0;
            }
          }
        }
      }
    } else {
      const _p = -e2 | 0;
      const q = Math.imul(_p, 732923) >> 20;
      e10 = q + e2 | 0;
      const i = (-e2 | 0) - q | 0;
      const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
      let j = q - k | 0;
      vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
      vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
      vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
      if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        const _tmp$2 = q - 1 | 0;
        const _p$2 = i + 1 | 0;
        j = _tmp$2 - (((Math.imul(_p$2, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
        last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
      }
      if (q <= 1) {
        vr_is_trailing_zeros = true;
        if (even) {
          vm_is_trailing_zeros = mm_shift === 1;
        } else {
          vp = (vp >>> 0) - (1 >>> 0) | 0;
        }
      } else {
        if (q < 31) {
          const _p$2 = q - 1 | 0;
          vr_is_trailing_zeros = (mv & ((1 << _p$2 >>> 0) - (1 >>> 0) | 0)) === 0;
        }
      }
    }
    let removed = 0;
    let output;
    if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
      while (true) {
        if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
          vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vp = (vp >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (vm_is_trailing_zeros) {
        while (true) {
          if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
            vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
            last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
            vr = (vr >>> 0) / (10 >>> 0) | 0;
            vm = (vm >>> 0) / (10 >>> 0) | 0;
            removed = removed + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
        last_removed_digit = 4;
      }
      output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
    } else {
      while (true) {
        if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vp = (vp >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
    }
    return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
  }
  function _M0IPC15float5FloatPB4Show10to__string(self) {
    const bits = $i32_reinterpret_f32(self);
    const ieee_mantissa = bits & 8388607;
    const ieee_exponent = bits >>> 23 & 255;
    if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
      return String(self);
    }
    const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
    let mantissa = decimal.mantissa;
    let exponent = decimal.exponent;
    while (true) {
      if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
        mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
        exponent = exponent + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
    const length = digits.length;
    const exp = (exponent + length | 0) - 1 | 0;
    const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
    if ((bits >>> 31 | 0) !== 0) {
      _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
    }
    if (!(exp >= -6 && exp < 21)) {
      _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS1018));
      if (length > 1) {
        const _p = ".";
        builder.val = `${builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 1, undefined));
      }
      const _p = "e";
      builder.val = `${builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
      _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
    } else {
      if (exp < 0) {
        const _p = "0.";
        builder.val = `${builder.val}${_p}`;
        const _bind$3 = (-exp | 0) - 1 | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        builder.val = `${builder.val}${digits}`;
      } else {
        if ((exp + 1 | 0) >= length) {
          builder.val = `${builder.val}${digits}`;
          const _bind$3 = (exp + 1 | 0) - length | 0;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$3) {
              _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, exp + 1 | 0));
          const _p = ".";
          builder.val = `${builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, exp + 1 | 0, undefined));
        }
      }
    }
    return builder.val;
  }
  function _M0MPC15debug4Repr4ReprGsE(value) {
    return _M0IPC16string6StringPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGiE(value) {
    return _M0IPC13int3IntPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGRPB5ArrayGsEE(value) {
    return _M0IPC15array5ArrayPC15debug5Debug8to__reprGsE(value);
  }
  function _M0MPC15debug4Repr8children(self) {
    let value;
    _L: {
      _L$2: {
        switch (self.$tag) {
          case 0: {
            break _L$2;
          }
          case 1: {
            break _L$2;
          }
          case 2: {
            break _L$2;
          }
          case 3: {
            break _L$2;
          }
          case 4: {
            break _L$2;
          }
          case 5: {
            break _L$2;
          }
          case 6: {
            break _L$2;
          }
          case 15: {
            break _L$2;
          }
          case 17: {
            break _L$2;
          }
          case 7: {
            const _Tuple = self;
            const _xs = _Tuple._0;
            return _xs;
          }
          case 8: {
            const _Array = self;
            const _xs$2 = _Array._0;
            return _xs$2;
          }
          case 9: {
            const _Record = self;
            const _xs$3 = _Record._0;
            return _xs$3;
          }
          case 10: {
            const _Enum = self;
            const _xs$4 = _Enum._1;
            return _xs$4;
          }
          case 11: {
            const _Map = self;
            const _xs$5 = _Map._0;
            return _xs$5;
          }
          case 14: {
            const _Opaque = self;
            const _value = _Opaque._1;
            value = _value;
            break _L;
          }
          case 12: {
            const _RecordField = self;
            const _value$2 = _RecordField._1;
            value = _value$2;
            break _L;
          }
          case 13: {
            const _EnumLabeledArg = self;
            const _value$3 = _EnumLabeledArg._1;
            value = _value$3;
            break _L;
          }
          default: {
            const _MapEntry = self;
            const _key = _MapEntry._0;
            const _value$4 = _MapEntry._1;
            return new _M0TPB5ArrayGRPC15debug4ReprE([_key, _value$4], 2);
          }
        }
      }
      return new _M0TPB5ArrayGRPC15debug4ReprE([], 0);
    }
    return new _M0TPB5ArrayGRPC15debug4ReprE([value], 1);
  }
  function _M0MPC15debug4Repr14with__children(self, children) {
    _L: {
      switch (self.$tag) {
        case 0: {
          break _L;
        }
        case 1: {
          break _L;
        }
        case 2: {
          break _L;
        }
        case 3: {
          break _L;
        }
        case 4: {
          break _L;
        }
        case 5: {
          break _L;
        }
        case 6: {
          break _L;
        }
        case 15: {
          break _L;
        }
        case 17: {
          break _L;
        }
        case 7: {
          return new _M0DTPC15debug4Repr5Tuple(children);
        }
        case 8: {
          return new _M0DTPC15debug4Repr5Array(children);
        }
        case 9: {
          return new _M0DTPC15debug4Repr6Record(children);
        }
        case 10: {
          const _Enum = self;
          const _name = _Enum._0;
          return new _M0DTPC15debug4Repr4Enum(_name, children);
        }
        case 11: {
          return new _M0DTPC15debug4Repr3Map(children);
        }
        case 12: {
          const _RecordField = self;
          const _name$2 = _RecordField._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr11RecordField(_name$2, _value);
          } else {
            return new _M0DTPC15debug4Repr11RecordField(_name$2, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        case 13: {
          const _EnumLabeledArg = self;
          const _label = _EnumLabeledArg._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _value);
          } else {
            return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        case 16: {
          if (children.len === 2) {
            const _key = children.buf[0];
            const _value = children.buf[1];
            return new _M0DTPC15debug4Repr8MapEntry(_key, _value);
          } else {
            return new _M0DTPC15debug4Repr8MapEntry(_M0DTPC15debug4Repr7Omitted__, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        default: {
          const _Opaque = self;
          const _name$3 = _Opaque._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr6Opaque(_name$3, _value);
          } else {
            return new _M0DTPC15debug4Repr6Opaque(_name$3, _M0DTPC15debug4Repr7Omitted__);
          }
        }
      }
    }
    return self;
  }
  function _M0MPC15debug4Repr7shallow(self) {
    return _M0MPC15debug4Repr14with__children(self, new _M0TPB5ArrayGRPC15debug4ReprE([], 0));
  }
  function _M0IPC15debug13ContentParensPB3Add3add(self, other) {
    return new _M0TPC15debug13ContentParens(self.size + other.size | 0, _M0IPC15array5ArrayPB3Add3addGsE(self.lines, other.lines));
  }
  function _M0FPC15debug14empty__content() {
    return new _M0TPC15debug7Content(0, new _M0TPB5ArrayGsE([], 0), false);
  }
  function _M0FPC15debug8verbatim(x) {
    return new _M0TPC15debug13ContentParens(1, new _M0TPB5ArrayGsE([x], 1));
  }
  function _M0FPC15debug15content__parens(size, lines) {
    return new _M0TPC15debug13ContentParens(size, lines);
  }
  function _M0FPC15debug12leaf_2einner(x, needs_parens) {
    return new _M0TPC15debug7Content(1, new _M0TPB5ArrayGsE([x], 1), needs_parens);
  }
  function _M0FPC15debug11with__lines(r, f) {
    return new _M0TPC15debug13ContentParens(r.size, f(r.lines));
  }
  function _M0MPC15debug7Content20with__lines__content(r, f) {
    return new _M0TPC15debug7Content(r.size, f(r.lines), r.needs_parens);
  }
  function _M0FPC15debug15surround__lines(start, finish, lines) {
    if (lines.len === 0) {
      return new _M0TPB5ArrayGsE([`${start}${finish}`], 1);
    } else {
      if (lines.len === 1) {
        const _item = lines.buf[0];
        return new _M0TPB5ArrayGsE([`${start}${_item}${finish}`], 1);
      } else {
        const _first = lines.buf[0];
        const _bind$3 = lines.len - 1 | 0;
        const _last = lines.buf[_bind$3];
        const _x = new _M0TPB9ArrayViewGsE(lines.buf, 1, lines.len - 1 | 0);
        const _self = new _M0TPB5ArrayGsE([], 0);
        _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, `${start}${_first}`);
        _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x));
        _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, `${_last}${finish}`);
        return _self;
      }
    }
  }
  function _M0FPC15debug8surround(start, finish, r) {
    return _M0FPC15debug11with__lines(r, (lines) => _M0FPC15debug15surround__lines(start, finish, lines));
  }
  function _M0MPC15debug7Content8no__wrap(c) {
    return new _M0TPC15debug13ContentParens(c.size, c.lines);
  }
  function _M0FPC15debug6parens(r) {
    return new _M0TPC15debug7Content(r.size, r.lines, true);
  }
  function _M0FPC15debug10no__parens(r) {
    return new _M0TPC15debug7Content(r.size, r.lines, false);
  }
  function _M0FPC15debug15compact__middle(middle) {
    const parts = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
    const _bind$3 = middle.end - middle.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const m = middle.buf[middle.start + _ | 0];
        const t = _M0MPC16string6String4trim(m, undefined);
        if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(t, _M0FPC15debug15compact__middleN6recordS1113)) {
          _M0MPC15array5Array4pushGRPC16string10StringViewE(parts, t);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS1114);
    return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS1115), new _M0TPC16string10StringView(joined0, 0, joined0.length));
  }
  function _M0FPC15debug14compact__lines(lines) {
    if (lines.len === 0) {
      return new _M0TPB5ArrayGsE([], 0);
    } else {
      if (lines.len === 1) {
        const _x = lines.buf[0];
        return new _M0TPB5ArrayGsE([_x], 1);
      } else {
        const _first = lines.buf[0];
        const _bind$3 = lines.len - 1 | 0;
        const _last = lines.buf[_bind$3];
        const _bind$4 = lines.buf;
        const _bind$5 = lines.len - 1 | 0;
        const _x = new _M0TPB9ArrayViewGsE(_bind$4, 1, _bind$5);
        if (_first === "[" && _last === "]" || _first === "{" && _last === "}") {
          const joined = _M0FPC15debug15compact__middle(_x);
          if (_first === "{") {
            const s1 = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS1124), joined);
            const inner = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS1125), s1);
            if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS1126)) {
              return new _M0TPB5ArrayGsE(["{}"], 1);
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "{ ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner);
              const _p$2 = " }";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0TPB5ArrayGsE([_string_builder.val], 1);
            }
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "[";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
            const _p$2 = "]";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          }
        } else {
          if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS1127) && _last === ")") {
            const joined = _M0FPC15debug15compact__middle(_x);
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _last);
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          } else {
            const parts = new _M0TPB5ArrayGRPC16string10StringViewE([new _M0TPC16string10StringView(_first, 0, _first.length)], 1);
            const _bind$6 = _bind$5 - 1 | 0;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const m = _bind$4[1 + _ | 0];
                _M0MPC15array5Array4pushGRPC16string10StringViewE(parts, _M0MPC16string6String4trim(m, undefined));
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGRPC16string10StringViewE(parts, _M0MPC16string6String4trim(_last, undefined));
            return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS1128)], 1);
          }
        }
      }
    }
  }
  function _M0MPC15debug7Content7compact(r) {
    return _M0MPC15debug7Content20with__lines__content(r, _M0FPC15debug14compact__lines);
  }
  function _M0FPC15debug6indent(prefix, r) {
    return _M0FPC15debug11with__lines(r, (lines) => {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(lines.len);
      const _p$2 = lines.len;
      const _p$3 = lines.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = `${prefix}${_p$5}`;
          _p.buf[_p$4] = _p$6;
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p;
    });
  }
  function _M0FPC15debug14indent__spaces(n, r) {
    return _M0FPC15debug6indent(_M0MPC16string6String6repeat(" ", n), r);
  }
  function _M0FPC15debug21push__indented__items(out, indent_by, contents) {
    const _bind$3 = contents.len;
    const _bind$4 = contents.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const item = _bind$4[_];
        const _p = new _M0TPB5ArrayGsE([], 0);
        const _p$2 = item.len;
        const _p$3 = item.buf;
        let item_lines;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = "";
            if (!(_p$5 === _p$6)) {
              _M0MPC15array5Array4pushGRPC16string10StringViewE(_p, _p$5);
            }
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            item_lines = _p;
            break;
          }
        }
        if (item_lines.len === 0) {
        } else {
          if (item_lines.len === 1) {
            const _x = item_lines.buf[0];
            _M0MPC15array5Array4pushGRPC16string10StringViewE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_x},`);
          } else {
            const _first = item_lines.buf[0];
            const _bind$5 = item_lines.len - 1 | 0;
            const _last = item_lines.buf[_bind$5];
            const _x_buf = item_lines.buf;
            const _x_end = item_lines.len - 1 | 0;
            _M0MPC15array5Array4pushGRPC16string10StringViewE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_first}`);
            const _bind$6 = _x_end - 1 | 0;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$6) {
                const mid = _x_buf[1 + _$2 | 0];
                _M0MPC15array5Array4pushGRPC16string10StringViewE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${mid}`);
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGRPC16string10StringViewE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_last},`);
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPC15debug19bracket__seq__lines(open, close, indent_by, contents) {
    if (contents.len === 0) {
      return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
    } else {
      if (contents.len === 1) {
        const _item = contents.buf[0];
        if (_item.len > 1) {
          const lines = _M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines;
          if (!(lines.len === 0)) {
            const last_i = lines.len - 1 | 0;
            if (last_i < 0 || last_i >= lines.len) {
              $panic();
            }
            const _bind$3 = `${lines.buf[last_i]},`;
            if (last_i < 0 || last_i >= lines.len) {
              $panic();
            }
            lines.buf[last_i] = _bind$3;
          }
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, open);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(lines));
          _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, close);
          return _self;
        } else {
          const inner = _M0FPC15debug14compact__lines(_item);
          if (inner.len === 0) {
            return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
          } else {
            if (inner.len === 1) {
              const _x = inner.buf[0];
              if (open === "{" && close === "}") {
                const inner$2 = _M0MPC16string6String4trim(_x, undefined);
                if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS1176)) {
                  return new _M0TPB5ArrayGsE(["{}"], 1);
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "{ ";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner$2);
                  const _p$2 = " }";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  return new _M0TPB5ArrayGsE([_string_builder.val], 1);
                }
              } else {
                return new _M0TPB5ArrayGsE([`${open}${_x}${close}`], 1);
              }
            } else {
              const _self = new _M0TPB5ArrayGsE([], 0);
              _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, open);
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines));
              _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, close);
              return _self;
            }
          }
        }
      } else {
        const out = new _M0TPB5ArrayGsE([open], 1);
        _M0FPC15debug21push__indented__items(out, indent_by, contents);
        _M0MPC15array5Array4pushGRPC16string10StringViewE(out, close);
        return out;
      }
    }
  }
  function _M0FPC15debug17comma__seq__lines(begin, end, contents) {
    if (begin === "[" && end === "]") {
      return _M0FPC15debug19bracket__seq__lines("[", "]", 2, contents);
    } else {
      if (begin === "{" && end === "}") {
        return _M0FPC15debug19bracket__seq__lines("{", "}", 2, contents);
      } else {
        if (begin === "" && end === "") {
          let lines;
          if (contents.len === 0) {
            lines = new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
          } else {
            if (contents.len === 1) {
              const _item = contents.buf[0];
              lines = _M0FPC15debug15surround__lines(begin, end, _item);
            } else {
              const _first = contents.buf[0];
              const _bind$3 = contents.len - 1 | 0;
              const _last = contents.buf[_bind$3];
              const _x_buf = contents.buf;
              const _x_end = contents.len - 1 | 0;
              const space = _M0MPC16string6String6repeat(" ", begin.length);
              const middle_lines = new _M0TPB5ArrayGsE([], 0);
              const _bind$4 = _x_end - 1 | 0;
              let _tmp$2 = 0;
              while (true) {
                const _ = _tmp$2;
                if (_ < _bind$4) {
                  const item = _x_buf[1 + _ | 0];
                  const _bind$5 = _M0FPC15debug15surround__lines(space, ",", item);
                  _M0MPC15array5Array6appendGsE(middle_lines, new _M0TPB9ArrayViewGsE(_bind$5.buf, 0, _bind$5.len));
                  _tmp$2 = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _self = new _M0TPB5ArrayGsE([], 0);
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(begin, ",", _first)));
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(middle_lines));
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(space, end, _last)));
              lines = _self;
            }
          }
          const _p = new _M0TPB5ArrayGsE([], 0);
          const _p$2 = lines.len;
          const _p$3 = lines.buf;
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              const _p$6 = "";
              if (!(_p$5 === _p$6)) {
                _M0MPC15array5Array4pushGRPC16string10StringViewE(_p, _p$5);
              }
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              return _p;
            }
          }
        } else {
          if (contents.len === 0) {
            return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
          } else {
            if (contents.len === 1) {
              const _item = contents.buf[0];
              const _p = new _M0TPB5ArrayGsE([], 0);
              const _p$2 = _item.len;
              const _p$3 = _item.buf;
              let item_lines;
              let _tmp$2 = 0;
              while (true) {
                const _p$4 = _tmp$2;
                if (_p$4 < _p$2) {
                  const _p$5 = _p$3[_p$4];
                  const _p$6 = "";
                  if (!(_p$5 === _p$6)) {
                    _M0MPC15array5Array4pushGRPC16string10StringViewE(_p, _p$5);
                  }
                  _tmp$2 = _p$4 + 1 | 0;
                  continue;
                } else {
                  item_lines = _p;
                  break;
                }
              }
              if (item_lines.len === 0) {
                return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
              } else {
                if (item_lines.len === 1) {
                  const _x = item_lines.buf[0];
                  return new _M0TPB5ArrayGsE([`${begin}${_x}${end}`], 1);
                } else {
                  const _bind$3 = item_lines.len - 1 | 0;
                  const _last_line = item_lines.buf[_bind$3];
                  const _x = new _M0TPB9ArrayViewGsE(item_lines.buf, 0, item_lines.len - 1 | 0);
                  const _self = new _M0TPB5ArrayGsE([], 0);
                  _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, begin);
                  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_x.end - _x.start | 0);
                  const _p$5 = _x.end - _x.start | 0;
                  let _tmp$3 = 0;
                  while (true) {
                    const _p$6 = _tmp$3;
                    if (_p$6 < _p$5) {
                      const _p$7 = _x.buf[_x.start + _p$6 | 0];
                      const _p$8 = `${_M0MPC16string6String6repeat(" ", 2)}${_p$7}`;
                      _p$4.buf[_p$6] = _p$8;
                      _tmp$3 = _p$6 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_p$4));
                  _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, `${_M0MPC16string6String6repeat(" ", 2)}${_last_line},`);
                  _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, end);
                  return _self;
                }
              }
            } else {
              const out = new _M0TPB5ArrayGsE([begin], 1);
              _M0FPC15debug21push__indented__items(out, 2, contents);
              _M0MPC15array5Array4pushGRPC16string10StringViewE(out, end);
              return out;
            }
          }
        }
      }
    }
  }
  function _M0FPC15debug10comma__seq(begin, end, contents) {
    const _bind$3 = contents.len;
    const _bind$4 = contents.buf;
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$2;
      const size = _tmp$3;
      if (_ < _bind$3) {
        const c = _bind$4[_];
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = size + c.size | 0;
        continue;
      } else {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(contents.len);
        const _p$2 = contents.len;
        const _p$3 = contents.buf;
        let _tmp$4 = 0;
        while (true) {
          const _p$4 = _tmp$4;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _p$5.lines;
            _p.buf[_p$4] = _p$6;
            _tmp$4 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0TPC15debug7Content(size, _M0FPC15debug17comma__seq__lines(begin, end, _p), false);
      }
    }
  }
  function _M0FPC15debug14print__content(r) {
    return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS1231);
  }
  function _M0FPC15debug14with__resizing(threshold, rendered_children) {
    if (threshold <= 0) {
      return rendered_children;
    } else {
      const compacted = _M0MPC15debug7Content7compact(rendered_children);
      const _p = compacted.lines;
      let _tmp$2;
      let _p$2;
      _L: {
        _L$2: {
          const _p$3 = _p.len;
          const _p$4 = _p.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$5 = _tmp$3;
            if (_p$5 < _p$3) {
              const _p$6 = _p$4[_p$5];
              if (!(_p$6.length <= threshold)) {
                _p$2 = false;
                break _L$2;
              }
              _tmp$3 = _p$5 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = true;
          break _L;
        }
        _tmp$2 = _p$2;
      }
      if (_tmp$2) {
        return compacted;
      } else {
        return rendered_children;
      }
    }
  }
  function _M0MPC15debug4Repr17info__adds__depth(info) {
    let _tmp$2;
    switch (info.$tag) {
      case 12: {
        _tmp$2 = true;
        break;
      }
      case 13: {
        _tmp$2 = true;
        break;
      }
      case 16: {
        _tmp$2 = true;
        break;
      }
      default: {
        _tmp$2 = false;
      }
    }
    return !_tmp$2;
  }
  function _M0MPC15debug4Repr19prune__info_2einnerN2goS1238(replacement, d, node) {
    const children = _M0MPC15debug4Repr8children(node);
    if (d <= 0) {
      if (children.len === 0) {
        return node;
      } else {
        if (!_M0MPC15debug4Repr17info__adds__depth(node)) {
          const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$2 = children.len;
          const _p$3 = children.buf;
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS1238(replacement, d, _p$5);
              _p.buf[_p$4] = _p$6;
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0MPC15debug4Repr14with__children(node, _p);
        } else {
          return replacement;
        }
      }
    } else {
      if (children.len === 0) {
        return node;
      } else {
        const next_depth = _M0MPC15debug4Repr17info__adds__depth(node) ? d - 1 | 0 : d;
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$4 = _tmp$2;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS1238(replacement, next_depth, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$2 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0MPC15debug4Repr14with__children(node, _p);
      }
    }
  }
  function _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth) {
    if (max_depth === undefined) {
      return self;
    } else {
      const _Some = max_depth;
      const _depth = _Some;
      return _M0MPC15debug4Repr19prune__info_2einnerN2goS1238(replacement, 1 > _depth ? 1 : _depth, self);
    }
  }
  function _M0MPC15debug4Repr11prune__info(self, replacement$46$opt, max_depth) {
    let replacement;
    if (replacement$46$opt === undefined) {
      replacement = _M0DTPC15debug4Repr7Omitted__;
    } else {
      const _Some = replacement$46$opt;
      replacement = _Some;
    }
    return _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth);
  }
  function _M0FPC15debug17is__unquoted__key(key) {
    let _cursor_228 = 0;
    const _input_end_230 = key.length;
    let _accept_state_231 = -1;
    let _match_end_232 = -1;
    let _labelled_block_result;
    _L: {
      if (_cursor_228 < _input_end_230) {
        let _labelled_block_result$2;
        _L$2: {
          const _next_char_237 = key.charCodeAt(_cursor_228);
          _cursor_228 = _cursor_228 + 1 | 0;
          if (_next_char_237 < 96) {
            if (_next_char_237 < 95) {
              _labelled_block_result = undefined;
              break _L;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$2;
            }
          } else {
            if (_next_char_237 > 96) {
              if (_next_char_237 < 123) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        while (true) {
          if (_cursor_228 < _input_end_230) {
            let _labelled_block_result$3;
            _L$3: {
              const _next_char_235 = key.charCodeAt(_cursor_228);
              _cursor_228 = _cursor_228 + 1 | 0;
              if (_next_char_235 < 91) {
                if (_next_char_235 < 58) {
                  if (_next_char_235 < 48) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                } else {
                  if (_next_char_235 > 64) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_235 > 94) {
                  if (_next_char_235 < 97) {
                    if (_next_char_235 < 96) {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_235 > 122) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _accept_state_231 = 0;
            _match_end_232 = _cursor_228;
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    const _bind$3 = _accept_state_231;
    if (_bind$3 === 0) {
      return true;
    } else {
      return false;
    }
  }
  function _M0FPC15debug20pretty__print__label(name) {
    return _M0FPC15debug17is__unquoted__key(name) ? name : _M0MPC16string6String14escape_2einner(name, true);
  }
  function _M0MPC15debug4Repr13pretty__print(self, children) {
    switch (self.$tag) {
      case 0: {
        return _M0FPC15debug10comma__seq("(", ")", new _M0TPB5ArrayGRPC15debug13ContentParensE([], 0));
      }
      case 1: {
        const _Integer = self;
        const _s = _Integer._0;
        let _tmp$2;
        if (_s.length >= 1) {
          const _x = _s.charCodeAt(0);
          if (_x === 45) {
            _tmp$2 = 1;
          } else {
            _tmp$2 = 0;
          }
        } else {
          _tmp$2 = 0;
        }
        return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$2, new _M0TPB5ArrayGsE([_s], 1)));
      }
      case 2: {
        const _DoubleLit = self;
        const _x = _DoubleLit._0;
        const needs_parens = 1 / _x < 0;
        return _M0FPC15debug12leaf_2einner(String(_x), needs_parens);
      }
      case 3: {
        const _FloatLit = self;
        const _x$2 = _FloatLit._0;
        const needs_parens$2 = Math.fround(Math.fround(1) / _x$2) < Math.fround(0);
        return _M0FPC15debug12leaf_2einner(_M0IPC15float5FloatPB4Show10to__string(_x$2), needs_parens$2);
      }
      case 4: {
        const _BoolLit = self;
        const _x$3 = _BoolLit._0;
        return _M0FPC15debug12leaf_2einner(_x$3 ? "true" : "false", false);
      }
      case 5: {
        const _CharLit = self;
        const _x$4 = _CharLit._0;
        return _M0FPC15debug12leaf_2einner(_M0MPC14char4Char14escape_2einner(_x$4, true), false);
      }
      case 6: {
        const _StringLit = self;
        const _x$5 = _StringLit._0;
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_M0MPC16string6String14escape_2einner(_x$5, true)));
      }
      case 7: {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug7Content8no__wrap(_p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("(", ")", _p);
      }
      case 10: {
        const _Enum = self;
        const _name = _Enum._0;
        if (children.len === 0) {
          return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_name));
        } else {
          if (_name === "Tuple") {
            const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
            const _p$5 = children.len;
            const _p$6 = children.buf;
            let _tmp$4 = 0;
            while (true) {
              const _p$7 = _tmp$4;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
                _p$4.buf[_p$7] = _p$9;
                _tmp$4 = _p$7 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FPC15debug10comma__seq("(", ")", _p$4);
          } else {
            const _tmp$4 = `${_name}(`;
            const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
            const _p$5 = children.len;
            const _p$6 = children.buf;
            let _tmp$5 = 0;
            while (true) {
              const _p$7 = _tmp$5;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
                _p$4.buf[_p$7] = _p$9;
                _tmp$5 = _p$7 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FPC15debug10comma__seq(_tmp$4, ")", _p$4);
          }
        }
      }
      case 8: {
        const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$5 = children.len;
        const _p$6 = children.buf;
        let _tmp$4 = 0;
        while (true) {
          const _p$7 = _tmp$4;
          if (_p$7 < _p$5) {
            const _p$8 = _p$6[_p$7];
            const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
            _p$4.buf[_p$7] = _p$9;
            _tmp$4 = _p$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("[", "]", _p$4);
      }
      case 9: {
        const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$8 = children.len;
        const _p$9 = children.buf;
        let _tmp$5 = 0;
        while (true) {
          const _p$10 = _tmp$5;
          if (_p$10 < _p$8) {
            const _p$11 = _p$9[_p$10];
            const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
            _p$7.buf[_p$10] = _p$12;
            _tmp$5 = _p$10 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("{", "}", _p$7);
      }
      case 14: {
        const _Opaque = self;
        const _name$2 = _Opaque._0;
        if (children.len === 0) {
          return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", _M0FPC15debug8verbatim(_name$2)));
        } else {
          const _tmp$6 = _M0FPC15debug8verbatim(`${_name$2}:`);
          const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$11 = children.len;
          const _p$12 = children.buf;
          let _tmp$7 = 0;
          while (true) {
            const _p$13 = _tmp$7;
            if (_p$13 < _p$11) {
              const _p$14 = _p$12[_p$13];
              const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
              _p$10.buf[_p$13] = _p$15;
              _tmp$7 = _p$13 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const body = _M0IPC15debug13ContentParensPB3Add3add(_tmp$6, _M0FPC15debug6indent("  ", _M0MPC15debug7Content8no__wrap(_M0FPC15debug10comma__seq("", "", _p$10))));
          return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", body));
        }
      }
      case 15: {
        const _Literal = self;
        const _str = _Literal._0;
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_str));
      }
      case 11: {
        const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$11 = children.len;
        const _p$12 = children.buf;
        let _tmp$6 = 0;
        while (true) {
          const _p$13 = _tmp$6;
          if (_p$13 < _p$11) {
            const _p$14 = _p$12[_p$13];
            const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
            _p$10.buf[_p$13] = _p$15;
            _tmp$6 = _p$13 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("{", "}", _p$10);
      }
      case 16: {
        if (children.len === 2) {
          const _key = children.buf[0];
          const _val = children.buf[1];
          const k = _M0MPC15debug7Content8no__wrap(_key);
          const v = _M0MPC15debug7Content8no__wrap(_val);
          const _bind$3 = v.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const head = `${_M0FPC15debug14print__content(_M0FPC15debug8surround("", ": ", k))}${_first}`;
            const _tmp$7 = (1 + k.size | 0) + v.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, head);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      case 13: {
        const _EnumLabeledArg = self;
        const _name$3 = _EnumLabeledArg._0;
        if (children.len === 1) {
          const _val = children.buf[0];
          const _bind$3 = _val.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const _tmp$7 = 1 + _val.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, `${_name$3}=${_first}`);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      case 12: {
        const _RecordField = self;
        const _name$4 = _RecordField._0;
        if (children.len === 1) {
          const _val = children.buf[0];
          const label = _M0FPC15debug20pretty__print__label(_name$4);
          const v = _M0MPC15debug7Content8no__wrap(_val);
          const _bind$3 = v.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const _tmp$7 = 1 + v.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRPC16string10StringViewE(_self, `${label}: ${_first}`);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      default: {
        return _M0FPC15debug6parens(_M0FPC15debug8verbatim("..."));
      }
    }
  }
  function _M0MPC15debug4Repr12render__repr(self, threshold) {
    const label = _M0MPC15debug4Repr7shallow(self);
    const _p = _M0MPC15debug4Repr8children(self);
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$5 = _tmp$2;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _M0MPC15debug4Repr12render__repr(_p$6, threshold);
        _p$2.buf[_p$5] = _p$7;
        _tmp$2 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const children = _p$2;
    return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(label, children));
  }
  function _M0FPC15debug14render__pruned(r, max_depth) {
    const info = _M0MPC15debug4Repr11prune__info(r, undefined, max_depth);
    return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(info, 70)));
  }
  function _M0FPC15debug15relative__error(x, y) {
    if (x === y) {
      return 0;
    } else {
      const denom = _M0MPC16double6Double3max(Math.abs(x), Math.abs(y));
      return denom === 0 ? Math.abs(x - y) : Math.abs(x - y) / denom;
    }
  }
  function _M0FPC15debug16info__approx__eq(max_relative_error, x, y) {
    switch (x.$tag) {
      case 0: {
        if (y.$tag === 0) {
          return true;
        } else {
          return false;
        }
      }
      case 1: {
        const _Integer = x;
        const _x1 = _Integer._0;
        if (y.$tag === 1) {
          const _Integer$2 = y;
          const _y1 = _Integer$2._0;
          return _x1 === _y1;
        } else {
          return false;
        }
      }
      case 2: {
        const _DoubleLit = x;
        const _x1$2 = _DoubleLit._0;
        if (y.$tag === 2) {
          const _DoubleLit$2 = y;
          const _y1 = _DoubleLit$2._0;
          return _M0FPC15debug15relative__error(_x1$2, _y1) <= max_relative_error;
        } else {
          return false;
        }
      }
      case 3: {
        const _FloatLit = x;
        const _x1$3 = _FloatLit._0;
        if (y.$tag === 3) {
          const _FloatLit$2 = y;
          const _y1 = _FloatLit$2._0;
          return _x1$3 === _y1;
        } else {
          return false;
        }
      }
      case 4: {
        const _BoolLit = x;
        const _x1$4 = _BoolLit._0;
        if (y.$tag === 4) {
          const _BoolLit$2 = y;
          const _y1 = _BoolLit$2._0;
          return _x1$4 === _y1;
        } else {
          return false;
        }
      }
      case 5: {
        const _CharLit = x;
        const _x1$5 = _CharLit._0;
        if (y.$tag === 5) {
          const _CharLit$2 = y;
          const _y1 = _CharLit$2._0;
          return _x1$5 === _y1;
        } else {
          return false;
        }
      }
      case 6: {
        const _StringLit = x;
        const _x1$6 = _StringLit._0;
        if (y.$tag === 6) {
          const _StringLit$2 = y;
          const _y1 = _StringLit$2._0;
          return _x1$6 === _y1;
        } else {
          return false;
        }
      }
      case 7: {
        if (y.$tag === 7) {
          return true;
        } else {
          return false;
        }
      }
      case 8: {
        if (y.$tag === 8) {
          return true;
        } else {
          return false;
        }
      }
      case 9: {
        if (y.$tag === 9) {
          return true;
        } else {
          return false;
        }
      }
      case 10: {
        const _Enum = x;
        const _n1 = _Enum._0;
        if (y.$tag === 10) {
          const _Enum$2 = y;
          const _n2 = _Enum$2._0;
          return _n1 === _n2;
        } else {
          return false;
        }
      }
      case 11: {
        if (y.$tag === 11) {
          return true;
        } else {
          return false;
        }
      }
      case 12: {
        const _RecordField = x;
        const _n1$2 = _RecordField._0;
        if (y.$tag === 12) {
          const _RecordField$2 = y;
          const _n2 = _RecordField$2._0;
          return _n1$2 === _n2;
        } else {
          return false;
        }
      }
      case 13: {
        const _EnumLabeledArg = x;
        const _n1$3 = _EnumLabeledArg._0;
        if (y.$tag === 13) {
          const _EnumLabeledArg$2 = y;
          const _n2 = _EnumLabeledArg$2._0;
          return _n1$3 === _n2;
        } else {
          return false;
        }
      }
      case 14: {
        const _Opaque = x;
        const _n1$4 = _Opaque._0;
        if (y.$tag === 14) {
          const _Opaque$2 = y;
          const _n2 = _Opaque$2._0;
          return _n1$4 === _n2;
        } else {
          return false;
        }
      }
      case 15: {
        const _Literal = x;
        const _x1$7 = _Literal._0;
        if (y.$tag === 15) {
          const _Literal$2 = y;
          const _y1 = _Literal$2._0;
          return _x1$7 === _y1;
        } else {
          return false;
        }
      }
      case 16: {
        if (y.$tag === 16) {
          return true;
        } else {
          return false;
        }
      }
      default: {
        if (y.$tag === 17) {
          return true;
        } else {
          return false;
        }
      }
    }
  }
  function _M0FPC15debug21info__is__unimportant(info) {
    switch (info.$tag) {
      case 16: {
        return true;
      }
      case 7: {
        return true;
      }
      case 8: {
        return true;
      }
      case 9: {
        return true;
      }
      default: {
        return false;
      }
    }
  }
  function _M0FPC15debug16diff__info__withN2goS1387(max_relative_error, left_node, right_node) {
    if (_M0FPC15debug16info__approx__eq(max_relative_error, left_node, right_node)) {
      const xs = _M0MPC15debug4Repr8children(left_node);
      const ys = _M0MPC15debug4Repr8children(right_node);
      const xlen = xs.len;
      const ylen = ys.len;
      const min_len = xlen < ylen ? xlen : ylen;
      const children = new _M0TPB5ArrayGRPC15debug9ReprDeltaE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < min_len) {
          if (i < 0 || i >= xs.len) {
            $panic();
          }
          const _tmp$3 = xs.buf[i];
          if (i < 0 || i >= ys.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRPC16string10StringViewE(children, _M0FPC15debug16diff__info__withN2goS1387(max_relative_error, _tmp$3, ys.buf[i]));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$3 = xs.len;
      const _bind$4 = min_len < 0 ? 0 : min_len > _bind$3 ? _bind$3 : min_len;
      const _bind_buf = xs.buf;
      const _bind$5 = _bind$3 - _bind$4 | 0;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$5) {
          const t = _bind_buf[_bind$4 + _ | 0];
          _M0MPC15array5Array4pushGRPC16string10StringViewE(children, new _M0DTPC15debug9ReprDelta6Extra1(t));
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = ys.len;
      const _bind$7 = min_len < 0 ? 0 : min_len > _bind$6 ? _bind$6 : min_len;
      const _bind_buf$2 = ys.buf;
      const _bind$8 = _bind$6 - _bind$7 | 0;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$8) {
          const t = _bind_buf$2[_bind$7 + _ | 0];
          _M0MPC15array5Array4pushGRPC16string10StringViewE(children, new _M0DTPC15debug9ReprDelta6Extra2(t));
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$5;
      if (_M0FPC15debug21info__is__unimportant(left_node)) {
        let _tmp$6;
        if (!(children.len === 0)) {
          let _tmp$7;
          let _p;
          _L: {
            _L$2: {
              const _p$2 = children.len;
              const _p$3 = children.buf;
              let _tmp$8 = 0;
              while (true) {
                const _p$4 = _tmp$8;
                if (_p$4 < _p$2) {
                  const _p$5 = _p$3[_p$4];
                  let _tmp$9;
                  if (_p$5.$tag === 0) {
                    _tmp$9 = true;
                  } else {
                    _tmp$9 = false;
                  }
                  if (!!_tmp$9) {
                    _p = false;
                    break _L$2;
                  }
                  _tmp$8 = _p$4 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$7 = true;
              break _L;
            }
            _tmp$7 = _p;
          }
          _tmp$6 = _tmp$7;
        } else {
          _tmp$6 = false;
        }
        _tmp$5 = _tmp$6;
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        return new _M0DTPC15debug9ReprDelta9Different(left_node, right_node);
      } else {
        return new _M0DTPC15debug9ReprDelta4Same(_M0MPC15debug4Repr7shallow(left_node), children);
      }
    } else {
      return new _M0DTPC15debug9ReprDelta9Different(left_node, right_node);
    }
  }
  function _M0FPC15debug16diff__info__with(left, right, max_relative_error) {
    return _M0FPC15debug16diff__info__withN2goS1387(max_relative_error, left, right);
  }
  function _M0FPC15debug18diff__repr_2einner(x, y, max_relative_error) {
    return _M0FPC15debug16diff__info__with(x, y, max_relative_error);
  }
  function _M0FPC15debug10diff__repr(x, y, max_relative_error$46$opt) {
    let max_relative_error;
    if (max_relative_error$46$opt.$tag === 1) {
      const _Some = max_relative_error$46$opt;
      max_relative_error = _Some._0;
    } else {
      max_relative_error = 1e-12;
    }
    return _M0FPC15debug18diff__repr_2einner(x, y, max_relative_error);
  }
  function _M0FPC15debug11mark__added(use_ansi, x) {
    return use_ansi ? _M0FPC15debug8surround("\u001b[32m+", "\u001b[0m", x) : _M0FPC15debug8surround("+", "", x);
  }
  function _M0FPC15debug13mark__removed(use_ansi, x) {
    return use_ansi ? _M0FPC15debug8surround("\u001b[31m-", "\u001b[0m", x) : _M0FPC15debug8surround("-", "", x);
  }
  function _M0FPC15debug13render__delta(threshold, use_ansi, delta) {
    switch (delta.$tag) {
      case 0: {
        const _Same = delta;
        const _label = _Same._0;
        const _children_delta = _Same._1;
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_children_delta.len);
        const _p$2 = _children_delta.len;
        const _p$3 = _children_delta.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$4 = _tmp$2;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0FPC15debug13render__delta(threshold, use_ansi, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$2 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const children = _p;
        return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(_label, children));
      }
      case 1: {
        const _Different = delta;
        const _left = _Different._0;
        const _right = _Different._1;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0IPC15debug13ContentParensPB3Add3add(_M0FPC15debug13mark__removed(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_left, threshold))), _M0FPC15debug11mark__added(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_right, threshold))))));
      }
      case 2: {
        const _Extra1 = delta;
        const _x = _Extra1._0;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0FPC15debug13mark__removed(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_x, threshold)))));
      }
      default: {
        const _Extra2 = delta;
        const _x$2 = _Extra2._0;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0FPC15debug11mark__added(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_x$2, threshold)))));
      }
    }
  }
  function _M0FPC15debug28pretty__print__delta_2einner(d, compact_threshold, use_ansi) {
    return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0FPC15debug13render__delta(compact_threshold, use_ansi, d)));
  }
  function _M0FPC15debug20pretty__print__delta(d, compact_threshold$46$opt, use_ansi$46$opt) {
    let compact_threshold;
    if (compact_threshold$46$opt === undefined) {
      compact_threshold = 70;
    } else {
      const _Some = compact_threshold$46$opt;
      compact_threshold = _Some;
    }
    const use_ansi = use_ansi$46$opt === -1 ? true : use_ansi$46$opt;
    return _M0FPC15debug28pretty__print__delta_2einner(d, compact_threshold, use_ansi);
  }
  function _M0IPC13int3IntPC15debug5Debug8to__repr(self) {
    const _p = _M0MPC13int3Int18to__string_2einner(self, 10);
    return new _M0DTPC15debug4Repr7Integer(_p);
  }
  function _M0IPC16string6StringPC15debug5Debug8to__repr(self) {
    return new _M0DTPC15debug4Repr9StringLit(self);
  }
  function _M0IPC15array5ArrayPC15debug5Debug8to__reprGsE(self) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(self.len);
    const _p$2 = self.len;
    const _p$3 = self.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _M0MPC15debug4Repr4ReprGsE(_p$5);
        _p.buf[_p$4] = _p$6;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$4 = _p;
    return new _M0DTPC15debug4Repr5Array(_p$4);
  }
  function _M0FPC15debug10assert__eqGsE(a, b, msg, loc) {
    if (!(a === b)) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGsE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGsE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS1458GsE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0FPC15debug10assert__eqGiE(a, b, msg, loc) {
    if (a !== b) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGiE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGiE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS1469GiE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0FPC15debug10assert__eqGRPB5ArrayGsEE(a, b, msg, loc) {
    if (_M0IP016_24default__implPB2Eq10not__equalGRPB5ArrayGsEE(a, b)) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGRPB5ArrayGsEE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGRPB5ArrayGsEE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS1480GRPB5ArrayGsEE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    if (self.len !== 0) {
      const _buf = self.buf;
      const _head = self.head;
      const _len = self.len;
      const cap = _buf.length;
      const head_len = cap - _head | 0;
      if (head_len >= _len) {
        const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
        const _bind$3 = [];
        return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
      } else {
        return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
      }
    } else {
      const _bind$3 = [];
      const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
      const _bind$4 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
    }
  }
  function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
    if (self.len !== 0) {
      const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
      const _front = _bind$3._0;
      const _back = _bind$3._1;
      const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPC16string10StringViewE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
      _M0MPB18UninitializedArray12unsafe__blitGRPC16string10StringViewE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
      return dst;
    } else {
      return new Array(allocate_len);
    }
  }
  function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
    const len = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = len;
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
    }
    const buf = new Array(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const x = arr.buf[arr.start + i | 0];
        if (i >>> 0 < buf.length) {
          buf[i] = x;
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
  }
  function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    const _p = self.buf;
    const old_cap = _p.length;
    const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
    const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
    self.head = 0;
    self.buf = new_buf;
  }
  function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
    const _tmp$2 = self.len;
    const _p = self.buf;
    if (_tmp$2 === _p.length) {
      _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    }
    const _p$2 = self.buf;
    const cap = _p$2.length;
    const _p$3 = self.head + self.len | 0;
    const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
    const _tmp$3 = self.buf;
    if (write_idx >>> 0 < _tmp$3.length) {
      _tmp$3[write_idx] = value;
    } else {
      $oob();
    }
    self.len = self.len + 1 | 0;
  }
  function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    if (self.len > 0) {
      const _tmp$2 = self.buf;
      const _tmp$3 = self.head;
      const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
      const _p = self.head + 1 | 0;
      const _p$2 = self.buf;
      const _p$3 = _p$2.length;
      self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
      self.len = self.len - 1 | 0;
      return value;
    } else {
      return undefined;
    }
  }
  function _M0FPC13set21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPC13set21capacity__for__length(length) {
    if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Set capacity overflow");
    }
  }
  function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
    let idx;
    let psl;
    _L: {
      let _tmp$2 = 0;
      let _tmp$3 = hash & self.capacity_mask;
      while (true) {
        const psl$2 = _tmp$2;
        const idx$2 = _tmp$3;
        const _bind$3 = self.entries[idx$2];
        if (_bind$3 === undefined) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          idx = idx$2;
          psl = psl$2;
          break _L;
        } else {
          const _Some = _bind$3;
          const _curr_entry = _Some;
          let _tmp$4;
          if (_curr_entry.hash === hash) {
            const _p = _curr_entry.key;
            _tmp$4 = _p.coro_id === key.coro_id;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            return undefined;
          }
          if (psl$2 > _curr_entry.psl) {
            if (self.size >= self.grow_at) {
              _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
            idx = idx$2;
            psl = psl$2;
            break _L;
          }
          _tmp$2 = psl$2 + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
    const _bind$3 = self.tail;
    const _bind$4 = undefined;
    const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
    _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
  }
  function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
    let idx;
    let psl;
    _L: {
      let _tmp$2 = 0;
      let _tmp$3 = hash & self.capacity_mask;
      while (true) {
        const psl$2 = _tmp$2;
        const idx$2 = _tmp$3;
        const _bind$3 = self.entries[idx$2];
        if (_bind$3 === undefined) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          idx = idx$2;
          psl = psl$2;
          break _L;
        } else {
          const _Some = _bind$3;
          const _curr_entry = _Some;
          let _tmp$4;
          if (_curr_entry.hash === hash) {
            const _p = _curr_entry.key;
            _tmp$4 = _p.coro_id === key.coro_id;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            return undefined;
          }
          if (psl$2 > _curr_entry.psl) {
            if (self.size >= self.grow_at) {
              _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
            idx = idx$2;
            psl = psl$2;
            break _L;
          }
          _tmp$2 = psl$2 + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
    const _bind$3 = self.tail;
    const _bind$4 = undefined;
    const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
    _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
  }
  function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
    _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
  }
  function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
    _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
  }
  function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
    const _bind$3 = entry.prev;
    if (_bind$3 === -1) {
      self.head = entry.next;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry.next;
    }
    const _bind$4 = entry.next;
    if (_bind$4 === undefined) {
      self.tail = entry.prev;
      return;
    } else {
      const _Some = _bind$4;
      const _next = _Some;
      _next.prev = entry.prev;
      return;
    }
  }
  function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
    let _tmp$2 = idx;
    while (true) {
      const cur = _tmp$2;
      const next = cur + 1 & self.capacity_mask;
      _L: {
        const _bind$3 = self.entries[next];
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.psl;
          if (_x$2 === 0) {
            break _L;
          } else {
            _x.psl = _x.psl - 1 | 0;
            _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        let _tmp$4;
        if (_entry.hash === hash) {
          const _p = _entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
          _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGsE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _key = _x.key;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return _key;
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
    _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
  }
  function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_p === undefined) {
      return $panic();
    } else {
      const _p$2 = _p;
      return _p$2;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
    return !(_p.len === 0);
  }
  function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
    const n = _p.len;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < n) {
        const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
        if (_bind$3 === undefined) {
          return;
        } else {
          const _Some = _bind$3;
          const _coro = _Some;
          _coro.ready = false;
          const _bind$4 = _coro.state;
          if (_bind$4.$tag === 4) {
            const _Suspend = _bind$4;
            const _cont = _Suspend._0;
            _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
            const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
            _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
            if (_coro.cancelled && !_coro.shielded) {
              _cont(1);
            } else {
              _cont(0);
            }
            _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
    _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
  }
  function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
    if (!self.ready) {
      const _bind$3 = self.state;
      if (_bind$3.$tag === 4) {
        self.ready = true;
        _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
    self.cancelled = true;
    if (!self.shielded) {
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
      return;
    } else {
      return;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_bind$3 === undefined) {
      return $panic();
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.cancelled && !_coro.shielded) {
        return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS1736;
      }
      const _bind$4 = _coro.state;
      if (_bind$4.$tag === 3) {
        _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
      } else {
        $panic();
      }
      return undefined;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1742(_state) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    if (_cont_param === 0) {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
    } else {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1742(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    });
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
    } else {
      const _Some = _bind$3;
      const _payload = _Some;
      return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1742(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1756(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const coro = _State_0._1;
          const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
          while (true) {
            const _bind$3 = _M0MPB4Iter4nextGsE(_it);
            if (_bind$3 === undefined) {
              break;
            } else {
              const _Some = _bind$3;
              const _coro = _Some;
              _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
              continue;
            }
          }
          return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
        }
        case 1: {
          const _$42$try$47$98 = _state$2;
          const coro$2 = _$42$try$47$98._1;
          const _try_err = _$42$try$47$98._0;
          coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
          continue _L;
        }
        case 2: {
          const _State_2 = _state$2;
          const coro$3 = _State_2._1;
          const _bind$3 = coro$3.state;
          if (_bind$3.$tag === 3) {
            coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
            _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          } else {
            _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          }
        }
        default: {
          const _$42$cancellation_handler$47$101 = _state$2;
          const coro$4 = _$42$cancellation_handler$47$101._1;
          const _err = _$42$cancellation_handler$47$101._0;
          if (_err.$tag === 2) {
            coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
            _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
            continue _L;
          } else {
            _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
    _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
    const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
    const _bind$4 = [];
    const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
    const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
    const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
    const run = (_discard_) => {
      let _err;
      _L: {
        _L$2: {
          const _bind$7 = f((_cont_param) => {
            const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1756(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          }, (_cont_param) => {
            const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1756(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          });
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L$2;
          }
          if (_bind$8 === -1) {
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1756(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
          }
          break _L;
        }
        _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1756(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
      }
    };
    coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
    _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
    _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
    return coro;
  }
  function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$cancellation_handler$47$167 = _state$2;
          const _err = _$42$cancellation_handler$47$167._0;
          if (_err.$tag === 2) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
          }
        }
        case 1: {
          const _$42$defer_try$47$162 = _state$2;
          const _defer = _$42$defer_try$47$162._1;
          const _err$2 = _$42$defer_try$47$162._0;
          _defer();
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
          continue _L;
        }
        default: {
          const _State_2 = _state$2;
          const _defer$2 = _State_2._1;
          const _cont_param = _State_2._0;
          _defer$2();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
        }
      }
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.shielded) {
        let _err;
        _L: {
          const _bind$4 = f(_cont, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$5 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
          }
        }
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
      } else {
        _coro.shielded = true;
        const _defer = () => {
          _coro.shielded = false;
        };
        let _err;
        _L: {
          const _bind$4 = f((_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$5 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
          }
        }
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1796GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
      }
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1838GuE(_state) {
    if (_state.$tag === 0) {
      const _$42$cancellation_handler$47$176 = _state;
      const _err = _$42$cancellation_handler$47$176._0;
      if (_err.$tag === 2) {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGOuE4Some(-1));
      } else {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE3Err(_err);
      }
    } else {
      const _State_1 = _state;
      const _cont_param = _State_1._0;
      return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGOuE4Some(_cont_param));
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGuE(f, _cont, _err_cont) {
    let _err;
    _L: {
      const _bind$3 = f((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1838GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1838GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGOOuRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGOuE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1838GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_payload));
      }
    }
    return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1838GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_err));
  }
  function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
    if (!(_p.size === 0)) {
      _M0FP411moonbitlang5async8internal9coroutine10reschedule();
      if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
        _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$94 = _state$2;
          const _defer = _$42$defer_try$47$94._1;
          const _err = _$42$defer_try$47$94._0;
          _defer();
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._2;
          const waiter = _State_1._1;
          const _bind$3 = waiter.err;
          let _defer_result;
          if (_bind$3 === undefined) {
            _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
          } else {
            const _Some = _bind$3;
            const _err$2 = _Some;
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
            continue _L;
          }
          _defer$2();
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
        }
        default: {
          const _$42$defer_try$47$95 = _state$2;
          const _defer$3 = _$42$defer_try$47$95._2;
          const controller = _$42$defer_try$47$95._1;
          const _err$2 = _$42$defer_try$47$95._0;
          _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
          continue _L;
        }
      }
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
    const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
    const resolve = (value) => {
      waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
        _M0FP411moonbitlang5async8internal11event__loop10reschedule();
        return;
      }
    };
    const reject = (err) => {
      waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
        _M0FP411moonbitlang5async8internal11event__loop10reschedule();
        return;
      }
    };
    _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
    const _defer = () => {
      waiter.coro = undefined;
    };
    if (abort_controller.$tag === 1) {
      const _Some = abort_controller;
      const _controller = _Some._0;
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some$2 = _tmp$3;
              const _payload = _Some$2._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some$2 = _tmp$3;
              const _payload = _Some$2._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some$2 = _bind$4;
          const _payload = _Some$2;
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
    } else {
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some = _tmp$3;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some = _tmp$3;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1861GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1927GuE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$148 = _state$2;
          const _defer = _$42$defer_try$47$148._1;
          const _err = _$42$defer_try$47$148._0;
          _defer();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._1;
          const _cont_param = _State_1._0;
          _defer$2();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
        }
        case 2: {
          const _$42$try$47$153 = _state$2;
          const _defer$3 = _$42$try$47$153._2;
          const reject = _$42$try$47$153._1;
          const _try_err = _$42$try$47$153._0;
          if (_try_err.$tag === 2) {
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE19_2adefer__try_2f148(_try_err, _defer$3);
            continue _L;
          } else {
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
            continue _L;
          }
        }
        default: {
          const _State_3 = _state$2;
          const _defer$4 = _State_3._3;
          const reject$2 = _State_3._2;
          const resolve = _State_3._1;
          const _cont_param$2 = _State_3._0;
          if (_cont_param$2 === -1) {
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
            continue _L;
          } else {
            const _Some = _cont_param$2;
            const _ret = _Some;
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__1(resolve(_ret), _defer$4);
            continue _L;
          }
        }
      }
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGuE(f, abort_signal) {
    const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
      _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
        const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
        const abort_handler = () => {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
        }
        const _defer = () => {
          if (abort_signal.$tag === 1) {
            const _Some = abort_signal;
            const _signal = _Some._0;
            _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
            return;
          } else {
            return;
          }
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
          }
        }
        let _err;
        _L: {
          const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGuE(f, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1927GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3(_cont_param, resolve, reject, _defer));
              let _bind$5;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _bind$5 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$5 === -1) {
                return;
              } else {
                const _Some = _bind$5;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1927GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153(_cont_param, reject, _defer));
              let _bind$5;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _bind$5 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$5 === -1) {
                return;
              } else {
                const _Some = _bind$5;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _tmp$2;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$2 = _ok._0;
          } else {
            const _err$2 = _bind$3;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1927GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3(_payload, resolve, reject, _defer));
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1927GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153(_err, reject, _defer));
      }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
    });
    _M0FP411moonbitlang5async8internal11event__loop10reschedule();
    return promise;
  }
  function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
    const _JsError = self;
    const _value = _JsError._0;
    logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
  }
  function _M0FP319moonbit_2dcommunity7rabbita2js15require_2einner(path, keys) {
    const _p = _M0FP319moonbit_2dcommunity7rabbita2js12require__ffi(path);
    const _p$2 = keys.len;
    const _p$3 = keys.buf;
    let _tmp$2 = 0;
    let _tmp$3 = _p;
    while (true) {
      const _p$4 = _tmp$2;
      const _p$5 = _tmp$3;
      if (_p$4 < _p$2) {
        const _p$6 = _p$3[_p$4];
        _tmp$2 = _p$4 + 1 | 0;
        _tmp$3 = _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(_p$5, _p$6);
        continue;
      } else {
        return _p$5;
      }
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita2js7require(path, keys$46$opt) {
    let keys;
    if (keys$46$opt === undefined) {
      keys = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = keys$46$opt;
      keys = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita2js15require_2einner(path, keys);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom4prop(obj, name) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, name);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom4call(obj, name, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, name, args);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6absent(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(value) || _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(value);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom4text(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) ? value : "";
  }
  function _M0FP36vectie18moongate_2dbrowser3dom4each(list, f) {
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(list, "length");
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < n) {
        f(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(list, i));
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser3dom3obj() {
    return _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6global(name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost3env(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("process"), "env"), key));
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost4read(path) {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:fs", undefined);
    const _p = "utf8";
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "readFileSync", [path, _p]));
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost4root() {
    const root = _M0FP36vectie18moongate_2dbrowser8testhost3env("MOONGATE_TEST_ROOT");
    const path = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:path", undefined);
    const _p = "";
    if (!(root === _p)) {
      return root;
    } else {
      const script = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("process"), "argv"), 1);
      const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom4call(path, "dirname", [script]);
      const _p$2 = "..";
      return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(path, "resolve", [_tmp$2, _p$2]));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost5asset(name) {
    return !_M0MPC16string6String8contains(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2072) && (!_M0MPC16string6String8contains(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2073) && _M0MPC16string6String11has__suffix(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2074)) ? _M0FP36vectie18moongate_2dbrowser8testhost4read(`${_M0FP36vectie18moongate_2dbrowser8testhost4root()}/public/assets/${name}`) : $panic("Invalid script name");
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(value, pretty) {
    return pretty ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [value, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), 2])) : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost5parse(source) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "parse", [source]);
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost8resolved(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost4wait(value, _cont, _err_cont) {
    const promise = value;
    return _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, _cont, _err_cont);
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner(name, run, skip) {
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(options, "skip", skip);
    const test_case = () => _M0MP311moonbitlang5async9js__async7Promise11from__asyncGuE(run, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:test", undefined), "test", [name, options, test_case]);
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost6script(context, name, served) {
    const compiled = _M0FP36vectie18moongate_2dbrowser8testhost5asset(name);
    if (_M0MPC16string6String11has__prefix(compiled, _M0FP36vectie18moongate_2dbrowser8testhost6scriptN6recordS2089)) {
      let code;
      if (served.$tag === 1) {
        const _Some = served;
        const _files = _Some._0;
        code = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_files, name)) === compiled ? compiled : $panic("Served script differs from the build");
      } else {
        code = compiled;
      }
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:vm", undefined), "runInContext", [code, context]);
      return;
    } else {
      $panic("Expected generated MoonBit asset");
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost4node() {
    const item = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const events = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(item, "events", events);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "value", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "textContent", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(item, "disabled", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "innerHTML", "");
    const children = [];
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "children", children);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "replaceChildren", () => {
      const empty = [];
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "children", empty);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "appendChild", (child) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "children"), "push", [child]);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "addEventListener", (name, listener) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(events, name, listener);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "remove", () => {
    });
    return item;
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test3get(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, key));
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5clone(value) {
    return _M0FP36vectie18moongate_2dbrowser8testhost5parse(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(value, false));
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7fixture(id) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"app\":{\"id\":\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
    const _p$2 = "\",\"label\":\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
    const _p$3 = "\"},\"binding\":{\"installed\":true,\"bound\":true,\"bindingMode\":\"single\",\"bindingState\":\"bound\",\"currentProviderId\":\"old\"},\"providers\":[{\"id\":\"new\",\"enabled\":true,\"baseUrl\":\"https://fixture.invalid\",\"apiKey\":\"SECRET\",\"modelMapping\":{\"defaultModel\":\"test\"}}]}";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return _M0FP36vectie18moongate_2dbrowser8testhost5parse(_string_builder.val);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7harness() {
    const ctx = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:vm", undefined), "createContext", [_M0FP36vectie18moongate_2dbrowser3dom3obj()]);
    const elements = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const panel = _M0FP36vectie18moongate_2dbrowser8testhost4node();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(elements, "binding-change-plan", panel);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(elements, "binding-rows", _M0FP36vectie18moongate_2dbrowser8testhost4node());
    const doc = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "createElement", _M0FP36vectie18moongate_2dbrowser8testhost4node);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "querySelector", () => _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "document", doc);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "$", (id) => _M0FP36vectie18moongate_2dbrowser3dom4prop(elements, id));
    let _bind_buf = ["content", "uiLabel", "escapeHtml", "billingLabel"];
    let _bind_len = 4;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, key, _M0FP36vectie18moongate_2dbrowser3dom6global("String"));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "routeTime", () => "noon");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "endpoints", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"appBinding\":\"/bindings\"}"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "refresh", () => _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser3dom3obj()));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "invalidateSharedReads", () => {
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "showError", (err) => {
      $panic(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(err, false));
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "readinessState", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"healthOk\":true,\"proxyRunning\":true}"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "savedProviderTestResult", () => _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    _M0FP36vectie18moongate_2dbrowser8testhost6script(ctx, "moongate-setup.js", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    _M0FP36vectie18moongate_2dbrowser8testhost6script(ctx, "moongate-connections.js", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    const rows = [_M0FP36vectie18moongate_2dbrowser13binding__test7fixture("a"), _M0FP36vectie18moongate_2dbrowser13binding__test7fixture("b")];
    const _bind$5 = rows;
    const _bind$6 = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    const h = new _M0TP36vectie18moongate_2dbrowser13binding__test7Harness(ctx, _bind$5, panel, elements, _bind$6);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "bindingRows", rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "selectedBindingProvider", () => "new");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "loadBindingRow", (app) => {
      const _p = _M0FP36vectie18moongate_2dbrowser13binding__test3get(app, "id");
      return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser13binding__test5clone(_p === "a" ? (0 >>> 0 < rows.length ? rows[0] : $oob()) : 1 >>> 0 < rows.length ? rows[1] : $oob()));
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(ctx, "postJson", (_discard_, payload) => {
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$6, payload);
      const _p = _M0FP36vectie18moongate_2dbrowser13binding__test3get(payload, "appType");
      const b = _M0FP36vectie18moongate_2dbrowser3dom4prop(_p === "a" ? (0 >>> 0 < rows.length ? rows[0] : $oob()) : 1 >>> 0 < rows.length ? rows[1] : $oob(), "binding");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(b, "currentProviderId", _M0FP36vectie18moongate_2dbrowser3dom4prop(payload, "providerId"));
      return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser3dom3obj());
    });
    return h;
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test4size(data) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(data, "length");
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(self, name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, name, []);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5applyN16_2aasync__driverS2136(_state) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(self, _cont, _err_cont) {
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(self, "applyBindingPlan"), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5applyN16_2aasync__driverS2136(new _M0DTP36vectie18moongate_2dbrowser13binding__test67_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3aapplyL5StateS2218State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5applyN16_2aasync__driverS2136(new _M0DTP36vectie18moongate_2dbrowser13binding__test67_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3aapplyL5StateS2218State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(self.ctx, "bindingPlan");
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(self, id) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, "stageBindingChange", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test2at(data, i) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, i);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(self, i) {
    return _M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(self), i), "status");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN16_2aasync__driverS2157(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const h = _State_0._1;
        const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 2, undefined, "binding_test/plan.mbt:14:3-14:34@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const h = _State_1._1;
        const _p = h.writes;
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_p.len);
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$5 = _tmp$3;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = _M0FP36vectie18moongate_2dbrowser13binding__test3get(_p$6, "appType");
            _p$2.buf[_p$5] = _p$7;
            _tmp$3 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$3 = _M0FPC15debug10assert__eqGRPB5ArrayGsEE(_p$2, new _M0TPB5ArrayGsE(["a", "b"], 2), undefined, "binding_test/plan.mbt:10:3-10:62@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "applied", undefined, "binding_test/plan.mbt:11:3-11:34@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 1), "applied", undefined, "binding_test/plan.mbt:12:3-12:37@vectie/moongate-browser");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN16_2aasync__driverS2157(new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__0(_cont_param, h));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$8 === -1) {
              return;
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          return _bind$6;
        }
        if (_bind$7 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__0(_payload, h);
          continue;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7ordered(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "b");
    const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:6:3-6:34@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h)), 2, undefined, "binding_test/plan.mbt:7:3-7:31@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h), false), _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN6recordS2158), undefined, "binding_test/plan.mbt:8:3-8:50@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN16_2aasync__driverS2157(new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__1(_cont_param, h, _cont, _err_cont));
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$8 === -1) {
          return;
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$7;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _bind$7 = _ok._0;
    } else {
      return _bind$6;
    }
    if (_bind$7 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$7;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test7orderedN16_2aasync__driverS2157(new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eorderedL5StateS2358State__1(_payload, h, _cont, _err_cont));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7discard(self) {
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(self, "discardBindingPlan");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test14replace__draft() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    const _bind$3 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h)), 1, undefined, "binding_test/plan.mbt:22:3-22:31@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7discard(h);
    const _bind$4 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h)), 0, undefined, "binding_test/plan.mbt:24:3-24:31@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:25:3-25:34@vectie/moongate-browser");
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, i) {
    return _M0FP36vectie18moongate_2dbrowser13binding__test2at(self.rows, i);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0), "providers");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5driftN16_2aasync__driverS2191(_state) {
    const _State_0 = _state;
    const h = _State_0._1;
    const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:36:3-36:34@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "stale", undefined, "binding_test/plan.mbt:37:3-37:32@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5drift(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), 0), "modelMapping"), "defaultModel", "changed");
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test5driftN16_2aasync__driverS2191(new _M0DTP36vectie18moongate_2dbrowser13binding__test54_24vectie_2fmoongate_2dbrowser_2fbinding__test_2edriftL5StateS2628State__0(_cont_param, h));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test5driftN16_2aasync__driverS2191(new _M0DTP36vectie18moongate_2dbrowser13binding__test54_24vectie_2fmoongate_2dbrowser_2fbinding__test_2edriftL5StateS2628State__0(_payload, h));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0), "binding");
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21reject__stage_2einner(self, id, reason) {
    const action = () => {
      _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(self, id);
    };
    const pattern = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), [reason]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:assert/strict", undefined), "throws", [action, pattern]);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7invalid() {
    let _bind_buf = ["manual", "missing", "disabled", "duplicate", "warning", "built-in"];
    let _bind_len = 6;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const cause = _bind$4[_];
        const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
        const p = _M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), 0);
        switch (cause) {
          case "manual": {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "bindingMode", "manual");
            break;
          }
          case "missing": {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "installed", false);
            break;
          }
          case "disabled": {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(p, "enabled", false);
            break;
          }
          case "duplicate": {
            _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), "push", [_M0FP36vectie18moongate_2dbrowser13binding__test5clone(p)]);
            break;
          }
          case "built-in": {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(p, "builtIn", true);
            break;
          }
          default: {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "warning", true);
          }
        }
        _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21reject__stage_2einner(h, "a", "unavailable");
        const _bind$5 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h)), 0, undefined, "binding_test/plan.mbt:57:5-57:33@vectie/moongate-browser");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21lose__acknowledgement(self) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(self.ctx, "postJson", (_discard_, payload) => {
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.writes, payload);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(self), "currentProviderId", "new");
      const error = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Error"), ["lost acknowledgement"]);
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [error]);
    });
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcileN16_2aasync__driverS2224(_state) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcile(self, _cont, _err_cont) {
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(self, "reconcileBindingPlan"), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcileN16_2aasync__driverS2224(new _M0DTP36vectie18moongate_2dbrowser13binding__test71_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3areconcileL5StateS2778State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcileN16_2aasync__driverS2224(new _M0DTP36vectie18moongate_2dbrowser13binding__test71_40vectie_2fmoongate_2dbrowser_2fbinding__test_2eHarness_3a_3areconcileL5StateS2778State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test4lostN16_2aasync__driverS2238(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "applied", undefined, "binding_test/plan.mbt:76:3-76:34@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FPC15debug10assert__eqGiE(h.writes.len, 1, undefined, "binding_test/plan.mbt:77:3-77:34@vectie/moongate-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._3;
          const _cont = _State_1._2;
          const h$2 = _State_1._1;
          const _bind$5 = _M0FPC15debug10assert__eqGiE(h$2.writes.len, 1, undefined, "binding_test/plan.mbt:71:3-71:34@vectie/moongate-browser");
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7discard(h$2);
          const _bind$6 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h$2)), 1, undefined, "binding_test/plan.mbt:73:3-73:31@vectie/moongate-browser");
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21reject__stage_2einner(h$2, "a", "Reconcile");
          const _bind$7 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcile(h$2, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moongate_2dbrowser13binding__test4lostN16_2aasync__driverS2238(new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__0(_cont_param, h$2));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$9 === -1) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            return _bind$7;
          }
          if (_bind$8 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__0(_payload, h$2);
            continue _L;
          }
        }
        default: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._3;
          const _cont$2 = _State_2._2;
          const h$3 = _State_2._1;
          const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h$3, 0), "uncertain", undefined, "binding_test/plan.mbt:68:3-68:36@vectie/moongate-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h$3, 1), "staged", undefined, "binding_test/plan.mbt:69:3-69:36@vectie/moongate-browser");
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP36vectie18moongate_2dbrowser13binding__test4lostN16_2aasync__driverS2238(new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__1(_cont_param, h$3, _cont$2, _err_cont$2));
              let _bind$13;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _bind$13 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$13 === -1) {
                return;
              } else {
                const _Some = _bind$13;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            return _bind$11;
          }
          if (_bind$12 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__1(_payload, h$3, _cont$2, _err_cont$2);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test4lost(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "b");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21lose__acknowledgement(h);
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test4lostN16_2aasync__driverS2238(new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__2(_cont_param, h, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test4lostN16_2aasync__driverS2238(new _M0DTP36vectie18moongate_2dbrowser13binding__test53_24vectie_2fmoongate_2dbrowser_2fbinding__test_2elostL5StateS2918State__2(_payload, h, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9no__writeN16_2aasync__driverS2276(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const h = _State_0._1;
        const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "stale", undefined, "binding_test/plan.mbt:91:3-91:32@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FPC15debug10assert__eqGiE(h.writes.len, 1, undefined, "binding_test/plan.mbt:92:3-92:34@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const h = _State_1._1;
        const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "uncertain", undefined, "binding_test/plan.mbt:89:3-89:36@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcile(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP36vectie18moongate_2dbrowser13binding__test9no__writeN16_2aasync__driverS2276(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__0(_cont_param, h));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some = _bind$6;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          return _bind$4;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__0(_payload, h);
          continue;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9no__write(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(h.ctx, "postJson", (_discard_, payload) => {
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(h.writes, payload);
      return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser3dom3obj());
    });
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test9no__writeN16_2aasync__driverS2276(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__1(_cont_param, h, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test9no__writeN16_2aasync__driverS2276(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eno__writeL5StateS3308State__1(_payload, h, _cont, _err_cont));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__buttonN8selectedS2305(el) {
    return _M0FP36vectie18moongate_2dbrowser13binding__test3get(el, "textContent") === "Apply staged changes";
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__button(self) {
    const items = _M0FP36vectie18moongate_2dbrowser3dom4prop(self.panel, "children");
    return _M0FP36vectie18moongate_2dbrowser3dom4call(items, "findLast", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__buttonN8selectedS2305]);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test10unreadableN16_2aasync__driverS2309(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const h = _State_0._1;
        const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "uncertain", undefined, "binding_test/plan.mbt:103:3-103:36@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__button(h), "disabled"), undefined, "binding_test/plan.mbt:104:3-104:57@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const h = _State_1._1;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "warning", true);
        const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness9reconcile(h, (_cont_param) => {
          let _err;
          _L: {
            const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test10unreadableN16_2aasync__driverS2309(new _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__0(_cont_param, h));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__0(_payload, h);
          continue;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test10unreadable(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21lose__acknowledgement(h);
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test10unreadableN16_2aasync__driverS2309(new _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__1(_cont_param, h, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test10unreadableN16_2aasync__driverS2309(new _M0DTP36vectie18moongate_2dbrowser13binding__test59_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eunreadableL5StateS3578State__1(_payload, h, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7rejectsN16_2aasync__driverS2336(_state) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7rejects(promise, reason, _cont, _err_cont) {
    const pattern = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), [reason]);
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:assert/strict", undefined), "rejects", [promise, pattern]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test7rejectsN16_2aasync__driverS2336(new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2erejectsL5StateS3848State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP36vectie18moongate_2dbrowser13binding__test7rejectsN16_2aasync__driverS2336(new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2erejectsL5StateS3848State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9duplicateN16_2aasync__driverS2352(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:125:3-125:34@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._5;
          const _cont = _State_1._4;
          const pending = _State_1._3;
          const release = _State_1._2;
          const h$2 = _State_1._1;
          const failed = _M0FP36vectie18moongate_2dbrowser13binding__test7fixture("a");
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(failed, "warning", true);
          _M0FP36vectie18moongate_2dbrowser3dom4call(release.val, "call", [_M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), failed]);
          const _bind$4 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(pending, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$5 = _M0FP36vectie18moongate_2dbrowser13binding__test9duplicateN16_2aasync__driverS2352(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__0(_cont_param, h$2));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some = _bind$6;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__0(_payload, h$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 2: {
          const _$42$for_2 = _state$2;
          const _err_cont$2 = _$42$for_2._7;
          const _cont$2 = _$42$for_2._6;
          const _bind$5 = _$42$for_2._5;
          const _bind$6 = _$42$for_2._4;
          const pending$2 = _$42$for_2._3;
          const release$2 = _$42$for_2._2;
          const h$3 = _$42$for_2._1;
          const _ = _$42$for_2._0;
          if (_ < _bind$6) {
            const name = _bind$5[_];
            const _tmp$5 = h$3.ctx;
            const _p = "b";
            const _bind$7 = _M0FP36vectie18moongate_2dbrowser13binding__test7rejects(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$5, name, [_p]), "Wait", (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$8 = _M0FP36vectie18moongate_2dbrowser13binding__test9duplicateN16_2aasync__driverS2352(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__3(_cont_param, h$3, release$2, pending$2, _, _bind$6, _bind$5, _cont$2, _err_cont$2));
                let _bind$9;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _bind$9 = _ok._0;
                } else {
                  const _err$2 = _bind$8;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$9 === -1) {
                  return;
                } else {
                  const _Some = _bind$9;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              return _bind$7;
            }
            if (_bind$8 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__3(_payload, h$3, release$2, pending$2, _, _bind$6, _bind$5, _cont$2, _err_cont$2);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__1(undefined, h$3, release$2, pending$2, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._8;
          const _cont$3 = _State_3._7;
          const _bind$7 = _State_3._6;
          const _bind$8 = _State_3._5;
          const _$2 = _State_3._4;
          const pending$3 = _State_3._3;
          const release$3 = _State_3._2;
          const h$4 = _State_3._1;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3989_2afor__2(_$2 + 1 | 0, h$4, release$3, pending$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
          continue _L;
        }
        default: {
          const _State_4 = _state$2;
          const _err_cont$4 = _State_4._5;
          const _cont$4 = _State_4._4;
          const pending$4 = _State_4._3;
          const release$4 = _State_4._2;
          const h$5 = _State_4._1;
          _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21reject__stage_2einner(h$5, "b", "Wait");
          let _bind_buf = ["bindApp", "unbindApp"];
          let _bind_len = 2;
          const _bind$9 = _bind_len;
          const _bind$10 = _bind_buf;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3989_2afor__2(0, h$5, release$4, pending$4, _bind$9, _bind$10, _cont$4, _err_cont$4);
          continue _L;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9duplicate(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    const release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    const deferred = (resolve) => {
      release.val = resolve;
    };
    const promise = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), [deferred]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(h.ctx, "loadBindingRow", () => promise);
    const pending = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(h, "applyBindingPlan");
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test9duplicateN16_2aasync__driverS2352(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__4(_cont_param, h, release, pending, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test9duplicateN16_2aasync__driverS2352(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eduplicateL5StateS3988State__4(_payload, h, release, pending, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test8controlsN16_2aasync__driverS2423(_state) {
    const _State_0 = _state;
    const h = _State_0._1;
    const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 1, undefined, "binding_test/plan.mbt:138:3-138:34@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test8controls(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    const _bind$3 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(h.ctx, "bindingActions", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0)])), _M0FP36vectie18moongate_2dbrowser13binding__test8controlsN6recordS2424), undefined, "binding_test/plan.mbt:132:3-136:4@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__button(h), "onclick", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie18moongate_2dbrowser13binding__test8controlsN16_2aasync__driverS2423(new _M0DTP36vectie18moongate_2dbrowser13binding__test57_24vectie_2fmoongate_2dbrowser_2fbinding__test_2econtrolsL5StateS4598State__0(_cont_param, h));
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$6 === -1) {
          return;
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP36vectie18moongate_2dbrowser13binding__test8controlsN16_2aasync__driverS2423(new _M0DTP36vectie18moongate_2dbrowser13binding__test57_24vectie_2fmoongate_2dbrowser_2fbinding__test_2econtrolsL5StateS4598State__0(_payload, h));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7guardedN16_2aasync__driverS2438(_cont, _state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13state_2einner(h, 0), "uncertain", undefined, "binding_test/plan.mbt:150:3-150:36@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _$42$for_1 = _state$2;
          const _err_cont = _$42$for_1._4;
          const _bind$4 = _$42$for_1._3;
          const _bind$5 = _$42$for_1._2;
          const h$2 = _$42$for_1._1;
          const _ = _$42$for_1._0;
          if (_ < _bind$5) {
            const name = _bind$4[_];
            const _tmp$3 = h$2.ctx;
            const _p = "a";
            const _bind$6 = _M0FP36vectie18moongate_2dbrowser13binding__test7rejects(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$3, name, [_p]), "Reconcile", (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$7 = _M0FP36vectie18moongate_2dbrowser13binding__test7guardedN16_2aasync__driverS2438(_cont, new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__2(_cont_param, h$2, _, _bind$5, _bind$4, _err_cont));
                let _bind$8;
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _bind$8 = _ok._0;
                } else {
                  const _err$2 = _bind$7;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$8 === -1) {
                  return;
                } else {
                  const _Some = _bind$8;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _bind$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _bind$7 = _ok._0;
            } else {
              return _bind$6;
            }
            if (_bind$7 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$7;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__2(_payload, h$2, _, _bind$5, _bind$4, _err_cont);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__0(undefined, h$2);
            continue _L;
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._5;
          const _bind$6 = _State_2._4;
          const _bind$7 = _State_2._3;
          const _$2 = _State_2._2;
          const h$3 = _State_2._1;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4749_2afor__1(_$2 + 1 | 0, h$3, _bind$7, _bind$6, _err_cont$2);
          continue _L;
        }
        default: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._2;
          const h$4 = _State_3._1;
          let _bind_buf = ["bindApp", "unbindApp"];
          let _bind_len = 2;
          const _bind$8 = _bind_len;
          const _bind$9 = _bind_buf;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4749_2afor__1(0, h$4, _bind$8, _bind$9, _err_cont$3);
          continue _L;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7guarded(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21lose__acknowledgement(h);
    const _bind$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test7guardedN16_2aasync__driverS2438(_cont, new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__3(_cont_param, h, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test7guardedN16_2aasync__driverS2438(_cont, new _M0DTP36vectie18moongate_2dbrowser13binding__test56_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eguardedL5StateS4748State__3(_payload, h, _err_cont));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const verified = _State_0._1;
          const _bind$3 = _M0FPC15debug10assert__eqGiE(verified.len, 2, undefined, "binding_test/plan.mbt:189:3-189:34@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._6;
          const _cont = _State_1._5;
          const bind = _State_1._4;
          const verified$2 = _State_1._3;
          const preview = _State_1._2;
          const h = _State_1._1;
          const _bind$4 = _M0FPC15debug10assert__eqGiE(verified$2.len, 1, undefined, "binding_test/plan.mbt:180:3-180:34@vectie/moongate-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = h.writes;
          if (1 >= _bind$5.len) {
            $panic();
          }
          const _bind$6 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_bind$5.buf[1], false), `{\"appType\":\"a\",\"providerId\":\"new\",\"promote\":true,\"priorityOnly\":true,\"preview\":${_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(preview, false)}}`, undefined, "binding_test/plan.mbt:181:3-186:4@vectie/moongate-browser");
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "queueHead", "new");
          const _bind$7 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(bind(), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__0(_cont_param, verified$2));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$9 === -1) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__0(_payload, verified$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._8;
          const _cont$2 = _State_2._7;
          const bind$2 = _State_2._6;
          const verified$3 = _State_2._5;
          const radio = _State_2._4;
          const choice = _State_2._3;
          const preview$2 = _State_2._2;
          const h$2 = _State_2._1;
          const _bind$8 = h$2.writes;
          if (0 >= _bind$8.len) {
            $panic();
          }
          const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_bind$8.buf[0], false), "{\"appType\":\"a\",\"providerId\":\"new\"}", undefined, "binding_test/plan.mbt:176:3-176:77@vectie/moongate-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(radio, "value", "promote");
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(choice, "sameDefault", true);
          const _bind$10 = _M0FP36vectie18moongate_2dbrowser13binding__test7rejects(bind$2(), "Could not verify", (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__1(_cont_param, h$2, preview$2, verified$3, bind$2, _cont$2, _err_cont$2));
              let _bind$12;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _bind$12 = _ok._0;
              } else {
                const _err$2 = _bind$11;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$12 === -1) {
                return;
              } else {
                const _Some = _bind$12;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            return _bind$10;
          }
          if (_bind$11 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__1(_payload, h$2, preview$2, verified$3, bind$2, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        default: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._8;
          const _cont$3 = _State_3._7;
          const bind$3 = _State_3._6;
          const verified$4 = _State_3._5;
          const radio$2 = _State_3._4;
          const choice$2 = _State_3._3;
          const preview$3 = _State_3._2;
          const h$3 = _State_3._1;
          const _bind$12 = _M0FPC15debug10assert__eqGiE(h$3.writes.len, 0, undefined, "binding_test/plan.mbt:173:3-173:34@vectie/moongate-browser");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(radio$2, "value", "default");
          const _bind$13 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(bind$3(), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__2(_cont_param, h$3, preview$3, choice$2, radio$2, verified$4, bind$3, _cont$3, _err_cont$3));
              let _bind$15;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _bind$15 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$15 === -1) {
                return;
              } else {
                const _Some = _bind$15;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$5;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$5 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__2(_payload, h$3, preview$3, choice$2, radio$2, verified$4, bind$3, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9promotion(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    const preview = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"queueOrder\":[\"old\",\"new\"],\"priority\":{\"first\":{\"id\":\"new\"}}}");
    const choice = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(choice, "sameDefault", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(choice, "preview", preview);
    const box = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const radio = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(box, "querySelector", () => radio);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(choice, "nextElementSibling", box);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(h.ctx, "document"), "querySelector", () => choice);
    const verified = new _M0TPB5ArrayGsE([], 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(h.ctx, "showToast", (message) => {
      _M0MPC15array5Array4pushGRPC16string10StringViewE(verified, message);
    });
    const bind = () => {
      const _tmp$2 = h.ctx;
      const _p = "a";
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "bindApp", [_p]);
    };
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test7rejects(bind(), "Choose what changes", (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__3(_cont_param, h, preview, choice, radio, verified, bind, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test9promotionN16_2aasync__driverS2482(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2epromotionL5StateS5128State__3(_payload, h, preview, choice, radio, verified, bind, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9workspaceN16_2aasync__driverS2553(_state) {
    const _State_0 = _state;
    const h = _State_0._1;
    const _bind$3 = _M0FPC15debug10assert__eqGiE(h.writes.len, 1, undefined, "binding_test/plan.mbt:210:3-210:34@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test9workspace(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0FP36vectie18moongate_2dbrowser3dom4each(h.rows, (row) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "binding"), "bindingTarget", "moon-workspace");
      const providers = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers");
      const extra = _M0FP36vectie18moongate_2dbrowser13binding__test5clone(_M0FP36vectie18moongate_2dbrowser13binding__test2at(providers, 0));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(extra, "id", "other");
      _M0FP36vectie18moongate_2dbrowser3dom4call(providers, "push", [extra]);
    });
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "a");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness13stage_2einner(h, "b");
    const _bind$3 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moongate_2dbrowser13binding__test4size(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h)), 1, undefined, "binding_test/plan.mbt:204:3-204:31@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h), 0), "affected"), "a + b", undefined, "binding_test/plan.mbt:205:3-205:55@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(h.ctx, "selectedBindingProvider", () => "other");
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness21reject__stage_2einner(h, "b", "different staged");
    const _bind$5 = _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:208:3-208:34@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5apply(h, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie18moongate_2dbrowser13binding__test9workspaceN16_2aasync__driverS2553(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eworkspaceL5StateS5768State__0(_cont_param, h));
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$8 === -1) {
          return;
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$7;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _bind$7 = _ok._0;
    } else {
      return _bind$6;
    }
    if (_bind$7 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$7;
      const _payload = _Some;
      return _M0FP36vectie18moongate_2dbrowser13binding__test9workspaceN16_2aasync__driverS2553(new _M0DTP36vectie18moongate_2dbrowser13binding__test58_24vectie_2fmoongate_2dbrowser_2fbinding__test_2eworkspaceL5StateS5768State__0(_payload, h));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5click() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP36vectie18moongate_2dbrowser13binding__test7Harness3run(h, "bindSetupEvents");
    const button = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"dataset\":{\"app\":\"a\",\"bindingAction\":\"stage\"}}");
    const input = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(input, "closest", () => button);
    const event = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(event, "target", input);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(h.elements, "binding-rows"), "events"), "click", [event]);
    const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness4plan(h), 0), "app"), "id"), "a", undefined, "binding_test/plan.mbt:227:3-227:58@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPC15debug10assert__eqGiE(h.writes.len, 0, undefined, "binding_test/plan.mbt:228:3-228:34@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FPB13assert__false(_M0FP36vectie18moongate_2dbrowser3dom4prop(h.panel, "hidden"), undefined, "binding_test/plan.mbt:229:3-229:47@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    return _M0FPB13assert__false(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness13apply__button(h)), undefined, "binding_test/plan.mbt:230:3-230:41@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, i) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(h.ctx, "dispatchChoice", [_M0FP36vectie18moongate_2dbrowser13binding__test2at(h.rows, i)]));
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6draftsN5draftS2575(drafts) {
    const _p = "suite";
    const _p$2 = "new";
    _M0FP36vectie18moongate_2dbrowser3dom4call(drafts, "set", [_p, _p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6drafts() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    const other = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 1);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "bindingTarget", "suite");
    const drafts = _M0FP36vectie18moongate_2dbrowser3dom4prop(h.ctx, "bindingDrafts");
    _M0FP36vectie18moongate_2dbrowser13binding__test6draftsN5draftS2575(drafts);
    const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 0), "new", undefined, "binding_test/health.mbt:241:3-241:30@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 1), "old", undefined, "binding_test/health.mbt:242:3-242:30@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(other, "binding"), "bindingTarget", "suite");
    const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 1), "new", undefined, "binding_test/health.mbt:244:3-244:30@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0FP36vectie18moongate_2dbrowser3dom4prop(other, "providers"), 0), "enabled", false);
    const _bind$6 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 1), "old", undefined, "binding_test/health.mbt:246:3-246:30@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 0), "old", undefined, "binding_test/health.mbt:247:3-247:30@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    _M0FP36vectie18moongate_2dbrowser13binding__test6draftsN5draftS2575(drafts);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "currentProviderId", "new");
    const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 0), "new", undefined, "binding_test/health.mbt:250:3-250:30@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(drafts, "size"), false), "0", undefined, "binding_test/health.mbt:251:3-251:45@vectie/moongate-browser");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    _M0FP36vectie18moongate_2dbrowser13binding__test6draftsN5draftS2575(drafts);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), "length", 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "bound", false);
    const _bind$10 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test6draftsN6choiceS2574(h, 0), "", undefined, "binding_test/health.mbt:255:3-255:27@vectie/moongate-browser");
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    return _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(drafts, "size"), false), "0", undefined, "binding_test/health.mbt:256:3-256:45@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env) {
    const data = _env._2;
    const h = _env._1;
    const graph = _env._0;
    _M0FP36vectie18moongate_2dbrowser3dom4call(h.ctx, "renderConnectionGraph", [data]);
    return _M0FP36vectie18moongate_2dbrowser13binding__test3get(graph, "innerHTML");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test5graph() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    const graph = _M0FP36vectie18moongate_2dbrowser8testhost4node();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(graph, "querySelectorAll", () => _M0FP36vectie18moongate_2dbrowser8testhost5parse("[]"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(h.elements, "connection-graph-routes", graph);
    const b = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "bound", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), 0), "billingSource", "plan");
    const first = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"id\":\"priority\",\"name\":\"Metered\",\"billing\":\"metered\"}");
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), "push", [first]);
    const next = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"queue\":true}");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(next, "first", first);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(b, "next", next);
    const data = [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0)];
    const _env = { _0: graph, _1: h, _2: data };
    let _bind_buf = ["route-line solid", "Default provider", "First choice", "Last sent to"];
    let _bind_len = 4;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const name = _bind$4[_];
        const _bind$5 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), new _M0TPC16string10StringView(name, 0, name.length)), undefined, "binding_test/health.mbt:70:5-70:41@vectie/moongate-browser");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "bound", true);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(b, "currentProviderId", "new");
    const _bind$5 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2583), undefined, "binding_test/health.mbt:74:3-74:52@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2584), undefined, "binding_test/health.mbt:75:3-75:77@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2585), undefined, "binding_test/health.mbt:76:3-76:48@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2586), undefined, "binding_test/health.mbt:77:3-77:49@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const activity = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"latest\":{\"providerId\":\"priority\",\"model\":\"actual\"}}");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "activity", activity);
    const _bind$9 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2587), undefined, "binding_test/health.mbt:82:3-82:63@vectie/moongate-browser");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2588), undefined, "binding_test/health.mbt:83:3-83:61@vectie/moongate-browser");
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(next, "queue", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(next, "policy", true);
    const _bind$11 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2589), undefined, "binding_test/health.mbt:86:3-86:49@vectie/moongate-browser");
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(activity, "latest"), "providerId", "unknown");
    const _bind$12 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2590), undefined, "binding_test/health.mbt:88:3-88:49@vectie/moongate-browser");
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "warning", true);
    const _bind$13 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2591), undefined, "binding_test/health.mbt:90:3-90:53@vectie/moongate-browser");
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _ok._0;
    } else {
      return _bind$13;
    }
    return _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test5graphN5paintS2582(_env), _M0FP36vectie18moongate_2dbrowser13binding__test5graphN6recordS2592), undefined, "binding_test/health.mbt:91:3-91:53@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test15health__harness() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(h.ctx, "savedProviderTestResult", () => _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"networkRequestPerformed\":true,\"success\":true}"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h), "currentProviderId", "new");
    const latest = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"createdAt\":99990,\"providerId\":\"new\",\"selectedProvider\":\"new\",\"requestId\":\"r\",\"success\":true,\"statusCode\":200}");
    const activity = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(activity, "latest", latest);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "activity", activity);
    return { _0: h, _1: latest };
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5facts(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, "connectionFacts", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0)]);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(self, key) {
    return _M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, "appHealth", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0), _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), 100000]), key);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6paused() {
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test15health__harness();
    const _h = _bind$3._0;
    const _latest = _bind$3._1;
    const p = _M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(_h), 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(p, "enabled", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(_h), "next", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"queue\":true,\"first\":{\"id\":\"other\",\"billing\":\"metered\"}}"));
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Default paused; backup active", undefined, "binding_test/health.mbt:152:3-152:57@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(_h), "next", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"queue\":true,\"error\":\"moongate_provider_paused\"}"));
    const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "section"), "paused", undefined, "binding_test/health.mbt:159:3-159:47@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_latest, "success", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_latest, "statusCode", 503);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_latest, "providerId", "unknown");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_latest, "selectionError", "moongate_provider_paused");
    const _bind$6 = _M0FPB12assert__true(_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness5facts(_h), "sent")), undefined, "binding_test/health.mbt:164:3-164:49@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(p, "enabled", true);
    const next = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"first\":{\"id\":\"new\"}}");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(_h), "next", next);
    const _bind$7 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:168:3-168:42@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(next, "error", "moongate_provider_quota_exhausted");
    const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Route blocked", undefined, "binding_test/health.mbt:170:3-170:41@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_h.ctx, "readinessState"), "proxyRunning", false);
    return _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:172:3-172:42@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test7receipt() {
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test15health__harness();
    const _h = _bind$3._0;
    const _latest = _bind$3._1;
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Working", undefined, "binding_test/health.mbt:121:3-121:35@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_latest, "createdAt", 13600);
    const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:123:3-123:42@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_latest, "createdAt", 99990);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_latest, "selectedProvider", "old");
    const _bind$6 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:126:3-126:42@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_latest, "selectedProvider", "new");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 0), "app"), "providerAppType", "openclaw");
    const _bind$7 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:129:3-129:42@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_latest, "success", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_latest, "outcome", "missing_terminal");
    const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Shared request failed", undefined, "binding_test/health.mbt:132:3-132:49@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 0), "activity", _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Setup verified", undefined, "binding_test/health.mbt:134:3-134:42@vectie/moongate-browser");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 0), "activity", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"failed\":true}"));
    return _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness14health_2einner(_h, "label"), "Cannot verify", undefined, "binding_test/health.mbt:136:3-136:41@vectie/moongate-browser");
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness8provider(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, "configuredConnectionProvider", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0)]);
  }
  function _M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.ctx, "connectionState", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(self, 0), _M0MP36vectie18moongate_2dbrowser13binding__test7Harness8provider(self)]);
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(h.ctx, "bindingActions", [_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0)]));
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test8recovery() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    const b = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "managedBindingFound", true);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(b, "currentProviderId", "new");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser13binding__test2at(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), 0), "enabled", false);
    const _bind$3 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "wired"), undefined, "binding_test/health.mbt:207:3-207:48@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPB13assert__false(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "ready"), undefined, "binding_test/health.mbt:208:3-208:49@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Provider paused", undefined, "binding_test/health.mbt:209:3-209:57@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$2 = h.ctx;
    const _tmp$3 = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness5facts(h);
    const _p = "a";
    const _bind$6 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "connectionRecovery", [_tmp$3, _p])), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2629), undefined, "binding_test/health.mbt:210:3-214:4@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2630), undefined, "binding_test/health.mbt:215:3-215:54@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "bound", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(b, "bindingState", "stale");
    const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Needs repair", undefined, "binding_test/health.mbt:218:3-218:54@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2631), undefined, "binding_test/health.mbt:219:3-219:55@vectie/moongate-browser");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(b, "currentProviderId", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "selectionRequired", true);
    const _bind$10 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Choose a default provider", undefined, "binding_test/health.mbt:222:3-222:67@vectie/moongate-browser");
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    const _bind$11 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2632), undefined, "binding_test/health.mbt:223:3-223:56@vectie/moongate-browser");
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2633), undefined, "binding_test/health.mbt:224:3-224:54@vectie/moongate-browser");
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "providers", _M0FP36vectie18moongate_2dbrowser8testhost5parse("[]"));
    const _bind$13 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2634), undefined, "binding_test/health.mbt:226:3-226:56@vectie/moongate-browser");
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _ok._0;
    } else {
      return _bind$13;
    }
    return _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN7actionsS2628(h), _M0FP36vectie18moongate_2dbrowser13binding__test8recoveryN6recordS2635), undefined, "binding_test/health.mbt:227:3-227:48@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6triageN5namesS2639(group) {
    return _M0FP36vectie18moongate_2dbrowser13binding__test3get(group, "names");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6triage() {
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test15health__harness();
    const _h = _bind$3._0;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 0), "app"), "label", "MoonDesk");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(_h), "bindingTarget", "moon-workspace");
    const claw = _M0FP36vectie18moongate_2dbrowser13binding__test5clone(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 0));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(claw, "app", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"id\":\"moonclaw\",\"label\":\"MoonClaw\"}"));
    _M0FP36vectie18moongate_2dbrowser3dom4call(_h.rows, "splice", [1, 0, claw]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(_h, 2), "binding"), "bindingState", "stale");
    const args = [];
    const expanded = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Set"), args);
    const body = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_h.ctx, "connectionSections", [_h.rows, _M0FP36vectie18moongate_2dbrowser13binding__test6triageN5namesS2639, expanded]));
    const pattern = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), ["Needs attention.*b.*Connected apps.*MoonDesk \\+ MoonClaw"]);
    return _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4call(pattern, "test", [body]), undefined, "binding_test/health.mbt:196:3-196:57@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser13binding__test6wiring() {
    const h = _M0FP36vectie18moongate_2dbrowser13binding__test7harness();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness11row_2einner(h, 0), "providers", _M0FP36vectie18moongate_2dbrowser8testhost5parse("[{\"id\":\"old\",\"builtIn\":true}]"));
    const b = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness7binding(h);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "bound", false);
    const _bind$3 = _M0FPB12assert__true(_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness8provider(h)), undefined, "binding_test/health.mbt:24:3-24:43@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness9providers(h), "push", [_M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"id\":\"new\",\"enabled\":true}")]);
    const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Not connected", undefined, "binding_test/health.mbt:28:3-28:55@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(b, "currentProviderId", "new");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "bound", true);
    const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Connected", undefined, "binding_test/health.mbt:31:3-31:51@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FPB13assert__false(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "tested"), undefined, "binding_test/health.mbt:32:3-32:50@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(b, "next", _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"error\":\"moongate_provider_quota_exhausted\"}"));
    const status = _M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h);
    const _bind$7 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(status, "wired"), undefined, "binding_test/health.mbt:38:3-38:44@vectie/moongate-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FPB13assert__false(_M0FP36vectie18moongate_2dbrowser3dom4prop(status, "ready"), undefined, "binding_test/health.mbt:39:3-39:45@vectie/moongate-browser");
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(status, "label"), "Route blocked", undefined, "binding_test/health.mbt:40:3-40:51@vectie/moongate-browser");
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(b, "takeoverEnabled", false);
    return _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser13binding__test3get(_M0MP36vectie18moongate_2dbrowser13binding__test7Harness6status(h), "label"), "Needs repair", undefined, "binding_test/health.mbt:42:3-42:54@vectie/moongate-browser");
  }
  (() => {
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Explicit apply preserves order, verifies changes and omits credentials", _M0FP36vectie18moongate_2dbrowser13binding__test7ordered, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Repeated staging replaces one draft and discard performs no writes", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test14replace__draft();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Configuration drift stops a change before its first write", _M0FP36vectie18moongate_2dbrowser13binding__test5drift, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Only eligible unique providers on installed apps can be staged", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test7invalid();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("An uncertain write stops the plan until a read-only reconciliation", _M0FP36vectie18moongate_2dbrowser13binding__test4lost, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Failed read-back requires a new reviewed change", _M0FP36vectie18moongate_2dbrowser13binding__test9no__write, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Unavailable read-back leaves Apply disabled", _M0FP36vectie18moongate_2dbrowser13binding__test10unreadable, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Concurrent Apply and ordinary mutations are guarded", _M0FP36vectie18moongate_2dbrowser13binding__test9duplicate, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Rendered plan controls invoke the real controller", _M0FP36vectie18moongate_2dbrowser13binding__test8controls, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Direct actions respect uncertain state", _M0FP36vectie18moongate_2dbrowser13binding__test7guarded, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("A stored credential alone cannot verify active wiring", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test6wiring();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("The graph distinguishes candidates, defaults, priority and delivery", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test5graph();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Explicit promotion requires the preview and matching queue read-back", _M0FP36vectie18moongate_2dbrowser13binding__test9promotion, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Working requires recent successful delivery in the exact scope", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test7receipt();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("A paused default may have a backup and a local refusal is not delivery", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test6paused();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Triage sorts problems first and shares one action for both Moon apps", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test6triage();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Paused providers, missing selections and stale files have distinct actions", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test8recovery();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Workspace plans merge equivalent requests and reject conflicting choices", _M0FP36vectie18moongate_2dbrowser13binding__test9workspace, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("The shipped binding handler stages an app row and mounts controls", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test5click();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("Drafts follow shared targets and expire on save, disable or removal", (_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser13binding__test6drafts();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }, false);
  })();
})();
