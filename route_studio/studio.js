// Generated from MoonBit in browser/studio. See browser/README.md.
(() => {
  var $reinterpret_view = new DataView(new ArrayBuffer(8));
  function $i64_reinterpret_f64(a) {
    $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
    return $reinterpret_view.getFloat64(0, false);
  }
  function _M0TPB5ArrayGsE(param0, param1) {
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
  function _M0TPB6Hasher(param0) {
    this.acc = param0;
  }
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB3MapGUssERP36vectie18moongate_2dbrowser6studio4PairE(param0, param1, param2, param3, param4, param5, param6) {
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
  function _M0TPB5EntryGUssERP36vectie18moongate_2dbrowser6studio4PairE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGUssEUddEE(param0, param1, param2, param3, param4, param5) {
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
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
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
  function _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid.prototype.$tag = 1;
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
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP36vectie18moongate_2dbrowser6studio4PairE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUUssERP36vectie18moongate_2dbrowser6studio4PairEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP36vectie18moongate_2dbrowser6studio4Pair(param0, param1, param2) {
    this.provider = param0;
    this.model = param1;
    this.count = param2;
  }
  function _M0TP36vectie18moongate_2dbrowser6studio11Observation(param0, param1, param2, param3, param4, param5) {
    this.pairs = param0;
    this.observed = param1;
    this.total = param2;
    this.missing = param3;
    this.partial = param4;
    this.unknown = param5;
  }
  function _M0TPB9ArrayViewGUUssEbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUUssEUddEEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP36vectie18moongate_2dbrowser6studio6Editor(param0, param1) {
    this.plan = param0;
    this.history = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok.prototype.$tag = 1;
  function _M0TP36vectie18moongate_2dbrowser6studio6Studio(param0, param1, param2, param3) {
    this.document = param0;
    this.editor = param1;
    this.selected = param2;
    this.observed = param3;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
  var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
  var _M0FP36vectie18moongate_2dbrowser6studio6labels = new _M0TPB5ArrayGsE(["sourceProviderId", "sourceModel", "targetProviderId", "targetModel"], 4);
  var _M0FP36vectie18moongate_2dbrowser6studio5rates = new _M0TPB5ArrayGsE(["inputUsdPerMillion", "outputUsdPerMillion"], 2);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0MPC16string6String4trimN6recordS366 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser6studio6fields = _M0IPC15array5ArrayPB3Add3addGsE(_M0FP36vectie18moongate_2dbrowser6studio6labels, _M0FP36vectie18moongate_2dbrowser6studio5rates);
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
  function _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser6studio4PairE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser6studio4PairE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser6studio4PairE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser6studio4PairE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser6studio4PairE(src, allocate_len, src_offset, dst_offset, len);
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
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(length, value) {
    if (length <= 0) {
      return [];
    } else {
      const array = $make_array_len_and_init(length, value(0));
      let _tmp = 1;
      while (true) {
        const i = _tmp;
        if (i < length) {
          if (i >>> 0 < array.length) {
            array[i] = value(i);
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return array;
    }
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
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
  function _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser6studio4PairE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser6studio4PairE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser6studio4PairE(old_buf, new_capacity, copy_len, 0, 0);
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
  function _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser6studio4PairE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser6studio4PairE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser6studio4PairE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser6studio4PairE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser6studio4PairE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS366;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
    return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser6studio4PairE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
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
  function _M0FPB8new__mapGUssERP36vectie18moongate_2dbrowser6studio4PairE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGUssERP36vectie18moongate_2dbrowser6studio4PairE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
  function _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry) {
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
  function _M0MPB3Map10set__entryGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, entry, new_idx) {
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
  function _M0MPB3Map10push__awayGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry) {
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
        _M0MPB3Map10set__entryGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, entry$2, idx$2);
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
  function _M0MPB3Map20rehash__place__entryGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, outer) {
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
        _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, outer);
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
  function _M0MPB3Map4growGUssERP36vectie18moongate_2dbrowser6studio4PairE(self) {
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
        _M0MPB3Map20rehash__place__entryGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, _e);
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
  function _M0MPB3Map15set__with__hashGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUssERP36vectie18moongate_2dbrowser6studio4PairE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUssERP36vectie18moongate_2dbrowser6studio4PairE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry);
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
            _M0MPB3Map4growGUssERP36vectie18moongate_2dbrowser6studio4PairE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGUssERP36vectie18moongate_2dbrowser6studio4PairE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGUssEUddEE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUssERP36vectie18moongate_2dbrowser6studio4PairE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUssEUddEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry);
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
            _M0MPB3Map4growGUssERP36vectie18moongate_2dbrowser6studio4PairE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGUssEUddEE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, idx, entry);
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
  function _M0MPB3Map3setGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, key, value) {
    _M0MPB3Map15set__with__hashGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
  }
  function _M0MPB3Map3setGUssEUddEE(self, key, value) {
    _M0MPB3Map15set__with__hashGUssEUddEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
  }
  function _M0MPB3Map3setGUssEbE(self, key, value) {
    _M0MPB3Map15set__with__hashGUssEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
  }
  function _M0MPB3Map3MapGUssERP36vectie18moongate_2dbrowser6studio4PairE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGUssERP36vectie18moongate_2dbrowser6studio4PairE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGUssERP36vectie18moongate_2dbrowser6studio4PairE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGUssEUddEE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGUssERP36vectie18moongate_2dbrowser6studio4PairE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGUssEUddEE(m, e._0, e._1);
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
  function _M0MPB3Map3getGUssERP36vectie18moongate_2dbrowser6studio4PairE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGUssEE(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return undefined;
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
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map2atGUssEUddEE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGUssEE(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        $panic();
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
          return _entry.value;
        }
        if (i <= _entry.psl) {
          _tmp = i + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        } else {
          $panic();
        }
      }
      continue;
    }
  }
  function _M0MPB3Map8containsGUssEUddEE(self, key) {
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
  function _M0MPC16double6Double7to__int(self) {
    return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
  }
  function _M0MPC15array5Array6removeGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    if (index >= 0 && index < self.len) {
      const value = self.buf[index];
      _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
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
  function _M0MPC15array5Array3popGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    const len = self.len;
    if (len === 0) {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v);
    }
  }
  function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
    const len_self = self.len;
    const len_other = other.len;
    if (len_self === 0) {
      return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
    } else {
      const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
      _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser6studio4PairE(result.buf, len_self, other.buf, 0, len_other);
      return result;
    }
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(self, key, value) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16set__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, index, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom3own(obj, key) {
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(obj) && _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "Object"), "hasOwn", [obj, key]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6global(name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser6studio7bounded(s) {
    if (s.length > 4194304) {
      return false;
    }
    const args = [];
    const encoder = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("TextEncoder"), args);
    const size = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(_M0FP36vectie18moongate_2dbrowser3dom4call(encoder, "encode", [s]), "length");
    return size <= 4194304;
  }
  function _M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(v, pretty) {
    return pretty ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [v, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), 2])) : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser6studio6string(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser6studio9is__array(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser6studio10is__record(v) {
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(v) && (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(v) && !_M0FP36vectie18moongate_2dbrowser6studio9is__array(v));
  }
  function _M0FP36vectie18moongate_2dbrowser6studio6length(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(v, "length");
  }
  function _M0FP36vectie18moongate_2dbrowser6studio5parse(raw) {
    let _try_err;
    _L: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(raw);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L;
      }
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(_tmp);
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Expected valid JSON."));
  }
  function _M0FP36vectie18moongate_2dbrowser6studio6usable(s) {
    const _p = _M0MPC16string6String4trim(s, undefined);
    if (!((_p.end - _p.start | 0) === 0)) {
      const _p$2 = "Unknown";
      return !(s === _p$2);
    } else {
      return false;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser6studio14inspect__usage(raw) {
    if (_M0FP36vectie18moongate_2dbrowser6studio7bounded(raw)) {
      const _bind = _M0FP36vectie18moongate_2dbrowser6studio5parse(raw);
      let data;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        data = _ok._0;
      } else {
        return _bind;
      }
      if (_M0FP36vectie18moongate_2dbrowser6studio10is__record(data) && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "schema")) === "moongate.usage-file.v1") {
        if (!_M0FP36vectie18moongate_2dbrowser3dom3own(data, "usageEvidenceKind") && !_M0FP36vectie18moongate_2dbrowser3dom3own(data, "usageScenarioName")) {
          const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "data");
          if (_M0FP36vectie18moongate_2dbrowser6studio9is__array(rows) && _M0FP36vectie18moongate_2dbrowser6studio6length(rows) <= 10000) {
            const n = _M0FP36vectie18moongate_2dbrowser6studio6length(rows);
            const total = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "sourceTotal");
            const number = total;
            if (_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isSafeInteger", [total]) && (number >= n + 0 && number <= 2147483647)) {
              let _bind_buf = ["partial", "sourceCoverageUnknown"];
              let _bind_len = 2;
              const _bind$2 = _bind_len;
              const _bind$3 = _bind_buf;
              let _tmp = 0;
              while (true) {
                const _ = _tmp;
                if (_ < _bind$2) {
                  const key = _bind$3[_];
                  if (!_M0FP36vectie18moongate_2dbrowser3dom3own(data, key) || _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, key))) {
                  } else {
                    return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid(`Usage ${key} must be true or false.`));
                  }
                  _tmp = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const pairs = new _M0TPB5ArrayGRP36vectie18moongate_2dbrowser6studio4PairE([], 0);
              const _bind$4 = [];
              const seen = _M0MPB3Map3MapGUssERP36vectie18moongate_2dbrowser6studio4PairE(new _M0TPB9ArrayViewGUUssERP36vectie18moongate_2dbrowser6studio4PairEE(_bind$4, 0, 0), undefined);
              let missing = 0;
              let _tmp$2 = 0;
              while (true) {
                const i = _tmp$2;
                if (i < n) {
                  _L: {
                    const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
                    if (_M0FP36vectie18moongate_2dbrowser6studio10is__record(row)) {
                      const provider = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providerId"));
                      const model = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "model"));
                      if (!_M0FP36vectie18moongate_2dbrowser6studio6usable(provider) || !_M0FP36vectie18moongate_2dbrowser6studio6usable(model)) {
                        missing = missing + 1 | 0;
                        break _L;
                      }
                      const key = { _0: provider, _1: model };
                      const _bind$5 = _M0MPB3Map3getGUssERP36vectie18moongate_2dbrowser6studio4PairE(seen, key);
                      if (_bind$5 === undefined) {
                        const pair = new _M0TP36vectie18moongate_2dbrowser6studio4Pair(provider, model, 1);
                        _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser6studio4PairE(pairs, pair);
                        _M0MPB3Map3setGUssERP36vectie18moongate_2dbrowser6studio4PairE(seen, key, pair);
                      } else {
                        const _Some = _bind$5;
                        const _pair = _Some;
                        _pair.count = _pair.count + 1 | 0;
                      }
                    } else {
                      return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Every usage row must be an object."));
                    }
                    break _L;
                  }
                  _tmp$2 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const unknown = _M0FP36vectie18moongate_2dbrowser3dom3own(data, "sourceCoverageUnknown") && _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "sourceCoverageUnknown");
              const partial = unknown || (number > n + 0 || _M0FP36vectie18moongate_2dbrowser3dom3own(data, "partial") && _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "partial"));
              return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(new _M0TP36vectie18moongate_2dbrowser6studio11Observation(pairs, n, _M0MPC16double6Double7to__int(number), missing, partial, unknown));
            } else {
              return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Usage sourceTotal must be a whole number between the imported row count and 2147483647."));
            }
          } else {
            return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Usage data must contain at most 10,000 rows."));
          }
        } else {
          return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Use original recorded usage, not a hypothetical scenario."));
        }
      } else {
        return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Paste a canonical moongate.usage-file.v1 JSON export."));
      }
    } else {
      return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser6studio11ObservationRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Usage JSON exceeds 4 MiB."));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser6studio11Observation6to__js(self) {
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const pairs = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.pairs.len, (i) => {
      const _bind = self.pairs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const data = _bind.buf[i];
      const item = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(item, "sourceProviderId", data.provider);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(item, "sourceModel", data.model);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(item, "count", data.count);
      return item;
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(result, "pairs", pairs);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(result, "observed", self.observed);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(result, "sourceTotal", self.total);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(result, "missing", self.missing);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "partial", self.partial);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "coverageUnknown", self.unknown);
    return result;
  }
  function _M0MP36vectie18moongate_2dbrowser6studio11Observation7summary(self) {
    const scope = self.unknown ? "Source coverage is unknown; counts describe only this imported file." : self.partial ? "Partial source: counts describe only the imported rows." : "Counts describe only this imported file.";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Loaded ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.observed);
    const _p$2 = " observed rows; sourceTotal ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.total);
    const _p$3 = ". ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.pairs.len);
    const _p$4 = " exact source pairs. ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.missing);
    const _p$5 = " rows have missing, non-text, blank or Unknown labels and cannot seed mappings. ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, scope);
    const _p$6 = " No token, price, health or route eligibility validation was performed. Targets and rates remain your explicit assumptions.";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser6studio4only(data, allowed) {
    const names = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [data]);
    const _bind = _M0FP36vectie18moongate_2dbrowser6studio6length(names);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (!_M0MPC15array5Array8containsGsE(allowed, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(names, i))) {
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
  function _M0FP36vectie18moongate_2dbrowser6studio8validate(plan) {
    if (_M0FP36vectie18moongate_2dbrowser6studio10is__record(plan)) {
      if (_M0FP36vectie18moongate_2dbrowser6studio4only(plan, new _M0TPB5ArrayGsE(["schema", "currency", "name", "routes"], 4))) {
        if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(plan, "schema")) === "moongate.usage-route-plan.v1" && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(plan, "currency")) === "USD") {
          const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(plan, "name")), undefined);
          if (!((_p.end - _p.start | 0) === 0)) {
            const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(plan, "routes");
            if (_M0FP36vectie18moongate_2dbrowser6studio9is__array(rows) && _M0FP36vectie18moongate_2dbrowser6studio6length(rows) <= 1000) {
              const _bind = [];
              const sources = _M0MPB3Map3MapGUssEbE(new _M0TPB9ArrayViewGUUssEbEE(_bind, 0, 0), undefined);
              const _bind$2 = [];
              const targets = _M0MPB3Map3MapGUssEUddEE(new _M0TPB9ArrayViewGUUssEUddEEE(_bind$2, 0, 0), undefined);
              const _bind$3 = _M0FP36vectie18moongate_2dbrowser6studio6length(rows);
              let _tmp = 0;
              while (true) {
                const i = _tmp;
                if (i < _bind$3) {
                  const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
                  if (_M0FP36vectie18moongate_2dbrowser6studio10is__record(row) && _M0FP36vectie18moongate_2dbrowser6studio4only(row, _M0FP36vectie18moongate_2dbrowser6studio6fields)) {
                    const _bind$4 = _M0FP36vectie18moongate_2dbrowser6studio6labels.len;
                    const _bind$5 = _M0FP36vectie18moongate_2dbrowser6studio6labels.buf;
                    let _tmp$2 = 0;
                    while (true) {
                      const _ = _tmp$2;
                      if (_ < _bind$4) {
                        const key = _bind$5[_];
                        const _p$2 = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, key)), undefined);
                        if (!((_p$2.end - _p$2.start | 0) === 0)) {
                        } else {
                          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid(`Enter ${key}.`));
                        }
                        _tmp$2 = _ + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    const provider = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "sourceProviderId"));
                    const _p$2 = "Unknown";
                    if (!(provider === _p$2)) {
                      const _bind$6 = _M0FP36vectie18moongate_2dbrowser6studio5rates.len;
                      const _bind$7 = _M0FP36vectie18moongate_2dbrowser6studio5rates.buf;
                      let _tmp$3 = 0;
                      while (true) {
                        const _ = _tmp$3;
                        if (_ < _bind$6) {
                          const key = _bind$7[_];
                          const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, key);
                          const n = value;
                          if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value) && (n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value && (n >= 0 && n <= 9007199254740991))) {
                          } else {
                            return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid(`Enter a finite nonnegative rate for ${key}.`));
                          }
                          _tmp$3 = _ + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      const source = { _0: provider, _1: _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "sourceModel")) };
                      if (!_M0MPB3Map8containsGUssEbE(sources, source)) {
                        _M0MPB3Map3setGUssEbE(sources, source, true);
                        const target = { _0: _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "targetProviderId")), _1: _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "targetModel")) };
                        const price = { _0: _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(row, "inputUsdPerMillion"), _1: _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(row, "outputUsdPerMillion") };
                        let _tmp$4;
                        if (!_M0MPB3Map8containsGUssEUddEE(targets, target)) {
                          _tmp$4 = true;
                        } else {
                          const _p$3 = _M0MPB3Map2atGUssEUddEE(targets, target);
                          _tmp$4 = _p$3._0 === price._0 && _p$3._1 === price._1;
                        }
                        if (_tmp$4) {
                          _M0MPB3Map3setGUssEUddEE(targets, target, price);
                        } else {
                          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Use matching rates for the same target provider/model."));
                        }
                      } else {
                        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("A source provider/model can have only one mapping."));
                      }
                    } else {
                      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Unknown is reserved for missing provider labels."));
                    }
                  } else {
                    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Unsupported mapping field."));
                  }
                  _tmp = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const json = _M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(plan, false);
              if (_M0FP36vectie18moongate_2dbrowser6studio7bounded(json)) {
                return _M0FP36vectie18moongate_2dbrowser6studio5parse(json);
              } else {
                return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Plan exceeds 4 MiB."));
              }
            } else {
              return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("At most 1000 mappings are supported."));
            }
          } else {
            return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Enter a scenario name."));
          }
        } else {
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Expected a USD moongate.usage-route-plan.v1 plan."));
        }
      } else {
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Unsupported route-plan field."));
      }
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Expected a route-plan object."));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor3new() {
    const plan = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const rows = [];
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(plan, "schema", "moongate.usage-route-plan.v1");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(plan, "currency", "USD");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(plan, "name", "My route scenario");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(plan, "routes", rows);
    return new _M0TP36vectie18moongate_2dbrowser6studio6Editor(plan, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0));
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor8snapshot(self) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("JSON");
    const _p = _M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(self.plan, false);
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "parse", [_p]);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor6commit(self, next) {
    const _bind = _M0FP36vectie18moongate_2dbrowser6studio8validate(next);
    let checked;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      checked = _ok._0;
    } else {
      return _bind;
    }
    _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.history, self.plan);
    if (self.history.len > 20) {
      _M0MPC15array5Array6removeGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.history, 0);
    }
    self.plan = checked;
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(self.plan, "routes");
  }
  function _M0FP36vectie18moongate_2dbrowser6studio9index__of(value, n) {
    if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value) || !_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isInteger", [value])) {
      return undefined;
    }
    const i = value;
    return i >= 0 && i < n + 0 ? _M0MPC16double6Double7to__int(i) : undefined;
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor4save(self, index, row, name) {
    const next = _M0MP36vectie18moongate_2dbrowser6studio6Editor8snapshot(self);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(next, "name", name);
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(next, "routes");
    if (index === undefined) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(rows, "push", [row]);
    } else {
      const _Some = index;
      const _i = _Some;
      if (_i >= 0 && _i < _M0FP36vectie18moongate_2dbrowser6studio6length(rows)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value16set__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, _i, row);
      } else {
        return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Choose an existing mapping."));
      }
    }
    return _M0MP36vectie18moongate_2dbrowser6studio6Editor6commit(self, next);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor6remove(self, index) {
    _L: {
      if (index === undefined) {
        break _L;
      } else {
        const _Some = index;
        const _i = _Some;
        if (_i >= 0) {
          if (_i < _M0FP36vectie18moongate_2dbrowser6studio6length(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self))) {
            const next = _M0MP36vectie18moongate_2dbrowser6studio6Editor8snapshot(self);
            _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "routes"), "splice", [_i, 1]);
            return _M0MP36vectie18moongate_2dbrowser6studio6Editor6commit(self, next);
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
    }
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Select a mapping to remove."));
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor4undo(self) {
    const _bind = _M0MPC15array5Array3popGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.history);
    if (_bind.$tag === 1) {
      const _Some = _bind;
      const _plan = _Some._0;
      self.plan = _plan;
      return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
    } else {
      return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid("Nothing to undo."));
    }
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor8download(self, name) {
    const next = _M0MP36vectie18moongate_2dbrowser6studio6Editor8snapshot(self);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(next, "name", name);
    const _bind = _M0FP36vectie18moongate_2dbrowser6studio8validate(next);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(`${_M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(_tmp, true)}\n`);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Editor3api(self) {
    const api = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "snapshot", () => _M0MP36vectie18moongate_2dbrowser6studio6Editor8snapshot(self));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "load", (raw) => {
      let _try_err;
      _L: {
        const _bind = _M0FP36vectie18moongate_2dbrowser6studio5parse(raw);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
        const _bind$2 = _M0MP36vectie18moongate_2dbrowser6studio6Editor6commit(self, _tmp);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
          return;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      $panic(_message);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "save", (index, row, name) => {
      let at;
      if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(index)) {
        at = undefined;
      } else {
        const _bind = _M0FP36vectie18moongate_2dbrowser6studio9index__of(index, _M0FP36vectie18moongate_2dbrowser6studio6length(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self)));
        if (_bind === undefined) {
          at = $panic("Choose an existing mapping.");
        } else {
          const _Some = _bind;
          const _i = _Some;
          at = _i;
        }
      }
      let _try_err;
      _L: {
        const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor4save(self, at, row, name);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
          return;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      $panic(_message);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "remove", (index) => {
      let _try_err;
      _L: {
        const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor6remove(self, _M0FP36vectie18moongate_2dbrowser6studio9index__of(index, _M0FP36vectie18moongate_2dbrowser6studio6length(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self))));
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
          return;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      $panic(_message);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "undo", () => {
      let _try_err;
      _L: {
        const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor4undo(self);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
          return;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      $panic(_message);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "canUndo", () => {
      const _p = self.history;
      return !(_p.len === 0);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "download", (name) => {
      let _try_err;
      _L: {
        const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor8download(self, name);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          return _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      return $panic(_message);
    });
    return api;
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(self.document, "getElementById", [id]);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, id), "value"));
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, id, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, id), "value", value);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, message) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "message"), "textContent", message);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio6option(self, id, key, label) {
    const _tmp = self.document;
    const _p = "option";
    const option = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(option, "value", key);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(option, "textContent", label);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, id), "appendChild", [option]);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio5index(self, id, n) {
    const value = _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, id);
    if (value === "") {
      return undefined;
    }
    return _M0FP36vectie18moongate_2dbrowser6studio9index__of(_M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [value]), n);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio7pending(self) {
    const _bind = self.selected;
    if (_bind === undefined) {
      const _p = _M0FP36vectie18moongate_2dbrowser6studio6fields.len;
      const _p$2 = _M0FP36vectie18moongate_2dbrowser6studio6fields.buf;
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          const _p$4 = _p$2[_p$3];
          const _p$5 = _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, _p$4);
          const _p$6 = "";
          if (!(_p$5 === _p$6)) {
            return true;
          }
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    } else {
      const _Some = _bind;
      const _i = _Some;
      const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self.editor), _i);
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser6studio6labels.len;
      const _bind$3 = _M0FP36vectie18moongate_2dbrowser6studio6labels.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const key = _bind$3[_];
          const _p = _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, key);
          const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, key));
          if (!(_p === _p$2)) {
            return true;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0FP36vectie18moongate_2dbrowser6studio5rates.len;
      const _bind$5 = _M0FP36vectie18moongate_2dbrowser6studio5rates.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const key = _bind$5[_];
          const raw = _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, key);
          const rate = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [raw]);
          const expected = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(row, key);
          let _tmp$3;
          const _p = _M0MPC16string6String4trim(raw, undefined);
          if ((_p.end - _p.start | 0) === 0) {
            _tmp$3 = true;
          } else {
            _tmp$3 = rate !== expected;
          }
          if (_tmp$3) {
            return true;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(self, index) {
    self.selected = index;
    if (index === undefined) {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "mapping", "");
      const _bind = _M0FP36vectie18moongate_2dbrowser6studio6fields.len;
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser6studio6fields.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, key, "");
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _Some = index;
      const _i = _Some;
      _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "mapping", _M0MPC13int3Int18to__string_2einner(_i, 10));
      const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self.editor), _i);
      const _bind = _M0FP36vectie18moongate_2dbrowser6studio6fields.len;
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser6studio6fields.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, key, _M0FP36vectie18moongate_2dbrowser6studio6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, key)));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "remove"), "disabled", index === undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio6renderN4nameS989(row, kind) {
    return `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, `${kind}ProviderId`))} / ${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, `${kind}Model`))}`;
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio6render(self) {
    const editor = self.editor;
    _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "name", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(editor.plan, "name")));
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "mapping"), "replaceChildren", []);
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6option(self, "mapping", "", "New mapping");
    const rows = _M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(editor);
    const _bind = _M0FP36vectie18moongate_2dbrowser6studio6length(rows);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
        _M0MP36vectie18moongate_2dbrowser6studio6Studio6option(self, "mapping", _M0MPC13int3Int18to__string_2einner(i, 10), `${_M0MP36vectie18moongate_2dbrowser6studio6Studio6renderN4nameS989(row, "source")} → ${_M0MP36vectie18moongate_2dbrowser6studio6Studio6renderN4nameS989(row, "target")}`);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "preview"), "textContent", _M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(rows, true));
    const _tmp$2 = _M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "undo");
    const _p = editor.history;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_tmp$2, "disabled", _p.len === 0);
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(self, self.selected);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio4save(self) {
    const row = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const _bind = _M0FP36vectie18moongate_2dbrowser6studio6labels.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser6studio6labels.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(row, key, _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, key));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const decimal = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), ["^(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?$"]);
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser6studio5rates.len;
    const _bind$4 = _M0FP36vectie18moongate_2dbrowser6studio5rates.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, key), undefined));
        const value = _p;
        if (_M0FP36vectie18moongate_2dbrowser3dom4call(decimal, "test", [value])) {
          const number = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [value]);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(row, key, number);
        } else {
          return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE3Err(new _M0DTPC15error5Error60vectie_2fmoongate_2dbrowser_2fstudio_2eStudioError_2eInvalid(`Enter a numeric rate for ${key}.`));
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$5 = _M0MP36vectie18moongate_2dbrowser6studio6Editor4save(self.editor, self.selected, row, _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, "name"));
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = self.selected;
    if (_bind$6 === undefined) {
      self.selected = _M0FP36vectie18moongate_2dbrowser6studio6length(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self.editor)) - 1 | 0;
    }
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio12clear__usage(self, message) {
    self.observed = undefined;
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "usage-pair"), "replaceChildren", []);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "use-usage-pair"), "disabled", true);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "usage-summary"), "textContent", message);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio11load__usage(self) {
    let next;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP36vectie18moongate_2dbrowser6studio14inspect__usage(_M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, "usage-text"));
        if (_bind.$tag === 1) {
          const _ok = _bind;
          next = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      _M0MP36vectie18moongate_2dbrowser6studio6Studio12clear__usage(self, `${_message} Saved mappings are unchanged.`);
      return undefined;
    }
    _M0MP36vectie18moongate_2dbrowser6studio6Studio12clear__usage(self, _M0MP36vectie18moongate_2dbrowser6studio11Observation7summary(next));
    self.observed = next;
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6option(self, "usage-pair", "", "Choose an observed source pair");
    const _bind = next.pairs;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const pair = _bind$3[i];
        const _p = pair.provider;
        const _tmp$2 = _M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(_p, false);
        const _p$2 = pair.model;
        const name = `${_tmp$2} / ${_M0FP36vectie18moongate_2dbrowser6studio17stringify_2einner(_p$2, false)}`;
        const _tmp$3 = _M0MPC13int3Int18to__string_2einner(i, 10);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = " (";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, pair.count);
        const _p$4 = " observed rows)";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MP36vectie18moongate_2dbrowser6studio6Studio6option(self, "usage-pair", _tmp$3, `${name}${_string_builder.val}`);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "usage-pair", "");
    const _tmp$2 = _M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, "use-usage-pair");
    const _p = next.pairs;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_tmp$2, "disabled", _p.len === 0);
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio9use__pair(self) {
    const _bind = self.observed;
    if (_bind === undefined) {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Load original recorded usage first.");
      return;
    } else {
      const _Some = _bind;
      const _data = _Some;
      const _bind$2 = _M0MP36vectie18moongate_2dbrowser6studio6Studio5index(self, "usage-pair", _data.pairs.len);
      if (_bind$2 === undefined) {
        _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Choose an observed source pair.");
        return;
      } else {
        const _Some$2 = _bind$2;
        const _i = _Some$2;
        if (_M0MP36vectie18moongate_2dbrowser6studio6Studio7pending(self)) {
          _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Save mapping edits or choose New mapping to discard them before selecting an observed pair.");
          return undefined;
        }
        const _bind$3 = _data.pairs;
        if (_i < 0 || _i >= _bind$3.len) {
          $panic();
        }
        const pair = _bind$3.buf[_i];
        const rows = _M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(self.editor);
        const _bind$4 = _M0FP36vectie18moongate_2dbrowser6studio6length(rows);
        let _tmp = 0;
        while (true) {
          const j = _tmp;
          if (j < _bind$4) {
            const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, j);
            if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "sourceProviderId")) === pair.provider && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "sourceModel")) === pair.model) {
              _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(self, j);
              _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "This source pair already has a mapping. Its saved fields are selected for review.");
              return undefined;
            }
            _tmp = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(self, undefined);
        _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "sourceProviderId", pair.provider);
        _M0MP36vectie18moongate_2dbrowser6studio6Studio3set(self, "sourceModel", pair.model);
        _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Observed source pair selected. Enter target labels and your rate assumptions, then save.");
        return;
      }
    }
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio8download(self) {
    if (_M0MP36vectie18moongate_2dbrowser6studio6Studio7pending(self)) {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Save mapping edits or choose New mapping to discard them before downloading.");
      return undefined;
    }
    let data;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor8download(self.editor, _M0MP36vectie18moongate_2dbrowser6studio6Studio5value(self, "name"));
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
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, _message);
      return undefined;
    }
    const parts = [data];
    const opts = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(opts, "type", "application/json");
    const blob = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Blob"), [parts, opts]);
    const url = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "createObjectURL", [blob]);
    const _tmp = self.document;
    const _p = "a";
    const link = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(link, "href", url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(link, "download", "moonGate-route-plan.json");
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.document, "body"), "appendChild", [link]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "click", []);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "remove", []);
    const revoke = () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "revokeObjectURL", [url]);
    };
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setTimeout", [revoke, 0]);
    _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, "Saved mappings downloaded. No route activated.");
  }
  function _M0MP36vectie18moongate_2dbrowser6studio6Studio6action(self, id, message, apply) {
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(self, id), "click", () => {
      let _try_err;
      _L: {
        _L$2: {
          const _bind = apply();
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
        const _Invalid = _try_err;
        const _reason = _Invalid._0;
        _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, _reason);
        return undefined;
      }
      _M0MP36vectie18moongate_2dbrowser6studio6Studio6render(self);
      _M0MP36vectie18moongate_2dbrowser6studio6Studio4note(self, message);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser6studio5mount(document) {
    const editor = _M0MP36vectie18moongate_2dbrowser6studio6Editor3new();
    const ui = new _M0TP36vectie18moongate_2dbrowser6studio6Studio(document, editor, undefined, undefined);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "mapping"), "change", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(ui, _M0MP36vectie18moongate_2dbrowser6studio6Studio5index(ui, "mapping", _M0FP36vectie18moongate_2dbrowser6studio6length(_M0MP36vectie18moongate_2dbrowser6studio6Editor6routes(editor))));
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "new"), "click", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio6select(ui, undefined);
    });
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6action(ui, "save", "Mapping saved locally.", () => _M0MP36vectie18moongate_2dbrowser6studio6Studio4save(ui));
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6action(ui, "remove", "Mapping removed locally.", () => {
      const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor6remove(editor, ui.selected);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      ui.selected = undefined;
      return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
    });
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6action(ui, "undo", "Previous plan restored.", () => {
      const _bind = _M0MP36vectie18moongate_2dbrowser6studio6Editor4undo(editor);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      ui.selected = undefined;
      return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
    });
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6action(ui, "import", "Plan loaded. Review the mappings and rates.", () => {
      const _bind = _M0FP36vectie18moongate_2dbrowser6studio5parse(_M0MP36vectie18moongate_2dbrowser6studio6Studio5value(ui, "import-text"));
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      const _bind$2 = _M0MP36vectie18moongate_2dbrowser6studio6Editor6commit(editor, _tmp);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
      ui.selected = undefined;
      return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser6studio11StudioErrorE2Ok(undefined);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "usage-text"), "input", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio12clear__usage(ui, "Usage text changed. Load it again to select an observed pair. Saved mappings are unchanged.");
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "load-usage"), "click", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio11load__usage(ui);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "use-usage-pair"), "click", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio9use__pair(ui);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser6studio6Studio4node(ui, "download"), "click", () => {
      _M0MP36vectie18moongate_2dbrowser6studio6Studio8download(ui);
    });
    _M0MP36vectie18moongate_2dbrowser6studio6Studio6render(ui);
    _M0MP36vectie18moongate_2dbrowser6studio6Studio12clear__usage(ui, "Paste a canonical saved usage JSON export to choose exact observed source pairs.");
    return _M0MP36vectie18moongate_2dbrowser6studio6Editor3api(editor);
  }
  (() => {
    const api = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "validate", (plan) => {
      let _try_err;
      _L: {
        const _bind = _M0FP36vectie18moongate_2dbrowser6studio8validate(plan);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          return _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L;
        }
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      return $panic(_message);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "editor", () => _M0MP36vectie18moongate_2dbrowser6studio6Editor3api(_M0MP36vectie18moongate_2dbrowser6studio6Editor3new()));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "mount", _M0FP36vectie18moongate_2dbrowser6studio5mount);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsEsE(api, "inspectUsage", (raw) => {
      if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(raw)) {
        let data;
        let _try_err;
        _L: {
          _L$2: {
            const _bind = _M0FP36vectie18moongate_2dbrowser6studio14inspect__usage(_M0FP36vectie18moongate_2dbrowser3dom4text(raw));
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
          const _Invalid = _try_err;
          const _message = _Invalid._0;
          data = $panic(_message);
        }
        return _M0MP36vectie18moongate_2dbrowser6studio11Observation6to__js(data);
      } else {
        return $panic("Usage JSON exceeds 4 MiB.");
      }
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "MoonGateRouteStudio", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "freeze", [api]));
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("document"))) {
      _M0FP36vectie18moongate_2dbrowser6studio5mount(_M0FP36vectie18moongate_2dbrowser3dom6global("document"));
      return;
    } else {
      return;
    }
  })();
})();
