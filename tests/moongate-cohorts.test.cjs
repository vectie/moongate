// Generated from MoonBit in browser/cohort_test. See browser/README.md.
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
  function _M0TPB4IterGcE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function _M0TPB4IterGsE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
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
  function _M0TPB9ArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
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
  function _M0TPC13ref3RefGiE(param0) {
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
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
  function _M0TP36vectie18moongate_2dbrowser12cohort__test7Harness(param0, param1, param2, param3, param4) {
    this.context = param0;
    this.elements = param1;
    this.clock = param2;
    this.blobs = param3;
    this.calls = param4;
  }
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__0(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__1(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__3(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__4(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__4.prototype.$tag = 4;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__5.prototype.$tag = 5;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__2(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__2.prototype.$tag = 2;
  function _M0TPB8MutLocalGbE(param0) {
    this.val = param0;
  }
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__1(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3679_2afor__2(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3679_2afor__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__3(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__4.prototype.$tag = 4;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4249_2afor__0(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4249_2afor__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__1(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__2(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test55_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eclearedL5StateS4618State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test55_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eclearedL5StateS4618State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__1(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__0(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__1(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__4.prototype.$tag = 4;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__5.prototype.$tag = 5;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__6.prototype.$tag = 6;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS50811_2awhile__7(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS50811_2awhile__7.prototype.$tag = 7;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__8.prototype.$tag = 8;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__9.prototype.$tag = 9;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__10.prototype.$tag = 10;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__11(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__11.prototype.$tag = 11;
  function _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__12(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__12.prototype.$tag = 12;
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
  var _M0MPB4Iter4nextN6constrS296GcE = 0;
  var _M0MPB4Iter4nextN6constrS297GcE = 0;
  var _M0MPB4Iter4nextN6constrS304GsE = 0;
  var _M0MPB4Iter4nextN6constrS305GsE = 0;
  var _M0MPB4Iter4IterN6constrS338GcE = 0;
  var _M0MPB4Iter4IterN6constrS344GsE = 0;
  var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
  var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN6sourceS2155 = "{\"schema\":\"moongate.retained-cohorts.v1\",\"start_utc\":\"2026-10-05T16:00:00Z\",\"end_utc_exclusive\":\"2026-10-06T16:00:00Z\",\"captured_at_utc\":\"2026-10-06T16:00:00Z\",\n\"imported_excluded\":0,\"outside_interval_excluded\":0,\"invalid_timestamp_excluded\":0,\n\"missing_request_model_unclassified\":0,\"missing_provider_id_unclassified\":0,\n\"oldest_utc\":null,\"newest_utc\":null,\"row_limit\":500,\"response_byte_limit\":262144}";
  var _M0FPC15debug14print__contentN6recordS1240 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0MPC16string6String4trimN6recordS730 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FPC15debug15compact__middleN6recordS1122 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug15compact__middleN6recordS1123 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug15compact__middleN6recordS1124 = new _M0TPC16string10StringView(",", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1133 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1134 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1135 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug14compact__linesN6recordS1136 = new _M0TPC16string10StringView("(", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS1137 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0IPC15float5FloatPB4Show10to__stringN6constrS1029 = 1;
  var _M0FPC15debug19bracket__seq__linesN6recordS1185 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug10assert__eqN6constrS1476GsE = false;
  var _M0FPB4seed = _M0FPB12random__seed();
  const _bind = [];
  const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
  var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
  var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS1733 = 1;
  var _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2081 = new _M0TPC16string10StringView("http://127.0.0.1:", 0, 17);
  var _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2082 = new _M0TPC16string10StringView("/", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2083 = new _M0TPC16string10StringView("//", 0, 2);
  var _M0MPC16string10StringView4findN6constrS506 = 0;
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2064 = new _M0TPC16string10StringView("/", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2065 = new _M0TPC16string10StringView("..", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2066 = new _M0TPC16string10StringView(".js", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser8testhost6scriptN6recordS2094 = new _M0TPC16string10StringView("// Generated from MoonBit in browser/", 0, 37);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test3rowN6sourceS2151 = "{\"request_model\":\"moon\",\"total\":2,\"status_2xx\":1,\"status_4xx\":0,\"status_5xx\":1,\"status_other\":0,\n\"successful\":1,\"unsuccessful_excluded\":1,\"invalid_latency_excluded\":0,\"streaming_successful\":1,\n\"latency\":{\"sample_count\":1,\"p50_ms\":42,\"p95_ms\":42,\"p99_ms\":42},\n\"first_event\":{\"sample_count\":1,\"p50_ms\":5,\"p95_ms\":5,\"p99_ms\":5},\n\"missing_first_event_excluded\":0,\"invalid_first_event_excluded\":0,\"first_event_invalid_elapsed_excluded\":0,\n\"oldest_utc\":\"2026-10-06T15:59:58Z\",\"newest_utc\":\"2026-10-06T15:59:59Z\",\n\"successful_response_model_mix\":[{\"model\":\"response-star\",\"count\":1}],\"missing_successful_response_model\":0}";
  var _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN6recordS2496 = new _M0TPC16string10StringView("secret-", 0, 7);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN6recordS2497 = new _M0TPC16string10StringView("secret-", 0, 7);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN7unusualS2498 = "月 & \"quoted\"\n<script>alert(1)</script>=SUM(A1)";
  var _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN6recordS2314 = new _M0TPC16string10StringView("secret-raw-error", 0, 16);
  var _M0FPC15debug10assert__eqN6constrS1465GiE = false;
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN6recordS2223 = new _M0TPC16string10StringView("latest-A", 0, 8);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN6recordS2224 = new _M0TPC16string10StringView("obsolete-A", 0, 10);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2225 = { _0: 2, _1: "latest-A" };
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2226 = { _0: 1, _1: "B" };
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2227 = { _0: 0, _1: "obsolete-A" };
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2551 = new _M0TPC16string10StringView("/assets/", 0, 8);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2552 = new _M0TPC16string10StringView("Unexpected asset path", 0, 21);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2553 = new _M0TPC16string10StringView("id=\"cohort-report\"", 0, 18);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test7clearedN6constrS2481 = _M0FP36vectie18moongate_2dbrowser12cohort__test8standard;
  var _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN6recordS2179 = new _M0TPC16string10StringView("same cohort", 0, 11);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN6constrS2180 = _M0FP36vectie18moongate_2dbrowser12cohort__test8standard;
  var _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN6recordS2430 = new _M0TPC16string10StringView("A: unavailable", 0, 14);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN6recordS2431 = new _M0TPC16string10StringView("Matching oldest: unavailable", 0, 28);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2358 = new _M0TPC16string10StringView("invalidateCohortComparison", 0, 26);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2359 = new _M0TPC16string10StringView("Comparison cleared after navigation; capture a new snapshot", 0, 59);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2360 = new _M0TPC16string10StringView("Gateway unavailable; capture again after recovery", 0, 49);
  var _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6constrS2361 = _M0FP36vectie18moongate_2dbrowser12cohort__test8standard;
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
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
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
  function _M0MPB4Iter4nextGcE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === -1) {
      self.size_hint = _M0MPB4Iter4nextN6constrS297GcE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS296GcE;
      }
    }
    return result;
  }
  function _M0MPB4Iter4nextGsE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS305GsE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS304GsE;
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
  function _M0MPB4Iter4IterGcE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS338GcE;
    }
    return new _M0TPB4IterGcE(f, size_hint$2);
  }
  function _M0MPB4Iter4IterGsE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS344GsE;
    }
    return new _M0TPB4IterGsE(f, size_hint$2);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0MPC16string10StringView4iter(self) {
    const start = self.start;
    const end = self.end;
    const index = new _M0TPB8MutLocalGiE(start);
    return _M0MPB4Iter4IterGcE(() => {
      if (index.val < end) {
        const c1 = self.str.charCodeAt(index.val);
        if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
          const c2 = self.str.charCodeAt(index.val + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            index.val = index.val + 2 | 0;
            return _M0FPB32code__point__of__surrogate__pair(c1, c2);
          }
        }
        index.val = index.val + 1 | 0;
        return c1;
      } else {
        return -1;
      }
    }, undefined);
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
        return _M0MPC16string10StringView4findN6constrS506;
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
  function _M0MPC16string6String13strip__prefix(self, prefix) {
    return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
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
      chars = _M0MPC16string6String4trimN6recordS730;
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
  function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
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
      _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS1029));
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
  function _M0MPC15debug4Repr4ReprGiE(value) {
    return _M0IPC13int3IntPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGsE(value) {
    return _M0IPC16string6StringPC15debug5Debug8to__repr(value);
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
        if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(t, _M0FPC15debug15compact__middleN6recordS1122)) {
          _M0MPC15array5Array4pushGRPC16string10StringViewE(parts, t);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS1123);
    return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS1124), new _M0TPC16string10StringView(joined0, 0, joined0.length));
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
            const s1 = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS1133), joined);
            const inner = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS1134), s1);
            if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS1135)) {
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
          if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS1136) && _last === ")") {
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
            return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS1137)], 1);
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
                if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS1185)) {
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
    return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS1240);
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
  function _M0MPC15debug4Repr19prune__info_2einnerN2goS1247(replacement, d, node) {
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
              const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS1247(replacement, d, _p$5);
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
            const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS1247(replacement, next_depth, _p$5);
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
      return _M0MPC15debug4Repr19prune__info_2einnerN2goS1247(replacement, 1 > _depth ? 1 : _depth, self);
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
  function _M0FPC15debug16diff__info__withN2goS1396(max_relative_error, left_node, right_node) {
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
          _M0MPC15array5Array4pushGRPC16string10StringViewE(children, _M0FPC15debug16diff__info__withN2goS1396(max_relative_error, _tmp$3, ys.buf[i]));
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
    return _M0FPC15debug16diff__info__withN2goS1396(max_relative_error, left, right);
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
  function _M0FPC15debug10assert__eqGiE(a, b, msg, loc) {
    if (a !== b) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGiE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGiE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS1465GiE);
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
  function _M0FPC15debug10assert__eqGsE(a, b, msg, loc) {
    if (!(a === b)) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGsE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGsE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS1476GsE);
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
  function _M0MPC13ref3Ref3RefGiE(x) {
    return new _M0TPC13ref3RefGiE(x);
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
        return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS1733;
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
  function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1739(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1739(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS1739(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1753(_state) {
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
            const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1753(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          }, (_cont_param) => {
            const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1753(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
            _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1753(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
          }
          break _L;
        }
        _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS1753(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
      }
    };
    coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
    _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
    _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
    return coro;
  }
  function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(_state) {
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
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
            return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
          }
        }
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS1793GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
      }
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1835GuE(_state) {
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
          const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1835GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_cont_param));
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
          const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1835GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_cont_param));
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
        return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1835GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE8State__1(_payload));
      }
    }
    return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS1835GuE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GuE30_2acancellation__handler_2f176(_err));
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
  function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
    } else {
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS1858GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1924GuE(_state) {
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
              const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1924GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3(_cont_param, resolve, reject, _defer));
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
              const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1924GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153(_cont_param, reject, _defer));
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
            return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1924GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE8State__3(_payload, resolve, reject, _defer));
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS1924GuE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GuE12_2atry_2f153(_err, reject, _defer));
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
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
  function _M0FP36vectie18moongate_2dbrowser8testhost5write(path, data) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:fs", undefined), "writeFileSync", [path, data]);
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
    return !_M0MPC16string6String8contains(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2064) && (!_M0MPC16string6String8contains(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2065) && _M0MPC16string6String11has__suffix(name, _M0FP36vectie18moongate_2dbrowser8testhost5assetN6recordS2066)) ? _M0FP36vectie18moongate_2dbrowser8testhost4read(`${_M0FP36vectie18moongate_2dbrowser8testhost4root()}/public/assets/${name}`) : $panic("Invalid script name");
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
  function _M0FP36vectie18moongate_2dbrowser8testhost16fixture__request(base, path, options) {
    _L: {
      const _bind$3 = _M0MPC16string6String13strip__prefix(base, _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2081);
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _port = _Some;
        if (!((_port.end - _port.start | 0) === 0)) {
          const _p = _M0MPC16string10StringView4iter(_port);
          let _tmp$2;
          while (true) {
            const _p$2 = _M0MPB4Iter4nextGcE(_p);
            if (_p$2 === -1) {
              _tmp$2 = true;
              break;
            } else {
              const _p$3 = _p$2;
              const _p$4 = _p$3;
              if (_p$4 >= 48 && _p$4 <= 57) {
              } else {
                _tmp$2 = false;
                break;
              }
              continue;
            }
          }
          if (_tmp$2) {
            if (_M0MPC16string6String11has__prefix(path, _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2082)) {
              if (!_M0MPC16string6String11has__prefix(path, _M0FP36vectie18moongate_2dbrowser8testhost16fixture__requestN6recordS2083)) {
                const init = _M0FP36vectie18moongate_2dbrowser3dom6absent(options) ? _M0FP36vectie18moongate_2dbrowser3dom3obj() : options;
                const headers = _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4prop(init, "headers")) ? _M0FP36vectie18moongate_2dbrowser3dom3obj() : _M0FP36vectie18moongate_2dbrowser3dom4prop(init, "headers");
                _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "Origin", base);
                _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(init, "headers", headers);
                _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(init, "redirect", "error");
                const _p$2 = `${base}${path}`;
                return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fetch", [_p$2, init]);
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
    }
    return $panic("Expected a local test fixture");
  }
  function _M0FP36vectie18moongate_2dbrowser8testhost6script(context, name, served) {
    const compiled = _M0FP36vectie18moongate_2dbrowser8testhost5asset(name);
    if (_M0MPC16string6String11has__prefix(compiled, _M0FP36vectie18moongate_2dbrowser8testhost6scriptN6recordS2094)) {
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
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "value", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "textContent", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(item, "disabled", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "innerHTML", "");
    const children = [];
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "children", children);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "replaceChildren", () => {
      const empty = [];
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "children", empty);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "appendChild", (child) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "children"), "push", [child]);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "addEventListener", (name, listener) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(events, name, listener);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "remove", () => {
    });
    return item;
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(self, name) {
    const id = `cohort-${name}`;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.elements, id))) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.elements, id, _M0FP36vectie18moongate_2dbrowser8testhost4node());
    }
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(self.elements, id);
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(self, key), "value", value);
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test15harness_2einner(base, now, served, probe) {
    const context = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:vm", undefined), "createContext", [_M0FP36vectie18moongate_2dbrowser3dom3obj()]);
    const elements = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const document = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const calls = new _M0TPB5ArrayGsE([], 0);
    const blobs = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    const clock = _M0MPC13ref3Ref3RefGiE(now);
    const date = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(date, "now", () => (clock.val + 0) * 1000);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "Date", date);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "URL", _M0FP36vectie18moongate_2dbrowser3dom6global("URL"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "Blob", _M0FP36vectie18moongate_2dbrowser3dom6global("Blob"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(context, "setTimeout", (action) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(action, "call", []);
    });
    const location = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(location, "origin", base);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(location, "hash", "#operations");
    const window = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(window, "location", location);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "window", window);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "document", document);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(document, "body", _M0FP36vectie18moongate_2dbrowser8testhost4node());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(document, "getElementById", (id) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4prop(elements, id))) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(elements, id, _M0FP36vectie18moongate_2dbrowser8testhost4node());
      }
      return _M0FP36vectie18moongate_2dbrowser3dom4prop(elements, id);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(document, "createElement", (tag) => {
      const element = _M0FP36vectie18moongate_2dbrowser8testhost4node();
      if (tag === "a") {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(element, "click", () => {
          const url = _M0FP36vectie18moongate_2dbrowser3dom4prop(element, "href");
          _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(blobs, _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:buffer", undefined), "resolveObjectURL", [url]));
        });
      }
      return element;
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(document, "querySelector", (selector) => {
      const _p = "[data-moongate-endpoints]";
      if (!(selector === _p)) {
        return _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
      }
      const shell = _M0FP36vectie18moongate_2dbrowser8testhost4node();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(shell, "getAttribute", () => "{\"retainedCohortSnapshot\":\"/operations/cohort-snapshot\"}");
      return shell;
    });
    _M0FP36vectie18moongate_2dbrowser8testhost6script(context, "moongate-core.js", served);
    if (probe === undefined) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(context, "fetch", (path, init) => {
        _M0MPC15array5Array4pushGRPC16string10StringViewE(calls, path);
        return _M0FP36vectie18moongate_2dbrowser8testhost16fixture__request(base, path, init);
      });
    } else {
      const _Some = probe;
      const _read = _Some;
      const _p = "fixture-token";
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_p));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(context, "safeGetJson", (path) => {
        _M0MPC15array5Array4pushGRPC16string10StringViewE(calls, path);
        return _read(path);
      });
    }
    _M0FP36vectie18moongate_2dbrowser8testhost6script(context, "moongate-cohorts.js", served);
    const result = new _M0TP36vectie18moongate_2dbrowser12cohort__test7Harness(context, elements, clock, blobs, calls);
    _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(result, "streaming", "all");
    _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(result, "period", "24h");
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(base$46$opt, now$46$opt, served, probe) {
    let base;
    if (base$46$opt === undefined) {
      base = "http://fixture.invalid";
    } else {
      const _Some = base$46$opt;
      base = _Some;
    }
    let now;
    if (now$46$opt === undefined) {
      now = 1791302400;
    } else {
      const _Some = now$46$opt;
      now = _Some;
    }
    return _M0FP36vectie18moongate_2dbrowser12cohort__test15harness_2einner(base, now, served, probe);
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test2ok(data) {
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "ok", true);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "data", data);
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test3row(id) {
    const value = _M0FP36vectie18moongate_2dbrowser8testhost5parse(_M0FP36vectie18moongate_2dbrowser12cohort__test3rowN6sourceS2151);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(value, "provider_id", id);
    return value;
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN5fieldS2154(params, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(params, "get", [key]));
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(path, rows) {
    const url = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [path, "http://fixture.invalid"]);
    const params = _M0FP36vectie18moongate_2dbrowser3dom4prop(url, "searchParams");
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6global("Number");
    const _p = _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN5fieldS2154(params, "end");
    const end = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(_tmp$2, [_p]);
    const data = _M0FP36vectie18moongate_2dbrowser8testhost5parse(_M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN6sourceS2155);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "app_type", _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN5fieldS2154(params, "appType"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "streaming", _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN5fieldS2154(params, "streaming"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "period", _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshotN5fieldS2154(params, "period"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(data, "start_seconds", end - 86400 | 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(data, "end_seconds", end);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(data, "captured_at_ms", (end + 0) * 1000);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(data, "retained_rows", Math.imul(2, rows.length) | 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(data, "proxy_interval_rows", Math.imul(2, rows.length) | 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "cohorts", rows);
    if (rows.length > 0) {
      let _bind_buf = ["oldest_utc", "newest_utc"];
      let _bind_len = 2;
      const _bind$3 = _bind_len;
      const _bind$4 = _bind_buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$3) {
          const key = _bind$4[_];
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(0 >>> 0 < rows.length ? rows[0] : $oob(), key));
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return data;
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8standard(path) {
    return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(_M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(path, [_M0FP36vectie18moongate_2dbrowser12cohort__test3row("A"), _M0FP36vectie18moongate_2dbrowser12cohort__test3row("a")])));
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(self, retry) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.context, "captureCohortSnapshot", [retry]);
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6change(self, key) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(self, key), "events"), "change", []);
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8download(self) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(self.context, "exportCohortComparison", []);
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.context, "cohortComparisonReport", []);
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN16_2aasync__driverS2178(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const report = _State_0._2;
        const h = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_cont_param), `${report}\n`, undefined, "cohort_test/main.mbt:19:3-19:69@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h, "b-provider", "A");
        _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6change(h, "b-provider");
        const _bind$4 = _M0FPB12assert__true(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h)), _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN6recordS2179), undefined, "cohort_test/main.mbt:22:3-22:56@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FPC15debug10assert__eqGiE(h.calls.len, 1, undefined, "cohort_test/main.mbt:23:3-23:33@vectie/moongate-browser");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const h = _State_1._1;
        const _bind$3 = _M0FPC15debug10assert__eqGiE(h.calls.len, 1, undefined, "cohort_test/main.mbt:5:3-5:33@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "a-provider"), "value")), "A", undefined, "cohort_test/main.mbt:6:3-6:63@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "b-provider"), "value")), "a", undefined, "cohort_test/main.mbt:7:3-7:63@vectie/moongate-browser");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const report = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h));
        let _bind_buf = ["A: provider ID \"A\"; explicit request model \"moon\"", "B: provider ID \"a\"; explicit request model \"moon\"", "2xx 1/2 (50.0%)", "First-event coverage: 1/1 (100.0%)", "Small-sample warning: elapsed n<20"];
        let _bind_len = 5;
        const _bind$6 = _bind_len;
        const _bind$7 = _bind_buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$6) {
            const part = _bind$7[_];
            const _bind$8 = _M0FPB12assert__true(_M0MPC16string6String8contains(report, new _M0TPC16string10StringView(part, 0, part.length)), new _M0TPC16string10StringView(part, 0, part.length), "cohort_test/main.mbt:14:5-14:49@vectie/moongate-browser");
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _ok._0;
            } else {
              return _bind$8;
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "report"), "textContent")), report, undefined, "cohort_test/main.mbt:16:3-16:68@vectie/moongate-browser");
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8download(h);
        const _bind$9 = _M0FPC15debug10assert__eqGiE(h.blobs.len, 1, undefined, "cohort_test/main.mbt:18:3-18:33@vectie/moongate-browser");
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = h.blobs;
        if (0 >= _bind$10.len) {
          $panic();
        }
        const _bind$11 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_bind$10.buf[0], "text", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$12 = _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN16_2aasync__driverS2178(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__0(_cont_param, h, report));
            let _bind$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _bind$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$13 === -1) {
              return;
            } else {
              const _Some = _bind$13;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$4;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$4 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__0(_payload, h, report);
          continue;
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test5basic(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN6constrS2180);
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h, false), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN16_2aasync__driverS2178(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__1(_cont_param, h, _cont, _err_cont));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test5basicN16_2aasync__driverS2178(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ebasicL5StateS2368State__1(_payload, h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8deferred() {
    const item = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const callback = (resolve) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(item, "resolve", resolve);
    };
    const promise = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), [callback]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(item, "promise", promise);
    return item;
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN16_2aasync__driverS2222(_cont, _state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const report = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h));
          const _bind$3 = _M0FPB12assert__true(_M0MPC16string6String8contains(report, _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN6recordS2223), undefined, "cohort_test/main.mbt:59:3-59:43@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FPB13assert__false(_M0MPC16string6String8contains(report, _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN6recordS2224), undefined, "cohort_test/main.mbt:60:3-60:46@vectie/moongate-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _$42$for_1 = _state$2;
          const _err_cont = _$42$for_1._6;
          const _bind$5 = _$42$for_1._5;
          const _bind$6 = _$42$for_1._4;
          const reads = _$42$for_1._3;
          const h$2 = _$42$for_1._2;
          const pending = _$42$for_1._1;
          const _ = _$42$for_1._0;
          if (_ < _bind$6) {
            const _foreach_element = _bind$5[_];
            const _i = _foreach_element._0;
            const _id = _foreach_element._1;
            if (_i < 0 || _i >= pending.len) {
              $panic();
            }
            const _tmp$3 = pending.buf[_i];
            const _bind$7 = h$2.calls;
            if (_i < 0 || _i >= _bind$7.len) {
              $panic();
            }
            _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$3, "resolve", [_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(_M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(_bind$7.buf[_i], [_M0FP36vectie18moongate_2dbrowser12cohort__test3row(_id)]))]);
            if (_i < 0 || _i >= reads.len) {
              $panic();
            }
            const _bind$8 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(reads.buf[_i], (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$9 = _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN16_2aasync__driverS2222(_cont, new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__2(_cont_param, pending, h$2, reads, _, _bind$6, _bind$5, _err_cont));
                let _bind$10;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _bind$10 = _ok._0;
                } else {
                  const _err$2 = _bind$9;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$10 === -1) {
                  return;
                } else {
                  const _Some = _bind$10;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _tmp$4;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$4 = _ok._0;
            } else {
              return _bind$8;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__2(_payload, pending, h$2, reads, _, _bind$6, _bind$5, _err_cont);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__0(undefined, h$2);
            continue _L;
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._7;
          const _bind$7 = _State_2._6;
          const _bind$8 = _State_2._5;
          const _$2 = _State_2._4;
          const reads$2 = _State_2._3;
          const h$3 = _State_2._2;
          const pending$2 = _State_2._1;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__1(_$2 + 1 | 0, pending$2, h$3, reads$2, _bind$8, _bind$7, _err_cont$2);
          continue _L;
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._5;
          const reads$3 = _State_3._4;
          const h$4 = _State_3._3;
          const index = _State_3._2;
          const pending$3 = _State_3._1;
          const _bind$9 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h$4)), undefined, "cohort_test/main.mbt:52:3-52:34@vectie/moongate-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FPC15debug10assert__eqGiE(index.val, 3, undefined, "cohort_test/main.mbt:53:3-53:22@vectie/moongate-browser");
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          let _bind_buf = [_M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2225, _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2226, _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN5tupleS2227];
          let _bind_len = 3;
          const _bind$11 = _bind_len;
          const _bind$12 = _bind_buf;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__1(0, pending$3, h$4, reads$3, _bind$11, _bind$12, _err_cont$3);
          continue _L;
        }
        case 4: {
          const _$42$for_4 = _state$2;
          const _err_cont$4 = _$42$for_4._7;
          const _bind$13 = _$42$for_4._6;
          const _bind$14 = _$42$for_4._5;
          const reads$4 = _$42$for_4._4;
          const h$5 = _$42$for_4._3;
          const index$2 = _$42$for_4._2;
          const pending$4 = _$42$for_4._1;
          const _$3 = _$42$for_4._0;
          if (_$3 < _bind$14) {
            const app = _bind$13[_$3];
            _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h$5, "app", app);
            _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(reads$4, _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$5, false));
            const _p = "";
            const _bind$15 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser8testhost8resolved(_p), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$16 = _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN16_2aasync__driverS2222(_cont, new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__5(_cont_param, pending$4, index$2, h$5, reads$4, _$3, _bind$14, _bind$13, _err_cont$4));
                let _bind$17;
                if (_bind$16.$tag === 1) {
                  const _ok = _bind$16;
                  _bind$17 = _ok._0;
                } else {
                  const _err$2 = _bind$16;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$17 === -1) {
                  return;
                } else {
                  const _Some = _bind$17;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont$4(_err);
            }, _err_cont$4);
            let _tmp$3;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$3 = _ok._0;
            } else {
              return _bind$15;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__5(_payload, pending$4, index$2, h$5, reads$4, _$3, _bind$14, _bind$13, _err_cont$4);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2648State__3(undefined, pending$4, index$2, h$5, reads$4, _err_cont$4);
            continue _L;
          }
        }
        default: {
          const _State_5 = _state$2;
          const _err_cont$5 = _State_5._8;
          const _bind$15 = _State_5._7;
          const _bind$16 = _State_5._6;
          const _$4 = _State_5._5;
          const reads$5 = _State_5._4;
          const h$6 = _State_5._3;
          const index$3 = _State_5._2;
          const pending$5 = _State_5._1;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__4(_$4 + 1 | 0, pending$5, index$3, h$6, reads$5, _bind$16, _bind$15, _err_cont$5);
          continue _L;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8reversed(_cont, _err_cont) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(3);
    let _tmp$2 = 0;
    while (true) {
      const _p$2 = _tmp$2;
      if (_p$2 < 3) {
        const _p$3 = _M0FP36vectie18moongate_2dbrowser12cohort__test8deferred();
        _p.buf[_p$2] = _p$3;
        _tmp$2 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const pending = _p;
    const index = new _M0TPB8MutLocalGiE(0);
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (_path) => {
      const _bind$3 = index.val;
      if (_bind$3 < 0 || _bind$3 >= pending.len) {
        $panic();
      }
      const next = pending.buf[_bind$3];
      index.val = index.val + 1 | 0;
      return _M0FP36vectie18moongate_2dbrowser3dom4prop(next, "promise");
    });
    const reads = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    let _bind_buf = ["codex", "claude", "codex"];
    let _bind_len = 3;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    return _M0FP36vectie18moongate_2dbrowser12cohort__test8reversedN16_2aasync__driverS2222(_cont, new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ereversedL5StateS2649_2afor__4(0, pending, index, h, reads, _bind$3, _bind$4, _err_cont));
  }
  function _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8snapshot(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(self.context, "cohortSnapshot");
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN16_2aasync__driverS2313(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8snapshot(h), "end_seconds"), false), _M0MPC13int3Int18to__string_2einner(1791302450, 10), undefined, "cohort_test/main.mbt:85:3-85:79@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6change(h, "period");
          const _bind$4 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h)), undefined, "cohort_test/main.mbt:87:3-87:34@vectie/moongate-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "retry"), "disabled"), undefined, "cohort_test/main.mbt:88:3-88:59@vectie/moongate-browser");
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._3;
          const _cont = _State_1._2;
          const h$2 = _State_1._1;
          const _bind$6 = h$2.calls;
          if (1 >= _bind$6.len) {
            $panic();
          }
          const _tmp$3 = _bind$6.buf[1];
          const _bind$7 = h$2.calls;
          if (0 >= _bind$7.len) {
            $panic();
          }
          const _bind$8 = _M0FPC15debug10assert__eqGsE(_tmp$3, _bind$7.buf[0], undefined, "cohort_test/main.mbt:82:3-82:36@vectie/moongate-browser");
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8snapshot(h$2), "end_seconds"), false), _M0MPC13int3Int18to__string_2einner(1791302400, 10), undefined, "cohort_test/main.mbt:83:3-83:72@vectie/moongate-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$2, false), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN16_2aasync__driverS2313(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__0(_cont_param, h$2));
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
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$4;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$4 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__0(_payload, h$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        default: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._4;
          const _cont$2 = _State_2._3;
          const h$3 = _State_2._2;
          const failed = _State_2._1;
          const _bind$11 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h$3)), undefined, "cohort_test/main.mbt:74:3-74:34@vectie/moongate-browser");
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h$3, "export"), "disabled"), undefined, "cohort_test/main.mbt:75:3-75:60@vectie/moongate-browser");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h$3, "status"), "textContent")), _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN6recordS2314), undefined, "cohort_test/main.mbt:76:3-78:4@vectie/moongate-browser");
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          h$3.clock.val = 1791302450;
          failed.val = false;
          const _bind$14 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$3, true), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN16_2aasync__driverS2313(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__1(_cont_param, h$3, _cont$2, _err_cont$2));
              let _bind$16;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _bind$16 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$16 === -1) {
                return;
              } else {
                const _Some = _bind$16;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$6;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$6 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__1(_payload, h$3, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test5retry(_cont, _err_cont) {
    const failed = new _M0TPB8MutLocalGbE(true);
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (path) => failed.val ? _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"ok\":false,\"error\":\"secret-raw-error\"}")) : _M0FP36vectie18moongate_2dbrowser12cohort__test8standard(path));
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h, false), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN16_2aasync__driverS2313(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__2(_cont_param, failed, h, _cont, _err_cont));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test5retryN16_2aasync__driverS2313(new _M0DTP36vectie18moongate_2dbrowser12cohort__test53_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eretryL5StateS3278State__2(_payload, failed, h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN16_2aasync__driverS2357(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const h = _State_0._1;
          const _tmp$3 = h.context;
          const _p = "new-token";
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$3, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_p));
          const _bind$3 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h)), undefined, "cohort_test/main.mbt:120:3-120:34@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const dashboard = _M0FP36vectie18moongate_2dbrowser8testhost5asset("moongate.js");
          const _bind$4 = _M0FPB12assert__true(_M0MPC16string6String8contains(dashboard, _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2358), undefined, "cohort_test/main.mbt:122:3-122:64@vectie/moongate-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FPB12assert__true(_M0MPC16string6String8contains(dashboard, _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2359), undefined, "cohort_test/main.mbt:123:3-127:4@vectie/moongate-browser");
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FPB12assert__true(_M0MPC16string6String8contains(dashboard, _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6recordS2360), undefined, "cohort_test/main.mbt:128:3-130:4@vectie/moongate-browser");
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._2;
          const _cont = _State_1._1;
          const h$2 = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN6constrS2361);
          const _bind$7 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$2, false), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN16_2aasync__driverS2357(new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__0(_cont_param, h$2));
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
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__0(_payload, h$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 2: {
          const _$42$for_2 = _state$2;
          const _err_cont$2 = _$42$for_2._4;
          const _cont$2 = _$42$for_2._3;
          const _bind$8 = _$42$for_2._2;
          const _bind$9 = _$42$for_2._1;
          const _ = _$42$for_2._0;
          if (_ < _bind$9) {
            const reason = _bind$8[_];
            const pending = _M0FP36vectie18moongate_2dbrowser12cohort__test8deferred();
            const h$3 = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (_discard_) => _M0FP36vectie18moongate_2dbrowser3dom4prop(pending, "promise"));
            const read = _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$3, false);
            const _p$2 = "";
            const _bind$10 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser8testhost8resolved(_p$2), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$11 = _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN16_2aasync__driverS2357(new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__4(_cont_param, reason, pending, h$3, read, _, _bind$9, _bind$8, _cont$2, _err_cont$2));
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
            let _tmp$6;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$6 = _ok._0;
            } else {
              return _bind$10;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__4(_payload, reason, pending, h$3, read, _, _bind$9, _bind$8, _cont$2, _err_cont$2);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__1(undefined, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._6;
          const _cont$3 = _State_3._5;
          const _bind$10 = _State_3._4;
          const _bind$11 = _State_3._3;
          const _$2 = _State_3._2;
          const h$3 = _State_3._1;
          const _bind$12 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h$3)), undefined, "cohort_test/main.mbt:113:5-113:36@vectie/moongate-browser");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8download(h$3);
          const _p$2 = h$3.blobs;
          const _bind$13 = _M0FPB12assert__true(_p$2.len === 0, undefined, "cohort_test/main.mbt:115:5-115:36@vectie/moongate-browser");
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3679_2afor__2(_$2 + 1 | 0, _bind$11, _bind$10, _cont$3, _err_cont$3);
          continue _L;
        }
        default: {
          const _State_4 = _state$2;
          const _err_cont$4 = _State_4._9;
          const _cont$4 = _State_4._8;
          const _bind$14 = _State_4._7;
          const _bind$15 = _State_4._6;
          const _$3 = _State_4._5;
          const read = _State_4._4;
          const h$4 = _State_4._3;
          const pending = _State_4._2;
          const reason = _State_4._1;
          const location = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(h$4.context, "window"), "location");
          switch (reason) {
            case "token": {
              const _tmp$6 = h$4.context;
              const _p$3 = "replacement";
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$6, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_p$3));
              break;
            }
            case "origin": {
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(location, "origin", "http://new.invalid");
              break;
            }
            case "hash": {
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(location, "hash", "#overview");
              break;
            }
            default: {
              _M0FP36vectie18moongate_2dbrowser3dom4call(h$4.context, "invalidateCohortComparison", [reason]);
            }
          }
          const _bind$16 = h$4.calls;
          if (0 >= _bind$16.len) {
            $panic();
          }
          _M0FP36vectie18moongate_2dbrowser3dom4call(pending, "resolve", [_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(_M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(_bind$16.buf[0], [_M0FP36vectie18moongate_2dbrowser12cohort__test3row("pending")]))]);
          const _bind$17 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(read, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN16_2aasync__driverS2357(new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__3(_cont_param, h$4, _$3, _bind$15, _bind$14, _cont$4, _err_cont$4));
              let _bind$19;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _bind$19 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$19 === -1) {
                return;
              } else {
                const _Some = _bind$19;
                const _payload = _Some;
                _cont$4(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$7;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$7 = _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3678State__3(_payload, h$4, _$3, _bind$15, _bind$14, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidate(_cont, _err_cont) {
    let _bind_buf = ["Navigation", "token", "origin", "hash", "Gateway unavailable"];
    let _bind_len = 5;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    return _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidateN16_2aasync__driverS2357(new _M0DTP36vectie18moongate_2dbrowser12cohort__test58_24vectie_2fmoongate_2dbrowser_2fcohort__test_2einvalidateL5StateS3679_2afor__2(0, _bind$3, _bind$4, _cont, _err_cont));
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN16_2aasync__driverS2429(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$for_0 = _state$2;
          const _err_cont = _$42$for_0._4;
          const _cont = _$42$for_0._3;
          const _bind$3 = _$42$for_0._2;
          const _bind$4 = _$42$for_0._1;
          const _ = _$42$for_0._0;
          if (_ < _bind$4) {
            const issue = _bind$3[_];
            const bad = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (path) => {
              const item = _M0FP36vectie18moongate_2dbrowser12cohort__test3row("A");
              const data = _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(path, issue === "duplicate" ? [item, item] : [item]);
              if (issue === "time") {
                _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(data, "end_seconds", 1791302401);
              }
              if (issue === "count") {
                _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(item, "total", 3);
              }
              return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(data));
            });
            const _bind$5 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(bad, false), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$6 = _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN16_2aasync__driverS2429(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__1(_cont_param, bad, _, _bind$4, _bind$3, _cont, _err_cont));
                let _bind$7;
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _bind$7 = _ok._0;
                } else {
                  const _err$2 = _bind$6;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$7 === -1) {
                  return;
                } else {
                  const _Some = _bind$7;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              return _bind$5;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__1(_payload, bad, _, _bind$4, _bind$3, _cont, _err_cont);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
          }
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont$2 = _State_1._6;
          const _cont$2 = _State_1._5;
          const _bind$5 = _State_1._4;
          const _bind$6 = _State_1._3;
          const _$2 = _State_1._2;
          const bad = _State_1._1;
          const _bind$7 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(bad)), undefined, "cohort_test/main.mbt:160:5-160:38@vectie/moongate-browser");
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4249_2afor__0(_$2 + 1 | 0, _bind$6, _bind$5, _cont$2, _err_cont$2);
          continue _L;
        }
        default: {
          const _State_2 = _state$2;
          const _err_cont$3 = _State_2._3;
          const _cont$3 = _State_2._2;
          const h = _State_2._1;
          const report = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h));
          const _bind$8 = _M0FPB12assert__true(_M0MPC16string6String8contains(report, _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN6recordS2430), undefined, "cohort_test/main.mbt:138:3-138:49@vectie/moongate-browser");
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FPB12assert__true(_M0MPC16string6String8contains(report, _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN6recordS2431), undefined, "cohort_test/main.mbt:139:3-139:63@vectie/moongate-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          let _bind_buf = ["time", "count", "duplicate"];
          let _bind_len = 3;
          const _bind$10 = _bind_len;
          const _bind$11 = _bind_buf;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4249_2afor__0(0, _bind$10, _bind$11, _cont$3, _err_cont$3);
          continue _L;
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test9malformed(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (path) => _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(_M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(path, []))));
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h, false), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN16_2aasync__driverS2429(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__2(_cont_param, h, _cont, _err_cont));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test9malformedN16_2aasync__driverS2429(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2emalformedL5StateS4248State__2(_payload, h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test7clearedN16_2aasync__driverS2480(_state) {
    const _State_0 = _state;
    const h = _State_0._1;
    _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h, "app", "codex");
    _M0FP36vectie18moongate_2dbrowser3dom4call(h.context, "renderCohortComparison", []);
    const _bind$3 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h)), undefined, "cohort_test/main.mbt:170:3-170:34@vectie/moongate-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "retry"), "hidden"), undefined, "cohort_test/main.mbt:171:3-171:57@vectie/moongate-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FPB12assert__true(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "export"), "disabled"), undefined, "cohort_test/main.mbt:172:3-172:60@vectie/moongate-browser");
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "summary"), "textContent")), "No current comparison available", undefined, "cohort_test/main.mbt:173:3-176:4@vectie/moongate-browser");
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test7cleared(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0FP36vectie18moongate_2dbrowser12cohort__test7clearedN6constrS2481);
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h, false), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test7clearedN16_2aasync__driverS2480(new _M0DTP36vectie18moongate_2dbrowser12cohort__test55_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eclearedL5StateS4618State__0(_cont_param, h));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test7clearedN16_2aasync__driverS2480(new _M0DTP36vectie18moongate_2dbrowser12cohort__test55_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eclearedL5StateS4618State__0(_payload, h));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN16_2aasync__driverS2495(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FPB13assert__false(_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_cont_param), _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN6recordS2496), undefined, "cohort_test/main.mbt:203:3-203:77@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const h = _State_1._2;
        const unusual = _State_1._1;
        const first = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "a-provider"), "children"), 0);
        const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(first, "textContent")), unusual, undefined, "cohort_test/main.mbt:198:3-198:55@vectie/moongate-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h, "report"), "innerHTML")), "", undefined, "cohort_test/main.mbt:199:3-199:62@vectie/moongate-browser");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h));
        const _bind$5 = _M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(unusual, false);
        const _bind$6 = _M0FPB12assert__true(_M0MPC16string6String8contains(_tmp$3, new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length)), undefined, "cohort_test/main.mbt:200:3-200:61@vectie/moongate-browser");
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FPB13assert__false(_M0MPC16string6String8contains(`${_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8snapshot(h), false)}${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h))}`, _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN6recordS2497), undefined, "cohort_test/main.mbt:201:3-201:76@vectie/moongate-browser");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8download(h);
        const _bind$8 = h.blobs;
        if (0 >= _bind$8.len) {
          $panic();
        }
        const _bind$9 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_bind$8.buf[0], "text", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN16_2aasync__driverS2495(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__0(_cont_param));
            let _bind$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _bind$11 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$11 === -1) {
              return;
            } else {
              const _Some = _bind$11;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$4;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$4 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__0(_payload);
          continue;
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlist(_cont, _err_cont) {
    const h = _M0FP36vectie18moongate_2dbrowser12cohort__test7harness(undefined, undefined, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, (path) => {
      const item = _M0FP36vectie18moongate_2dbrowser12cohort__test3row(_M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN7unusualS2498);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "request_model", _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN7unusualS2498);
      let _bind_buf = ["prompt", "error_message", "api_key"];
      let _bind_len = 3;
      const _bind$3 = _bind_len;
      const _bind$4 = _bind_buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const key = _bind$4[_];
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, key, `secret-${key}`);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const data = _M0FP36vectie18moongate_2dbrowser12cohort__test8snapshot(path, [item]);
      let _bind_buf$2 = ["token", "request_id", "raw"];
      let _bind_len$2 = 3;
      const _bind$5 = _bind_len$2;
      const _bind$6 = _bind_buf$2;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$5) {
          const key = _bind$6[_];
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, key, `secret-${key}`);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie18moongate_2dbrowser8testhost8resolved(_M0FP36vectie18moongate_2dbrowser12cohort__test2ok(data));
    });
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h, false), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN16_2aasync__driverS2495(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__1(_cont_param, _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN7unusualS2498, h, _cont, _err_cont));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN16_2aasync__driverS2495(new _M0DTP36vectie18moongate_2dbrowser12cohort__test57_24vectie_2fmoongate_2dbrowser_2fcohort__test_2eallowlistL5StateS4768State__1(_payload, _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlistN7unusualS2498, h, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test5fetch(base, path, _cont, _err_cont) {
    return _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser8testhost16fixture__request(base, path, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined")), _cont, _err_cont);
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const report = _State_0._4;
          const served = _State_0._3;
          const html = _State_0._2;
          const fixture = _State_0._1;
          const _cont_param = _State_0._0;
          _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js7require("node:assert/strict", undefined), "deepEqual", [_M0FP36vectie18moongate_2dbrowser3dom4prop(_cont_param, "cohorts"), _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(fixture, "expected"), "cohorts")]);
          const out = _M0FP36vectie18moongate_2dbrowser8testhost3env("MOONGATE_COHORT_EVIDENCE");
          const _p = "";
          if (!(out === _p)) {
            _M0FP36vectie18moongate_2dbrowser8testhost5write(`${out}/displayed-comparison.txt`, `${report}\n`);
            _M0FP36vectie18moongate_2dbrowser8testhost5write(`${out}/native-snapshot.json`, `${_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_cont_param, true)}\n`);
            _M0FP36vectie18moongate_2dbrowser8testhost5write(`${out}/generated-dashboard.html`, html);
            const summary = _M0FP36vectie18moongate_2dbrowser8testhost5parse("{\"bytesMatched\":true,\"executed\":[\"moongate-core.js\",\"moongate-cohorts.js\"],\"unauthorizedStatus\":401,\"exactReportExportParity\":true}");
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(summary, "assets", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [served]));
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_M0FP36vectie18moongate_2dbrowser8testhost5write(`${out}/served-assets.json`, `${_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(summary, true)}\n`));
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
          }
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._6;
          const _cont = _State_1._5;
          const report$2 = _State_1._4;
          const served$2 = _State_1._3;
          const html$2 = _State_1._2;
          const fixture$2 = _State_1._1;
          const _cont_param$2 = _State_1._0;
          const _tmp$3 = _M0FP36vectie18moongate_2dbrowser3dom4prop(_cont_param$2, "headers");
          const _p$2 = "cache-control";
          const _bind$3 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$3, "get", [_p$2])), "no-store", undefined, "cohort_test/crossing.mbt:73:3-76:4@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_cont_param$2, "json", []), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$5 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__0(_cont_param$3, fixture$2, html$2, served$2, report$2));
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
          let _tmp$4;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$4 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__0(_payload, fixture$2, html$2, served$2, report$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._9;
          const _cont$2 = _State_2._8;
          const headers = _State_2._7;
          const report$3 = _State_2._6;
          const path = _State_2._5;
          const served$3 = _State_2._4;
          const html$3 = _State_2._3;
          const fixture$3 = _State_2._2;
          const base = _State_2._1;
          const _cont_param$3 = _State_2._0;
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "X-MoonGate-Control-Token", _cont_param$3);
          const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "headers", headers);
          const _bind$5 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser8testhost16fixture__request(base, path, options), (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__1(_cont_param$4, fixture$3, html$3, served$3, report$3, _cont$2, _err_cont$2));
              let _bind$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _bind$7 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$7 === -1) {
                return;
              } else {
                const _Some = _bind$7;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__1(_payload, fixture$3, html$3, served$3, report$3, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._9;
          const _cont$3 = _State_3._8;
          const report$4 = _State_3._7;
          const h = _State_3._6;
          const path$2 = _State_3._5;
          const served$4 = _State_3._4;
          const html$4 = _State_3._3;
          const fixture$4 = _State_3._2;
          const base$2 = _State_3._1;
          const _cont_param$4 = _State_3._0;
          const _bind$6 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_cont_param$4), `${report$4}\n`, undefined, "cohort_test/crossing.mbt:64:3-64:69@vectie/moongate-browser");
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const headers$2 = _M0FP36vectie18moongate_2dbrowser3dom3obj();
          const _bind$7 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(h.context, "acquireControlToken", []), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__2(_cont_param$5, base$2, fixture$4, html$4, served$4, path$2, report$4, headers$2, _cont$3, _err_cont$3));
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
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$8 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$9 = _tmp$8;
          if (_tmp$9.$tag === 1) {
            const _Some = _tmp$9;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__2(_payload, base$2, fixture$4, html$4, served$4, path$2, report$4, headers$2, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 4: {
          const _State_4 = _state$2;
          const _err_cont$4 = _State_4._8;
          const _cont$4 = _State_4._7;
          const h$2 = _State_4._6;
          const path$3 = _State_4._5;
          const served$5 = _State_4._4;
          const html$5 = _State_4._3;
          const fixture$5 = _State_4._2;
          const base$3 = _State_4._1;
          const data = _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8snapshot(h$2);
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
            const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "proxy_interval_rows"), false), "30", undefined, "cohort_test/crossing.mbt:42:3-42:59@vectie/moongate-browser");
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "missing_request_model_unclassified"), false), "1", undefined, "cohort_test/crossing.mbt:43:3-43:73@vectie/moongate-browser");
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
            const _bind$10 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "imported_excluded"), false), "1", undefined, "cohort_test/crossing.mbt:44:3-44:56@vectie/moongate-browser");
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _ok._0;
            } else {
              return _bind$10;
            }
            _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h$2, "a-model", "request-moon");
            _M0FP36vectie18moongate_2dbrowser3dom4call(h$2.context, "renderCohortComparison", []);
            _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h$2, "b-provider", "provider-a");
            _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6change(h$2, "b-provider");
            const report$5 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness6report(h$2));
            let _bind_buf = ["A: provider ID \"provider-A\"; explicit request model \"request-moon\"\nRequests: 27; successful 2xx without recorded error: 23", "Status proportions: 2xx 24/27 (88.9%); 4xx 1/27 (3.7%); 5xx 1/27 (3.7%); other 1/27 (3.7%)", "Successful elapsed latency: n=22; p50 100, p95 190, p99 200 ms", "First accepted stream event: n=20; p50 10, p95 19, p99 20 ms", "First-event coverage: 20/23 (87.0%)", "B: provider ID \"provider-a\"; explicit request model \"request-moon\"\nRequests: 1"];
            let _bind_len = 6;
            const _bind$11 = _bind_len;
            const _bind$12 = _bind_buf;
            let _tmp$10 = 0;
            while (true) {
              const _ = _tmp$10;
              if (_ < _bind$11) {
                const part = _bind$12[_];
                const _bind$13 = _M0FPB12assert__true(_M0MPC16string6String8contains(report$5, new _M0TPC16string10StringView(part, 0, part.length)), new _M0TPC16string10StringView(part, 0, part.length), "cohort_test/crossing.mbt:57:5-57:49@vectie/moongate-browser");
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _ok._0;
                } else {
                  return _bind$13;
                }
                _tmp$10 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let _bind_buf$2 = ["secret-", "private-request", "failed-request-model"];
            let _bind_len$2 = 3;
            const _bind$13 = _bind_len$2;
            const _bind$14 = _bind_buf$2;
            let _tmp$11 = 0;
            while (true) {
              const _ = _tmp$11;
              if (_ < _bind$13) {
                const marker = _bind$14[_];
                const _bind$15 = _M0FPB13assert__false(_M0MPC16string6String8contains(`${report$5}${_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(data, false)}`, new _M0TPC16string10StringView(marker, 0, marker.length)), undefined, "cohort_test/crossing.mbt:60:5-60:57@vectie/moongate-browser");
                if (_bind$15.$tag === 1) {
                  const _ok = _bind$15;
                  _ok._0;
                } else {
                  return _bind$15;
                }
                _tmp$11 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$15 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h$2, "report"), "textContent")), report$5, undefined, "cohort_test/crossing.mbt:62:3-62:68@vectie/moongate-browser");
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness8download(h$2);
            const _bind$16 = h$2.blobs;
            if (0 >= _bind$16.len) {
              $panic();
            }
            const _bind$17 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_bind$16.buf[0], "text", []), (_cont_param$5) => {
              let _err;
              _L$2: {
                const _bind$18 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__3(_cont_param$5, base$3, fixture$5, html$5, served$5, path$3, h$2, report$5, _cont$4, _err_cont$4));
                let _bind$19;
                if (_bind$18.$tag === 1) {
                  const _ok = _bind$18;
                  _bind$19 = _ok._0;
                } else {
                  const _err$2 = _bind$18;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$19 === -1) {
                  return;
                } else {
                  const _Some = _bind$19;
                  const _payload = _Some;
                  _cont$4(_payload);
                  return;
                }
              }
              _err_cont$4(_err);
            }, _err_cont$4);
            let _tmp$12;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$12 = _ok._0;
            } else {
              return _bind$17;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__3(_payload, base$3, fixture$5, html$5, served$5, path$3, h$2, report$5, _cont$4, _err_cont$4);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            const _bind$8 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness7element(h$2, "status"), "textContent"));
            const _bind$9 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length), "cohort_test/crossing.mbt:40:5-40:57@vectie/moongate-browser");
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
          }
        }
        case 5: {
          const _State_5 = _state$2;
          const _err_cont$5 = _State_5._8;
          const _cont$5 = _State_5._7;
          const path$4 = _State_5._6;
          const served$6 = _State_5._5;
          const html$6 = _State_5._4;
          const end = _State_5._3;
          const fixture$6 = _State_5._2;
          const base$4 = _State_5._1;
          const _cont_param$5 = _State_5._0;
          const _bind$8 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(_cont_param$5, "status"), false), "401", undefined, "cohort_test/crossing.mbt:34:3-34:55@vectie/moongate-browser");
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
          const h$3 = _M0FP36vectie18moongate_2dbrowser12cohort__test15harness_2einner(base$4, end, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(served$6), undefined);
          _M0MP36vectie18moongate_2dbrowser12cohort__test7Harness3set(h$3, "app", "codex");
          const _bind$9 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0MP36vectie18moongate_2dbrowser12cohort__test7Harness15capture_2einner(h$3, false), (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__4(_cont_param$6, base$4, fixture$6, html$6, served$6, path$4, h$3, _cont$5, _err_cont$5));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$11 === -1) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$10 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__4(_payload, base$4, fixture$6, html$6, served$6, path$4, h$3, _cont$5, _err_cont$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 6: {
          const _State_6 = _state$2;
          const _err_cont$6 = _State_6._7;
          const _cont$6 = _State_6._6;
          const served$7 = _State_6._5;
          const html$7 = _State_6._4;
          const end$2 = _State_6._3;
          const fixture$7 = _State_6._2;
          const base$5 = _State_6._1;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "/operations/cohort-snapshot?appType=codex&streaming=all&period=24h&end=";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, end$2);
          const path$5 = _string_builder.val;
          const _bind$10 = _M0FP36vectie18moongate_2dbrowser12cohort__test5fetch(base$5, path$5, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__5(_cont_param$6, base$5, fixture$7, end$2, html$7, served$7, path$5, _cont$6, _err_cont$6));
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
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$12;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$12 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__5(_payload, base$5, fixture$7, end$2, html$7, served$7, path$5, _cont$6, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 7: {
          const _$42$while_7 = _state$2;
          const _err_cont$7 = _$42$while_7._7;
          const _cont$7 = _$42$while_7._6;
          const pattern = _$42$while_7._5;
          const served$8 = _$42$while_7._4;
          const html$8 = _$42$while_7._3;
          const end$3 = _$42$while_7._2;
          const fixture$8 = _$42$while_7._1;
          const base$6 = _$42$while_7._0;
          const found = _M0FP36vectie18moongate_2dbrowser3dom4call(pattern, "exec", [html$8]);
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(found)) {
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__6(undefined, base$6, fixture$8, end$3, html$8, served$8, _cont$7, _err_cont$7);
            continue _L;
          }
          const path$6 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(found, 1);
          if (_M0MPC16string6String11has__prefix(path$6, _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2551)) {
            const url = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [path$6, base$6]);
            const name = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(url, "pathname")), 8, undefined));
            const _bind$11 = _M0FP36vectie18moongate_2dbrowser12cohort__test5fetch(base$6, path$6, (_cont_param$6) => {
              let _err;
              _L$2: {
                const _bind$12 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__10(_cont_param$6, base$6, fixture$8, end$3, html$8, served$8, pattern, name, _cont$7, _err_cont$7));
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
                  _cont$7(_payload);
                  return;
                }
              }
              _err_cont$7(_err);
            }, _err_cont$7);
            let _tmp$14;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$14 = _ok._0;
            } else {
              return _bind$11;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__10(_payload, base$6, fixture$8, end$3, html$8, served$8, pattern, name, _cont$7, _err_cont$7);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            }
          } else {
            const _bind$11 = _M0FPB4failGuE(_M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2552, "cohort_test/crossing.mbt:23:46-23:75@vectie/moongate-browser");
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _ok._0;
            } else {
              return _bind$11;
            }
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__8(undefined, base$6, fixture$8, end$3, html$8, served$8, pattern, _cont$7, _err_cont$7);
            continue _L;
          }
        }
        case 8: {
          const _State_8 = _state$2;
          const _err_cont$8 = _State_8._8;
          const _cont$8 = _State_8._7;
          const pattern$2 = _State_8._6;
          const served$9 = _State_8._5;
          const html$9 = _State_8._4;
          const end$4 = _State_8._3;
          const fixture$9 = _State_8._2;
          const base$7 = _State_8._1;
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS50811_2awhile__7(base$7, fixture$9, end$4, html$9, served$9, pattern$2, _cont$8, _err_cont$8);
          continue _L;
        }
        case 9: {
          const _State_9 = _state$2;
          const _err_cont$9 = _State_9._9;
          const _cont$9 = _State_9._8;
          const name = _State_9._7;
          const pattern$3 = _State_9._6;
          const served$10 = _State_9._5;
          const html$10 = _State_9._4;
          const end$5 = _State_9._3;
          const fixture$10 = _State_9._2;
          const base$8 = _State_9._1;
          const _cont_param$6 = _State_9._0;
          const bytes = _M0FP36vectie18moongate_2dbrowser3dom4text(_cont_param$6);
          const _bind$11 = _M0FPB12assert__true(bytes === _M0FP36vectie18moongate_2dbrowser8testhost5asset(name), new _M0TPC16string10StringView(name, 0, name.length), "cohort_test/crossing.mbt:29:5-29:48@vectie/moongate-browser");
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__8(_M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(served$10, name, bytes), base$8, fixture$10, end$5, html$10, served$10, pattern$3, _cont$9, _err_cont$9);
          continue _L;
        }
        case 10: {
          const _State_10 = _state$2;
          const _err_cont$10 = _State_10._9;
          const _cont$10 = _State_10._8;
          const name$2 = _State_10._7;
          const pattern$4 = _State_10._6;
          const served$11 = _State_10._5;
          const html$11 = _State_10._4;
          const end$6 = _State_10._3;
          const fixture$11 = _State_10._2;
          const base$9 = _State_10._1;
          const _cont_param$7 = _State_10._0;
          const _bind$12 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moongate_2dbrowser8testhost12json_2einner(_M0FP36vectie18moongate_2dbrowser3dom4prop(_cont_param$7, "status"), false), "200", undefined, "cohort_test/crossing.mbt:27:5-27:53@vectie/moongate-browser");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_cont_param$7, "text", []), (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__9(_cont_param$8, base$9, fixture$11, end$6, html$11, served$11, pattern$4, name$2, _cont$10, _err_cont$10));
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
                _cont$10(_payload);
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$14 = _ok._0;
          } else {
            return _bind$13;
          }
          const _tmp$15 = _tmp$14;
          if (_tmp$15.$tag === 1) {
            const _Some = _tmp$15;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5088State__9(_payload, base$9, fixture$11, end$6, html$11, served$11, pattern$4, name$2, _cont$10, _err_cont$10);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 11: {
          const _State_11 = _state$2;
          const _err_cont$11 = _State_11._5;
          const _cont$11 = _State_11._4;
          const end$7 = _State_11._3;
          const fixture$12 = _State_11._2;
          const base$10 = _State_11._1;
          const _cont_param$8 = _State_11._0;
          const html$12 = _M0FP36vectie18moongate_2dbrowser3dom4text(_cont_param$8);
          const _bind$14 = _M0FPB12assert__true(_M0MPC16string6String8contains(html$12, _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN6recordS2553), undefined, "cohort_test/crossing.mbt:12:3-12:53@vectie/moongate-browser");
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const served$12 = _M0FP36vectie18moongate_2dbrowser3dom3obj();
          const pattern$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), ["<script[^>]+src=\"([^\"]+)\"", "g"]);
          _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS50811_2awhile__7(base$10, fixture$12, end$7, html$12, served$12, pattern$5, _cont$11, _err_cont$11);
          continue _L;
        }
        default: {
          const _State_12 = _state$2;
          const _err_cont$12 = _State_12._5;
          const _cont$12 = _State_12._4;
          const end$8 = _State_12._3;
          const fixture$13 = _State_12._2;
          const base$11 = _State_12._1;
          const _cont_param$9 = _State_12._0;
          const _bind$15 = _M0FP36vectie18moongate_2dbrowser8testhost4wait(_M0FP36vectie18moongate_2dbrowser3dom4call(_cont_param$9, "text", []), (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__11(_cont_param$10, base$11, fixture$13, end$8, _cont$12, _err_cont$12));
              let _bind$17;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _bind$17 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$17 === -1) {
                return;
              } else {
                const _Some = _bind$17;
                const _payload = _Some;
                _cont$12(_payload);
                return;
              }
            }
            _err_cont$12(_err);
          }, _err_cont$12);
          let _tmp$16;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$16 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$17 = _tmp$16;
          if (_tmp$17.$tag === 1) {
            const _Some = _tmp$17;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__11(_payload, base$11, fixture$13, end$8, _cont$12, _err_cont$12);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser12cohort__test8crossing(_cont, _err_cont) {
    const base = _M0FP36vectie18moongate_2dbrowser8testhost3env("MOONGATE_COHORT_TEST_URL");
    const fixture = _M0FP36vectie18moongate_2dbrowser8testhost5parse(_M0FP36vectie18moongate_2dbrowser8testhost4read(_M0FP36vectie18moongate_2dbrowser8testhost3env("MOONGATE_COHORT_TEST_FIXTURE")));
    const end = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(fixture, "end");
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser12cohort__test5fetch(base, "/ui/rabbita", (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__12(_cont_param, base, fixture, end, _cont, _err_cont));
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
      return _M0FP36vectie18moongate_2dbrowser12cohort__test8crossingN16_2aasync__driverS2550(new _M0DTP36vectie18moongate_2dbrowser12cohort__test56_24vectie_2fmoongate_2dbrowser_2fcohort__test_2ecrossingL5StateS5089State__12(_payload, base, fixture, end, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    }
  }
  (() => {
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("one snapshot drives exact selectors, report and allowlisted download", _M0FP36vectie18moongate_2dbrowser12cohort__test5basic, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("reversed A-B-A replies cannot revive stale reports", _M0FP36vectie18moongate_2dbrowser12cohort__test8reversed, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("retry holds UTC bounds and refresh advances them", _M0FP36vectie18moongate_2dbrowser12cohort__test5retry, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("navigation, control, gateway or health changes block pending exports", _M0FP36vectie18moongate_2dbrowser12cohort__test10invalidate, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("empty and malformed snapshots fail closed", _M0FP36vectie18moongate_2dbrowser12cohort__test9malformed, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("cleared comparisons cannot restore stale reports", _M0FP36vectie18moongate_2dbrowser12cohort__test7cleared, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("metadata remains literal and no extra properties enter exports", _M0FP36vectie18moongate_2dbrowser12cohort__test9allowlist, false);
    _M0FP36vectie18moongate_2dbrowser8testhost16scenario_2einner("authenticated native HTTP, served assets and exact export", _M0FP36vectie18moongate_2dbrowser12cohort__test8crossing, _M0FP36vectie18moongate_2dbrowser8testhost3env("MOONGATE_COHORT_TEST_URL") === "");
  })();
})();
