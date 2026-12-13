// Generated from MoonBit in browser/core. See browser/README.md.
(() => {
  var $reinterpret_view = new DataView(new ArrayBuffer(8));
  function $i64_reinterpret_f64(a) {
    $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
    return $reinterpret_view.getFloat64(0, false);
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
  function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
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
  function _M0TPB12MutArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value23from__json__string__ffi = JSON.parse;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object = (n) => Object.is(typeof n, "object");
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function $compare_float(a, b) {
    return (a >= b) - (a <= b);
  }
  function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB8MutLocalGOUidEE(param0) {
    this.val = param0;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
  var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
  var _M0MPC16string6String4trimN6recordS432 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string10StringView4findN6constrS260 = 0;
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS877 = new _M0TPC16string10StringView("&", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS878 = new _M0TPC16string10StringView("&amp;", 0, 5);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS879 = new _M0TPC16string10StringView("<", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS880 = new _M0TPC16string10StringView("&lt;", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS881 = new _M0TPC16string10StringView(">", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS882 = new _M0TPC16string10StringView("&gt;", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS883 = new _M0TPC16string10StringView("\"", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS884 = new _M0TPC16string10StringView("&quot;", 0, 6);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS885 = new _M0TPC16string10StringView("'", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS886 = new _M0TPC16string10StringView("&#39;", 0, 5);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS913 = { _0: "ready", _1: "Ready" };
  var _M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS914 = { _0: "waiting", _1: "Needs attention" };
  var _M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS915 = { _0: "target", _1: "#overview" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS973 = { _0: "moongate_provider_quota_exhausted", _1: "Estimated limit reached" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS974 = { _0: "moongate_all_providers_circuit_open", _1: "Providers temporarily unavailable" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS975 = { _0: "moongate_no_provider_capacity", _1: "No available capacity" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS976 = { _0: "moongate_fallback_restricted", _1: "Billing or access change not allowed" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS977 = { _0: "moongate_no_providers_configured", _1: "No eligible provider" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS978 = { _0: "moongate_provider_paused", _1: "Provider paused" };
  var _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS979 = { _0: "moongate_provider_selection_required", _1: "Choose a default provider" };
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB10TimSortRunEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPB18UninitializedArray12unsafe__blitGRPB10TimSortRunE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB10TimSortRunEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB10TimSortRunE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRPB10TimSortRunE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB10TimSortRunE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB10TimSortRunE(src, allocate_len, src_offset, dst_offset, len);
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
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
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
        return _M0MPC16string10StringView4findN6constrS260;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
      }
    }
  }
  function _M0MPC16string6String4find(self, str) {
    return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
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
  function _M0MPC16string10StringView11has__prefix(self, str) {
    const str_len = str.end - str.start | 0;
    return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
  }
  function _M0MPC16string6String11has__prefix(self, str) {
    return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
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
  function _M0MPC15array5Array8capacityGRPB10TimSortRunE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRPB10TimSortRunE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB10TimSortRunE(old_buf, new_capacity, copy_len, 0, 0);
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
  function _M0MPC15array5Array7reallocGRPB10TimSortRunE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRPB10TimSortRunE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRPB10TimSortRunE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRPB10TimSortRunE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRPB10TimSortRunE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS432;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0MPC16string6String12replace__all(self, old, new$$) {
    const len = self.length;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
    const old_len = old.end - old.start | 0;
    const new$2 = _M0MPC16string10StringView9to__owned(new$$);
    if (old_len === 0) {
      buf.val = `${buf.val}${new$2}`;
      const _bind = self.length;
      let _tmp = 0;
      while (true) {
        const _string_index = _tmp;
        if (_string_index < _bind) {
          let _decoded_next_string_index;
          let _decoded_char;
          _L: {
            const _bind$2 = self.charCodeAt(_string_index);
            if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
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
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          buf.val = `${buf.val}${new$2}`;
          _tmp = _decoded_next_string_index;
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    } else {
      const first_end = _M0MPC16string6String4find(self, old);
      if (first_end === undefined) {
        return self;
      } else {
        const _Some = first_end;
        const _end = _Some;
        let _tmp = new _M0TPC16string10StringView(self, 0, self.length);
        let _tmp$2 = _end;
        while (true) {
          const view = _tmp;
          const end = _tmp$2;
          const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
          _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
          buf.val = `${buf.val}${new$2}`;
          if ((end + old_len | 0) <= len) {
            const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
            const _bind = _M0MPC16string10StringView4find(next_view, old);
            if (_bind === undefined) {
              _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
              break;
            } else {
              const _Some$2 = _bind;
              const _next_end = _Some$2;
              _tmp = next_view;
              _tmp$2 = _next_end;
              continue;
            }
          } else {
            break;
          }
        }
        return buf.val;
      }
    }
  }
  function _M0MPC14char4Char20is__ascii__uppercase(self) {
    return self >= 65 && self <= 90;
  }
  function _M0MPC16string6String9to__lower(self) {
    const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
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
          if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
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
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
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
  function _M0MPB3Map3setGsbE(self, key, value) {
    _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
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
  function _M0MPC16double6Double3min(self, other) {
    return self !== self ? other : other !== other ? self : self < other ? self : other;
  }
  function _M0MPC16double6Double3max(self, other) {
    return self !== self ? other : other !== other ? self : self > other ? self : other;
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
  function _M0FPB16find__streak__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, cmp) {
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
  function _M0FPB9merge__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, mid, cmp) {
    const buf_len = (arr.end - arr.start | 0) - mid | 0;
    const buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr.buf, buf_len, buf_len, arr.start + mid | 0, 0);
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
      _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr.buf, arr.start, buf, 0, buf_remaining + 1 | 0);
      return;
    } else {
      return;
    }
  }
  function _M0MPC15array12MutArrayView4swapGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, i, j) {
    const temp = arr.buf[arr.start + i | 0];
    arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
    arr.buf[arr.start + j | 0] = temp;
  }
  function _M0MPC15array12MutArrayView19insertion__sort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, cmp) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j > 0 && cmp(arr.buf[arr.start + j | 0], arr.buf[arr.start + (j - 1 | 0) | 0]) < 0) {
            _M0MPC15array12MutArrayView4swapGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, j, j - 1 | 0);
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
  function _M0MPC15array12MutArrayView5sliceGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, start, end) {
    const _bind = arr.end - arr.start | 0;
    if (start < 0 || (start > end || end > _bind)) {
      $panic();
    }
    return new _M0TPB12MutArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr.buf, start + arr.start | 0, end + arr.start | 0);
  }
  function _M0FPB26provide__sorted__batch__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, start, end, cmp) {
    const len = arr.end - arr.start | 0;
    if ((end - start | 0) < 10 && end < len) {
      const _p = start + 10 | 0;
      const sort_end = len > _p ? _p : len;
      _M0MPC15array12MutArrayView19insertion__sort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MPC15array12MutArrayView5sliceGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, start, sort_end), cmp);
      return sort_end;
    } else {
      return end;
    }
  }
  function _M0MPC15array5Array6removeGRPB10TimSortRunE(self, index) {
    if (index >= 0 && index < self.len) {
      const value = self.buf[index];
      _M0MPB18UninitializedArray12unsafe__blitGRPB10TimSortRunE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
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
  function _M0MPC15array12MutArrayView14rev__in__placeGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr) {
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
  function _M0FPB11timsort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    if (len <= 20) {
      _M0MPC15array12MutArrayView19insertion__sort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, cmp);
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
        const _bind$2 = _M0FPB16find__streak__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB12MutArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr.buf, start + arr.start | 0, _bind + arr.start | 0), cmp);
        const _streak_end = _bind$2._0;
        const _was_reversed = _bind$2._1;
        const end$2 = end + _streak_end | 0;
        if (_was_reversed) {
          const _bind$3 = arr.end - arr.start | 0;
          if (start < 0 || (start > end$2 || end$2 > _bind$3)) {
            $panic();
          }
          _M0MPC15array12MutArrayView14rev__in__placeGRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB12MutArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr.buf, start + arr.start | 0, end$2 + arr.start | 0));
        }
        const end$3 = _M0FPB26provide__sorted__batch__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, start, end$2, cmp);
        const _bind$3 = end$3 - start | 0;
        _M0MPC15array5Array4pushGRPB10TimSortRunE(runs, new _M0TPB10TimSortRun(_bind$3, start));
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
            _M0FPB9merge__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MPC15array12MutArrayView5sliceGRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, left.start, right.start + right.len | 0), left.len, cmp);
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
  function _M0MPC15array12MutArrayView16stable__sort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, cmp) {
    _M0FPB11timsort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, cmp);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(str) {
    return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => _M0MP319moonbit_2dcommunity7rabbita2js5Value23from__json__string__ffi(str), undefined);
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
  function _M0FP36vectie18moongate_2dbrowser3dom4attr(element, name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(element, "getAttribute", [name]));
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "getElementById", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom5query(root, selector) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(root, "querySelector", [selector]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom2on(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core5undef() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
  }
  function _M0FP36vectie18moongate_2dbrowser4core3nil() {
    const null_value = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return null_value;
  }
  function _M0FP36vectie18moongate_2dbrowser4core9js__array() {
    const empty = [];
    return empty;
  }
  function _M0FP36vectie18moongate_2dbrowser4core9is__array(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core6string(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core5truth(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core13first__string(object, keys, fallback) {
    let missing;
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(fallback)) {
      const _p = "-";
      missing = _p;
    } else {
      missing = fallback;
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(object) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(object) || _M0FP36vectie18moongate_2dbrowser3dom6absent(keys))) {
      return missing;
    }
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(keys, "length");
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const field = _M0FP36vectie18moongate_2dbrowser3dom4prop(object, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(keys, i));
        const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(field), undefined);
        if (!((_p.end - _p.start | 0) === 0)) {
          return field;
        }
        if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(field) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(field)) {
          const _p$2 = _M0FP36vectie18moongate_2dbrowser4core6string(field);
          return _p$2;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return missing;
  }
  function _M0FP36vectie18moongate_2dbrowser4core11array__from(value, keys) {
    if (_M0FP36vectie18moongate_2dbrowser4core9is__array(value)) {
      return value;
    }
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(value) && (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(value) && !_M0FP36vectie18moongate_2dbrowser3dom6absent(keys))) {
      const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(keys, "length");
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < n) {
          const v = _M0FP36vectie18moongate_2dbrowser3dom4prop(value, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(keys, i));
          if (_M0FP36vectie18moongate_2dbrowser4core9is__array(v)) {
            return v;
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return _M0FP36vectie18moongate_2dbrowser4core9js__array();
  }
  function _M0FP36vectie18moongate_2dbrowser4core12object__rows(value) {
    const result = _M0FP36vectie18moongate_2dbrowser4core9js__array();
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(value) && (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(value) && !_M0FP36vectie18moongate_2dbrowser4core9is__array(value))) {
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [value]), (id) => {
        const row = _M0FP36vectie18moongate_2dbrowser3dom3obj();
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "id", id);
        const fields = _M0FP36vectie18moongate_2dbrowser3dom4prop(value, _M0FP36vectie18moongate_2dbrowser3dom4text(id));
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(fields) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(fields)) {
          _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [fields]), (k) => {
            const key = _M0FP36vectie18moongate_2dbrowser3dom4text(k);
            const _p = "__proto__";
            if (!(key === _p)) {
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(fields, key));
              return;
            } else {
              return;
            }
          });
        }
        _M0FP36vectie18moongate_2dbrowser3dom4call(result, "push", [row]);
      });
    }
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser4core5count(value) {
    return _M0FP36vectie18moongate_2dbrowser4core9is__array(value) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(value, "length") : _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [value]), "length");
  }
  function _M0FP36vectie18moongate_2dbrowser4core13record__count(value, keys) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(value) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(value)) {
      return 0;
    }
    if (!_M0FP36vectie18moongate_2dbrowser4core9is__array(value) && !_M0FP36vectie18moongate_2dbrowser3dom6absent(keys)) {
      const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(keys, "length");
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < n) {
          const data = _M0FP36vectie18moongate_2dbrowser3dom4prop(value, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(keys, i));
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(data) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(data)) {
            return _M0FP36vectie18moongate_2dbrowser4core5count(data);
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return _M0FP36vectie18moongate_2dbrowser4core5count(value);
  }
  function _M0FP36vectie18moongate_2dbrowser4core6number(value) {
    let _tmp;
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value)) {
      _tmp = true;
    } else {
      const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(value), undefined);
      _tmp = !((_p.end - _p.start | 0) === 0);
    }
    if (_tmp) {
      const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [value]);
      if (n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value) {
        return n;
      }
    }
    return 0;
  }
  function _M0FP36vectie18moongate_2dbrowser4core7decimal(n, dollars) {
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    if (dollars) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(options, "minimumFractionDigits", 2);
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(options, "maximumFractionDigits", dollars ? 4 : 1);
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(n, "toLocaleString", [_M0FP36vectie18moongate_2dbrowser4core5undef(), options]));
  }
  function _M0FP36vectie18moongate_2dbrowser4core5money(v) {
    return `$${_M0FP36vectie18moongate_2dbrowser4core7decimal(_M0FP36vectie18moongate_2dbrowser4core6number(v), true)}`;
  }
  function _M0FP36vectie18moongate_2dbrowser4core7compact(v) {
    return _M0FP36vectie18moongate_2dbrowser4core7decimal(_M0FP36vectie18moongate_2dbrowser4core6number(v), false);
  }
  function _M0FP36vectie18moongate_2dbrowser4core7percent(v) {
    return `${_M0FP36vectie18moongate_2dbrowser4core7decimal(_M0FP36vectie18moongate_2dbrowser4core6number(v) * 100, false)}%`;
  }
  function _M0FP36vectie18moongate_2dbrowser4core12state__class(value) {
    const name = _M0MPC16string6String9to__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser4core6string(value), undefined)));
    const matches = (token) => {
      if (name === token) {
        return true;
      } else {
        let _tmp;
        const _bind = `${token}:`;
        if (_M0MPC16string6String11has__prefix(name, new _M0TPC16string10StringView(_bind, 0, _bind.length))) {
          _tmp = true;
        } else {
          const _bind$2 = `${token} `;
          _tmp = _M0MPC16string6String11has__prefix(name, new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length));
        }
        return _tmp;
      }
    };
    const _p = new _M0TPB5ArrayGsE(["unhealthy", "failed", "failure", "error", "invalid", "denied", "open"], 7);
    let _tmp;
    let _p$2;
    _L: {
      _L$2: {
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (matches(_p$6)) {
              _p$2 = true;
              break _L$2;
            }
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = false;
        break _L;
      }
      _tmp = _p$2;
    }
    if (_tmp) {
      return "state bad";
    } else {
      const _p$3 = new _M0TPB5ArrayGsE(["healthy", "running", "ready", "configured", "authenticated", "enabled", "available", "ok", "true", "closed"], 10);
      let _tmp$2;
      let _p$4;
      _L$2: {
        _L$3: {
          const _p$5 = _p$3.len;
          const _p$6 = _p$3.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$7 = _tmp$3;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              if (matches(_p$8)) {
                _p$4 = true;
                break _L$3;
              }
              _tmp$3 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = false;
          break _L$2;
        }
        _tmp$2 = _p$4;
      }
      if (_tmp$2) {
        return "state good";
      } else {
        return "state warn";
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser4core11state__text(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(value) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) && _M0FP36vectie18moongate_2dbrowser3dom4text(value) === "" ? "Unknown" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) ? (_M0FP36vectie18moongate_2dbrowser4core5truth(value) ? "Yes" : "No") : _M0FP36vectie18moongate_2dbrowser4core6string(value);
  }
  function _M0FP36vectie18moongate_2dbrowser4core9set__text(id, value) {
    const node = _M0FP36vectie18moongate_2dbrowser3dom6by__id(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
      const s = _M0FP36vectie18moongate_2dbrowser3dom6absent(value) ? "" : _M0FP36vectie18moongate_2dbrowser4core6string(value);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(node, "textContent", s === "" ? "-" : s);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser4core12escape__html(value) {
    return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0FP36vectie18moongate_2dbrowser4core6string(value), _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS877, _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS878), _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS879, _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS880), _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS881, _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS882), _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS883, _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS884), _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS885, _M0FP36vectie18moongate_2dbrowser4core12escape__htmlN6recordS886);
  }
  function _M0FP36vectie18moongate_2dbrowser4core9ui__label(value) {
    const win = _M0FP36vectie18moongate_2dbrowser3dom6global("window");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(win) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value)) {
      const locale = _M0FP36vectie18moongate_2dbrowser3dom4prop(win, "MoonSuiteI18n");
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(locale) && !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4prop(locale, "label"))) {
        const translated = _M0FP36vectie18moongate_2dbrowser3dom4call(locale, "label", [value]);
        if (_M0FP36vectie18moongate_2dbrowser4core5truth(translated)) {
          return translated;
        }
      }
    }
    return value;
  }
  function _M0FP36vectie18moongate_2dbrowser4core7content(value) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<span data-i18n-scope=\"content\">";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser4core12escape__html(value));
    const _p$2 = "</span>";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser4core12action__icon(action, label, attrs) {
    const title = _M0FP36vectie18moongate_2dbrowser4core12escape__html(_M0FP36vectie18moongate_2dbrowser4core9ui__label(label));
    const extra = _M0FP36vectie18moongate_2dbrowser3dom4text(attrs);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<button type=\"button\" class=\"icon-button button-secondary\" title=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
    const _p$2 = "\" aria-label=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
    const _p$3 = "\" ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, extra);
    const _p$4 = "><img src=\"/assets/nav/";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, action);
    const _p$5 = ".svg\" alt=\"\" aria-hidden=\"true\"></button>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser4core8endpoint(path, params) {
    const origin = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "location"), "origin");
    const url = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [path, origin]);
    const query = _M0FP36vectie18moongate_2dbrowser3dom4prop(url, "searchParams");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(params)) {
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [params]), (key) => {
        const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(params, _M0FP36vectie18moongate_2dbrowser3dom4text(key));
        let _tmp;
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
          let _tmp$2;
          if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value)) {
            _tmp$2 = true;
          } else {
            const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(value);
            const _p$2 = "";
            _tmp$2 = !(_p === _p$2);
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _p = _M0FP36vectie18moongate_2dbrowser4core6string(value);
          _M0FP36vectie18moongate_2dbrowser3dom4call(query, "set", [key, _p]);
          return;
        } else {
          return;
        }
      });
    }
    return `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(url, "pathname"))}${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(url, "search"))}`;
  }
  function _M0FP36vectie18moongate_2dbrowser4core17read__shell__json(name, fallback) {
    const node = _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), `[data-${name}]`);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
      return fallback;
    }
    const raw = _M0FP36vectie18moongate_2dbrowser3dom4attr(node, `data-${name}`);
    if (raw === "") {
      return fallback;
    }
    let _try_err;
    _L: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(raw);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        return _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L;
      }
    }
    return fallback;
  }
  function _M0FP36vectie18moongate_2dbrowser4core5cards(name, framework) {
    const entries = _M0FP36vectie18moongate_2dbrowser4core17read__shell__json(name, _M0FP36vectie18moongate_2dbrowser4core9js__array());
    const result = _M0FP36vectie18moongate_2dbrowser4core9js__array();
    if (!_M0FP36vectie18moongate_2dbrowser4core9is__array(entries)) {
      return result;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(entries, (entry) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(entry) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "id")) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "label")))) {
        return undefined;
      }
      const card = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      let _bind_buf = ["id", "label"];
      let _bind_len = 2;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(card, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, key));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (framework) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(card, "mode", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "mode")) === "additive" ? "additive" : "single");
        const desktop = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "desktop");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(card, "desktop", _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(desktop) && _M0FP36vectie18moongate_2dbrowser4core5truth(desktop));
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(card, "providerAppType", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "providerAppType")));
        const priority = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "priority");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(card, "priority", _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(priority) && _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isFinite", [priority]) ? _M0FP36vectie18moongate_2dbrowser4core6number(priority) : 100);
        let _bind_buf$2 = ["routePath", "routeLabel", "bindingMode"];
        let _bind_len$2 = 3;
        const _bind$3 = _bind_len$2;
        const _bind$4 = _bind_buf$2;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const key = _bind$4[_];
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(card, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, key));
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const detection = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "detectionSupported");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(card, "detectionSupported", !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(detection) || _M0FP36vectie18moongate_2dbrowser4core5truth(detection));
      } else {
        let _bind_buf$2 = [_M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS913, _M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS914, _M0FP36vectie18moongate_2dbrowser4core5cardsN5tupleS915];
        let _bind_len$2 = 3;
        const _bind$3 = _bind_len$2;
        const _bind$4 = _bind_buf$2;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const _foreach_element = _bind$4[_];
            const _key = _foreach_element._0;
            const _default_text = _foreach_element._1;
            const v = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, _key);
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(card, _key, _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(v) ? _M0FP36vectie18moongate_2dbrowser3dom4text(v) : _default_text);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _M0FP36vectie18moongate_2dbrowser3dom4call(result, "push", [card]);
    });
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser4core21read__framework__apps() {
    return _M0FP36vectie18moongate_2dbrowser4core5cards("moongate-framework-apps", true);
  }
  function _M0FP36vectie18moongate_2dbrowser4core22read__readiness__cards() {
    return _M0FP36vectie18moongate_2dbrowser4core5cards("moongate-readiness-cards", false);
  }
  function _M0FP36vectie18moongate_2dbrowser4core16provider__scopes() {
    const sorted = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom6global("frameworkApps"), (app) => {
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(sorted, app);
    });
    const _bind = sorted.len;
    _M0MPC15array12MutArrayView16stable__sort__byGRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB12MutArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(sorted.buf, 0, _bind), (a, b) => $compare_float(_M0FP36vectie18moongate_2dbrowser4core6number(_M0FP36vectie18moongate_2dbrowser3dom4prop(a, "priority")), _M0FP36vectie18moongate_2dbrowser4core6number(_M0FP36vectie18moongate_2dbrowser3dom4prop(b, "priority"))));
    const _bind$2 = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
    const result = _M0FP36vectie18moongate_2dbrowser4core9js__array();
    const _bind$3 = sorted.len;
    const _bind$4 = sorted.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const app = _bind$4[_];
        const provider = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "providerAppType"));
        const id = provider === "" ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "id")) : provider;
        if (!_M0MPB3Map8containsGsbE(seen, id)) {
          const option = _M0FP36vectie18moongate_2dbrowser3dom3obj();
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(option, "id", id);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(option, "label", id === "openclaw" ? "Moon apps (shared)" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "label")));
          _M0FP36vectie18moongate_2dbrowser3dom4call(result, "push", [option]);
          _M0MPB3Map3setGsbE(seen, id, true);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser4core14scope__optionsN6appendS965(buffer, id, label) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<option value=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser4core12escape__html(id));
    const _p$2 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser4core12escape__html(_M0FP36vectie18moongate_2dbrowser4core9ui__label(label)));
    const _p$3 = "</option>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    const _p$4 = _string_builder.val;
    buffer.val = `${buffer.val}${_p$4}`;
  }
  function _M0FP36vectie18moongate_2dbrowser4core14scope__options(options) {
    const buffer = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(options) && _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(options, "all"))) {
      const _p = "";
      const _p$2 = "All apps";
      _M0FP36vectie18moongate_2dbrowser4core14scope__optionsN6appendS965(buffer, _p, _p$2);
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser4core16provider__scopes(), (row) => {
      _M0FP36vectie18moongate_2dbrowser4core14scope__optionsN6appendS965(buffer, _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "id"), _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "label"));
    });
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(options) && _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(options, "unknown"))) {
      const _p = "unknown";
      const _p$2 = "Unknown app";
      _M0FP36vectie18moongate_2dbrowser4core14scope__optionsN6appendS965(buffer, _p, _p$2);
    }
    return buffer.val;
  }
  function _M0FP36vectie18moongate_2dbrowser4core20local__route__errors() {
    const args = [];
    const errors = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS973, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS974, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS975, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS976, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS977, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS978, _M0FP36vectie18moongate_2dbrowser4core20local__route__errorsN5tupleS979];
    let _bind_len = 7;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _code = _foreach_element._0;
        const _message = _foreach_element._1;
        _M0FP36vectie18moongate_2dbrowser3dom4call(errors, "set", [_code, _message]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return errors;
  }
  function _M0FP36vectie18moongate_2dbrowser4core5chain(promise, step) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [step]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core22invalidate__comparison() {
    const callback = _M0FP36vectie18moongate_2dbrowser3dom6global("invalidateCohortComparison");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(callback)) {
      const _p = "Control authentication changed; capture again";
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "invalidateCohortComparison", [_p]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser4core15reject__message(message) {
    const err = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Error"), [message]);
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [err]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core23acquire__control__token() {
    const initial = _M0FP36vectie18moongate_2dbrowser3dom6global("controlTokenPromise");
    if (_M0FP36vectie18moongate_2dbrowser4core5truth(initial)) {
      return initial;
    }
    const headers = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "Accept", "application/json");
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "headers", headers);
    const _p = "/control/bootstrap";
    const response = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fetch", [_p, options]);
    const data = _M0FP36vectie18moongate_2dbrowser4core5chain(response, (res) => _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(res, "ok")) ? _M0FP36vectie18moongate_2dbrowser3dom4call(res, "json", []) : _M0FP36vectie18moongate_2dbrowser4core15reject__message(`control bootstrap returned ${_M0FP36vectie18moongate_2dbrowser4core6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(res, "status"))}`));
    const token = _M0FP36vectie18moongate_2dbrowser4core5chain(data, (payload) => {
      let _tmp;
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(payload)) {
        const _p$2 = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(payload, "token")), undefined);
        _tmp = !((_p$2.end - _p$2.start | 0) === 0);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return _M0FP36vectie18moongate_2dbrowser3dom4prop(payload, "token");
      } else {
        return _M0FP36vectie18moongate_2dbrowser4core15reject__message("control bootstrap did not return a control token");
      }
    });
    const _p$2 = (err) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser4core3nil());
      _M0FP36vectie18moongate_2dbrowser4core22invalidate__comparison();
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [err]);
    };
    const session = _M0FP36vectie18moongate_2dbrowser3dom4call(token, "catch", [_p$2]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "controlTokenPromise", session);
    return session;
  }
  function _M0FP36vectie18moongate_2dbrowser4core11split__size(value, vertical, apps, width, height) {
    if (vertical) {
      return _M0MPC16double6Double3min(_M0MPC16double6Double3max(value, 150), _M0MPC16double6Double3max(height - 250, 200));
    } else {
      const available = width === 0 ? value : width - 410;
      return _M0MPC16double6Double3max(_M0MPC16double6Double3min(value, available), apps ? 216 : 320);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media) {
    return _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(media, "matches"));
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4axisS1013(media) {
    return _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media) ? "y" : "x";
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4nameS1014(handle) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(handle, "dataset"), "resize"));
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN3keyS1015(_env) {
    const media = _env._1;
    const handle = _env._0;
    return `moongate.split.${_M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4nameS1014(handle)}.${_M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4axisS1013(media)}`;
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8positionS1016(media, event) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(event, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media) ? "clientY" : "clientX");
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN7currentS1017(_env) {
    const media = _env._1;
    const pane = _env._0;
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(_M0FP36vectie18moongate_2dbrowser3dom4prop(pane, "firstElementChild"), _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media) ? "offsetHeight" : "offsetWidth");
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env, size, persist) {
    const media = _env._4;
    const handle = _env._3;
    const _env$2 = _env._2;
    const pane = _env._1;
    const win = _env._0;
    const value = _M0FP36vectie18moongate_2dbrowser4core11split__size(size, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media), _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4nameS1014(handle) === "apps", _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(pane, "clientWidth"), _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(win, "innerHeight"));
    const _p = `--split-${_M0FP36vectie18moongate_2dbrowser4core15attach__dividerN4axisS1013(media)}`;
    const property = _p;
    const style = _M0FP36vectie18moongate_2dbrowser3dom4prop(pane, "style");
    const pixels = size === 0 ? "0" : _M0FP36vectie18moongate_2dbrowser4core6string(value);
    if (size === 0) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(style, "removeProperty", [property]);
    } else {
      const _p$2 = `${pixels}px`;
      _M0FP36vectie18moongate_2dbrowser3dom4call(style, "setProperty", [property, _p$2]);
    }
    if (persist) {
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
            const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
            const _p$2 = _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN3keyS1015(_env$2);
            return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "setItem", [_p$2, pixels]);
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
        _M0FP36vectie18moongate_2dbrowser4core3nil();
      }
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser4core15attach__divider(handle) {
    const pane = _M0FP36vectie18moongate_2dbrowser3dom4prop(handle, "parentElement");
    const win = _M0FP36vectie18moongate_2dbrowser3dom6global("window");
    const _p = "(max-width: 1100px)";
    const media = _M0FP36vectie18moongate_2dbrowser3dom4call(win, "matchMedia", [_p]);
    const _env = { _0: handle, _1: media };
    const _env$2 = { _0: pane, _1: media };
    const _env$3 = { _0: win, _1: pane, _2: _env, _3: handle, _4: media };
    const restore = () => {
      let saved;
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
            const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
            const _p$2 = _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN3keyS1015(_env);
            return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "getItem", [_p$2]);
          }, undefined);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            saved = _ok._0;
          } else {
            const _err = _bind;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        saved = _M0FP36vectie18moongate_2dbrowser4core3nil();
      }
      _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, _M0FP36vectie18moongate_2dbrowser4core6number(saved), false);
    };
    const drag = new _M0TPB8MutLocalGOUidEE(undefined);
    _M0FP36vectie18moongate_2dbrowser3dom2on(handle, "pointerdown", (event) => {
      const button = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(event, "button");
      if (button !== 0) {
        return undefined;
      }
      const id = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(event, "pointerId");
      _M0FP36vectie18moongate_2dbrowser3dom4call(handle, "setPointerCapture", [id]);
      drag.val = { _0: id, _1: _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8positionS1016(media, event) - _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN7currentS1017(_env$2) };
    });
    _M0FP36vectie18moongate_2dbrowser3dom2on(handle, "pointermove", (event) => {
      const pointer = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(event, "pointerId");
      const _bind = drag.val;
      if (_bind === undefined) {
        return;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        const _offset = _x._1;
        if (_id === pointer) {
          _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8positionS1016(media, event) - _offset, false);
          return;
        } else {
          return;
        }
      }
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(handle, "lostpointercapture", () => {
      const _bind = drag.val;
      if (_bind === undefined) {
      } else {
        _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN7currentS1017(_env$2), true);
      }
      drag.val = undefined;
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(handle, "dblclick", () => {
      _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, 0, true);
    });
    _M0FP36vectie18moongate_2dbrowser3dom2on(handle, "keydown", (event) => {
      const key = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(event, "key"));
      let previous;
      let next;
      _L: {
        if (_M0FP36vectie18moongate_2dbrowser4core15attach__dividerN8verticalS1012(media)) {
          previous = "ArrowUp";
          next = "ArrowDown";
          break _L;
        } else {
          previous = "ArrowLeft";
          next = "ArrowRight";
          break _L;
        }
      }
      if (key === previous) {
        _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN7currentS1017(_env$2) - 24, true);
      } else {
        if (key === next) {
          _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN7currentS1017(_env$2) + 24, true);
        } else {
          if (key === "Home" || key === "Enter") {
            _M0FP36vectie18moongate_2dbrowser4core15attach__dividerN6resizeS1018(_env$3, 0, true);
          } else {
            return undefined;
          }
        }
      }
      _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(media, "change", restore);
    restore();
  }
  function _M0FP36vectie18moongate_2dbrowser4core20gateway__auth__error(status, payload) {
    if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(status) || (_M0FP36vectie18moongate_2dbrowser4core6number(status) !== 401 || _M0FP36vectie18moongate_2dbrowser3dom6absent(payload))) {
      return false;
    }
    const err = _M0FP36vectie18moongate_2dbrowser3dom4prop(payload, "error");
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(err) && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(err, "code")) === "moongate_control_auth_required";
  }
  function _M0FP36vectie18moongate_2dbrowser4core25invalidate__shared__reads() {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("sharedReads"), "clear", []);
  }
  function _M0FP36vectie18moongate_2dbrowser4core11retry__read(verb, retry) {
    return verb === "GET" && (_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(retry) || _M0FP36vectie18moongate_2dbrowser4core5truth(retry));
  }
  function _M0FP36vectie18moongate_2dbrowser4core13control__json(path, verb, body, retry, round) {
    const session = _M0FP36vectie18moongate_2dbrowser4core23acquire__control__token();
    const request = _M0FP36vectie18moongate_2dbrowser4core5chain(session, (token) => {
      const headers = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "Accept", "application/json");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "X-MoonGate-Control-Token", token);
      if (_M0FP36vectie18moongate_2dbrowser4core5truth(round)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "X-MoonGate-Round", round);
      }
      const _p = "GET";
      if (!(verb === _p)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(headers, "Content-Type", "application/json");
      }
      const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(options, "method", verb);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "headers", headers);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "body", _M0FP36vectie18moongate_2dbrowser3dom6absent(body) ? _M0FP36vectie18moongate_2dbrowser4core5undef() : _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [body]));
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fetch", [path, options]);
    });
    return _M0FP36vectie18moongate_2dbrowser4core5chain(request, (response) => {
      const ok = _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "ok"));
      if (ok && verb === "GET") {
        return _M0FP36vectie18moongate_2dbrowser3dom4call(response, "json", []);
      }
      return _M0FP36vectie18moongate_2dbrowser4core5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(response, "text", []), (raw) => {
        if (ok) {
          return _M0FP36vectie18moongate_2dbrowser4core5truth(raw) ? _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "parse", [raw]) : _M0FP36vectie18moongate_2dbrowser4core3nil();
        }
        let payload;
        let _try_err;
        _L: {
          _L$2: {
            const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(_M0FP36vectie18moongate_2dbrowser3dom4text(raw));
            if (_bind.$tag === 1) {
              const _ok = _bind;
              payload = _ok._0;
            } else {
              const _err = _bind;
              _try_err = _err._0;
              break _L$2;
            }
            break _L;
          }
          payload = _M0FP36vectie18moongate_2dbrowser4core3nil();
        }
        const status = _M0FP36vectie18moongate_2dbrowser3dom4prop(response, "status");
        if (_M0FP36vectie18moongate_2dbrowser4core20gateway__auth__error(status, payload)) {
          if (_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "is", [session, _M0FP36vectie18moongate_2dbrowser3dom6global("controlTokenPromise")])) {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser4core3nil());
            _M0FP36vectie18moongate_2dbrowser4core25invalidate__shared__reads();
            _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("providerTestResults"), "clear", []);
            _M0FP36vectie18moongate_2dbrowser4core22invalidate__comparison();
          }
          if (_M0FP36vectie18moongate_2dbrowser4core11retry__read(verb, retry)) {
            return _M0FP36vectie18moongate_2dbrowser4core13control__json(path, verb, body, false, round);
          }
        }
        let detail;
        if (_M0FP36vectie18moongate_2dbrowser4core5truth(payload)) {
          const keys = ["message", "error", "detail", "reason"];
          const _p = "";
          detail = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser4core13first__string(payload, keys, _p));
        } else {
          detail = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4call(raw, "trim", []), "slice", [0, 240]));
        }
        return _M0FP36vectie18moongate_2dbrowser4core15reject__message(detail === "" ? `${path} returned ${_M0FP36vectie18moongate_2dbrowser4core6string(status)}` : detail);
      });
    });
  }
  function _M0FP36vectie18moongate_2dbrowser4core12delete__json(path, body) {
    return _M0FP36vectie18moongate_2dbrowser4core13control__json(path, "DELETE", body, false, _M0FP36vectie18moongate_2dbrowser4core3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser4core9get__json(path) {
    return _M0FP36vectie18moongate_2dbrowser4core13control__json(path, "GET", _M0FP36vectie18moongate_2dbrowser4core5undef(), true, _M0FP36vectie18moongate_2dbrowser4core3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser4core10post__json(path, body) {
    return _M0FP36vectie18moongate_2dbrowser4core13control__json(path, "POST", body, false, _M0FP36vectie18moongate_2dbrowser4core3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser4core15safe__get__json(path) {
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const response = _M0FP36vectie18moongate_2dbrowser4core5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "getJson", [path]), (data) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "ok", true);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "data", data);
      return result;
    });
    const _p = (err) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "ok", false);
      let msg;
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(err) && _M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(err, "message"))) {
        msg = _M0FP36vectie18moongate_2dbrowser3dom4prop(err, "message");
      } else {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser4core6string(err);
        msg = _p$2;
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "error", msg);
      return result;
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(response, "catch", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser4core17shared__get__json(path) {
    const cache = _M0FP36vectie18moongate_2dbrowser3dom6global("sharedReads");
    if (!_M0FP36vectie18moongate_2dbrowser4core5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(cache, "has", [path]))) {
      const result = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "safeGetJson", [path]);
      _M0FP36vectie18moongate_2dbrowser3dom4call(cache, "set", [path, result]);
    }
    return _M0FP36vectie18moongate_2dbrowser3dom4call(cache, "get", [path]);
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "attachDivider", _M0FP36vectie18moongate_2dbrowser4core15attach__divider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "frameworkRows", _M0FP36vectie18moongate_2dbrowser4core9js__array());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestQuery", _M0FP36vectie18moongate_2dbrowser4core3nil());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestPage", 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestSelectedId", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readinessState", _M0FP36vectie18moongate_2dbrowser3dom3obj());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "localRouteErrors", _M0FP36vectie18moongate_2dbrowser4core20local__route__errors());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "endpoints", _M0FP36vectie18moongate_2dbrowser4core17read__shell__json("moongate-endpoints", _M0FP36vectie18moongate_2dbrowser3dom3obj()));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readinessCards", _M0FP36vectie18moongate_2dbrowser4core22read__readiness__cards());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "frameworkApps", _M0FP36vectie18moongate_2dbrowser4core21read__framework__apps());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "controlTokenPromise", _M0FP36vectie18moongate_2dbrowser4core3nil());
    let _bind_buf = ["sharedReads", "providerTestResults"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const name = _bind$2[_];
        const args = [];
        const cache = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name, cache);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "$", _M0FP36vectie18moongate_2dbrowser3dom6by__id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "text", _M0FP36vectie18moongate_2dbrowser4core9set__text);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readShellJson", _M0FP36vectie18moongate_2dbrowser4core17read__shell__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readReadinessCards", _M0FP36vectie18moongate_2dbrowser4core22read__readiness__cards);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readFrameworkApps", _M0FP36vectie18moongate_2dbrowser4core21read__framework__apps);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerScopes", _M0FP36vectie18moongate_2dbrowser4core16provider__scopes);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "scopeOptions", _M0FP36vectie18moongate_2dbrowser4core14scope__options);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "acquireControlToken", _M0FP36vectie18moongate_2dbrowser4core23acquire__control__token);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "controlJson", _M0FP36vectie18moongate_2dbrowser4core13control__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "getJson", _M0FP36vectie18moongate_2dbrowser4core9get__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "postJson", _M0FP36vectie18moongate_2dbrowser4core10post__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "deleteJson", _M0FP36vectie18moongate_2dbrowser4core12delete__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "safeGetJson", _M0FP36vectie18moongate_2dbrowser4core15safe__get__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "sharedGetJson", _M0FP36vectie18moongate_2dbrowser4core17shared__get__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "invalidateSharedReads", _M0FP36vectie18moongate_2dbrowser4core25invalidate__shared__reads);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "uiLabel", _M0FP36vectie18moongate_2dbrowser4core9ui__label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "content", _M0FP36vectie18moongate_2dbrowser4core7content);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "actionIcon", _M0FP36vectie18moongate_2dbrowser4core12action__icon);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "endpoint", _M0FP36vectie18moongate_2dbrowser4core8endpoint);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "number", _M0FP36vectie18moongate_2dbrowser4core6number);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "money", _M0FP36vectie18moongate_2dbrowser4core5money);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "compact", _M0FP36vectie18moongate_2dbrowser4core7compact);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "percent", _M0FP36vectie18moongate_2dbrowser4core7percent);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "arrayFrom", _M0FP36vectie18moongate_2dbrowser4core11array__from);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "objectRows", _M0FP36vectie18moongate_2dbrowser4core12object__rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "recordCount", _M0FP36vectie18moongate_2dbrowser4core13record__count);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "firstString", _M0FP36vectie18moongate_2dbrowser4core13first__string);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "stateClass", _M0FP36vectie18moongate_2dbrowser4core12state__class);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "stateText", _M0FP36vectie18moongate_2dbrowser4core11state__text);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "escapeHtml", _M0FP36vectie18moongate_2dbrowser4core12escape__html);
  })();
})();
