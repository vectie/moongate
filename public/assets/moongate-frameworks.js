// Generated from MoonBit in browser/framework. See browser/README.md.
(() => {
  function _M0TPB5ArrayGUssEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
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
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  function _M0TPB4IterGcE(param0, param1) {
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
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  function _M0TPB12MutArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPB10TimSortRunE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB10TimSortRun(param0, param1) {
    this.len = param0;
    this.start = param1;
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
  var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
  function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
    this.val = param0;
  }
  function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object = (n) => Object.is(typeof n, "object");
  function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function $compare_float(a, b) {
    return (a >= b) - (a <= b);
  }
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB8MutLocalGbE(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGOiE(param0) {
    this.val = param0;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS121GcE = 0;
  var _M0MPB4Iter4nextN6constrS122GcE = 0;
  var _M0MPB4Iter4IterN6constrS131GcE = 0;
  var _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS894 = { _0: "defaultModel", _1: "default-model" };
  var _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS895 = { _0: "sonnetModel", _1: "sonnet-model" };
  var _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS896 = { _0: "haikuModel", _1: "haiku-model" };
  var _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS897 = { _0: "opusModel", _1: "opus-model" };
  var _M0FP36vectie18moongate_2dbrowser9framework6models = new _M0TPB5ArrayGUssEE([_M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS894, _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS895, _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS896, _M0FP36vectie18moongate_2dbrowser9framework6modelsN5tupleS897], 4);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string6String4trimN6recordS449 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser9framework6limitsN5tupleS1007 = { _0: "limit-day", _1: "limitDailyUsd" };
  var _M0FP36vectie18moongate_2dbrowser9framework6limitsN5tupleS1008 = { _0: "limit-month", _1: "limitMonthlyUsd" };
  var _M0FP36vectie18moongate_2dbrowser9framework12test__resultN6recordS1067 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN6recordS1122 = new _M0TPC16string10StringView(":free", 0, 5);
  var _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN6recordS1123 = new _M0TPC16string10StringView("", 0, 0);
  var _M0MPC16string10StringView4findN6constrS285 = 0;
  var _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1302 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1303 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1304 = new _M0TPC16string10StringView(" + ", 0, 3);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1207 = new _M0TPC16string10StringView(".", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1208 = new _M0TPC16string10StringView("0", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1209 = new _M0TPC16string10StringView("0", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1219 = { _0: "providerType", _1: "type" };
  var _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1220 = { _0: "baseUrl", _1: "base-url" };
  var _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1221 = { _0: "apiFormat", _1: "api-format" };
  var _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1222 = { _0: "apiKey", _1: "api-key" };
  var _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1223 = { _0: "notes", _1: "notes" };
  var _M0FP36vectie18moongate_2dbrowser9framework17deletion__previewN6recordS1426 = new _M0TPC16string10StringView(" → ", 0, 3);
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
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
  function _M0MPB4Iter4nextGcE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result === -1) {
      self.size_hint = _M0MPB4Iter4nextN6constrS122GcE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS121GcE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPB4Iter4IterGcE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS131GcE;
    }
    return new _M0TPB4IterGcE(f, size_hint$2);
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
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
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
    let _tmp = end_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset - 1 | 0);
        if (c >= 56320 && c <= 57343) {
          _tmp = utf16_offset - 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset - 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
      }
    }
  }
  function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
    if (start_offset >= 0 && start_offset <= end_offset) {
      let _tmp = start_offset;
      let _tmp$2 = 0;
      while (true) {
        const utf16_offset = _tmp;
        const char_count = _tmp$2;
        if (utf16_offset < end_offset && char_count < n) {
          const c = self.charCodeAt(utf16_offset);
          if (c >= 55296 && c <= 56319) {
            _tmp = utf16_offset + 2 | 0;
            _tmp$2 = char_count + 1 | 0;
            continue;
          } else {
            _tmp = utf16_offset + 1 | 0;
            _tmp$2 = char_count + 1 | 0;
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
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < m) {
        const c = pattern.str.charCodeAt(pattern.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$2 = k - 1 | 0;
            k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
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
        _tmp = i + 1 | 0;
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
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const c = target.str.charCodeAt(target.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$2 = k - 1 | 0;
            k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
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
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
    let _tmp = start;
    while (true) {
      const pos = _tmp;
      if (pos < candidate_end) {
        if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
          return pos;
        }
        _tmp = pos + 1 | 0;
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
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
          return false;
        }
        _tmp = i + 1 | 0;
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
    let _tmp = target_start;
    let _tmp$2 = 0;
    while (true) {
      const pos = _tmp;
      const failures = _tmp$2;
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
        _tmp = found + 1 | 0;
        _tmp$2 = failures$2;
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
    let _tmp = start;
    while (true) {
      const pos = _tmp;
      if (pos < end) {
        if (data.charCodeAt(pos) === code) {
          return pos;
        }
        _tmp = pos + 1 | 0;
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
        return _M0MPC16string10StringView4findN6constrS285;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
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
  function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        if (str.charCodeAt(i) === code) {
          return true;
        }
        _tmp = i + 1 | 0;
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
    const _bind = str.end - str.start | 0;
    switch (_bind) {
      case 0: {
        return true;
      }
      case 1: {
        return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        const _bind$2 = _M0MPC16string10StringView4find(self, str);
        return !(_bind$2 === undefined);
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
    const _bind = chars.str;
    const _bind$2 = chars.start;
    const _bind$3 = chars.end;
    let _tmp = _bind$2;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$3) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$4 = _bind.charCodeAt(_string_index);
          if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
            const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
            if (_bind$5 >= 56320 && _bind$5 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        const code = _decoded_char;
        if (code >>> 0 < 128 >>> 0) {
          const bit = 1 << (code & 31);
          const _bind$4 = code >>> 5 | 0;
          switch (_bind$4) {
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
        _tmp = _decoded_next_string_index;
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
      const _bind = code >>> 5 | 0;
      switch (_bind) {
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
    let _tmp = start;
    while (true) {
      const pos = _tmp;
      let _tmp$2;
      if (pos < end) {
        const _p = str.charCodeAt(pos);
        _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _tmp = pos + 1 | 0;
        continue;
      } else {
        return pos;
      }
    }
  }
  function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
    let _tmp = end;
    while (true) {
      const pos = _tmp;
      let _tmp$2;
      if (pos > start) {
        const _p = str.charCodeAt(pos - 1 | 0);
        _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _tmp = pos - 1 | 0;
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
              let _tmp = 0;
              while (true) {
                const i = _tmp;
                if (i < (len - 1 | 0)) {
                  if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                    if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                      return true;
                    }
                    _tmp = i + 2 | 0;
                    continue;
                  }
                  _tmp = i + 1 | 0;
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
    let _tmp = self;
    while (true) {
      const x = _tmp;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
        const _tmp$2 = x.str;
        const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
        let _tmp$3;
        if (_bind === undefined) {
          _tmp$3 = x.end;
        } else {
          const _Some = _bind;
          _tmp$3 = _Some;
        }
        const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
    let _tmp = self;
    while (true) {
      const x = _tmp;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView12trim_2einner(self, chars) {
    const _bind = _M0FPB23build__ascii__char__set(chars);
    if (_bind === undefined) {
      return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
    } else {
      const _Some = _bind;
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
      chars = _M0MPC16string6String4trimN6recordS449;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0MPC16string10StringView11split__once(self, needle) {
    const _bind = _M0MPC16string10StringView4find(self, needle);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _index = _Some;
      return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
    }
  }
  function _M0MPC16string6String11split__once(self, needle) {
    return _M0MPC16string10StringView11split__once(new _M0TPC16string10StringView(self, 0, self.length), needle);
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
  function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
    return new _M0TPB5ArrayGsE(new Array(len), len);
  }
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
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
  function _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
  function _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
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
  function _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry, new_idx) {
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
  function _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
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
        _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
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
  function _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, outer) {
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
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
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
        _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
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
            _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_entry.value);
        }
        if (i > _entry.psl) {
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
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
  function _M0MPC14char4Char21is__ascii__whitespace(self) {
    return self >= 9 && self <= 13 ? true : self === 32;
  }
  function _M0MPC14char4Char14is__whitespace(self) {
    if (self <= 32) {
      return _M0MPC14char4Char21is__ascii__whitespace(self);
    }
    return self === 133 ? true : self === 160 ? true : self === 5760 ? true : self >= 8192 && self <= 8202 ? true : self === 8232 ? true : self === 8233 ? true : self === 8239 ? true : self === 8287 ? true : self === 12288;
  }
  function _M0FPB8collapse(runs, stop) {
    const n = runs.len;
    let _tmp;
    if (n >= 2) {
      let _tmp$2;
      const _bind = n - 1 | 0;
      if (_bind < 0 || _bind >= runs.len) {
        $panic();
      }
      const _tmp$3 = runs.buf[_bind].start;
      const _bind$2 = n - 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= runs.len) {
        $panic();
      }
      if ((_tmp$3 + runs.buf[_bind$2].len | 0) === stop) {
        _tmp$2 = true;
      } else {
        let _tmp$4;
        const _bind$3 = n - 2 | 0;
        if (_bind$3 < 0 || _bind$3 >= runs.len) {
          $panic();
        }
        const _tmp$5 = runs.buf[_bind$3].len;
        const _bind$4 = n - 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= runs.len) {
          $panic();
        }
        if (_tmp$5 <= runs.buf[_bind$4].len) {
          _tmp$4 = true;
        } else {
          let _tmp$6;
          let _tmp$7;
          if (n >= 3) {
            const _bind$5 = n - 3 | 0;
            if (_bind$5 < 0 || _bind$5 >= runs.len) {
              $panic();
            }
            const _tmp$8 = runs.buf[_bind$5].len;
            const _bind$6 = n - 2 | 0;
            if (_bind$6 < 0 || _bind$6 >= runs.len) {
              $panic();
            }
            const _tmp$9 = runs.buf[_bind$6].len;
            const _bind$7 = n - 1 | 0;
            if (_bind$7 < 0 || _bind$7 >= runs.len) {
              $panic();
            }
            _tmp$7 = _tmp$8 <= (_tmp$9 + runs.buf[_bind$7].len | 0);
          } else {
            _tmp$7 = false;
          }
          if (_tmp$7) {
            _tmp$6 = true;
          } else {
            let _tmp$8;
            if (n >= 4) {
              const _bind$5 = n - 4 | 0;
              if (_bind$5 < 0 || _bind$5 >= runs.len) {
                $panic();
              }
              const _tmp$9 = runs.buf[_bind$5].len;
              const _bind$6 = n - 3 | 0;
              if (_bind$6 < 0 || _bind$6 >= runs.len) {
                $panic();
              }
              const _tmp$10 = runs.buf[_bind$6].len;
              const _bind$7 = n - 2 | 0;
              if (_bind$7 < 0 || _bind$7 >= runs.len) {
                $panic();
              }
              _tmp$8 = _tmp$9 <= (_tmp$10 + runs.buf[_bind$7].len | 0);
            } else {
              _tmp$8 = false;
            }
            _tmp$6 = _tmp$8;
          }
          _tmp$4 = _tmp$6;
        }
        _tmp$2 = _tmp$4;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      let _tmp$2;
      if (n >= 3) {
        const _bind = n - 3 | 0;
        if (_bind < 0 || _bind >= runs.len) {
          $panic();
        }
        const _tmp$3 = runs.buf[_bind].len;
        const _bind$2 = n - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= runs.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 < runs.buf[_bind$2].len;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return n - 3 | 0;
      } else {
        return n - 2 | 0;
      }
    } else {
      return undefined;
    }
  }
  function _M0FPB16find__streak__byGsE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    if (len < 2) {
      return { _0: len, _1: false };
    }
    const assume_reverse = cmp(arr.buf[arr.start + 1 | 0], arr.buf[arr.start]) < 0;
    if (assume_reverse) {
      let end;
      let _tmp = 2;
      while (true) {
        const idx = _tmp;
        if (idx < len) {
          _L: {
            if (cmp(arr.buf[arr.start + idx | 0], arr.buf[arr.start + (idx - 1 | 0) | 0]) < 0) {
              break _L;
            }
            end = idx;
            break;
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          end = len;
          break;
        }
      }
      return { _0: end, _1: true };
    } else {
      let end;
      let _tmp = 2;
      while (true) {
        const idx = _tmp;
        if (idx < len) {
          _L: {
            if (cmp(arr.buf[arr.start + idx | 0], arr.buf[arr.start + (idx - 1 | 0) | 0]) >= 0) {
              break _L;
            }
            end = idx;
            break;
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          end = len;
          break;
        }
      }
      return { _0: end, _1: false };
    }
  }
  function _M0FPB9merge__byGsE(arr, mid, cmp) {
    const buf_len = (arr.end - arr.start | 0) - mid | 0;
    const buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(arr.buf, buf_len, buf_len, arr.start + mid | 0, 0);
    let buf_remaining;
    let _tmp = mid - 1 | 0;
    let _tmp$2 = buf_len - 1 | 0;
    let _tmp$3 = (mid + buf_len | 0) - 1 | 0;
    while (true) {
      const p1 = _tmp;
      const p2 = _tmp$2;
      const p = _tmp$3;
      if (p1 >= 0 && p2 >= 0) {
        if (cmp(arr.buf[arr.start + p1 | 0], p2 >>> 0 < buf.length ? buf[p2] : $oob()) > 0) {
          arr.buf[arr.start + p | 0] = arr.buf[arr.start + p1 | 0];
          _tmp = p1 - 1 | 0;
          _tmp$3 = p - 1 | 0;
          continue;
        } else {
          arr.buf[arr.start + p | 0] = p2 >>> 0 < buf.length ? buf[p2] : $oob();
          _tmp$2 = p2 - 1 | 0;
          _tmp$3 = p - 1 | 0;
          continue;
        }
      } else {
        buf_remaining = p2;
        break;
      }
    }
    if (buf_remaining >= 0) {
      _M0MPB18UninitializedArray12unsafe__blitGsE(arr.buf, arr.start, buf, 0, buf_remaining + 1 | 0);
      return;
    } else {
      return;
    }
  }
  function _M0MPC15array12MutArrayView4swapGsE(arr, i, j) {
    const temp = arr.buf[arr.start + i | 0];
    arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
    arr.buf[arr.start + j | 0] = temp;
  }
  function _M0MPC15array12MutArrayView19insertion__sort__byGsE(arr, cmp) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j > 0 && cmp(arr.buf[arr.start + j | 0], arr.buf[arr.start + (j - 1 | 0) | 0]) < 0) {
            _M0MPC15array12MutArrayView4swapGsE(arr, j, j - 1 | 0);
            _tmp$2 = j - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0MPC15array12MutArrayView5sliceGsE(arr, start, end) {
    const _bind = arr.end - arr.start | 0;
    if (start < 0 || (start > end || end > _bind)) {
      $panic();
    }
    return new _M0TPB12MutArrayViewGsE(arr.buf, start + arr.start | 0, end + arr.start | 0);
  }
  function _M0FPB26provide__sorted__batch__byGsE(arr, start, end, cmp) {
    const len = arr.end - arr.start | 0;
    if ((end - start | 0) < 10 && end < len) {
      const _p = start + 10 | 0;
      const sort_end = len > _p ? _p : len;
      _M0MPC15array12MutArrayView19insertion__sort__byGsE(_M0MPC15array12MutArrayView5sliceGsE(arr, start, sort_end), cmp);
      return sort_end;
    } else {
      return end;
    }
  }
  function _M0MPC15array5Array6removeGRPB10TimSortRunE(self, index) {
    if (index >= 0 && index < self.len) {
      const value = self.buf[index];
      _M0MPB18UninitializedArray12unsafe__blitGsE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
      const _p = self.len - 1 | 0;
      if (_p <= self.len) {
        self.len = _p;
      } else {
        $panic();
      }
      return value;
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "index out of bounds: the len is from 0 to ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
      const _p$2 = " but the index is ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPC15array12MutArrayView14rev__in__placeGsE(arr) {
    const len = arr.end - arr.start | 0;
    const mid_len = len / 2 | 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < mid_len) {
        const j = (len - i | 0) - 1 | 0;
        const temp = arr.buf[arr.start + i | 0];
        arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
        arr.buf[arr.start + j | 0] = temp;
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB11timsort__byGsE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    if (len <= 20) {
      _M0MPC15array12MutArrayView19insertion__sort__byGsE(arr, cmp);
      return undefined;
    }
    const runs = new _M0TPB5ArrayGRPB10TimSortRunE([], 0);
    let _tmp = 0;
    let _tmp$2 = 0;
    while (true) {
      const start = _tmp;
      const end = _tmp$2;
      if (end < len) {
        const _bind = arr.end - arr.start | 0;
        if (start < 0 || start > _bind) {
          $panic();
        }
        const _bind$2 = _M0FPB16find__streak__byGsE(new _M0TPB12MutArrayViewGsE(arr.buf, start + arr.start | 0, _bind + arr.start | 0), cmp);
        const _streak_end = _bind$2._0;
        const _was_reversed = _bind$2._1;
        const end$2 = end + _streak_end | 0;
        if (_was_reversed) {
          const _bind$3 = arr.end - arr.start | 0;
          if (start < 0 || (start > end$2 || end$2 > _bind$3)) {
            $panic();
          }
          _M0MPC15array12MutArrayView14rev__in__placeGsE(new _M0TPB12MutArrayViewGsE(arr.buf, start + arr.start | 0, end$2 + arr.start | 0));
        }
        const end$3 = _M0FPB26provide__sorted__batch__byGsE(arr, start, end$2, cmp);
        const _bind$3 = end$3 - start | 0;
        _M0MPC15array5Array4pushGsE(runs, new _M0TPB10TimSortRun(_bind$3, start));
        while (true) {
          const _bind$4 = _M0FPB8collapse(runs, len);
          if (_bind$4 === undefined) {
            break;
          } else {
            const _Some = _bind$4;
            const _r = _Some;
            if (_r < 0 || _r >= runs.len) {
              $panic();
            }
            const left = runs.buf[_r];
            const _bind$5 = _r + 1 | 0;
            if (_bind$5 < 0 || _bind$5 >= runs.len) {
              $panic();
            }
            const right = runs.buf[_bind$5];
            _M0FPB9merge__byGsE(_M0MPC15array12MutArrayView5sliceGsE(arr, left.start, right.start + right.len | 0), left.len, cmp);
            const _bind$6 = _r + 1 | 0;
            const _bind$7 = left.start;
            const _bind$8 = left.len + right.len | 0;
            const _bind$9 = new _M0TPB10TimSortRun(_bind$8, _bind$7);
            if (_bind$6 < 0 || _bind$6 >= runs.len) {
              $panic();
            }
            runs.buf[_bind$6] = _bind$9;
            _M0MPC15array5Array6removeGRPB10TimSortRunE(runs, _r);
          }
          continue;
        }
        _tmp = end$3;
        _tmp$2 = end$3;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0MPC15array12MutArrayView16stable__sort__byGsE(self, cmp) {
    _M0FPB11timsort__byGsE(self, cmp);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self;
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(self, key, value) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
    const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
    _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
      res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
    }, (e) => {
      res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
    });
    const _bind = res.val;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _v = _Ok._0;
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
    } else {
      const _Err = _bind;
      const _e = _Err._0;
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
    }
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
    let map_ok;
    if (map_ok$46$opt === undefined) {
      map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
    } else {
      const _Some = map_ok$46$opt;
      map_ok = _Some;
    }
    return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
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
  function _M0FP36vectie18moongate_2dbrowser3dom5query(root, selector) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(root, "querySelector", [selector]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6toggle(node, key, enabled) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "classList"), "toggle", [key, enabled]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3nil() {
    const null_value = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return null_value;
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? _M0FP36vectie18moongate_2dbrowser3dom6global("undefined") : _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4same(left, right) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "is", [left, right]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard5truth(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3yes(data, key) {
    const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key);
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) && _M0FP36vectie18moongate_2dbrowser9dashboard5truth(value);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard2no(data, key) {
    const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key);
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) && !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(value);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(value, other) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(value) ? value : other;
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard6invoke(name, args) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name, args);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard5field(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3has(data, key) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard5array() {
    const a = [];
    return a;
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4size(data) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? 0 : _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(data, "length");
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard2at(data, i) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, i);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4find(data, f) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(data, "find", [f]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4some(data, f) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(data, "some", [f]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard6filter(data, f) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(data, "filter", [f]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard6record(fields) {
    const out = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const _bind = fields.len;
    const _bind$2 = fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const pair = _bind$2[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(out, pair._0, pair._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4node(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("$", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard5label(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("uiLabel", [key]));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3esc(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("escapeHtml", [key]));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard4html(key) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5label(key));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard7content(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("content", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard5chain(promise, f) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [f]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard6reject(message) {
    const e = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Error"), [message]);
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [e]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(promise, cleanup) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "finally", [cleanup]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), key);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3url(key, payload) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("endpoint", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(key), payload]);
  }
  function _M0FP36vectie18moongate_2dbrowser9dashboard3set(name, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name, value);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6string(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5first(p, keys, default_value) {
    const _bind = keys.len;
    const _bind$2 = keys.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const value = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, key);
        const _p = _M0MPC16string6String4trim(value, undefined);
        if (!((_p.end - _p.start | 0) === 0)) {
          return value;
        }
        const raw = _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, key);
        if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(raw) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(raw)) {
          return _M0FP36vectie18moongate_2dbrowser9framework6string(raw);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return default_value;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4apps() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("frameworkApps");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9framework(app) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser9framework4apps(), (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "id") === app);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10app__label(app) {
    return app === "openclaw" ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("Moon apps") : _M0FP36vectie18moongate_2dbrowser9framework5first(_M0FP36vectie18moongate_2dbrowser9framework9framework(app), new _M0TPB5ArrayGsE(["label"], 1), app);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4copy(p) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), p]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6finite(value) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isFinite", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6id__of(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["id", "providerId"], 2), "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4list(value) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8priority(app) {
    const n = _M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "priority");
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(n) ? 100 : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [n]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4push(arr, item) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(arr, "push", [item]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14template__rows(data, source) {
    const input = _M0FP36vectie18moongate_2dbrowser9framework4list(data) ? data : _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "templates");
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    if (!_M0FP36vectie18moongate_2dbrowser9framework4list(input)) {
      return rows;
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard4size(input);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        _L: {
          const item = _M0FP36vectie18moongate_2dbrowser9dashboard2at(input, i);
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(item) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(item)) {
            break _L;
          }
          const provider = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "form"), _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "provider"), source === "JSON" ? item : _M0FP36vectie18moongate_2dbrowser9dashboard3nil()));
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(provider) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(provider)) {
            break _L;
          }
          const app = _M0FP36vectie18moongate_2dbrowser9framework5first(provider, new _M0TPB5ArrayGsE(["appType"], 1), _M0FP36vectie18moongate_2dbrowser9framework5first(item, new _M0TPB5ArrayGsE(["providerAppType", "appType"], 2), ""));
          const id = _M0FP36vectie18moongate_2dbrowser9framework6id__of(provider);
          const name = _M0FP36vectie18moongate_2dbrowser9framework5first(provider, new _M0TPB5ArrayGsE(["name", "providerName"], 2), "");
          if (app === "" || (id === "" || name === "")) {
            break _L;
          }
          const target = _M0FP36vectie18moongate_2dbrowser9framework5first(item, new _M0TPB5ArrayGsE(["targetAppType", "appType"], 2), app);
          const title = _M0FP36vectie18moongate_2dbrowser9framework5first(item, new _M0TPB5ArrayGsE(["targetAppLabel"], 1), _M0FP36vectie18moongate_2dbrowser9framework10app__label(target));
          const rank = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "targetPriority");
          const _tmp$2 = new _M0TPB5ArrayGsE(["templateId", "id"], 2);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, app);
          const _p = ":";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
          const _p$2 = ":";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
          const raw_id = _M0FP36vectie18moongate_2dbrowser9framework5first(item, _tmp$2, _string_builder.val);
          const p = _M0FP36vectie18moongate_2dbrowser9framework4copy(provider);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(p, "appType", app);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(p, "id", id);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(p, "name", name);
          const models = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "models");
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, source);
          const _p$3 = ":";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, raw_id);
          const _p$4 = ":";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
          const _p$5 = _string_builder$2.val;
          const _tmp$3 = { _0: "key", _1: _p$5 };
          const _p$6 = _M0FP36vectie18moongate_2dbrowser9framework5first(provider, new _M0TPB5ArrayGsE(["templateLabel"], 1), _M0FP36vectie18moongate_2dbrowser9framework5first(item, new _M0TPB5ArrayGsE(["label"], 1), name));
          const _tmp$4 = { _0: "label", _1: _p$6 };
          const _tmp$5 = { _0: "provider", _1: p };
          const _tmp$6 = { _0: "targetAppType", _1: target };
          const _tmp$7 = { _0: "targetAppLabel", _1: title };
          let _tmp$8;
          if (_M0FP36vectie18moongate_2dbrowser9framework6finite(rank)) {
            _tmp$8 = rank;
          } else {
            const _p$7 = _M0FP36vectie18moongate_2dbrowser9framework8priority(_M0FP36vectie18moongate_2dbrowser9framework9framework(target));
            _tmp$8 = _p$7;
          }
          const entry = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "targetPriority", _1: _tmp$8 }, { _0: "source", _1: source }, { _0: "models", _1: _M0FP36vectie18moongate_2dbrowser9framework4list(models) ? _M0FP36vectie18moongate_2dbrowser9dashboard6filter(models, (id$2) => _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(id$2)) : _M0FP36vectie18moongate_2dbrowser9dashboard5array() }], 8));
          _M0FP36vectie18moongate_2dbrowser9framework4push(rows, entry);
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return rows;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7compare(a, b) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(a, "localeCompare", [b]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4sort(values, by) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4call(values, "slice", []), "sort", [by]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework17sorted__templates(data) {
    return _M0FP36vectie18moongate_2dbrowser9framework4sort(data, (a, b) => {
      const left = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(a, "targetPriority");
      const right = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(b, "targetPriority");
      if (left !== right) {
        return $compare_float(left, right);
      }
      let _bind_buf = ["targetAppLabel", "label", "source"];
      let _bind_len = 3;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          const d = _M0FP36vectie18moongate_2dbrowser9framework7compare(_M0FP36vectie18moongate_2dbrowser9dashboard5field(a, key), _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, key));
          if (d !== 0) {
            return d;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return 0;
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework3key(app, id) {
    return `${app}:${id}`;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework18visible__templates(available, scope) {
    const _bind = [];
    const groups = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    _M0FP36vectie18moongate_2dbrowser3dom4each(available, (item) => {
      const p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "provider");
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "appType");
      if (!(_p === scope)) {
        return undefined;
      }
      const source = _M0FP36vectie18moongate_2dbrowser9dashboard5field(item, "source");
      const router = source === "Built-in" && _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "providerType") === "openrouter";
      let group;
      if (router) {
        group = "openrouter";
      } else {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "id");
        group = `${source}:${_p$2}`;
      }
      const _bind$2 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(groups, group);
      let entry;
      if (_bind$2.$tag === 1) {
        const _Some = _bind$2;
        entry = _Some._0;
      } else {
        const value = _M0FP36vectie18moongate_2dbrowser9framework4copy(item);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(value, "models", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
        const provider = _M0FP36vectie18moongate_2dbrowser9framework4copy(p);
        if (router) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(provider, "id", "openrouter");
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(provider, "name", "OpenRouter");
          const _p$2 = "openrouter/free";
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(provider, "modelMapping", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "defaultModel", _1: _p$2 }], 1)));
        }
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(value, "provider", provider);
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(groups, group, value);
        _M0FP36vectie18moongate_2dbrowser9framework4push(rows, value);
        entry = value;
      }
      const ids = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "models");
      const add_model = (id) => {
        if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(id) && !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(ids, "includes", [id]))) {
          _M0FP36vectie18moongate_2dbrowser9framework4push(ids, id);
          return;
        } else {
          return;
        }
      };
      add_model(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping"), "defaultModel"));
      const models = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "models");
      if (_M0FP36vectie18moongate_2dbrowser9framework4list(models)) {
        _M0FP36vectie18moongate_2dbrowser3dom4each(models, add_model);
        return;
      } else {
        return;
      }
    });
    return rows;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4node(`provider-${id}`);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5input(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9framework6by__id(id), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework3put(id, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP36vectie18moongate_2dbrowser9framework6by__id(id), "value", value);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6update(id, value) {
    const _p = `provider-${id}`;
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("text", [_p, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework17render__templates() {
    const select = _M0FP36vectie18moongate_2dbrowser9framework6by__id("template");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      return undefined;
    }
    const previous = _M0FP36vectie18moongate_2dbrowser9framework5input("template");
    const available = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("builtinProviderTemplates"), "concat", [_M0FP36vectie18moongate_2dbrowser3dom6global("importedProviderTemplates")]);
    const rows = _M0FP36vectie18moongate_2dbrowser9framework18visible__templates(_M0FP36vectie18moongate_2dbrowser9framework17sorted__templates(available), _M0FP36vectie18moongate_2dbrowser9framework5input("app"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("visibleProviderTemplates", rows);
    const body = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<option value=\"\">";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Choose a provider"));
    const _p$2 = "</option><option value=\"custom\">";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Custom provider"));
    const _p$3 = "</option>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    const _p$4 = _string_builder.val;
    body.val = `${body.val}${_p$4}`;
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "<option value=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "key")));
      const _p$6 = "\" data-i18n-scope=\"content\">";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "provider"), "name")));
      const _p$7 = "</option>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      const _p$8 = _string_builder$2.val;
      body.val = `${body.val}${_p$8}`;
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(select, "innerHTML", body.val);
    if (previous === "custom" || _M0FP36vectie18moongate_2dbrowser9dashboard4some(rows, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "key") === previous)) {
      _M0FP36vectie18moongate_2dbrowser9framework3put("template", previous);
    }
    _M0FP36vectie18moongate_2dbrowser9framework6update("template-status", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("template-status"), "hidden", true);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8revision(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6global(key);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7advance(key) {
    const value = _M0FP36vectie18moongate_2dbrowser9framework8revision(key) + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser9dashboard3set(key, value);
    return value;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15load__templates() {
    const generation = _M0FP36vectie18moongate_2dbrowser9framework7advance("providerTemplateLoadGeneration");
    const _p = "nameAsc";
    const path = _M0FP36vectie18moongate_2dbrowser9dashboard3url("providerPresets", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sortMode", _1: _p }], 1)));
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("getJson", [path]), (data) => {
      if (generation === _M0FP36vectie18moongate_2dbrowser9framework8revision("providerTemplateLoadGeneration")) {
        _M0FP36vectie18moongate_2dbrowser9dashboard3set("builtinProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework14template__rows(data, "Built-in"));
        _M0FP36vectie18moongate_2dbrowser9framework17render__templates();
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework18selected__template() {
    const id = _M0FP36vectie18moongate_2dbrowser9framework5input("template");
    return _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom6global("visibleProviderTemplates"), (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "key") === id), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9app__type(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["appType", "app", "type"], 3), "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8advanced(opened) {
    const el = _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), ".provider-advanced");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "open", opened);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6limits(p) {
    const config = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "settingsConfig"), p);
    _M0FP36vectie18moongate_2dbrowser9framework3put("billing", _M0FP36vectie18moongate_2dbrowser9framework5first(config, new _M0TPB5ArrayGsE(["billingSource"], 1), "unknown"));
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser9framework6limitsN5tupleS1007, _M0FP36vectie18moongate_2dbrowser9framework6limitsN5tupleS1008];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _id = _foreach_element._0;
        const _key = _foreach_element._1;
        const n = _M0FP36vectie18moongate_2dbrowser9dashboard3get(config, _key);
        _M0FP36vectie18moongate_2dbrowser9framework3put(_id, _M0FP36vectie18moongate_2dbrowser3dom6absent(n) ? "" : _M0FP36vectie18moongate_2dbrowser9framework6string(n));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const limited = _M0FP36vectie18moongate_2dbrowser9dashboard3has(config, "limitDailyUsd") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(config, "limitMonthlyUsd");
    _M0FP36vectie18moongate_2dbrowser9framework3put("limit-mode", _M0FP36vectie18moongate_2dbrowser9framework5first(config, new _M0TPB5ArrayGsE(["limitMode"], 1), limited ? "policy" : "warn"));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(message) {
    _M0FP36vectie18moongate_2dbrowser9framework6update("models-status", message);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("models-status"), "hidden", message === "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7disable(id, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id(id), "disabled", value);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog(message) {
    _M0FP36vectie18moongate_2dbrowser9framework7advance("providerCatalogGeneration");
    const select = _M0FP36vectie18moongate_2dbrowser9framework6by__id("models-select");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(select, "innerHTML", "");
    }
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9framework6by__id("models-refresh"))) {
      _M0FP36vectie18moongate_2dbrowser9framework7disable("models-refresh", false);
    }
    _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(message);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework16show__credential(p) {
    const input = _M0FP36vectie18moongate_2dbrowser9framework6by__id("api-key");
    const status = _M0FP36vectie18moongate_2dbrowser9framework6by__id("credential-status");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(input) || _M0FP36vectie18moongate_2dbrowser3dom6absent(status)) {
      return undefined;
    }
    let placeholder;
    let message;
    _L: {
      const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "credentialState");
      switch (_bind) {
        case "stored": {
          placeholder = "********";
          message = "";
          break _L;
        }
        case "oauth": {
          placeholder = "OAuth provider — no API key needed";
          message = _M0FP36vectie18moongate_2dbrowser9dashboard5label("OAuth managed");
          break _L;
        }
        default: {
          placeholder = "Paste API key";
          message = "";
          break _L;
        }
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(input, "placeholder", placeholder);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(status, "textContent", message);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(status, "hidden", message === "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13reset__delete() {
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("pendingProviderDeleteKey", _p);
    const button = _M0FP36vectie18moongate_2dbrowser9framework6by__id("delete");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(button, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Delete Provider"));
      const _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(button, "classList");
      const _p$2 = "delete-confirm";
      _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "remove", [_p$2]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5scope(app) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser9framework9framework(_M0FP36vectie18moongate_2dbrowser3dom4text(app));
    const _tmp$2 = new _M0TPB5ArrayGsE(["providerAppType"], 1);
    const _p = "openclaw";
    const candidate = _M0FP36vectie18moongate_2dbrowser9framework5first(_tmp, _tmp$2, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(app, _p)));
    const options = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9framework6by__id("app"), "options");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(options) === 0) {
      return candidate;
    }
    const items = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "from", [options]);
    let _bind_buf = [candidate, "openclaw"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind) {
        const id = _bind$2[_];
        if (_M0FP36vectie18moongate_2dbrowser9dashboard4some(items, (item) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(item, "value") === id)) {
          return id;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(items, 0), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11select__row(app, id) {
    let selected;
    let _tmp;
    const _p = "";
    if (!(app === _p)) {
      const _p$2 = "";
      _tmp = !(id === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      selected = `${app}:${id}`;
    } else {
      selected = "";
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("selectedProviderKey", selected);
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _p$2 = "tr[data-provider-row]";
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "querySelectorAll", [_p$2]), (el) => {
      const active = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "dataset"), "providerRow") === selected;
      _M0FP36vectie18moongate_2dbrowser3dom6toggle(el, "selected", active);
      const _p$3 = "aria-selected";
      const _p$4 = active ? "true" : "false";
      _M0FP36vectie18moongate_2dbrowser3dom4call(el, "setAttribute", [_p$3, _p$4]);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6status(value) {
    _M0FP36vectie18moongate_2dbrowser9framework6update("form-status", _M0FP36vectie18moongate_2dbrowser9dashboard5label(value));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("form-status"), "hidden", value === "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14sync__protocol() {
    const app = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
    const claude = app === "claude" || (app === "claude-desktop" || _M0FP36vectie18moongate_2dbrowser9framework5input("api-format") === "anthropic");
    let _bind_buf = ["sonnet-model", "haiku-model", "opus-model", "fast-mode"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _L: {
          const el = _M0FP36vectie18moongate_2dbrowser9framework6by__id(id);
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
            break _L;
          }
          const _p = "label";
          const wrapper = _M0FP36vectie18moongate_2dbrowser3dom4call(el, "closest", [_p]);
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(wrapper)) {
            let _tmp$2;
            if (id === "fast-mode") {
              const _p$2 = "codex";
              _tmp$2 = !(app === _p$2);
            } else {
              _tmp$2 = !claude;
            }
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(wrapper, "hidden", _tmp$2);
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4http(result) {
    const code = _M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "httpStatus");
    return _M0FP36vectie18moongate_2dbrowser9framework6finite(code) ? `HTTP ${_M0FP36vectie18moongate_2dbrowser9framework6string(code)}` : "no HTTP response";
  }
  function _M0FP36vectie18moongate_2dbrowser9framework12test__result(result) {
    const el = _M0FP36vectie18moongate_2dbrowser9framework6by__id("test-result");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      return undefined;
    }
    const classes = _M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "classList");
    const _p = "good";
    const _p$2 = "bad";
    const _p$3 = "warn";
    _M0FP36vectie18moongate_2dbrowser3dom4call(classes, "remove", [_p, _p$2, _p$3]);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(result)) {
      const _p$4 = "warn";
      _M0FP36vectie18moongate_2dbrowser3dom4call(classes, "add", [_p$4]);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(el, "textContent", "Not tested");
      return undefined;
    }
    const ok = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(result, "networkRequestPerformed") && _M0FP36vectie18moongate_2dbrowser9dashboard3yes(result, "success");
    const time = _M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "responseTimeMs");
    const latency = _M0FP36vectie18moongate_2dbrowser9framework6finite(time) ? `${_M0FP36vectie18moongate_2dbrowser9framework6string(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Math"), "round", [time]))} ms` : "latency unavailable";
    const model = _M0FP36vectie18moongate_2dbrowser9framework5first(result, new _M0TPB5ArrayGsE(["modelUsed"], 1), "unknown model");
    let stamp;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(result, "uiTestedAt")) {
      const api = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "MoonSuiteI18n");
      const language = _M0FP36vectie18moongate_2dbrowser9dashboard3has(api, "locale") ? _M0FP36vectie18moongate_2dbrowser3dom4call(api, "locale", []) : _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
      const date = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), [_M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "uiTestedAt")]);
      stamp = ` · ${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(date, "toLocaleTimeString", [language]))}`;
    } else {
      stamp = "";
    }
    const _p$4 = ok ? "good" : "bad";
    _M0FP36vectie18moongate_2dbrowser3dom4call(classes, "add", [_p$4]);
    const title = _M0FP36vectie18moongate_2dbrowser9dashboard5label(ok ? "Live test passed" : "Live test failed");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(el, "textContent", `${_M0MPC15array5Array4joinGsE(new _M0TPB5ArrayGsE([title, _M0FP36vectie18moongate_2dbrowser9framework4http(result), model, latency], 4), _M0FP36vectie18moongate_2dbrowser9framework12test__resultN6recordS1067)}${stamp}`);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13switch__scope(app) {
    const resolved = _M0FP36vectie18moongate_2dbrowser9framework5scope(app);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9framework6by__id("app"))) {
      _M0FP36vectie18moongate_2dbrowser9framework3put("app", resolved);
      _M0FP36vectie18moongate_2dbrowser9framework7disable("app", false);
    }
    _M0FP36vectie18moongate_2dbrowser9framework3put("original-id", "");
    _M0FP36vectie18moongate_2dbrowser9framework3put("original-app", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("id"), "readOnly", false);
    _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
    _M0FP36vectie18moongate_2dbrowser9framework12test__result(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9framework11select__row("", "");
    _M0FP36vectie18moongate_2dbrowser9framework7disable("delete", true);
    _M0FP36vectie18moongate_2dbrowser9framework7disable("connect-app", true);
    _M0FP36vectie18moongate_2dbrowser9framework6status("");
    _M0FP36vectie18moongate_2dbrowser9framework14sync__protocol();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5clear(app, options) {
    _M0FP36vectie18moongate_2dbrowser9framework7advance("providerFormRevision");
    _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog("");
    _M0FP36vectie18moongate_2dbrowser9framework6update("original-id", "");
    _M0FP36vectie18moongate_2dbrowser9framework6limits(_M0FP36vectie18moongate_2dbrowser3dom3obj());
    let _bind_buf = ["id", "name", "type", "base-url", "api-format", "api-key", "default-model", "sonnet-model", "haiku-model", "opus-model", "notes"];
    let _bind_len = 11;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser9framework3put(id, "");
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser9framework3put("template", _M0FP36vectie18moongate_2dbrowser9dashboard5field(options, "preserveTemplate"));
    let _bind_buf$2 = ["enabled", "full-url", "fast-mode", "clear-api-key", "clear-models"];
    let _bind_len$2 = 5;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const id = _bind$4[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id(id), "checked", id === "enabled");
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser9framework16show__credential(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    const _p = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
    _M0FP36vectie18moongate_2dbrowser9framework13switch__scope(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(app, _p));
    _M0FP36vectie18moongate_2dbrowser9framework8advanced(_M0FP36vectie18moongate_2dbrowser9dashboard3yes(options, "expandAdvanced"));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11api__format(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["apiFormat"], 1), _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "settingsConfig"), "apiFormat"));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9base__url(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["baseUrl", "websiteUrl"], 2), "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8category(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["providerType", "category"], 2), "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10fast__mode(p) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "codexFastMode") || _M0FP36vectie18moongate_2dbrowser9dashboard3yes(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "settingsConfig"), "codexFastMode");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework3row(app) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom6global("frameworkRows"), (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "id") === app);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4fill(p, app, id, existing, template) {
    const stored = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(existing);
    _M0FP36vectie18moongate_2dbrowser9framework3put("original-app", stored ? app : "");
    _M0FP36vectie18moongate_2dbrowser9framework3put("original-id", stored ? id : "");
    _M0FP36vectie18moongate_2dbrowser9framework3put("app", app);
    _M0FP36vectie18moongate_2dbrowser9framework7disable("app", stored);
    _M0FP36vectie18moongate_2dbrowser9framework3put("id", id);
    const _tmp = _M0FP36vectie18moongate_2dbrowser9framework6by__id("id");
    let _tmp$2;
    if (stored) {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9framework3row(app), "mode");
      const _p$2 = "additive";
      _tmp$2 = !(_p === _p$2);
    } else {
      _tmp$2 = false;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_tmp, "readOnly", _tmp$2);
    _M0FP36vectie18moongate_2dbrowser9framework6limits(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(existing, p));
    _M0FP36vectie18moongate_2dbrowser9framework3put("name", _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["name", "providerName"], 2), id));
    _M0FP36vectie18moongate_2dbrowser9framework3put("type", _M0FP36vectie18moongate_2dbrowser9framework8category(p));
    _M0FP36vectie18moongate_2dbrowser9framework3put("base-url", template ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "baseUrl") : _M0FP36vectie18moongate_2dbrowser9framework9base__url(p));
    _M0FP36vectie18moongate_2dbrowser9framework3put("api-format", template ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "apiFormat") : _M0FP36vectie18moongate_2dbrowser9framework11api__format(p));
    _M0FP36vectie18moongate_2dbrowser9framework3put("api-key", "");
    _M0FP36vectie18moongate_2dbrowser9framework3put("notes", _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "notes"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("enabled"), "checked", !_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("full-url"), "checked", _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "isFullUrl"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("fast-mode"), "checked", template ? _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "codexFastMode") : _M0FP36vectie18moongate_2dbrowser9framework10fast__mode(p));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("clear-api-key"), "checked", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("clear-models"), "checked", false);
    const _bind = _M0FP36vectie18moongate_2dbrowser9framework6models.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser9framework6models.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _key = _foreach_element._0;
        const _id = _foreach_element._1;
        _M0FP36vectie18moongate_2dbrowser9framework3put(_id, _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping"), _key));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (stored) {
      _M0FP36vectie18moongate_2dbrowser9framework16show__credential(existing);
      _M0FP36vectie18moongate_2dbrowser9framework7disable("delete", _M0FP36vectie18moongate_2dbrowser9dashboard3yes(existing, "builtIn"));
    }
    _M0FP36vectie18moongate_2dbrowser9framework14sync__protocol();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id) {
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9framework3row(app), "providers");
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(rows) ? _M0FP36vectie18moongate_2dbrowser9dashboard3nil() : _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard4find(rows, (p) => _M0FP36vectie18moongate_2dbrowser9framework6id__of(p) === id), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN4freeS1121(id) {
    return _M0MPC16string6String11has__suffix(id, _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN6recordS1122) || id === "openrouter/free";
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11suggestions(values) {
    const ids = new _M0TPB5ArrayGsE([], 0);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(values)) {
      _M0FP36vectie18moongate_2dbrowser3dom4each(values, (value) => {
        const id = _M0FP36vectie18moongate_2dbrowser3dom4text(value);
        let _tmp;
        const _p = "";
        if (!(id === _p)) {
          _tmp = !_M0MPC15array5Array8containsGsE(ids, id);
        } else {
          _tmp = false;
        }
        if (_tmp) {
          _M0MPC15array5Array4pushGsE(ids, id);
          return;
        } else {
          return;
        }
      });
    }
    const _bind = ids.len;
    _M0MPC15array12MutArrayView16stable__sort__byGsE(new _M0TPB12MutArrayViewGsE(ids.buf, 0, _bind), (a, b) => _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN4freeS1121(a) === _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN4freeS1121(b) ? _M0FP36vectie18moongate_2dbrowser9framework7compare(a, b) : _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN4freeS1121(a) ? -1 : 1);
    const _p = _M0MPC15array5Array20unsafe__make__uninitGsE(ids.len);
    const _p$2 = ids.len;
    const _p$3 = ids.buf;
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "<option value=\"";
        _p$6.val = `${_p$6.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_p$6, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_p$5));
        const _p$8 = "\" data-i18n-scope=\"content\"></option>";
        _p$6.val = `${_p$6.val}${_p$8}`;
        const _p$9 = _p$6.val;
        _p.buf[_p$4] = _p$9;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const options = _p;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("models-select"), "innerHTML", _M0MPC15array5Array4joinGsE(options, _M0FP36vectie18moongate_2dbrowser9framework11suggestionsN6recordS1123));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15apply__template() {
    const template = _M0FP36vectie18moongate_2dbrowser9framework18selected__template();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(template)) {
      _M0FP36vectie18moongate_2dbrowser9framework6update("template-status", "Choose a template first.");
      return undefined;
    }
    const p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(template, "provider");
    const selected = _M0FP36vectie18moongate_2dbrowser9framework5input("template");
    const app = _M0FP36vectie18moongate_2dbrowser9framework9app__type(p);
    const id = _M0FP36vectie18moongate_2dbrowser9framework6id__of(p);
    const existing = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    _M0FP36vectie18moongate_2dbrowser9framework5clear(app, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9framework3put("template", selected);
    _M0FP36vectie18moongate_2dbrowser9framework4fill(p, app, id, existing, true);
    _M0FP36vectie18moongate_2dbrowser9framework11suggestions(_M0FP36vectie18moongate_2dbrowser9dashboard3get(template, "models"));
    _M0FP36vectie18moongate_2dbrowser9framework6status("");
    _M0FP36vectie18moongate_2dbrowser9framework6update("template-status", "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7attempt(step) {
    let _try_err;
    _L: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(step, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        return _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L;
      }
    }
    const _Error_ = _try_err;
    const _err = _Error_._0;
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [_err]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10load__fileN8fallbackS1146(_discard_) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10load__file(file) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(file, "text", []), (source) => {
      const data = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "parse", [source]);
      const rows = _M0FP36vectie18moongate_2dbrowser9framework14template__rows(data, "JSON");
      const n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows);
      if (n === 0) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("JSON contains no valid provider templates");
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("importedProviderTemplates", rows);
      let stored;
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
            const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
            const _p = "moongate.providerTemplates.v1";
            _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "setItem", [_p, source]);
            return true;
          }, undefined);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            stored = _ok._0;
          } else {
            const _err = _bind;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        stored = false;
      }
      const first = _M0FP36vectie18moongate_2dbrowser9dashboard2at(rows, 0);
      const app = _M0FP36vectie18moongate_2dbrowser9framework9app__type(_M0FP36vectie18moongate_2dbrowser9dashboard3get(first, "provider"));
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9framework9framework(app))) {
        _M0FP36vectie18moongate_2dbrowser9framework3put("app", app);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9framework7attempt(_M0FP36vectie18moongate_2dbrowser9framework15load__templates), "catch", [_M0FP36vectie18moongate_2dbrowser9framework10load__fileN8fallbackS1146]), (_discard_) => {
        _M0FP36vectie18moongate_2dbrowser9framework17render__templates();
        _M0FP36vectie18moongate_2dbrowser9framework3put("template", _M0FP36vectie18moongate_2dbrowser9dashboard5field(first, "key"));
        const plural = n === 1 ? "" : "s";
        const saved = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(stored) ? " and saved locally" : " for this session";
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
        const _p = " JSON template";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, plural);
        const _p$2 = " loaded";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, saved);
        const _p$3 = ".";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0FP36vectie18moongate_2dbrowser9framework6update("template-status", _string_builder.val);
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      });
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11load__cache() {
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
          const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
          const _p = "moongate.providerTemplates.v1";
          const source = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "getItem", [_p]);
          if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(source)) {
            _M0FP36vectie18moongate_2dbrowser9dashboard3set("importedProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework14template__rows(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "parse", [source]), "JSON"));
          }
          return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        }, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("importedProviderTemplates", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
      let _try_err$2;
      _L$3: {
        _L$4: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
            const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
            const _p = "moongate.providerTemplates.v1";
            return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "removeItem", [_p]);
          }, undefined);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            const _err = _bind;
            _try_err$2 = _err._0;
            break _L$4;
          }
          break _L$3;
        }
        _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9stringify(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8identity(p, app, id) {
    const info = _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping");
    const _p = _M0FP36vectie18moongate_2dbrowser9framework9app__type(p);
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(app, _p);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework6id__of(p);
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(id, _p$2);
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9framework8category(p);
    const _p$4 = _M0FP36vectie18moongate_2dbrowser9framework9base__url(p);
    const _p$5 = _M0FP36vectie18moongate_2dbrowser9framework11api__format(p);
    const _p$6 = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "isFullUrl");
    const _p$7 = _M0FP36vectie18moongate_2dbrowser9framework10fast__mode(p);
    const _p$8 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(info, "defaultModel");
    const _p$9 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(info, "sonnetModel");
    const _p$10 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(info, "haikuModel");
    const _p$11 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(info, "opusModel");
    const _p$12 = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "clearModelMapping");
    const fields = [_tmp, _tmp$2, _p$3, _p$4, _p$5, _p$6, _p$7, _p$8, _p$9, _p$10, _p$11, _p$12];
    return _M0FP36vectie18moongate_2dbrowser9framework9stringify(fields);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework17credential__state(p) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["credentialState"], 1), _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "hasApiKey") ? "stored" : "missing");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10credential(p) {
    const state = _M0FP36vectie18moongate_2dbrowser9framework17credential__state(p);
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "routeRevision") ? `${state}:${_M0FP36vectie18moongate_2dbrowser9framework6string(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "routeRevision"))}` : state;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6proofs() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("providerTestResults");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5proof(p, app, id) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser9framework6proofs();
    const _p = `${app}:${id}`;
    const stored = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "get", [_p]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(stored) && (_M0FP36vectie18moongate_2dbrowser9dashboard5field(stored, "config") === _M0FP36vectie18moongate_2dbrowser9framework8identity(p, app, id) && _M0FP36vectie18moongate_2dbrowser9dashboard5field(stored, "credential") === _M0FP36vectie18moongate_2dbrowser9framework10credential(p)) ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(stored, "result") : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7trimmed(id) {
    return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser9framework5input(id), undefined));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7mapping() {
    const out = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    let any = false;
    const _bind = _M0FP36vectie18moongate_2dbrowser9framework6models.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser9framework6models.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _key = _foreach_element._0;
        const _id = _foreach_element._1;
        const value = _M0FP36vectie18moongate_2dbrowser9framework7trimmed(_id);
        const _p = "";
        if (!(value === _p)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(out, _key, value);
          any = true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return any ? out : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5lower(s) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(s, "toLowerCase", []));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7new__id(name) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let dash = false;
    let has_letter = false;
    const _bind = _M0FP36vectie18moongate_2dbrowser9framework5lower(name);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$2) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$3 = _bind.charCodeAt(_string_index);
          if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
            const _bind$4 = _bind.charCodeAt(_string_index + 1 | 0);
            if (_bind$4 >= 56320 && _bind$4 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$3;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_decoded_char >= 97 && _decoded_char <= 122 || _decoded_char >= 48 && _decoded_char <= 57) {
          if (dash && has_letter) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 45);
          }
          _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
          has_letter = true;
          dash = false;
        } else {
          dash = true;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const id = has_letter ? out.val : "provider";
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser9framework5saved(_M0FP36vectie18moongate_2dbrowser9framework5input("app"), id)) ? `${id}-${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", []), "toString", [36]))}` : id;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6digitsS1206(s) {
    if (!((s.end - s.start | 0) === 0)) {
      const _p = _M0MPC16string10StringView4iter(s);
      let _tmp;
      while (true) {
        const _p$2 = _M0MPB4Iter4nextGcE(_p);
        if (_p$2 === -1) {
          _tmp = true;
          break;
        } else {
          const _p$3 = _p$2;
          const _p$4 = _p$3;
          if (_p$4 >= 48 && _p$4 <= 57) {
          } else {
            _tmp = false;
            break;
          }
          continue;
        }
      }
      return _tmp;
    } else {
      return false;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13valid__amount(amount) {
    if (amount === "") {
      return true;
    }
    const _bind = _M0MPC16string6String11split__once(amount, _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1207);
    let whole;
    if (_bind === undefined) {
      whole = new _M0TPC16string10StringView(amount, 0, amount.length);
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _left = _x._0;
      const _right = _x._1;
      if (!_M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6digitsS1206(_right) || (_right.end - _right.start | 0) > 6) {
        return false;
      }
      whole = _left;
    }
    return _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6digitsS1206(whole) && ((whole.end - whole.start | 0) <= 9 && (_M0IPC16string10StringViewPB2Eq5equal(whole, _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1208) || !_M0MPC16string10StringView11has__prefix(whole, _M0FP36vectie18moongate_2dbrowser9framework13valid__amountN6recordS1209)));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7payload() {
    const name = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("name");
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser9framework7trimmed("id") === "") {
      const _p = "";
      _tmp = !(name === _p);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser9framework3put("id", _M0FP36vectie18moongate_2dbrowser9framework7new__id(name));
    }
    const _p = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
    const _tmp$2 = { _0: "appType", _1: _p };
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("id");
    const body = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "id", _1: _p$2 }, { _0: "name", _1: name }, { _0: "enabled", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9framework6by__id("enabled"), "checked") }, { _0: "isFullUrl", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9framework6by__id("full-url"), "checked") }, { _0: "codexFastMode", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9framework6by__id("fast-mode"), "checked") }], 6));
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1219, _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1220, _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1221, _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1222, _M0FP36vectie18moongate_2dbrowser9framework7payloadN5tupleS1223];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _key = _foreach_element._0;
        const _id = _foreach_element._1;
        const value = _M0FP36vectie18moongate_2dbrowser9framework7trimmed(_id);
        const _p$3 = "";
        if (!(value === _p$3)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, _key, value);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const day = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("limit-day");
    const month = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("limit-month");
    if (!_M0FP36vectie18moongate_2dbrowser9framework13valid__amount(day) || !_M0FP36vectie18moongate_2dbrowser9framework13valid__amount(month)) {
      $panic(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Enter a non-negative USD amount with up to six decimal places."));
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, "limitDailyUsd", day);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, "limitMonthlyUsd", month);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, "limitMode", _M0FP36vectie18moongate_2dbrowser9framework5input("limit-mode"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, "billingSource", _M0FP36vectie18moongate_2dbrowser9framework5input("billing"));
    const values = _M0FP36vectie18moongate_2dbrowser9framework7mapping();
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(values)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(body, "modelMapping", values);
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9framework6by__id("clear-api-key"), "checked")) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(body, "clearApiKey", true);
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9framework6by__id("clear-models"), "checked")) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(body, "clearModelMapping", true);
    }
    return body;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework18credential__change(body) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(body, "apiKey") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(body, "clearApiKey");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14form__revision() {
    return _M0FP36vectie18moongate_2dbrowser9framework8revision("providerFormRevision");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework8original() {
    return _M0FP36vectie18moongate_2dbrowser9framework5saved(_M0FP36vectie18moongate_2dbrowser9framework5input("original-app"), _M0FP36vectie18moongate_2dbrowser9framework5input("original-id"));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10connection(p) {
    const _p = _M0FP36vectie18moongate_2dbrowser9framework9base__url(p);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework11api__format(p);
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9framework8category(p);
    const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "isFullUrl");
    const values = [_p, _p$2, _p$3, _p$4];
    return _M0FP36vectie18moongate_2dbrowser9framework9stringify(values);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15catalog__target() {
    const app = _M0FP36vectie18moongate_2dbrowser9framework5input("original-app");
    const id = _M0FP36vectie18moongate_2dbrowser9framework5input("original-id");
    const p = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(p)) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (id === "") {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _p = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
        if (!(_p === app)) {
          _tmp$3 = true;
        } else {
          const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("id");
          _tmp$3 = !(_p$2 === id);
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      $panic("Save this provider before refreshing models.");
    }
    const draft = _M0FP36vectie18moongate_2dbrowser9framework7payload();
    let _tmp$2;
    if (_M0FP36vectie18moongate_2dbrowser9framework18credential__change(draft)) {
      _tmp$2 = true;
    } else {
      const _p = _M0FP36vectie18moongate_2dbrowser9framework10connection(draft);
      const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework10connection(p);
      _tmp$2 = !(_p === _p$2);
    }
    if (_tmp$2) {
      $panic("Save connection or credential changes before refreshing models. Discovery uses only the saved provider.");
    }
    const _tmp$3 = { _0: "appType", _1: app };
    const _tmp$4 = { _0: "providerId", _1: id };
    const _p = _M0FP36vectie18moongate_2dbrowser9framework10connection(p);
    const _tmp$5 = { _0: "identity", _1: _p };
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework10credential(p);
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "credential", _1: _p$2 }], 4));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5focus(id) {
    const el = _M0FP36vectie18moongate_2dbrowser9framework6by__id(id);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(el, "focus")) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(el, "focus", []);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5close() {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("editor"), "hidden", true);
    const _p = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
    _M0FP36vectie18moongate_2dbrowser9framework5clear(_p, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9framework5focus("clear");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4edit(app, id) {
    const _p = _M0FP36vectie18moongate_2dbrowser9framework7advance("providerFormRevision");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("savedEditorRevision", _p);
    _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog("");
    const p = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(p)) {
      _M0FP36vectie18moongate_2dbrowser9framework5clear(app, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
      _M0FP36vectie18moongate_2dbrowser9framework6status("Provider not found in current view");
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("editor"), "hidden", false);
    _M0FP36vectie18moongate_2dbrowser9framework8advanced(false);
    _M0FP36vectie18moongate_2dbrowser9framework11select__row(app, id);
    _M0FP36vectie18moongate_2dbrowser9framework4fill(p, app, id, p, false);
    _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
    const builtin = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("delete"), "title", builtin ? "Built-in providers cannot be deleted" : "Delete this configured provider");
    _M0FP36vectie18moongate_2dbrowser9framework12test__result(_M0FP36vectie18moongate_2dbrowser9framework5proof(p, app, id));
    _M0FP36vectie18moongate_2dbrowser9framework7disable("connect-app", _M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled"));
    const ids = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom6global("builtinProviderTemplates"), (row) => {
      const provider = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "provider");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(provider, "providerType"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "providerType")) && _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(provider, "baseUrl"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "baseUrl"))) {
        _M0FP36vectie18moongate_2dbrowser9framework4push(ids, _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(provider, "modelMapping"), "defaultModel"));
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser9framework11suggestions(ids);
    _M0FP36vectie18moongate_2dbrowser9framework6status(`Editing ${id}${builtin ? " (built-in provider)" : ""}`);
    _M0FP36vectie18moongate_2dbrowser9framework17render__templates();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework16filter__accounts() {
    const search = _M0FP36vectie18moongate_2dbrowser9framework6by__id("query");
    const target = _M0FP36vectie18moongate_2dbrowser9framework6by__id("rows");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(search) || !_M0FP36vectie18moongate_2dbrowser9dashboard3has(target, "querySelectorAll")) {
      return undefined;
    }
    const _p = "[data-provider-row]";
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4call(target, "querySelectorAll", [_p]);
    const single = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) < 2;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("search"), "hidden", single);
    const query = single ? "" : _M0FP36vectie18moongate_2dbrowser9framework5lower(_M0FP36vectie18moongate_2dbrowser9framework7trimmed("query"));
    const found = new _M0TPB8MutLocalGbE(false);
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      const visible = _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "dataset"), "search"), new _M0TPC16string10StringView(query, 0, query.length));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(row, "hidden", !visible);
      if (visible) {
        found.val = true;
        return;
      } else {
        return;
      }
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("no-match"), "hidden", query === "" || found.val);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13form__changed(event) {
    const changed = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target"), "id");
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["provider-template", "provider-template-file", "provider-app", "provider-models-select"], 4), changed)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser9framework7advance("providerFormRevision");
    _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["provider-base-url", "provider-api-format", "provider-type", "provider-api-key", "provider-clear-api-key"], 5), changed)) {
      _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog("");
      const ids = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom6global("visibleProviderTemplates"), (item) => {
        if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "provider"), "baseUrl") === _M0FP36vectie18moongate_2dbrowser9framework5input("base-url")) {
          _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "models"), (id) => {
            _M0FP36vectie18moongate_2dbrowser9framework4push(ids, id);
          });
          return;
        } else {
          return;
        }
      });
      _M0FP36vectie18moongate_2dbrowser9framework11suggestions(ids);
    }
    const app = _M0FP36vectie18moongate_2dbrowser9framework5input("original-app");
    const id = _M0FP36vectie18moongate_2dbrowser9framework5input("original-id");
    const p = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    const draft = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(p) ? _M0FP36vectie18moongate_2dbrowser9framework7payload() : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    const unchanged = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(draft) && (!_M0FP36vectie18moongate_2dbrowser9framework18credential__change(draft) && _M0FP36vectie18moongate_2dbrowser9framework8identity(p, app, id) === _M0FP36vectie18moongate_2dbrowser9framework8identity(draft, _M0FP36vectie18moongate_2dbrowser9framework9app__type(draft), _M0FP36vectie18moongate_2dbrowser9framework6id__of(draft)));
    _M0FP36vectie18moongate_2dbrowser9framework12test__result(unchanged ? _M0FP36vectie18moongate_2dbrowser9framework5proof(p, app, id) : _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9framework7disable("connect-app", true);
    _M0FP36vectie18moongate_2dbrowser9framework6status(unchanged ? "Unsaved changes" : "Unsaved changes · test again after editing");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5order(app) {
    const result = new _M0TPB8MutLocalGOiE(undefined);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9framework4apps(), (row) => {
      if (_M0FP36vectie18moongate_2dbrowser9framework5first(row, new _M0TPB5ArrayGsE(["providerAppType", "id"], 2), "") === app) {
        const n = _M0FP36vectie18moongate_2dbrowser9framework8priority(row);
        const _bind = result.val;
        let _tmp;
        if (_bind === undefined) {
          _tmp = n;
        } else {
          const _Some = _bind;
          const _previous = _Some;
          _tmp = _previous < n ? _previous : n;
        }
        result.val = _tmp;
        return;
      } else {
        return;
      }
    });
    return _M0MPC16option6Option10unwrap__orGiE(result.val, 1000);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13request__apps() {
    return _M0FP36vectie18moongate_2dbrowser9framework4sort(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser9framework4apps(), (app) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(app, "providerAppType")), (a, b) => {
      const d = _M0FP36vectie18moongate_2dbrowser9framework5order(_M0FP36vectie18moongate_2dbrowser9dashboard5field(a, "id")) - _M0FP36vectie18moongate_2dbrowser9framework5order(_M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "id")) | 0;
      return d === 0 ? _M0FP36vectie18moongate_2dbrowser9framework7compare(_M0FP36vectie18moongate_2dbrowser9dashboard5field(a, "label"), _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "label")) : d;
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14init__provider() {
    const select = _M0FP36vectie18moongate_2dbrowser9framework6by__id("app");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      return undefined;
    }
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9framework13request__apps(), (app) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(app, "id");
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<option value=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(id));
      const _p$2 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9framework10app__label(id)));
      const _p$3 = "</option>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _p$4 = _string_builder.val;
      out.val = `${out.val}${_p$4}`;
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(select, "innerHTML", out.val);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework16init__resilience() {
    const select = _M0FP36vectie18moongate_2dbrowser9dashboard4node("resilience-app");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "innerHTML", _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("scopeOptions", []));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(select, "value", _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("providerScopes", []), 0), "id"));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11init__usage() {
    const select = _M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-app");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "innerHTML", _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("scopeOptions", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "all", _1: true }], 1))]));
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser9framework3all(data) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [data]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14error__message(err) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(err, new _M0TPB5ArrayGsE(["message"], 1), _M0FP36vectie18moongate_2dbrowser9framework6string(err));
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4read(app, route) {
    const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "id") }], 1));
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("sharedGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url(route, payload)]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9load__row(app) {
    const row = _M0FP36vectie18moongate_2dbrowser9framework4copy(app);
    const request = _M0FP36vectie18moongate_2dbrowser9framework7attempt(() => _M0FP36vectie18moongate_2dbrowser9framework4read(app, "providerCreate"));
    const response = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(request, (probe) => {
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok")) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5field(probe, "error"));
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "providers", _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("objectRows", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data")]));
      return row;
    });
    const _p = (err) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "providers", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(row, "error", _M0FP36vectie18moongate_2dbrowser9framework14error__message(err));
      return row;
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(response, "catch", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15render__account(p) {
    const id = _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["providerId", "id", "providerName", "name"], 4), "-");
    const name = _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["providerName", "name"], 2), id);
    const app = _M0FP36vectie18moongate_2dbrowser9framework9app__type(p);
    const route = `${app}:${id}`;
    const result = _M0FP36vectie18moongate_2dbrowser9framework5proof(p, app, id);
    const linked = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom6global("providerBindings"), (b) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "scope") === app && _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "id") === id) {
        _M0MPC15array5Array4pushGsE(linked, _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "label"));
        return;
      } else {
        return;
      }
    });
    const billing = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "billingSource"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "settingsConfig"), "billingSource"));
    const _bind = _M0FP36vectie18moongate_2dbrowser3dom4text(billing);
    let charge;
    switch (_bind) {
      case "plan": {
        charge = "Subscription or plan";
        break;
      }
      case "metered": {
        charge = "Pay per use";
        break;
      }
      default: {
        charge = "Unknown";
      }
    }
    const passed = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(result, "success") && _M0FP36vectie18moongate_2dbrowser9dashboard3yes(result, "networkRequestPerformed");
    let state;
    let tone;
    _L: {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled")) {
        state = "Paused";
        tone = "warn";
        break _L;
      } else {
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(result)) {
          state = "Not tested";
          tone = "";
          break _L;
        } else {
          if (passed) {
            state = "Test passed";
            tone = "";
            break _L;
          } else {
            state = "Test failed";
            tone = "bad";
            break _L;
          }
        }
      }
    }
    const model = _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["model", "modelId", "activeModel", "routeModel"], 4), _M0FP36vectie18moongate_2dbrowser9framework5first(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping"), new _M0TPB5ArrayGsE(["defaultModel"], 1), "-"));
    const error = _M0FP36vectie18moongate_2dbrowser9framework5first(p, new _M0TPB5ArrayGsE(["lastError", "error", "message"], 3), "");
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser9framework17credential__state(p);
    let credential;
    switch (_bind$2) {
      case "stored": {
        credential = "";
        break;
      }
      case "oauth": {
        credential = "<span class=\"state good\">OAuth</span>";
        break;
      }
      default: {
        credential = "<span class=\"state warn\">API key needed</span>";
      }
    }
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _p = "tr";
    const tr = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    const dataset = _M0FP36vectie18moongate_2dbrowser3dom4prop(tr, "dataset");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(dataset, "providerRow", route);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(dataset, "search", _M0FP36vectie18moongate_2dbrowser9framework5lower(_M0MPC15array5Array4joinGsE(new _M0TPB5ArrayGsE([name, id, model, _M0FP36vectie18moongate_2dbrowser9framework10app__label(app), _M0MPC15array5Array4joinGsE(linked, _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1302)], 5), _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1303)));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(dataset, "providerApp", app);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(dataset, "providerId", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(tr, "tabIndex", 0);
    const selected = route === _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("selectedProviderKey"));
    const _p$2 = "aria-selected";
    const _p$3 = selected ? "true" : "false";
    _M0FP36vectie18moongate_2dbrowser3dom4call(tr, "setAttribute", [_p$2, _p$3]);
    _M0FP36vectie18moongate_2dbrowser3dom6toggle(tr, "selected", selected);
    let prefix;
    if (linked.len === 0) {
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9framework10app__label(app);
      prefix = `${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_p$4)} · `;
    } else {
      prefix = "";
    }
    const failure = error === "" ? "" : `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(error)}</small>`;
    let links;
    if (linked.len === 0) {
      links = _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "inFailoverQueue") ? "In backup queue" : "No verified default");
    } else {
      const _p$4 = _M0MPC15array5Array4joinGsE(linked, _M0FP36vectie18moongate_2dbrowser9framework15render__accountN6recordS1304);
      links = _M0FP36vectie18moongate_2dbrowser9dashboard7content(_p$4);
    }
    const primary = linked.len === 0 ? "" : `${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Default provider")} · `;
    const attrs = `data-provider-edit=\"${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(id)}\" data-provider-app=\"${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(app)}\"`;
    const _p$4 = "edit";
    const _p$5 = "Edit";
    const edit = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("actionIcon", [_p$4, _p$5, attrs]));
    const _p$6 = "requests";
    const _p$7 = "Related requests";
    const _p$8 = "data-provider-requests";
    const requests = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("actionIcon", [_p$6, _p$7, _p$8]));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$9 = "<td><strong>";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(name));
    const _p$10 = "</strong><small>";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(model));
    const _p$11 = "</small>";
    _string_builder.val = `${_string_builder.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, failure);
    const _p$12 = "</td>\n<td>";
    _string_builder.val = `${_string_builder.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(charge));
    const _p$13 = "</td><td>";
    _string_builder.val = `${_string_builder.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, links);
    const _p$14 = "\n<small class=\"";
    _string_builder.val = `${_string_builder.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, tone);
    const _p$15 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$15}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, primary);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(state));
    const _p$16 = "</small>";
    _string_builder.val = `${_string_builder.val}${_p$16}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, credential);
    const _p$17 = "</td>\n<td><div class=\"inline-actions provider-actions\">";
    _string_builder.val = `${_string_builder.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, edit);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, requests);
    const _p$18 = "</div></td>";
    _string_builder.val = `${_string_builder.val}${_p$18}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(tr, "innerHTML", _string_builder.val);
    return tr;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6sortedN5indexS1335(row) {
    const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "sortIndex");
    return _M0FP36vectie18moongate_2dbrowser9framework6finite(value) ? value : 9007199254740991;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6sortedN4nameS1336(row) {
    return _M0FP36vectie18moongate_2dbrowser9framework5first(row, new _M0TPB5ArrayGsE(["providerName", "name", "providerId", "id"], 4), "");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6sorted(data) {
    const _p = "base";
    const settings = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sensitivity", _1: _p }], 1));
    return _M0FP36vectie18moongate_2dbrowser9framework4sort(data, (a, b) => {
      const diff = _M0FP36vectie18moongate_2dbrowser9framework5order(_M0FP36vectie18moongate_2dbrowser9framework9app__type(a)) - _M0FP36vectie18moongate_2dbrowser9framework5order(_M0FP36vectie18moongate_2dbrowser9framework9app__type(b)) | 0;
      if (diff !== 0) {
        return diff;
      }
      const user = _M0FP36vectie18moongate_2dbrowser9dashboard5field(a, "origin") === "user";
      const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "origin") === "user";
      if (!(user === _p$2)) {
        return user ? -1 : 1;
      }
      const position = $compare_float(_M0FP36vectie18moongate_2dbrowser9framework6sortedN5indexS1335(a), _M0FP36vectie18moongate_2dbrowser9framework6sortedN5indexS1335(b));
      if (position !== 0) {
        return position;
      }
      const _p$3 = _M0FP36vectie18moongate_2dbrowser9framework6sortedN4nameS1336(a);
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9framework6sortedN4nameS1336(b);
      const by_name = _M0FP36vectie18moongate_2dbrowser3dom4call(_p$3, "localeCompare", [_p$4, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), settings]);
      if (by_name !== 0) {
        return by_name;
      }
      return _M0FP36vectie18moongate_2dbrowser9framework7compare(_M0FP36vectie18moongate_2dbrowser9framework5first(a, new _M0TPB5ArrayGsE(["providerId", "id"], 2), ""), _M0FP36vectie18moongate_2dbrowser9framework5first(b, new _M0TPB5ArrayGsE(["providerId", "id"], 2), ""));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework12render__rows(data, error) {
    const keys = ["providers", "items", "data", "health"];
    const rows = _M0FP36vectie18moongate_2dbrowser9framework6sorted(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("arrayFrom", [data, keys]), (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn")));
    const panel = _M0FP36vectie18moongate_2dbrowser9framework6by__id("rows");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(panel, "innerHTML", "");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) === 0) {
      let empty;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(error)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<tr><td colspan=\"4\"><strong>Providers unavailable</strong><small>";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser3dom4text(error)));
        const _p$2 = "</small></td></tr>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        empty = _string_builder.val;
      } else {
        empty = "<tr><td colspan=\"4\">No providers configured.</td></tr>";
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(panel, "innerHTML", empty);
    } else {
      _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (p) => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(panel, "appendChild", [_M0FP36vectie18moongate_2dbrowser9framework15render__account(p)]);
      });
    }
    _M0FP36vectie18moongate_2dbrowser9framework16filter__accounts();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework14verified__link(app) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9framework4read(app, "appBinding"), (probe) => {
      const b = _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data");
      return _M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok") && (_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed") && (_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "bound") && (_M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingState") === "bound" && !_M0FP36vectie18moongate_2dbrowser9dashboard2no(b, "takeoverEnabled")))) ? _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scope", _1: _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "providerAppType"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "id")) }, { _0: "id", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "currentProviderId") }, { _0: "label", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "label") }], 3)) : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework16load__frameworks() {
    const generation = _M0FP36vectie18moongate_2dbrowser9framework7advance("frameworkLoadGeneration");
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9framework13request__apps(), "map", [_M0FP36vectie18moongate_2dbrowser9framework9load__row]);
    const supported = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser9framework4apps(), (app) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(app, "bindingMode")) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(app, "bindingMode");
        const _p$2 = "manual";
        return !(_p === _p$2);
      } else {
        return false;
      }
    });
    const links = _M0FP36vectie18moongate_2dbrowser3dom4call(supported, "map", [_M0FP36vectie18moongate_2dbrowser9framework14verified__link]);
    const reads = [_M0FP36vectie18moongate_2dbrowser9framework3all(rows), _M0FP36vectie18moongate_2dbrowser9framework3all(links)];
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9framework3all(reads), (results) => {
      if (generation !== _M0FP36vectie18moongate_2dbrowser9framework8revision("frameworkLoadGeneration")) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rows", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5array() }, { _0: "warningCount", _1: 0 }, { _0: "stale", _1: true }], 3));
      }
      const before = _M0FP36vectie18moongate_2dbrowser9framework8original();
      const inventory = _M0FP36vectie18moongate_2dbrowser9dashboard2at(results, 0);
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("frameworkRows", inventory);
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("providerBindings", _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser9dashboard2at(results, 1), _M0FP36vectie18moongate_2dbrowser9dashboard5truth));
      const after = _M0FP36vectie18moongate_2dbrowser9framework8original();
      const checkbox = _M0FP36vectie18moongate_2dbrowser9framework6by__id("enabled");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(before) && (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(after) && _M0FP36vectie18moongate_2dbrowser9dashboard3has(checkbox, "checked") === !_M0FP36vectie18moongate_2dbrowser9dashboard2no(before, "enabled"))) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(checkbox, "checked", !_M0FP36vectie18moongate_2dbrowser9dashboard2no(after, "enabled"));
        if (_M0FP36vectie18moongate_2dbrowser9framework8revision("savedEditorRevision") === _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
          _M0FP36vectie18moongate_2dbrowser9framework7disable("connect-app", _M0FP36vectie18moongate_2dbrowser9dashboard2no(after, "enabled"));
        }
      }
      const _p = (row) => _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providers"), _M0FP36vectie18moongate_2dbrowser9dashboard5array());
      const providers = _M0FP36vectie18moongate_2dbrowser3dom4call(inventory, "flatMap", [_p]);
      const errors = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(inventory, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "error"));
      let issue;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(providers) === 0 && _M0FP36vectie18moongate_2dbrowser9dashboard4size(errors) > 0) {
        issue = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard2at(errors, 0), "error");
      } else {
        const _p$2 = "";
        issue = _p$2;
      }
      _M0FP36vectie18moongate_2dbrowser9framework12render__rows(providers, issue);
      const built_in = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(providers, (p) => _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn")));
      const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(providers) - built_in | 0;
      const _tmp = { _0: "providerCount", _1: _p$2 };
      const _tmp$2 = { _0: "builtInProviderCount", _1: built_in };
      const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(errors);
      const stats = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "frameworkErrorCount", _1: _p$3 }], 3));
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("mergeReadinessState", [stats]);
      const _tmp$3 = { _0: "rows", _1: inventory };
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(errors) > 0 ? 1 : 0;
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "warningCount", _1: _p$4 }], 2));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework9valid__id(id) {
    if (id === "" || id.length > 256) {
      return false;
    }
    const _bind = id.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = id.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = id.charCodeAt(_string_index + 1 | 0);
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
        const n = _decoded_char;
        if (_M0MPC14char4Char14is__whitespace(_decoded_char) || (n <= 31 || (n === 127 || (n === 133 || n === 65279)))) {
          return false;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FP36vectie18moongate_2dbrowser9framework13show__catalog(result, target) {
    const models = _M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "models");
    let _tmp;
    const _p = _M0FP36vectie18moongate_2dbrowser9framework9app__type(result);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework9app__type(target);
    if (!(_p === _p$2)) {
      _tmp = true;
    } else {
      let _tmp$2;
      const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(result, "providerId");
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(target, "providerId");
      if (!(_p$3 === _p$4)) {
        _tmp$2 = true;
      } else {
        _tmp$2 = !_M0FP36vectie18moongate_2dbrowser9framework4list(models);
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser9framework15catalog__status("The model list did not match this saved provider. Refresh again.");
      return undefined;
    }
    const ids = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard4size(models);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind) {
        const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(models, i), "id");
        if (!_M0FP36vectie18moongate_2dbrowser9framework9valid__id(id)) {
          _M0FP36vectie18moongate_2dbrowser9framework15catalog__status("The provider returned an invalid model ID. Enter a model ID manually or refresh again.");
          return undefined;
        }
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(ids, "includes", [id]))) {
          _M0FP36vectie18moongate_2dbrowser9framework4push(ids, id);
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser9framework11suggestions(ids);
    const n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(ids);
    let _tmp$3;
    if (n > 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
      const _p$3 = " model IDs found. Choose one, then Save Provider. Discovery does not prove model availability or change the active route.";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _tmp$3 = _string_builder.val;
    } else {
      _tmp$3 = "The provider returned an empty model list. Your default model is unchanged; enter an ID manually or refresh again.";
    }
    _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(_tmp$3);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15refresh__modelsN7currentS1399(_env) {
    const generation = _env._2;
    const version = _env._1;
    const target = _env._0;
    if (generation !== _M0FP36vectie18moongate_2dbrowser9framework8revision("providerCatalogGeneration") || version !== _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
      return false;
    }
    let now;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser9framework15catalog__target, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          now = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      now = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    return _M0FP36vectie18moongate_2dbrowser9framework9stringify(now) === _M0FP36vectie18moongate_2dbrowser9framework9stringify(target);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework15refresh__models() {
    _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog("");
    let target;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser9framework15catalog__target, undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          target = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Error_ = _try_err;
      const _err = _Error_._0;
      _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_err, "message"));
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const generation = _M0FP36vectie18moongate_2dbrowser9framework8revision("providerCatalogGeneration");
    const version = _M0FP36vectie18moongate_2dbrowser9framework14form__revision();
    const _env = { _0: target, _1: version, _2: generation };
    _M0FP36vectie18moongate_2dbrowser9framework7disable("models-refresh", true);
    _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(`Fetching model IDs for ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(target, "providerId")}… No model completion is requested.`);
    const params = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(target, "appType") }, { _0: "providerId", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(target, "providerId") }], 2));
    const request = _M0FP36vectie18moongate_2dbrowser9framework7attempt(() => _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("getJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url("providerModels", params)]));
    const shown = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(request, (result) => {
      if (_M0FP36vectie18moongate_2dbrowser9framework15refresh__modelsN7currentS1399(_env)) {
        _M0FP36vectie18moongate_2dbrowser9framework13show__catalog(result, target);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
    const _p = (err) => {
      if (_M0FP36vectie18moongate_2dbrowser9framework15refresh__modelsN7currentS1399(_env)) {
        _M0FP36vectie18moongate_2dbrowser9framework15catalog__status(_M0FP36vectie18moongate_2dbrowser9framework5first(err, new _M0TPB5ArrayGsE(["message"], 1), "Could not refresh models. Try again."));
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    };
    const checked = _M0FP36vectie18moongate_2dbrowser3dom4call(shown, "catch", [_p]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(checked, () => {
      if (generation === _M0FP36vectie18moongate_2dbrowser9framework8revision("providerCatalogGeneration")) {
        _M0FP36vectie18moongate_2dbrowser9framework7disable("models-refresh", false);
        if (!_M0FP36vectie18moongate_2dbrowser9framework15refresh__modelsN7currentS1399(_env)) {
          _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog("The saved provider changed during discovery. Refresh its model list again.");
        }
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework7in__use(app, name) {
    _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
    const target = _M0FP36vectie18moongate_2dbrowser9framework6by__id("form-status");
    const title = app === "openclaw" ? "MoonDesk + MoonClaw" : _M0FP36vectie18moongate_2dbrowser9framework10app__label(app);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(target, "hidden", false);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(title));
    const _p = " · ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(name));
    const _p$2 = ". ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Switch providers or disconnect before deleting."));
    const _p$3 = "\n<button type=\"button\" class=\"button-secondary\" data-review-binding=\"";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(app));
    const _p$4 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Review app connections"));
    const _p$5 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(target, "innerHTML", _string_builder.val);
    return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser9framework17deletion__preview(app, id, version) {
    const path = _M0FP36vectie18moongate_2dbrowser9dashboard3url("providerDelete", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: app }, { _0: "previewRemoval", _1: id }], 2)));
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("getJson", [path]), (preview) => {
      if (version !== _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_M0FP36vectie18moongate_2dbrowser9dashboard3get(preview, "inUse"))) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Refresh providers before deleting."));
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(preview, "inUse")) {
        return _M0FP36vectie18moongate_2dbrowser9framework7in__use(app, _M0FP36vectie18moongate_2dbrowser9dashboard3get(preview, "name"));
      }
      const _p = `${app}:${id}`;
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("pendingProviderDeleteKey", _p);
      const button = _M0FP36vectie18moongate_2dbrowser9framework6by__id("delete");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(button, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Confirm Delete"));
      const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(button, "classList");
      const _p$2 = "delete-confirm";
      _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "add", [_p$2]);
      const panel = _M0FP36vectie18moongate_2dbrowser9framework6by__id("form-status");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", false);
      const title = `${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Permanently delete:")} ${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(preview, "name"))}`;
      let queue;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(preview, "queued")) {
        const remaining = new _M0TPB5ArrayGsE([], 0);
        _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(preview, "remaining"), (p) => {
          const billing = _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("billingLabel", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "billing")])));
          const paused = _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "enabled") ? "" : ` · ${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Paused")}`;
          _M0MPC15array5Array4pushGsE(remaining, `${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "name"))} (${billing}${paused})`);
        });
        const order = remaining.len === 0 ? _M0FP36vectie18moongate_2dbrowser9dashboard4html("No backups left") : _M0MPC15array5Array4joinGsE(remaining, _M0FP36vectie18moongate_2dbrowser9framework17deletion__previewN6recordS1426);
        queue = `<br>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Backup order after deletion:")} ${order}`;
      } else {
        queue = "";
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(panel, "innerHTML", `${title}${queue}`);
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10invalidate(app, id) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser9framework6proofs();
    const _p = `${app}:${id}`;
    _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "delete", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6reload() {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("invalidateSharedReads", []);
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadFrameworks", []);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework6remove() {
    const _p = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("original-app");
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9framework5input("app");
    const app = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p, _p$2));
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("original-id");
    const _p$4 = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("id");
    const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p$3, _p$4));
    if (id === "") {
      _M0FP36vectie18moongate_2dbrowser9framework6status("Select a provider before deleting");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const p = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn")) {
      _M0FP36vectie18moongate_2dbrowser9framework6status("Built-in providers cannot be deleted");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const version = _M0FP36vectie18moongate_2dbrowser9framework14form__revision();
    const _p$5 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("pendingProviderDeleteKey"));
    const _p$6 = `${app}:${id}`;
    if (!(_p$5 === _p$6)) {
      return _M0FP36vectie18moongate_2dbrowser9framework17deletion__preview(app, id, version);
    }
    const body = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: app }, { _0: "id", _1: id }], 2));
    const request = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("deleteJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("providerDelete"), body]);
    const deleted = (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser9framework10invalidate(app, id);
      return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9framework6reload(), (_discard_$2) => {
        if (version === _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
          _M0FP36vectie18moongate_2dbrowser9framework5close();
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("showToast"))) {
            const _p$7 = `${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Deleted")} · ${id}`;
            _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("showToast", [_p$7]);
          }
        }
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      });
    };
    const failed = (err) => {
      if (version !== _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(err, "message") === "provider_in_use") {
        return _M0FP36vectie18moongate_2dbrowser9framework7in__use(app, _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "name"), id));
      }
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [err]);
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(request, "then", [deleted, failed]);
  }
  function _M0FP36vectie18moongate_2dbrowser9framework11run__action(action) {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("providerActionBusy"))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("providerActionBusy", true);
    let _bind_buf = ["save", "test", "delete"];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser9framework7disable(id, true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const request = _M0FP36vectie18moongate_2dbrowser9framework7attempt(() => _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(action, [])));
    const _p = (err) => {
      _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
      const message = _M0FP36vectie18moongate_2dbrowser9framework14error__message(err);
      _M0FP36vectie18moongate_2dbrowser9framework6status(message === "provider_id_in_use" ? "Keep the provider ID while it is selected or queued. You can change its name." : message);
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    };
    const checked = _M0FP36vectie18moongate_2dbrowser3dom4call(request, "catch", [_p]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(checked, () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("providerActionBusy", false);
      _M0FP36vectie18moongate_2dbrowser9framework7disable("save", false);
      _M0FP36vectie18moongate_2dbrowser9framework7disable("test", false);
      const p = _M0FP36vectie18moongate_2dbrowser9framework8original();
      _M0FP36vectie18moongate_2dbrowser9framework7disable("delete", _M0FP36vectie18moongate_2dbrowser3dom6absent(p) || _M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn"));
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework4save() {
    const data = _M0FP36vectie18moongate_2dbrowser9framework7payload();
    const version = _M0FP36vectie18moongate_2dbrowser9framework14form__revision();
    const id = _M0FP36vectie18moongate_2dbrowser9framework6id__of(data);
    const app = _M0FP36vectie18moongate_2dbrowser9framework9app__type(data);
    if (id === "" || !_M0FP36vectie18moongate_2dbrowser9dashboard3has(data, "name")) {
      _M0FP36vectie18moongate_2dbrowser9framework6status("Provider ID and name are required");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const original_id = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("original-id");
    const original_app = _M0FP36vectie18moongate_2dbrowser9framework7trimmed("original-app");
    const previous = original_app === "" ? app : original_app;
    const creating = original_id === "";
    if (!creating) {
      if (!(previous === app)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Changing a provider framework is not supported; create a new provider instead.");
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(data, "originalId", original_id);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(data, "originalAppType", previous);
    }
    const route = _M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(creating ? "providerCreate" : "providerUpdate");
    const saved = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [route, data]), (_discard_) => {
      if (_M0FP36vectie18moongate_2dbrowser9framework18credential__change(data)) {
        _M0FP36vectie18moongate_2dbrowser9framework10invalidate(previous, creating ? id : original_id);
        _M0FP36vectie18moongate_2dbrowser9framework10invalidate(app, id);
      }
      return _M0FP36vectie18moongate_2dbrowser9framework6reload();
    });
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(saved, (_discard_) => {
      if (version !== _M0FP36vectie18moongate_2dbrowser9framework14form__revision()) {
        if (_M0FP36vectie18moongate_2dbrowser9framework5input("id") === id && _M0FP36vectie18moongate_2dbrowser9framework5input("app") === app) {
          _M0FP36vectie18moongate_2dbrowser9framework3put("original-id", id);
          _M0FP36vectie18moongate_2dbrowser9framework3put("original-app", app);
        }
        _M0FP36vectie18moongate_2dbrowser9framework6status("Saved the earlier draft. Current edits are unsaved.");
      } else {
        _M0FP36vectie18moongate_2dbrowser9framework4edit(app, id);
        _M0FP36vectie18moongate_2dbrowser9framework6status(`${creating ? "Created " : "Updated "}${id}`);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser9framework5start(app) {
    _M0FP36vectie18moongate_2dbrowser9framework5clear(app, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9framework6by__id("editor"), "hidden", false);
    _M0FP36vectie18moongate_2dbrowser9framework5focus("template");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10test__formN7currentS1480(_env) {
    const version = _env._1;
    const generation = _env._0;
    return version === _M0FP36vectie18moongate_2dbrowser9framework14form__revision() && generation === _M0FP36vectie18moongate_2dbrowser9framework8revision("providerTestGeneration");
  }
  function _M0FP36vectie18moongate_2dbrowser9framework10test__form() {
    _M0FP36vectie18moongate_2dbrowser9framework13reset__delete();
    const data = _M0FP36vectie18moongate_2dbrowser9framework7payload();
    const app = _M0FP36vectie18moongate_2dbrowser9framework9app__type(data);
    const id = _M0FP36vectie18moongate_2dbrowser9framework6id__of(data);
    if (id === "") {
      _M0FP36vectie18moongate_2dbrowser9framework6status("Select a provider before testing");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const version = _M0FP36vectie18moongate_2dbrowser9framework14form__revision();
    const generation = _M0FP36vectie18moongate_2dbrowser9framework7advance("providerTestGeneration");
    const config = _M0FP36vectie18moongate_2dbrowser9framework8identity(data, app, id);
    const p = _M0FP36vectie18moongate_2dbrowser9framework5saved(app, id);
    let credentials;
    if (_M0FP36vectie18moongate_2dbrowser9framework18credential__change(data)) {
      credentials = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    } else {
      const _p = _M0FP36vectie18moongate_2dbrowser9framework10credential(p);
      credentials = _p;
    }
    let draft;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(p)) {
      draft = true;
    } else {
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(credentials)) {
        _tmp = true;
      } else {
        const _p = _M0FP36vectie18moongate_2dbrowser9framework8identity(p, app, id);
        _tmp = !(config === _p);
      }
      draft = _tmp;
    }
    const _env = { _0: generation, _1: version };
    _M0FP36vectie18moongate_2dbrowser9framework12test__result(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9framework6status("Testing this configuration…");
    const body = draft ? data : _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: app }], 1));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(body, "providerId", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(body, "draft", draft);
    const request = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("providerStreamCheck"), body]);
    const tested = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(request, (result) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "uiTestedAt", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", []));
      if (!_M0FP36vectie18moongate_2dbrowser9framework10test__formN7currentS1480(_env)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      if (!draft) {
        const evidence = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "config", _1: config }, { _0: "credential", _1: credentials }, { _0: "result", _1: result }], 3));
        const _tmp = _M0FP36vectie18moongate_2dbrowser9framework6proofs();
        const _p = `${app}:${id}`;
        _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "set", [_p, evidence]);
      }
      _M0FP36vectie18moongate_2dbrowser9framework12test__result(result);
      _M0FP36vectie18moongate_2dbrowser9framework7disable("connect-app", draft || _M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled"));
      const done = (_discard_) => {
        if (!_M0FP36vectie18moongate_2dbrowser9framework10test__formN7currentS1480(_env)) {
          return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        }
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard3yes(result, "networkRequestPerformed")) {
          _M0FP36vectie18moongate_2dbrowser9framework6status("Test rejected: the backend did not perform a network request");
        } else {
          const title = _M0FP36vectie18moongate_2dbrowser9framework5first(result, new _M0TPB5ArrayGsE(["message", "status"], 2), "Provider test completed");
          const note = draft ? " · Draft tested; save to keep these changes" : "";
          _M0FP36vectie18moongate_2dbrowser9framework6status(`${title} · ${_M0FP36vectie18moongate_2dbrowser9framework4http(result)}${note}`);
        }
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      };
      return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(p) ? _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadFrameworks", []), done) : done(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    });
    const _p = (err) => _M0FP36vectie18moongate_2dbrowser9framework10test__formN7currentS1480(_env) ? _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [err]) : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    return _M0FP36vectie18moongate_2dbrowser3dom4call(tested, "catch", [_p]);
  }
  (() => {
    let _bind_buf = ["providerBindings", "builtinProviderTemplates", "importedProviderTemplates", "visibleProviderTemplates"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(key, _M0FP36vectie18moongate_2dbrowser9dashboard5array());
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$2 = ["frameworkLoadGeneration", "providerTemplateLoadGeneration", "providerFormRevision", "providerTestGeneration", "providerCatalogGeneration"];
    let _bind_len$2 = 5;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(key, 0);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("savedEditorRevision", -1);
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("pendingProviderDeleteKey", _p);
    const _p$2 = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("selectedProviderKey", _p$2);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("providerActionBusy", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerRouteKey", _M0FP36vectie18moongate_2dbrowser9framework3key);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerConfigIdentity", _M0FP36vectie18moongate_2dbrowser9framework8identity);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerCredentialIdentity", _M0FP36vectie18moongate_2dbrowser9framework10credential);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "savedProviderTestResult", _M0FP36vectie18moongate_2dbrowser9framework5proof);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerFormChanged", _M0FP36vectie18moongate_2dbrowser9framework13form__changed);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectProviderRow", _M0FP36vectie18moongate_2dbrowser9framework11select__row);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerFrameworkOrder", _M0FP36vectie18moongate_2dbrowser9framework5order);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerRequestApps", _M0FP36vectie18moongate_2dbrowser9framework13request__apps);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "sortedProviderRows", _M0FP36vectie18moongate_2dbrowser9framework6sorted);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "filterAccounts", _M0FP36vectie18moongate_2dbrowser9framework16filter__accounts);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderProviderRows", _M0FP36vectie18moongate_2dbrowser9framework12render__rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "initProviderAppSelect", _M0FP36vectie18moongate_2dbrowser9framework14init__provider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "initUsageAppSelect", _M0FP36vectie18moongate_2dbrowser9framework11init__usage);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "initResilienceAppSelect", _M0FP36vectie18moongate_2dbrowser9framework16init__resilience);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerRow", _M0FP36vectie18moongate_2dbrowser9framework3row);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerById", _M0FP36vectie18moongate_2dbrowser9framework5saved);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setProviderStatus", _M0FP36vectie18moongate_2dbrowser9framework6status);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resetProviderDeleteConfirmation", _M0FP36vectie18moongate_2dbrowser9framework13reset__delete);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setProviderTestResult", _M0FP36vectie18moongate_2dbrowser9framework12test__result);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setProviderCredentialState", _M0FP36vectie18moongate_2dbrowser9framework16show__credential);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "syncProviderProtocolFields", _M0FP36vectie18moongate_2dbrowser9framework14sync__protocol);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resolveProviderAppScope", _M0FP36vectie18moongate_2dbrowser9framework5scope);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "switchProviderAppScope", _M0FP36vectie18moongate_2dbrowser9framework13switch__scope);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "startProvider", _M0FP36vectie18moongate_2dbrowser9framework5start);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "closeProvider", _M0FP36vectie18moongate_2dbrowser9framework5close);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "clearProviderForm", _M0FP36vectie18moongate_2dbrowser9framework5clear);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerTemplateRows", _M0FP36vectie18moongate_2dbrowser9framework14template__rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerTemplateFrameworkLabel", _M0FP36vectie18moongate_2dbrowser9framework10app__label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "sortedProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework17sorted__templates);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework17render__templates);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework15load__templates);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectedProviderTemplate", _M0FP36vectie18moongate_2dbrowser9framework18selected__template);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "applyProviderTemplate", _M0FP36vectie18moongate_2dbrowser9framework15apply__template);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadProviderTemplateFile", _M0FP36vectie18moongate_2dbrowser9framework10load__file);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadCachedProviderTemplates", _M0FP36vectie18moongate_2dbrowser9framework11load__cache);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "editProvider", _M0FP36vectie18moongate_2dbrowser9framework4edit);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "modelMappingFromForm", _M0FP36vectie18moongate_2dbrowser9framework7mapping);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fillProviderLimits", _M0FP36vectie18moongate_2dbrowser9framework6limits);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerPayloadFromForm", _M0FP36vectie18moongate_2dbrowser9framework7payload);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "saveProvider", () => _M0FP36vectie18moongate_2dbrowser9framework7attempt(_M0FP36vectie18moongate_2dbrowser9framework4save));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "runProviderAction", _M0FP36vectie18moongate_2dbrowser9framework11run__action);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "deleteProviderFromForm", () => _M0FP36vectie18moongate_2dbrowser9framework7attempt(_M0FP36vectie18moongate_2dbrowser9framework6remove));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "testProviderFromForm", () => _M0FP36vectie18moongate_2dbrowser9framework7attempt(_M0FP36vectie18moongate_2dbrowser9framework10test__form));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderModelSuggestions", _M0FP36vectie18moongate_2dbrowser9framework11suggestions);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resetProviderModelCatalog", (msg) => {
      _M0FP36vectie18moongate_2dbrowser9framework14reset__catalog(_M0FP36vectie18moongate_2dbrowser3dom4text(msg));
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerCatalogTarget", _M0FP36vectie18moongate_2dbrowser9framework15catalog__target);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "refreshProviderModels", _M0FP36vectie18moongate_2dbrowser9framework15refresh__models);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadFrameworkRow", _M0FP36vectie18moongate_2dbrowser9framework9load__row);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadFrameworks", _M0FP36vectie18moongate_2dbrowser9framework16load__frameworks);
  })();
})();
