// Generated from MoonBit in browser/cohorts. See browser/README.md.
(() => {
  function _M0TP36vectie18moongate_2dbrowser7cohorts7Capture(param0, param1, param2, param3, param4) {
    this.generation = param0;
    this.query = param1;
    this.snapshot = param2;
    this.token = param3;
    this.origin = param4;
  }
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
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
  function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPB7FailureE2Ok.prototype.$tag = 1;
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB3MapGUssEbE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGUssEbE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB9ArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUUssEbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
    this.val = param0;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser7cohorts5state = new _M0TP36vectie18moongate_2dbrowser7cohorts7Capture(0, _M0FP36vectie18moongate_2dbrowser7cohorts3nil(), _M0FP36vectie18moongate_2dbrowser7cohorts3nil(), _M0FP36vectie18moongate_2dbrowser7cohorts3nil(), "");
  var _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN6recordS624 = new _M0TPC16string10StringView(", ", 0, 2);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser7cohorts8populateN5tupleS721 = { _0: "a", _1: 0 };
  var _M0FP36vectie18moongate_2dbrowser7cohorts15copy__timestampN6recordS524 = new _M0TPC16string10StringView("Invalid UTC timestamp", 0, 21);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8cardinalN6recordS508 = new _M0TPC16string10StringView("Negative count", 0, 14);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8cardinalN6recordS509 = new _M0TPC16string10StringView("Invalid snapshot count", 0, 22);
  var _M0FP36vectie18moongate_2dbrowser7cohorts11array__sizeN6recordS514 = new _M0TPC16string10StringView("Expected an array", 0, 17);
  var _M0FP36vectie18moongate_2dbrowser7cohorts11percentilesN6recordS530 = new _M0TPC16string10StringView("Invalid empty sample", 0, 20);
  var _M0FP36vectie18moongate_2dbrowser7cohorts11percentilesN6recordS531 = new _M0TPC16string10StringView("Missing percentiles", 0, 19);
  var _M0FP36vectie18moongate_2dbrowser7cohorts13response__mixN6recordS543 = new _M0TPC16string10StringView("Invalid model", 0, 13);
  var _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS552 = new _M0TPC16string10StringView("Inconsistent cohort counts", 0, 26);
  var _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS553 = new _M0TPC16string10StringView("Invalid cohort identity", 0, 23);
  var _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS554 = new _M0TPC16string10StringView("Invalid cohort", 0, 14);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS572 = new _M0TPC16string10StringView("Invalid period", 0, 14);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS573 = new _M0TPC16string10StringView("Incomplete cohorts", 0, 18);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS574 = new _M0TPC16string10StringView("Snapshot bounds mismatch", 0, 24);
  var _M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS575 = new _M0TPC16string10StringView("Snapshot query mismatch", 0, 23);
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
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < len) {
          const _tmp$2 = dst_offset + i | 0;
          const _tmp$3 = src_offset + i | 0;
          if (_tmp$2 >>> 0 < dst.length) {
            dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp = len - 1 | 0;
      let _tmp$2 = len > 0;
      while (true) {
        const i = _tmp;
        const _more = _tmp$2;
        if (_more) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp = i - 1 | 0;
          _tmp$2 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
    const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
    _p.method_table.method_2(_p.self, obj);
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
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp;
    if (allocate_len >= 0) {
      let _tmp$2;
      if (len >= 0) {
        let _tmp$3;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, len);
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
  function _M0MPB6Hasher7combineGUssEE(self, value) {
    _M0IPC15tuple6Tuple2PB4Hash13hash__combineGssE(value, self);
  }
  function _M0MPB6Hasher7combineGsE(self, value) {
    _M0IPC16string6StringPB4Hash13hash__combine(value, self);
  }
  function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGssE(self, hasher) {
    const _a = self._0;
    const _b = self._1;
    _M0MPB6Hasher7combineGsE(hasher, _a);
    _M0MPB6Hasher7combineGsE(hasher, _b);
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
  function _M0IP016_24default__implPB4Hash4hashGUssEE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGUssEE(h, self);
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
        let _tmp;
        const _p = self.charCodeAt(start);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(start - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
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
          let _tmp;
          const _p = self.charCodeAt(_e);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = self.charCodeAt(_e - 1 | 0);
            _tmp = _p$2 >= 55296 && _p$2 <= 56319;
          } else {
            _tmp = false;
          }
          if (_tmp) {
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
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0FPB4failGiE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0FPB4failGuE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0FPB4failGdE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
    self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
  }
  function _M0MPC16string6String8find__by(self, pred) {
    const _p = new _M0TPC16string10StringView(self, 0, self.length);
    const _p$2 = _p.str;
    const _p$3 = _p.start;
    const _p$4 = _p.end;
    let _tmp = _p$3;
    let _tmp$2 = 0;
    while (true) {
      const _p$5 = _tmp;
      const _p$6 = _tmp$2;
      if (_p$5 < _p$4) {
        let _p$7;
        let _p$8;
        _L: {
          const _p$9 = _p$2.charCodeAt(_p$5);
          if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
            const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
            if (_p$10 >= 56320 && _p$10 <= 57343) {
              const _tmp$3 = _p$5 + 2 | 0;
              const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
              _p$7 = _tmp$3;
              _p$8 = _p$11;
              break _L;
            } else {
              const _tmp$3 = _p$5 + 1 | 0;
              const _p$11 = _p$9;
              _p$7 = _tmp$3;
              _p$8 = _p$11;
              break _L;
            }
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$10 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$10;
            break _L;
          }
        }
        if (pred(_p$8)) {
          return _p$6;
        }
        _tmp = _p$7;
        const _p$9 = _p$8;
        _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
        continue;
      } else {
        return undefined;
      }
    }
  }
  function _M0FPB23array__growth__capacity(current, len, required) {
    if (required < len) {
      $panic("Array capacity overflow");
    }
    const start = current === 0 ? 8 : current;
    let _tmp = start;
    while (true) {
      const space = _tmp;
      if (space < required) {
        const next = Math.imul(space, 2) | 0;
        if (next <= space) {
          return required;
        }
        _tmp = next;
        continue;
      } else {
        return space;
      }
    }
  }
  function _M0MPC15array5Array8capacityGsE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGsE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGsE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGsE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGsE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC14char4Char20is__ascii__lowercase(self) {
    return self >= 97 && self <= 122;
  }
  function _M0MPC16string6String9to__upper(self) {
    const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__lowercase(c));
    if (_bind === undefined) {
      return self;
    } else {
      const _Some = _bind;
      const _idx = _Some;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
      const head = new _M0TPC16string10StringView(self, 0, _idx);
      _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
      const _bind_end = self.length;
      let _tmp = _idx;
      while (true) {
        const _string_index = _tmp;
        if (_string_index < _bind_end) {
          let _decoded_next_string_index;
          let _decoded_char;
          _L: {
            const _bind$2 = self.charCodeAt(_string_index);
            if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
              const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
              if (_bind$3 >= 56320 && _bind$3 <= 57343) {
                const _tmp$2 = _string_index + 2 | 0;
                const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
                _decoded_next_string_index = _tmp$2;
                _decoded_char = _p;
                break _L;
              } else {
                const _tmp$2 = _string_index + 1 | 0;
                const _p = _bind$2;
                _decoded_next_string_index = _tmp$2;
                _decoded_char = _p;
                break _L;
              }
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          }
          if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
          } else {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          }
          _tmp = _decoded_next_string_index;
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
  function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
    return new _M0TPC16string10StringView(self, 0, self.length);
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
        const _bind = _x_end - _x_start | 0;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
            _tmp = _ + 1 | 0;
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
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
    if (self === undefined) {
      return default$$;
    } else {
      const _Some = self;
      const _t = _Some;
      return _t;
    }
  }
  function _M0FPB21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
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
  function _M0FPB8new__mapGsbE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
  }
  function _M0FPB8new__mapGUssEbE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGUssEbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
  }
  function _M0FPB21capacity__for__length(length) {
    if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPB21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Map capacity overflow");
    }
  }
  function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
    const _bind = self.tail;
    if (_bind === -1) {
      self.head = entry;
    } else {
      const _tmp = self.entries;
      const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _tmp$2.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry) {
    const _bind = self.tail;
    if (_bind === -1) {
      self.head = entry;
    } else {
      const _tmp = self.entries;
      const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _tmp$2.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
    const _bind = entry.next;
    if (_bind === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10set__entryGUssEbE(self, entry, new_idx) {
    const _bind = entry.next;
    if (_bind === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
    let _tmp = entry.psl + 1 | 0;
    let _tmp$2 = idx + 1 & self.capacity_mask;
    let _tmp$3 = entry;
    while (true) {
      const psl = _tmp;
      const idx$2 = _tmp$2;
      const entry$2 = _tmp$3;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
          _tmp = _curr_entry.psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          _tmp$3 = _curr_entry;
          continue;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map10push__awayGUssEbE(self, idx, entry) {
    let _tmp = entry.psl + 1 | 0;
    let _tmp$2 = idx + 1 & self.capacity_mask;
    let _tmp$3 = entry;
    while (true) {
      const psl = _tmp;
      const idx$2 = _tmp$2;
      const entry$2 = _tmp$3;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUssEbE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGUssEbE(self, entry$2, idx$2);
          _tmp = _curr_entry.psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          _tmp$3 = _curr_entry;
          continue;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
    const hash = outer.hash;
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsbE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGUssEbE(self, outer) {
    const hash = outer.hash;
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGUssEbE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGsbE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp = old_head;
    while (true) {
      const x = _tmp;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGsbE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map4growGUssEbE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp = old_head;
    while (true) {
      const x = _tmp;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGUssEbE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsbE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGUssEbE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUssEbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUssEbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        let _tmp$3;
        if (_curr_entry.hash === hash) {
          const _p = _curr_entry.key;
          _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGUssEbE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGUssEbE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGUssEbE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGUssEbE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGsbE(self, key, value) {
    _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGUssEbE(self, key, value) {
    _M0MPB3Map15set__with__hashGUssEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
  }
  function _M0MPB3Map3MapGsbE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsbE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsbE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGUssEbE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGUssEbE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGUssEbE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map8containsGsbE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGUssEbE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGUssEE(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        let _tmp$3;
        if (_entry.hash === hash) {
          const _p = _entry.key;
          _tmp$3 = _p._0 === key._0 && _p._1 === key._1;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB6Hasher15combine__string(self, value) {
    const _bind = value.length;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        _M0MPB6Hasher13combine__uint(self, value.charCodeAt(i));
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0IPC16string6StringPB4Hash13hash__combine(self, hasher) {
    _M0MPB6Hasher15combine__string(hasher, self);
  }
  function _M0IPC16string6StringPB4Hash4hash(self) {
    let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        acc = (acc >>> 0) + (4 >>> 0) | 0;
        const v = self.charCodeAt(i);
        acc = _M0FPB13consume4__acc(acc, v);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FPB13finalize__acc(acc);
  }
  function _M0MPC15array5Array3getGsE(self, index) {
    const len = self.len;
    return index >= 0 && index < len ? self.buf[index] : undefined;
  }
  function _M0MPC15array5Array8containsGsE(self, value) {
    const _bind = self.len;
    const _bind$2 = self.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const v = _bind$2[_];
        if (v === value) {
          return true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return false;
      }
    }
  }
  function _M0MPC15array5Array4joinGsE(self, separator) {
    return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(self, key) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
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
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        f(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(list, i));
        _tmp = i + 1 | 0;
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
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "getElementById", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom2on(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts3nil() {
    const n = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return n;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts4same(left, right) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "is", [left, right]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6freeze(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "freeze", [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(v) {
    if (_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isSafeInteger", [v])) {
      const n = v;
      return n >= 0 ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(n) : _M0FPB4failGdE(_M0FP36vectie18moongate_2dbrowser7cohorts8cardinalN6recordS508, "cohorts/validate.mbt:29:25-29:47@vectie/moongate-browser");
    } else {
      return _M0FPB4failGdE(_M0FP36vectie18moongate_2dbrowser7cohorts8cardinalN6recordS509, "cohorts/validate.mbt:26:5-26:35@vectie/moongate-browser");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts5count(data, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(data, key);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts11array__size(values) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [values]) ? new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(values, "length")) : _M0FPB4failGiE(_M0FP36vectie18moongate_2dbrowser7cohorts11array__sizeN6recordS514, "cohorts/validate.mbt:41:5-41:30@vectie/moongate-browser");
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts12copy__counts(target, source, keys) {
    const _bind = keys.len;
    const _bind$2 = keys.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const _bind$3 = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(_M0FP36vectie18moongate_2dbrowser3dom4prop(source, key));
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(target, key, _tmp$2);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts15copy__timestamp(target, source, key) {
    const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(source, key);
    if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(value)) {
      const valid = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), ["^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?Z$"]);
      if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) && _M0FP36vectie18moongate_2dbrowser3dom4call(valid, "test", [value])) {
      } else {
        const _bind = _M0FPB4failGuE(_M0FP36vectie18moongate_2dbrowser7cohorts15copy__timestampN6recordS524, "cohorts/validate.mbt:65:7-65:36@vectie/moongate-browser");
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
      }
    }
    return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, value));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts11percentiles(raw) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(raw)) {
      const _bind = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "sample_count"));
      let samples;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        samples = _ok._0;
      } else {
        return _bind;
      }
      const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(result, "sample_count", samples);
      let _bind_buf = ["p50_ms", "p95_ms", "p99_ms"];
      let _bind_len = 3;
      const _bind$2 = _bind_len;
      const _bind$3 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const key = _bind$3[_];
          const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(raw, key);
          if (samples === 0) {
            if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(value)) {
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, key, _M0FP36vectie18moongate_2dbrowser7cohorts3nil());
            } else {
              const _bind$4 = _M0FPB4failGuE(_M0FP36vectie18moongate_2dbrowser7cohorts11percentilesN6recordS530, "cohorts/validate.mbt:80:36-80:64@vectie/moongate-browser");
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          } else {
            const _bind$4 = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(value);
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              return _bind$4;
            }
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(result, key, _tmp$2);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie18moongate_2dbrowser7cohorts6freeze(result));
    } else {
      return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts11percentilesN6recordS531, "cohorts/validate.mbt:73:29-73:56@vectie/moongate-browser");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts13response__mix(raw) {
    const _bind = _M0FP36vectie18moongate_2dbrowser7cohorts11array__size(raw);
    let n;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      n = _ok._0;
    } else {
      return _bind;
    }
    const rows = $make_array_len_and_init(n, _M0FP36vectie18moongate_2dbrowser7cohorts3nil());
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const pair = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(raw, i);
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(pair) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(pair, "model"))) {
          const entry = _M0FP36vectie18moongate_2dbrowser3dom3obj();
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "model", _M0FP36vectie18moongate_2dbrowser3dom4prop(pair, "model"));
          const _bind$2 = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(_M0FP36vectie18moongate_2dbrowser3dom4prop(pair, "count"));
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(entry, "count", _tmp$2);
          if (i >>> 0 < rows.length) {
            rows[i] = _M0FP36vectie18moongate_2dbrowser7cohorts6freeze(entry);
          } else {
            $oob();
          }
        } else {
          const _bind$2 = _M0FPB4failGuE(_M0FP36vectie18moongate_2dbrowser7cohorts13response__mixN6recordS543, "cohorts/validate.mbt:96:7-96:28@vectie/moongate-browser");
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie18moongate_2dbrowser7cohorts6freeze(rows));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, key) {
    return _M0FP36vectie18moongate_2dbrowser7cohorts5count(result, key);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6cohort(raw, identities) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(raw)) {
      const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "provider_id"));
      const model = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "request_model"));
      const key = { _0: id, _1: model };
      let _tmp;
      const _p = "";
      if (!(id === _p)) {
        let _tmp$2;
        const _p$2 = "";
        if (!(model === _p$2)) {
          _tmp$2 = !_M0MPB3Map8containsGUssEbE(identities, key);
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0MPB3Map3setGUssEbE(identities, key, true);
        const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "provider_id", id);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "request_model", model);
        const _bind = _M0FP36vectie18moongate_2dbrowser7cohorts12copy__counts(result, raw, new _M0TPB5ArrayGsE(["total", "status_2xx", "status_4xx", "status_5xx", "status_other", "successful", "unsuccessful_excluded", "invalid_latency_excluded", "streaming_successful", "missing_first_event_excluded", "invalid_first_event_excluded", "first_event_invalid_elapsed_excluded", "missing_successful_response_model"], 13));
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0FP36vectie18moongate_2dbrowser7cohorts11percentiles(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "latency"));
        let latency;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          latency = _ok._0;
        } else {
          return _bind$2;
        }
        const _bind$3 = _M0FP36vectie18moongate_2dbrowser7cohorts11percentiles(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "first_event"));
        let first;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          first = _ok._0;
        } else {
          return _bind$3;
        }
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "latency", latency);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "first_event", first);
        let _bind_buf = ["oldest_utc", "newest_utc"];
        let _bind_len = 2;
        const _bind$4 = _bind_len;
        const _bind$5 = _bind_buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const name = _bind$5[_];
            const _bind$6 = _M0FP36vectie18moongate_2dbrowser7cohorts15copy__timestamp(result, raw, name);
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _ok._0;
            } else {
              return _bind$6;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$6 = _M0FP36vectie18moongate_2dbrowser7cohorts13response__mix(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "successful_response_model_mix"));
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "successful_response_model_mix", _tmp$3);
        return _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "status_2xx") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "status_4xx") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "status_5xx") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "status_other") === _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "total") && (_M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "successful") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "unsuccessful_excluded") === _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "total") && (_M0FP36vectie18moongate_2dbrowser7cohorts5count(latency, "sample_count") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "invalid_latency_excluded") === _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "successful") && _M0FP36vectie18moongate_2dbrowser7cohorts5count(first, "sample_count") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "missing_first_event_excluded") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "invalid_first_event_excluded") + _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "first_event_invalid_elapsed_excluded") === _M0FP36vectie18moongate_2dbrowser7cohorts6cohortN1nS551(result, "streaming_successful"))) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie18moongate_2dbrowser7cohorts6freeze(result)) : _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS552, "cohorts/validate.mbt:147:5-147:39@vectie/moongate-browser");
      } else {
        return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS553, "cohorts/validate.mbt:113:5-113:36@vectie/moongate-browser");
      }
    } else {
      return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts6cohortN6recordS554, "cohorts/validate.mbt:108:29-108:51@vectie/moongate-browser");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8validate(raw, query) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(raw) && (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "schema")) === "moongate.retained-cohorts.v1" && (_M0FP36vectie18moongate_2dbrowser7cohorts4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "app_type"), _M0FP36vectie18moongate_2dbrowser3dom4prop(query, "appType")) && (_M0FP36vectie18moongate_2dbrowser7cohorts4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "streaming"), _M0FP36vectie18moongate_2dbrowser3dom4prop(query, "streaming")) && (_M0FP36vectie18moongate_2dbrowser7cohorts4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "period"), _M0FP36vectie18moongate_2dbrowser3dom4prop(query, "period")) && _M0FP36vectie18moongate_2dbrowser7cohorts4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "end_seconds"), _M0FP36vectie18moongate_2dbrowser3dom4prop(query, "end"))))))) {
      const _bind = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(_M0FP36vectie18moongate_2dbrowser3dom4prop(query, "end"));
      let end;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        end = _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(query, "period"));
      let duration;
      switch (_bind$2) {
        case "24h": {
          duration = 86400;
          break;
        }
        case "7d": {
          duration = 604800;
          break;
        }
        case "30d": {
          duration = 2592000;
          break;
        }
        case "all": {
          duration = end;
          break;
        }
        default: {
          const _bind$3 = _M0FPB4failGdE(_M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS572, "cohorts/validate.mbt:170:10-170:32@vectie/moongate-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            duration = _ok._0;
          } else {
            return _bind$3;
          }
        }
      }
      const source = _M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "cohorts");
      const _bind$4 = _M0FP36vectie18moongate_2dbrowser7cohorts11array__size(source);
      let n;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        n = _ok._0;
      } else {
        return _bind$4;
      }
      let _tmp;
      if (n <= 500) {
        const _bind$5 = _M0FP36vectie18moongate_2dbrowser7cohorts8cardinal(_M0FP36vectie18moongate_2dbrowser3dom4prop(raw, "start_seconds"));
        let _tmp$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$2 = _ok._0;
        } else {
          return _bind$5;
        }
        _tmp = _tmp$2 === end - duration;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
        let _bind_buf = ["schema", "app_type", "streaming", "period"];
        let _bind_len = 4;
        const _bind$5 = _bind_len;
        const _bind$6 = _bind_buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$5) {
            const key = _bind$6[_];
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(raw, key));
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$7 = _M0FP36vectie18moongate_2dbrowser7cohorts12copy__counts(result, raw, new _M0TPB5ArrayGsE(["start_seconds", "end_seconds", "captured_at_ms", "retained_rows", "proxy_interval_rows", "imported_excluded", "outside_interval_excluded", "invalid_timestamp_excluded", "missing_request_model_unclassified", "missing_provider_id_unclassified", "row_limit", "response_byte_limit"], 12));
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        let _bind_buf$2 = ["start_utc", "end_utc_exclusive", "captured_at_utc", "oldest_utc", "newest_utc"];
        let _bind_len$2 = 5;
        const _bind$8 = _bind_len$2;
        const _bind$9 = _bind_buf$2;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$8) {
            const key = _bind$9[_];
            const _bind$10 = _M0FP36vectie18moongate_2dbrowser7cohorts15copy__timestamp(result, raw, key);
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _ok._0;
            } else {
              return _bind$10;
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$10 = [];
        const keys = _M0MPB3Map3MapGUssEbE(new _M0TPB9ArrayViewGUUssEbEE(_bind$10, 0, 0), undefined);
        const rows = $make_array_len_and_init(n, _M0FP36vectie18moongate_2dbrowser7cohorts3nil());
        let total = _M0FP36vectie18moongate_2dbrowser7cohorts5count(result, "missing_request_model_unclassified") + _M0FP36vectie18moongate_2dbrowser7cohorts5count(result, "missing_provider_id_unclassified");
        let _tmp$4 = 0;
        while (true) {
          const i = _tmp$4;
          if (i < n) {
            const _bind$11 = _M0FP36vectie18moongate_2dbrowser7cohorts6cohort(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(source, i), keys);
            let entry;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              entry = _ok._0;
            } else {
              return _bind$11;
            }
            total = total + _M0FP36vectie18moongate_2dbrowser7cohorts5count(entry, "total");
            if (i >>> 0 < rows.length) {
              rows[i] = entry;
            } else {
              $oob();
            }
            _tmp$4 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (total === _M0FP36vectie18moongate_2dbrowser7cohorts5count(result, "proxy_interval_rows")) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "cohorts", _M0FP36vectie18moongate_2dbrowser7cohorts6freeze(rows));
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie18moongate_2dbrowser7cohorts6freeze(result));
        } else {
          return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS573, "cohorts/validate.mbt:203:5-203:31@vectie/moongate-browser");
        }
      } else {
        return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS574, "cohorts/validate.mbt:175:5-175:37@vectie/moongate-browser");
      }
    } else {
      return _M0FPB4failGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts8validateN6recordS575, "cohorts/validate.mbt:162:5-162:36@vectie/moongate-browser");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6string(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(data, key, missing) {
    const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(value) ? missing : _M0FP36vectie18moongate_2dbrowser7cohorts6string(value);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6quoted(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [_M0FP36vectie18moongate_2dbrowser3dom4prop(data, key)]));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts4rate(part, total) {
    if (total === 0) {
      return "unavailable (0 requests)";
    }
    const _p = 100 * part / total;
    const percent = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_p, "toFixed", [1]));
    return `${_M0FP36vectie18moongate_2dbrowser7cohorts6string(part)}/${_M0FP36vectie18moongate_2dbrowser7cohorts6string(total)} (${percent}%)`;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts16percentile__line(value) {
    const sample = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(value, "sample_count", "unavailable");
    const p50 = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(value, "p50_ms", "unavailable");
    const p95 = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(value, "p95_ms", "unavailable");
    const p99 = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(value, "p99_ms", "unavailable");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "n=";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, sample);
    const _p$2 = "; p50 ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, p50);
    const _p$3 = ", p95 ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, p95);
    const _p$4 = ", p99 ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, p99);
    const _p$5 = " ms (nearest rank)";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts15sample__warning(value) {
    return _M0FP36vectie18moongate_2dbrowser7cohorts5count(value, "sample_count") < 20 ? "n<20" : "n>=20";
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, key) {
    return _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(row, key, "unavailable");
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5shareS623(row, key) {
    return _M0FP36vectie18moongate_2dbrowser7cohorts4rate(_M0FP36vectie18moongate_2dbrowser7cohorts5count(row, key), _M0FP36vectie18moongate_2dbrowser7cohorts5count(row, "total"));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts12side__report(name, row) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
      return `${name}: unavailable; no classified retained requests`;
    }
    const latency = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "latency");
    const first = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "first_event");
    const coverage = _M0FP36vectie18moongate_2dbrowser7cohorts4rate(_M0FP36vectie18moongate_2dbrowser7cohorts5count(first, "sample_count"), _M0FP36vectie18moongate_2dbrowser7cohorts5count(row, "streaming_successful"));
    const models = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "successful_response_model_mix"), (m) => {
      _M0MPC15array5Array4pushGsE(models, `${_M0FP36vectie18moongate_2dbrowser7cohorts6quoted(m, "model")}=${_M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(m, "count", "unavailable")}`);
    });
    const mix = models.len === 0 ? "unavailable" : _M0MPC15array5Array4joinGsE(models, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN6recordS624);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
    const _p = ": provider ID ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6quoted(row, "provider_id"));
    const _p$2 = "; explicit request model ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6quoted(row, "request_model"));
    const _p$3 = "\nRequests: ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "total"));
    const _p$4 = "; successful 2xx without recorded error: ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "successful"));
    const _p$5 = "\nStatus proportions: 2xx ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5shareS623(row, "status_2xx"));
    const _p$6 = "; 4xx ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5shareS623(row, "status_4xx"));
    const _p$7 = "; 5xx ";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5shareS623(row, "status_5xx"));
    const _p$8 = "; other ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5shareS623(row, "status_other"));
    const _p$9 = "\nSuccessful elapsed latency: ";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts16percentile__line(latency));
    const _p$10 = "\nElapsed exclusions: ";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "unsuccessful_excluded"));
    const _p$11 = " unsuccessful; ";
    _string_builder.val = `${_string_builder.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "invalid_latency_excluded"));
    const _p$12 = " missing/nonpositive elapsed among successes\nFirst accepted stream event: ";
    _string_builder.val = `${_string_builder.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts16percentile__line(first));
    const _p$13 = "\nFirst-event coverage: ";
    _string_builder.val = `${_string_builder.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, coverage);
    const _p$14 = " successful streaming requests\nFirst-event exclusions: ";
    _string_builder.val = `${_string_builder.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "missing_first_event_excluded"));
    const _p$15 = " missing; ";
    _string_builder.val = `${_string_builder.val}${_p$15}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "invalid_first_event_excluded"));
    const _p$16 = " negative/after elapsed; ";
    _string_builder.val = `${_string_builder.val}${_p$16}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "first_event_invalid_elapsed_excluded"));
    const _p$17 = " missing/nonpositive elapsed\nOldest: ";
    _string_builder.val = `${_string_builder.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "oldest_utc"));
    const _p$18 = "; newest: ";
    _string_builder.val = `${_string_builder.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "newest_utc"));
    const _p$19 = "\nSuccessful stored response-model mix (separate from request model): ";
    _string_builder.val = `${_string_builder.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, mix);
    const _p$20 = "; missing ";
    _string_builder.val = `${_string_builder.val}${_p$20}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__reportN5valueS622(row, "missing_successful_response_model"));
    const _p$21 = "\nSmall-sample warning: elapsed ";
    _string_builder.val = `${_string_builder.val}${_p$21}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts15sample__warning(latency));
    const _p$22 = "; first-event ";
    _string_builder.val = `${_string_builder.val}${_p$22}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts15sample__warning(first));
    const _p$23 = ". Percentiles are descriptive only.";
    _string_builder.val = `${_string_builder.val}${_p$23}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts4node(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6by__id(`cohort-${key}`);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner(key, default_value) {
    const target = _M0FP36vectie18moongate_2dbrowser7cohorts4node(key);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return default_value;
    }
    const value = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(target, "value"));
    return value === "" ? default_value : value;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7disable(key, value) {
    const target = _M0FP36vectie18moongate_2dbrowser7cohorts4node(key);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(target, "disabled", value);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6invoke(key, args) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, key, args);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts5label(s) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser7cohorts6invoke("uiLabel", [s]));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts11show__retry(visible) {
    const retry = _M0FP36vectie18moongate_2dbrowser7cohorts4node("retry");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(retry)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(retry, "hidden", !visible);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(retry, "disabled", !visible);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6update(key, value) {
    const _p = `cohort-${key}`;
    _M0FP36vectie18moongate_2dbrowser7cohorts6invoke("text", [_p, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner(message, preserve) {
    _M0FP36vectie18moongate_2dbrowser7cohorts5state.generation = _M0FP36vectie18moongate_2dbrowser7cohorts5state.generation + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot = _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
    _M0FP36vectie18moongate_2dbrowser7cohorts5state.token = _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
    _M0FP36vectie18moongate_2dbrowser7cohorts5state.origin = "";
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "cohortSnapshot", _M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot);
    if (!preserve) {
      _M0FP36vectie18moongate_2dbrowser7cohorts5state.query = _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
    }
    let _bind_buf = ["a", "b"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const side = _bind$2[_];
        let _bind_buf$2 = ["provider", "model"];
        let _bind_len$2 = 2;
        const _bind$3 = _bind_len$2;
        const _bind$4 = _bind_buf$2;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$3) {
            const key = _bind$4[_$2];
            const target = _M0FP36vectie18moongate_2dbrowser7cohorts4node(`${side}-${key}`);
            if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", "");
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(target, "disabled", true);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts6update("report", "No current comparison available");
    _M0FP36vectie18moongate_2dbrowser7cohorts6update("summary", _M0FP36vectie18moongate_2dbrowser7cohorts5label("No current comparison available"));
    _M0FP36vectie18moongate_2dbrowser7cohorts7disable("export", true);
    _M0FP36vectie18moongate_2dbrowser7cohorts11show__retry(false);
    _M0FP36vectie18moongate_2dbrowser7cohorts6update("status", message);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8location(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "location"), key));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7current() {
    const data = _M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      return false;
    }
    if (_M0FP36vectie18moongate_2dbrowser7cohorts5state.origin === _M0FP36vectie18moongate_2dbrowser7cohorts8location("origin") && (_M0FP36vectie18moongate_2dbrowser7cohorts4same(_M0FP36vectie18moongate_2dbrowser7cohorts5state.token, _M0FP36vectie18moongate_2dbrowser3dom6global("controlTokenPromise")) && (_M0FP36vectie18moongate_2dbrowser7cohorts8location("hash") === "#operations" && (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "app_type")) === _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("app", "") && (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "streaming")) === _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("streaming", "") && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "period")) === _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("period", "")))))) {
      return true;
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Comparison context changed; capture again", false);
    return false;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8selected(side) {
    const provider = _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner(`${side}-provider`, "");
    const model = _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner(`${side}-model`, "");
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot, "cohorts");
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(rows, "length");
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
        if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "provider_id")) === provider && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "request_model")) === model) {
          return row;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, key) {
    return _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(data, key, "unavailable");
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6report() {
    if (!_M0FP36vectie18moongate_2dbrowser7cohorts7current()) {
      return _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
    }
    const data = _M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot;
    const a = _M0FP36vectie18moongate_2dbrowser7cohorts8selected("a");
    const b = _M0FP36vectie18moongate_2dbrowser7cohorts8selected("b");
    const description = !_M0FP36vectie18moongate_2dbrowser3dom6absent(a) && _M0FP36vectie18moongate_2dbrowser7cohorts4same(a, b) ? "A and B are the same cohort." : "A and B are exact cohorts from the same captured snapshot.";
    const start = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(data, "start_utc", "all retained");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "MoonGate retained-request cohort comparison\nApp: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6quoted(data, "app_type"));
    const _p$2 = "; streaming: ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "streaming"));
    const _p$3 = "; interval: ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "period"));
    const _p$4 = "\nUTC bounds [inclusive, exclusive): ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, start);
    const _p$5 = " to ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "end_utc_exclusive"));
    const _p$6 = "\nCaptured: ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "captured_at_utc"));
    const _p$7 = " (";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "captured_at_ms"));
    const _p$8 = " epoch ms)\nRetained store: ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "retained_rows"));
    const _p$9 = " rows; matching proxy interval: ";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "proxy_interval_rows"));
    const _p$10 = "\nScoped exclusions: imported ";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "imported_excluded"));
    const _p$11 = "; outside interval ";
    _string_builder.val = `${_string_builder.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "outside_interval_excluded"));
    const _p$12 = "; invalid timestamp ";
    _string_builder.val = `${_string_builder.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "invalid_timestamp_excluded"));
    const _p$13 = "\nUnclassified matching proxy rows: missing explicit request_model ";
    _string_builder.val = `${_string_builder.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "missing_request_model_unclassified"));
    const _p$14 = "; missing provider ID ";
    _string_builder.val = `${_string_builder.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "missing_provider_id_unclassified"));
    const _p$15 = "\nMatching oldest: ";
    _string_builder.val = `${_string_builder.val}${_p$15}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "oldest_utc"));
    const _p$16 = "; newest: ";
    _string_builder.val = `${_string_builder.val}${_p$16}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "newest_utc"));
    const _p$17 = "\nBounds: at most ";
    _string_builder.val = `${_string_builder.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "row_limit"));
    const _p$18 = " retained rows and ";
    _string_builder.val = `${_string_builder.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts6reportN5valueS680(data, "response_byte_limit"));
    const _p$19 = " response bytes; oversize refused, never truncated.\nRetention is incomplete history: older requests may have been evicted. Imports and rollups never supply timing samples.\n\n";
    _string_builder.val = `${_string_builder.val}${_p$19}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__report("A", a));
    const _p$20 = "\n\n";
    _string_builder.val = `${_string_builder.val}${_p$20}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts12side__report("B", b));
    const _p$21 = "\n\n";
    _string_builder.val = `${_string_builder.val}${_p$21}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, description);
    const _p$22 = "\nSuccessful means 2xx with no recorded error; status proportions count every classified row. Empty samples are unavailable, not zero.\nThe successful stored model field may use a fallback when the upstream response omits its model; its mix is not proof of the actual response model. Error rows do not supply this mix.\nFirst accepted stream event is not guaranteed first-token timing. Stored duration duplicates elapsed time; proxy overhead and provider causality cannot be inferred.\nDifferent workloads, retained coverage and sample sizes limit comparison. No ranking, SLA, savings, cost, or routing recommendation is made.";
    _string_builder.val = `${_string_builder.val}${_p$22}`;
    const lines = _string_builder.val;
    return lines;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7summary(side) {
    const row = _M0FP36vectie18moongate_2dbrowser7cohorts8selected(side);
    const name = _M0MPC16string6String9to__upper(side);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
      return `${name}: ${_M0FP36vectie18moongate_2dbrowser7cohorts5label("No data")}`;
    }
    const latency = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "latency");
    const p50 = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(latency, "p50_ms", "—");
    const p95 = _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(latency, "p95_ms", "—");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
    const _p = ": ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(row, "provider_id", "unavailable"));
    const _p$2 = " / ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(row, "request_model", "unavailable"));
    const _p$3 = "\n";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts5label("Requests"));
    const _p$4 = ": ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(row, "total", "unavailable"));
    const _p$5 = " · ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts5label("Successful"));
    const _p$6 = ": ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(row, "successful", "unavailable"));
    const _p$7 = "\np50 ";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, p50);
    const _p$8 = " ms · p95 ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, p95);
    const _p$9 = " ms · n=";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(latency, "sample_count", "unavailable"));
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6render() {
    const data = _M0FP36vectie18moongate_2dbrowser7cohorts6report();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("report", "No current comparison available");
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("summary", _M0FP36vectie18moongate_2dbrowser7cohorts5label("No current comparison available"));
    } else {
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("report", _M0FP36vectie18moongate_2dbrowser3dom4text(data));
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("summary", `${_M0FP36vectie18moongate_2dbrowser7cohorts7summary("a")}\n\n${_M0FP36vectie18moongate_2dbrowser7cohorts7summary("b")}`);
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts7disable("export", _M0FP36vectie18moongate_2dbrowser3dom6absent(data));
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8download() {
    const data = _M0FP36vectie18moongate_2dbrowser7cohorts6report();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      return undefined;
    }
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(options, "type", "text/plain;charset=utf-8");
    const parts = [`${_M0FP36vectie18moongate_2dbrowser3dom4text(data)}\n`];
    const blob = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Blob"), [parts, options]);
    const url = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "createObjectURL", [blob]);
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _p = "a";
    const link = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(link, "href", url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(link, "download", "moongate-retained-cohort-comparison.txt");
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "body"), "appendChild", [link]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "click", []);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "remove", []);
    const revoke = () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "revokeObjectURL", [url]);
    };
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setTimeout", [revoke, 1000]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7options(id, values, preferred) {
    const target = _M0FP36vectie18moongate_2dbrowser7cohorts4node(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", "");
    const _bind = values.len;
    const _bind$2 = values.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const value = _bind$2[_];
        const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
        const _p = "option";
        const option = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "createElement", [_p]);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(option, "value", value);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(option, "textContent", value);
        _M0FP36vectie18moongate_2dbrowser3dom4call(target, "appendChild", [option]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const selected = _M0MPC15array5Array8containsGsE(values, preferred) ? preferred : _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(values, 0), "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "value", selected);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(target, "disabled", values.len === 0);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts6models(side, preferred) {
    if (!_M0FP36vectie18moongate_2dbrowser7cohorts7current()) {
      return undefined;
    }
    const provider = _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner(`${side}-provider`, "");
    const values = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot, "cohorts"), (row) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "provider_id")) === provider) {
        _M0MPC15array5Array4pushGsE(values, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "request_model")));
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser7cohorts7options(`${side}-model`, values, preferred);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts8populate() {
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot, "cohorts");
    const providers = new _M0TPB5ArrayGsE([], 0);
    const _bind = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "provider_id"));
      if (!_M0MPB3Map8containsGsbE(seen, id)) {
        _M0MPB3Map3setGsbE(seen, id, true);
        _M0MPC15array5Array4pushGsE(providers, id);
        return;
      } else {
        return;
      }
    });
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(rows, "length");
    const _p = n - 1 | 0;
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser7cohorts8populateN5tupleS721, { _0: "b", _1: _p < 1 ? _p : 1 }];
    let _bind_len = 2;
    const _bind$2 = _bind_len;
    const _bind$3 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _side = _foreach_element._0;
        const _i = _foreach_element._1;
        const row = n === 0 ? _M0FP36vectie18moongate_2dbrowser7cohorts3nil() : _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, _i);
        _M0FP36vectie18moongate_2dbrowser7cohorts7options(`${_side}-provider`, providers, _M0FP36vectie18moongate_2dbrowser3dom6absent(row) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "provider_id")));
        _M0FP36vectie18moongate_2dbrowser7cohorts6models(_side, _M0FP36vectie18moongate_2dbrowser3dom6absent(row) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "request_model")));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts11make__query() {
    const query = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const now = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", []);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(query, "appType", _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("app", "openclaw"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(query, "streaming", _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("streaming", "all"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(query, "period", _M0FP36vectie18moongate_2dbrowser7cohorts13input_2einner("period", "24h"));
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("Math");
    const _p = now / 1000;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(query, "end", _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "floor", [_p]));
    return _M0FP36vectie18moongate_2dbrowser7cohorts6freeze(query);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts11unavailable() {
    _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Snapshot unavailable or over its safety limit. No partial report. Retry the same UTC bounds or capture again with narrower filters.", true);
    _M0FP36vectie18moongate_2dbrowser7cohorts11show__retry(true);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7captureN5staleS741(_env) {
    const origin = _env._2;
    const token = _env._1;
    const generation = _env._0;
    if (generation !== _M0FP36vectie18moongate_2dbrowser7cohorts5state.generation) {
      return true;
    }
    let _tmp;
    const _p = _M0FP36vectie18moongate_2dbrowser7cohorts8location("origin");
    if (!(origin === _p)) {
      _tmp = true;
    } else {
      _tmp = !_M0FP36vectie18moongate_2dbrowser3dom6absent(token.val) && !_M0FP36vectie18moongate_2dbrowser7cohorts4same(token.val, _M0FP36vectie18moongate_2dbrowser3dom6global("controlTokenPromise"));
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Gateway or authentication changed; capture again", false);
      return true;
    }
    return false;
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts7capture(retry) {
    if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(retry) || !retry) {
      _M0FP36vectie18moongate_2dbrowser7cohorts5state.query = _M0FP36vectie18moongate_2dbrowser7cohorts11make__query();
    }
    const query = _M0FP36vectie18moongate_2dbrowser7cohorts5state.query;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(query)) {
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", []);
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Capturing retained proxy requests…", true);
    const generation = _M0FP36vectie18moongate_2dbrowser7cohorts5state.generation;
    const origin = _M0FP36vectie18moongate_2dbrowser7cohorts8location("origin");
    const token = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts3nil());
    const _env = { _0: generation, _1: token, _2: origin };
    const acquired = _M0FP36vectie18moongate_2dbrowser7cohorts6invoke("acquireControlToken", []);
    const _p = (_discard_) => {
      if (_M0FP36vectie18moongate_2dbrowser7cohorts7captureN5staleS741(_env)) {
        return _M0FP36vectie18moongate_2dbrowser7cohorts3nil();
      }
      token.val = _M0FP36vectie18moongate_2dbrowser3dom6global("controlTokenPromise");
      const endpoint = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), "retainedCohortSnapshot");
      return _M0FP36vectie18moongate_2dbrowser7cohorts6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser7cohorts6invoke("endpoint", [endpoint, query])]);
    };
    const request = _M0FP36vectie18moongate_2dbrowser3dom4call(acquired, "then", [_p]);
    const _p$2 = (probe) => {
      if (_M0FP36vectie18moongate_2dbrowser7cohorts7captureN5staleS741(_env)) {
        return undefined;
      }
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(probe) || !_M0FP36vectie18moongate_2dbrowser3dom4prop(probe, "ok")) {
        _M0FP36vectie18moongate_2dbrowser7cohorts11unavailable();
        return undefined;
      }
      let data;
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0FP36vectie18moongate_2dbrowser7cohorts8validate(_M0FP36vectie18moongate_2dbrowser3dom4prop(probe, "data"), query);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            data = _ok._0;
          } else {
            const _err = _bind;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        _M0FP36vectie18moongate_2dbrowser7cohorts11unavailable();
        return undefined;
      }
      _M0FP36vectie18moongate_2dbrowser7cohorts5state.snapshot = data;
      _M0FP36vectie18moongate_2dbrowser7cohorts5state.origin = origin;
      _M0FP36vectie18moongate_2dbrowser7cohorts5state.token = token.val;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "cohortSnapshot", data);
      if (!_M0FP36vectie18moongate_2dbrowser7cohorts7current()) {
        return undefined;
      }
      _M0FP36vectie18moongate_2dbrowser7cohorts8populate();
      _M0FP36vectie18moongate_2dbrowser7cohorts6render();
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("capture", _M0FP36vectie18moongate_2dbrowser7cohorts5label("Refresh snapshot"));
      _M0FP36vectie18moongate_2dbrowser7cohorts6update("status", `${_M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(data, "proxy_interval_rows", "unavailable")} retained proxy requests · ${_M0FP36vectie18moongate_2dbrowser7cohorts13shown_2einner(data, "captured_at_utc", "unavailable")}`);
    };
    const applied = _M0FP36vectie18moongate_2dbrowser3dom4call(request, "then", [_p$2]);
    const _p$3 = (_discard_) => {
      if (!_M0FP36vectie18moongate_2dbrowser7cohorts7captureN5staleS741(_env)) {
        _M0FP36vectie18moongate_2dbrowser7cohorts11unavailable();
        return;
      } else {
        return;
      }
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(applied, "catch", [_p$3]);
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts4bind(id, event, action) {
    const target = _M0FP36vectie18moongate_2dbrowser7cohorts4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, action);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser7cohorts10initialize() {
    const select = _M0FP36vectie18moongate_2dbrowser7cohorts4node("app");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      const opts = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(opts, "unknown", true);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "innerHTML", _M0FP36vectie18moongate_2dbrowser7cohorts6invoke("scopeOptions", [opts]));
      const first = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser7cohorts6invoke("providerScopes", []), 0);
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(first)) {
        const _p = "openclaw";
        _tmp = _p;
      } else {
        _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(first, "id");
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "value", _tmp);
    }
    let _bind_buf = ["app", "streaming", "period"];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser7cohorts4bind(id, "change", () => {
          _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Filters changed; capture a new snapshot", false);
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const form = _M0FP36vectie18moongate_2dbrowser7cohorts4node("query");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(form)) {
      _M0FP36vectie18moongate_2dbrowser3dom2on(form, "submit", (event) => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
        _M0FP36vectie18moongate_2dbrowser7cohorts7capture(false);
      });
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts4bind("retry", "click", () => {
      _M0FP36vectie18moongate_2dbrowser7cohorts7capture(true);
    });
    _M0FP36vectie18moongate_2dbrowser7cohorts4bind("export", "click", _M0FP36vectie18moongate_2dbrowser7cohorts8download);
    let _bind_buf$2 = ["a", "b"];
    let _bind_len$2 = 2;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const side = _bind$4[_];
        _M0FP36vectie18moongate_2dbrowser7cohorts4bind(`${side}-provider`, "change", () => {
          _M0FP36vectie18moongate_2dbrowser7cohorts6models(side, "");
          _M0FP36vectie18moongate_2dbrowser7cohorts6render();
        });
        _M0FP36vectie18moongate_2dbrowser7cohorts4bind(`${side}-model`, "change", _M0FP36vectie18moongate_2dbrowser7cohorts6render);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner("Choose filters, then capture a snapshot", false);
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "captureCohortSnapshot", _M0FP36vectie18moongate_2dbrowser7cohorts7capture);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "invalidateCohortComparison", (message, preserve) => {
      const msg = _M0FP36vectie18moongate_2dbrowser3dom6absent(message) ? "Filters changed; capture a new snapshot" : _M0FP36vectie18moongate_2dbrowser3dom4text(message);
      _M0FP36vectie18moongate_2dbrowser7cohorts18invalidate_2einner(msg, _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(preserve) && preserve);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "cohortCurrent", _M0FP36vectie18moongate_2dbrowser7cohorts7current);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "cohortComparisonReport", _M0FP36vectie18moongate_2dbrowser7cohorts6report);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderCohortComparison", _M0FP36vectie18moongate_2dbrowser7cohorts6render);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "exportCohortComparison", _M0FP36vectie18moongate_2dbrowser7cohorts8download);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "initCohortComparison", _M0FP36vectie18moongate_2dbrowser7cohorts10initialize);
    _M0FP36vectie18moongate_2dbrowser7cohorts10initialize();
  })();
})();
