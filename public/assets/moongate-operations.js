// Generated from MoonBit in browser/operations. See browser/README.md.
(() => {
  function _M0TP36vectie18moongate_2dbrowser10operations11PolicyState(param0, param1, param2, param3) {
    this.app_id = param0;
    this.data = param1;
    this.generation = param2;
    this.saving = param3;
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
  function _M0TPC13ref3RefGORP36vectie18moongate_2dbrowser10operations5DraftE(param0) {
    this.val = param0;
  }
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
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
  function _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid.prototype.$tag = 1;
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object = (n) => Object.is(typeof n, "object");
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok.prototype.$tag = 1;
  function _M0TP36vectie18moongate_2dbrowser10operations8Override(param0, param1) {
    this.enabled = param0;
    this.value = param1;
  }
  function _M0TPB5ArrayGRP36vectie18moongate_2dbrowser10operations10AllocationE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP36vectie18moongate_2dbrowser10operations10Allocation(param0, param1, param2, param3, param4) {
    this.id = param0;
    this.name = param1;
    this.enabled = param2;
    this.weight = param3;
    this.cap = param4;
  }
  function _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok.prototype.$tag = 1;
  function _M0TP36vectie18moongate_2dbrowser10operations5Draft(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this.app_id = param0;
    this.inventory = param1;
    this.form = param2;
    this.policy = param3;
    this.rows = param4;
    this.weights = param5;
    this.limits = param6;
    this.preview = param7;
    this.busy = param8;
    this.unknown = param9;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS114GcE = 0;
  var _M0MPB4Iter4nextN6constrS115GcE = 0;
  var _M0MPB4Iter4IterN6constrS124GcE = 0;
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser10operations6editor = _M0MPC13ref3Ref3RefGORP36vectie18moongate_2dbrowser10operations5DraftE(undefined);
  var _M0FP36vectie18moongate_2dbrowser10operations6policy = new _M0TP36vectie18moongate_2dbrowser10operations11PolicyState("", _M0FP36vectie18moongate_2dbrowser10operations3nil(), 0, false);
  var _M0FP36vectie18moongate_2dbrowser10operations18allocation__numberN6recordS606 = new _M0TPC16string10StringView("0", 0, 1);
  var _M0MPC16string6String4trimN6recordS335 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser10operations10AllocationEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser10operations10AllocationE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser10operations10AllocationEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser10operations10AllocationE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser10operations10AllocationE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser10operations10AllocationE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser10operations10AllocationE(src, allocate_len, src_offset, dst_offset, len);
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
      self.size_hint = _M0MPB4Iter4nextN6constrS115GcE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS114GcE;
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
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS124GcE;
    }
    return new _M0TPB4IterGcE(f, size_hint$2);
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
  function _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser10operations10AllocationE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser10operations10AllocationE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser10operations10AllocationE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser10operations10AllocationE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser10operations10AllocationE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser10operations10AllocationE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser10operations10AllocationE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser10operations10AllocationE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS335;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0MPC16string6String4iter(self) {
    const len = self.length;
    const index = new _M0TPB8MutLocalGiE(0);
    return _M0MPB4Iter4IterGcE(() => {
      if (index.val < len) {
        const c1 = self.charCodeAt(index.val);
        if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
          const c2 = self.charCodeAt(index.val + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
            index.val = index.val + 2 | 0;
            return c;
          }
        }
        index.val = index.val + 1 | 0;
        return c1;
      } else {
        return -1;
      }
    }, undefined);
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
  function _M0MPC13ref3Ref3RefGORP36vectie18moongate_2dbrowser10operations5DraftE(x) {
    return new _M0TPC13ref3RefGORP36vectie18moongate_2dbrowser10operations5DraftE(x);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self;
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
  function _M0FP36vectie18moongate_2dbrowser3dom3own(obj, key) {
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(obj) && _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "Object"), "hasOwn", [obj, key]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6global(name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6toggle(node, key, enabled) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "classList"), "toggle", [key, enabled]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations5truth(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations13parse__object(raw, message) {
    let result;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(raw);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          result = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid(`Invalid JSON. ${message}`));
    }
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(result) && (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(result) && !_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [result])))) {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(result);
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid(message));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations4keys(data) {
    const names = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [data]), (key) => {
      _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser10operations10AllocationE(names, _M0FP36vectie18moongate_2dbrowser3dom4text(key));
    });
    return names;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations3get(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? _M0FP36vectie18moongate_2dbrowser3dom6global("undefined") : _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations6invoke(name, args) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name, args);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations4node(id) {
    return _M0FP36vectie18moongate_2dbrowser10operations6invoke("$", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations13input_2einner(id, default_value) {
    const value = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10operations3get(_M0FP36vectie18moongate_2dbrowser10operations4node(id), "value"));
    return value === "" ? default_value : value;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations12integer__map(id) {
    const raw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser10operations13input_2einner(id, ""), undefined));
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations13parse__object(raw === "" ? "{}" : raw, "Expected a JSON object keyed by provider ID");
    let parsed;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      parsed = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations4keys(parsed);
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const name = _bind$4[_];
        let _tmp$2;
        const _p = _M0MPC16string6String4trim(name, undefined);
        if (!((_p.end - _p.start | 0) === 0)) {
          _tmp$2 = _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isInteger", [_M0FP36vectie18moongate_2dbrowser3dom4prop(parsed, name)]));
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
        } else {
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Every provider value must be an integer"));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(parsed);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations9reference(id, contract) {
    const raw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser10operations13input_2einner(id, ""), undefined));
    const _p = "";
    if (!(raw === _p)) {
      const _bind = _M0FP36vectie18moongate_2dbrowser10operations13parse__object(raw, `${contract} must be a JSON object`);
      let parsed;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        return _bind;
      }
      if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(parsed, "contract_id")) === contract) {
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(parsed);
      } else {
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid(`Expected contract_id ${contract}`));
      }
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Paste a ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, contract);
      const _p$3 = " JSON reference issued by the governing host";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid(_string_builder.val));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations9app__args(app_id) {
    const args = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(args, "appType", app_id);
    return args;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7payload(app_id, weights, limits) {
    const data = _M0FP36vectie18moongate_2dbrowser10operations9app__args(app_id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "policyId", _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-id", `${app_id}.routing`));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(data, "mode", _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-mode", "priority"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "weights", weights);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "concurrencyLimits", limits);
    return data;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8fallback(value, other) {
    return _M0FP36vectie18moongate_2dbrowser10operations5truth(value) ? value : other;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations3nil() {
    const n = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return n;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14status_2einner(id, message, bad) {
    const target = _M0FP36vectie18moongate_2dbrowser10operations4node(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "textContent", message);
    _M0FP36vectie18moongate_2dbrowser3dom6toggle(target, "bad", bad);
    _M0FP36vectie18moongate_2dbrowser3dom6toggle(target, "good", !bad);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations6string(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14handle_2einner(promise, id) {
    const _p = (err) => {
      _M0FP36vectie18moongate_2dbrowser10operations14status_2einner(id, _M0FP36vectie18moongate_2dbrowser10operations6string(_M0FP36vectie18moongate_2dbrowser10operations8fallback(_M0FP36vectie18moongate_2dbrowser10operations3get(err, "message"), err)), true);
      return _M0FP36vectie18moongate_2dbrowser10operations3nil();
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "catch", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations3app() {
    return _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("operations-app", "openclaw");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations15ordinary__input() {
    const _tmp = _M0FP36vectie18moongate_2dbrowser10operations3app();
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations12integer__map("routing-policy-weights");
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      return _bind;
    }
    const _tmp$3 = _tmp$2;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations12integer__map("routing-policy-limits");
    let _tmp$4;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp$4 = _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(_M0FP36vectie18moongate_2dbrowser10operations7payload(_tmp, _tmp$3, _tmp$4));
  }
  function _M0FP36vectie18moongate_2dbrowser10operations5chain(promise, step) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [step]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8endpoint(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), key);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations10init__apps() {
    const select = _M0FP36vectie18moongate_2dbrowser10operations4node("operations-app");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select) || _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(select, "options"), "length"))) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "innerHTML", _M0FP36vectie18moongate_2dbrowser10operations6invoke("scopeOptions", []));
    const first = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser10operations6invoke("providerScopes", []), 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(select, "value", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10operations3get(first, "id")));
  }
  function _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(parent, tag, content, id) {
    const item = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createElement", [tag]);
    const _p = "";
    if (!(id === _p)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "id", id);
    }
    const _p$2 = "";
    if (!(content === _p$2)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "textContent", content);
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(parent, "appendChild", [item]);
    return item;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations4bind(id, event, handler) {
    const target = _M0FP36vectie18moongate_2dbrowser10operations4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, handler]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14clear__preview() {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-payload"), "textContent", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-save"), "disabled", true);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations4note(message) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-status"), "textContent", message);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations18allocation__number(value, weight) {
    let _tmp;
    if (!(value === "")) {
      let _tmp$2;
      if (value === "0" || !_M0MPC16string6String11has__prefix(value, _M0FP36vectie18moongate_2dbrowser10operations18allocation__numberN6recordS606)) {
        const _p = _M0MPC16string6String4iter(value);
        let _tmp$3;
        while (true) {
          const _p$2 = _M0MPB4Iter4nextGcE(_p);
          if (_p$2 === -1) {
            _tmp$3 = true;
            break;
          } else {
            const _p$3 = _p$2;
            const _p$4 = _p$3;
            if (_p$4 >= 48 && _p$4 <= 57) {
            } else {
              _tmp$3 = false;
              break;
            }
            continue;
          }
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
      const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [value]);
      if (weight) {
        if (n >= 1 && n <= 1000) {
        } else {
          return new _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Weights must be 1–1000."));
        }
      } else {
        if (n >= 0 && n <= 2147483647) {
        } else {
          return new _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Caps must be 0–2147483647; 0 means no policy cap."));
        }
      }
      return new _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(n);
    } else {
      return new _M0DTPC16result6ResultGdRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Use whole decimal integers without spaces or signs."));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(data, pretty) {
    return pretty ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [data, _M0FP36vectie18moongate_2dbrowser10operations3nil(), 2])) : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [data]));
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14form__identity() {
    const values = [_M0FP36vectie18moongate_2dbrowser10operations3app(), _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-id", ""), _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-mode", ""), _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-weights", ""), _M0FP36vectie18moongate_2dbrowser10operations13input_2einner("routing-policy-limits", "")];
    return _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(values, false);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations9inventory() {
    const id = _M0FP36vectie18moongate_2dbrowser10operations3app();
    const rows = _M0FP36vectie18moongate_2dbrowser3dom6global("frameworkRows");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(rows)) {
      const _p = (row) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "id")) === id;
      const target = _M0FP36vectie18moongate_2dbrowser3dom4call(rows, "find", [_p]);
      const providers = _M0FP36vectie18moongate_2dbrowser10operations3get(target, "providers");
      if (!_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser10operations3get(target, "error")) && _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [providers]))) {
        const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(providers, "length");
        const _bind = [];
        const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
        const result = $make_array_len_and_init(n, _M0FP36vectie18moongate_2dbrowser10operations3nil());
        const ids = ["id", "providerId"];
        const names = ["name", "providerName"];
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < n) {
            const provider = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(providers, i);
            const _p$2 = "";
            const key = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10operations6invoke("firstString", [provider, ids, _p$2]));
            let _tmp$2;
            const _p$3 = "";
            if (!(key === _p$3)) {
              _tmp$2 = !_M0MPB3Map8containsGsbE(seen, key);
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              _M0MPB3Map3setGsbE(seen, key, true);
              const p = _M0FP36vectie18moongate_2dbrowser3dom3obj();
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(p, "id", key);
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(p, "name", _M0FP36vectie18moongate_2dbrowser10operations6invoke("firstString", [provider, names, key]));
              const enabled = _M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "enabled");
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(p, "enabled", !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(enabled) || _M0FP36vectie18moongate_2dbrowser10operations5truth(enabled));
              if (i >>> 0 < result.length) {
                result[i] = p;
              } else {
                $oob();
              }
            } else {
              return new _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Provider inventory has missing or duplicate IDs. Refresh before editing."));
            }
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(result);
      } else {
        return new _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Provider inventory is unavailable. Refresh the dashboard, then load allocation rows."));
      }
    } else {
      return new _M0DTPC16result6ResultGARP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Provider inventory is unavailable. Refresh the dashboard, then load allocation rows."));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations16policy__identity() {
    return _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(_M0FP36vectie18moongate_2dbrowser10operations8fallback(_M0FP36vectie18moongate_2dbrowser10operations3get(_M0FP36vectie18moongate_2dbrowser10operations6policy.data, "draft"), _M0FP36vectie18moongate_2dbrowser10operations3nil()), false);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8retainedN6othersS631(known, data) {
    const result = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "create", [_M0FP36vectie18moongate_2dbrowser10operations3nil()]);
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations4keys(data);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const key = _bind$3[_];
        if (!_M0MPB3Map8containsGsbE(known, key)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8retained(draft) {
    const _bind = [];
    const known = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    const _bind$2 = draft.rows;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const row = _bind$4[_];
        _M0MPB3Map3setGsbE(known, row.id, true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return { _0: _M0FP36vectie18moongate_2dbrowser10operations8retainedN6othersS631(known, draft.weights), _1: _M0FP36vectie18moongate_2dbrowser10operations8retainedN6othersS631(known, draft.limits) };
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8prepared(draft) {
    if (!draft.unknown) {
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser10operations6policy.app_id === draft.app_id) {
        let _tmp$2;
        if (draft.app_id === _M0FP36vectie18moongate_2dbrowser10operations3app()) {
          let _tmp$3;
          if (draft.form === _M0FP36vectie18moongate_2dbrowser10operations14form__identity()) {
            let _tmp$4;
            if (draft.policy === _M0FP36vectie18moongate_2dbrowser10operations16policy__identity()) {
              const _tmp$5 = draft.inventory;
              const _bind = _M0FP36vectie18moongate_2dbrowser10operations9inventory();
              let _p;
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _p = _ok._0;
              } else {
                return _bind;
              }
              _tmp$4 = _tmp$5 === _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(_p, false);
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
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _bind = _M0FP36vectie18moongate_2dbrowser10operations8retained(draft);
        const _weights = _bind._0;
        const _limits = _bind._1;
        const _bind$2 = draft.rows;
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const row = _bind$4[_];
            if (row.weight.enabled) {
              const _tmp$3 = row.id;
              const _bind$5 = _M0FP36vectie18moongate_2dbrowser10operations18allocation__number(row.weight.value, true);
              let _tmp$4;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$4 = _ok._0;
              } else {
                return _bind$5;
              }
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(_weights, _tmp$3, _tmp$4);
            }
            if (row.cap.enabled) {
              const _tmp$3 = row.id;
              const _bind$5 = _M0FP36vectie18moongate_2dbrowser10operations18allocation__number(row.cap.value, false);
              let _tmp$4;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$4 = _ok._0;
              } else {
                return _bind$5;
              }
              _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(_limits, _tmp$3, _tmp$4);
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(_M0FP36vectie18moongate_2dbrowser10operations7payload(draft.app_id, _weights, _limits));
      } else {
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("The app, policy form, policy revision or provider inventory changed. Your row edits are retained. Load allocation rows to deliberately replace them with the current form."));
      }
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Load allocation rows before preparing another save."));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7preview() {
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _draft = _Some;
      if (!_draft.busy) {
        let data;
        let _try_err;
        _L: {
          _L$2: {
            const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations8prepared(_draft);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              data = _ok._0;
            } else {
              const _err = _bind$2;
              _try_err = _err._0;
              break _L$2;
            }
            break _L;
          }
          const _Invalid = _try_err;
          const _message = _Invalid._0;
          _draft.preview = "";
          _M0FP36vectie18moongate_2dbrowser10operations14clear__preview();
          _M0FP36vectie18moongate_2dbrowser10operations4note(_message);
          return undefined;
        }
        _draft.preview = _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(data, false);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-payload"), "textContent", _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(data, true));
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-save"), "disabled", false);
        _M0FP36vectie18moongate_2dbrowser10operations4note("Exact shadow-policy input shown. Save replaces the shadow draft and resets its observation history; it does not activate routing. Defaults: weight 1, cap 0 (no policy cap).");
        return;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations11same__draft(draft) {
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _active = _Some;
      return _active === draft;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14override__cellN7changedS672(draft) {
    draft.preview = "";
    _M0FP36vectie18moongate_2dbrowser10operations14clear__preview();
    _M0FP36vectie18moongate_2dbrowser10operations4note("Allocation edits are only in this tab. Preview again before saving.");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14override__cell(parent, draft, row, weight) {
    const setting = weight ? row.weight : row.cap;
    const description = weight ? "weight" : "concurrency cap";
    const cell = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(parent, "td", "", "");
    const label = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(cell, "label", "", "");
    const check = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(label, "input", "", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(check, "type", "checkbox");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(check, "checked", setting.enabled);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(check, "disabled", draft.busy || draft.unknown);
    const name = `${description} for ${row.id}`;
    const _p = "aria-label";
    const _p$2 = `Override ${name}`;
    _M0FP36vectie18moongate_2dbrowser3dom4call(check, "setAttribute", [_p, _p$2]);
    _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(label, "span", "Override", "");
    const field = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(cell, "input", "", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(field, "type", "text");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(field, "inputMode", "numeric");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(field, "value", setting.value);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(field, "disabled", !setting.enabled || (draft.busy || draft.unknown));
    const _p$3 = "aria-label";
    _M0FP36vectie18moongate_2dbrowser3dom4call(field, "setAttribute", [_p$3, name]);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(check, "change", () => {
      if (!_M0FP36vectie18moongate_2dbrowser10operations11same__draft(draft) || (draft.busy || draft.unknown)) {
        return undefined;
      }
      setting.enabled = _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(check, "checked"));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(field, "disabled", !setting.enabled);
      _M0FP36vectie18moongate_2dbrowser10operations14override__cellN7changedS672(draft);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(field, "input", () => {
      if (!_M0FP36vectie18moongate_2dbrowser10operations11same__draft(draft) || (draft.busy || draft.unknown)) {
        return undefined;
      }
      setting.value = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(field, "value"));
      _M0FP36vectie18moongate_2dbrowser10operations14override__cellN7changedS672(draft);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10operations6render() {
    const target = _M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-rows");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "replaceChildren", []);
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
    let busy;
    if (_bind === undefined) {
      busy = false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _x$2 = _x.busy;
      if (_x$2 === true) {
        busy = true;
      } else {
        busy = false;
      }
    }
    let locked;
    if (busy) {
      locked = true;
    } else {
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
      let _tmp;
      if (_bind$2 === undefined) {
        _tmp = true;
      } else {
        const _bind$3 = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
        if (_bind$3 === undefined) {
          _tmp = false;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.unknown;
          if (_x$2 === true) {
            _tmp = true;
          } else {
            _tmp = false;
          }
        }
      }
      locked = _tmp;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-load"), "disabled", busy);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-clear"), "disabled", busy);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-preview"), "disabled", locked);
    const _tmp = _M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation-save");
    let _tmp$2;
    if (locked) {
      _tmp$2 = true;
    } else {
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
      let _tmp$3;
      if (_bind$2 === undefined) {
        _tmp$3 = false;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        const _x$2 = _x.preview;
        if (_x$2 === "") {
          _tmp$3 = true;
        } else {
          _tmp$3 = false;
        }
      }
      _tmp$2 = _tmp$3;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_tmp, "disabled", _tmp$2);
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
    if (_bind$2 === undefined) {
      return;
    } else {
      const _Some = _bind$2;
      const _draft = _Some;
      const table = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(target, "table", "", "");
      const head = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(table, "tr", "", "");
      let _bind_buf = ["Configured provider", "Weight override (default 1)", "Concurrency cap override (default 0)"];
      let _bind_len = 3;
      const _bind$3 = _bind_len;
      const _bind$4 = _bind_buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$3) {
          const title = _bind$4[_];
          _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(head, "th", title, "");
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = _draft.rows;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const row = _bind$7[_];
          const tr = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(table, "tr", "", "");
          const title = `${row.name} (${row.id})${row.enabled ? "" : " · disabled"}`;
          _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(tr, "th", title, "");
          _M0FP36vectie18moongate_2dbrowser10operations14override__cell(tr, _draft, row, true);
          _M0FP36vectie18moongate_2dbrowser10operations14override__cell(tr, _draft, row, false);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$8 = _M0FP36vectie18moongate_2dbrowser10operations8retained(_draft);
      const _weights = _bind$8._0;
      const _limits = _bind$8._1;
      const extra = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(extra, "weights", _weights);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(extra, "concurrencyLimits", _limits);
      _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(target, "p", "Overrides for IDs absent from this inventory remain unchanged. To remove them deliberately, edit the ordinary JSON form and reload rows:", "");
      _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(target, "pre", _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(extra, true), "");
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations8resolved() {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", [_M0FP36vectie18moongate_2dbrowser10operations3nil()]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations10set__value(id, value) {
    const target = _M0FP36vectie18moongate_2dbrowser10operations4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, "value", value);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations11write__maps(weights, limits) {
    const _p = _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(weights, true);
    _M0FP36vectie18moongate_2dbrowser10operations10set__value("routing-policy-weights", _p);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(limits, true);
    _M0FP36vectie18moongate_2dbrowser10operations10set__value("routing-policy-limits", _p$2);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations13create__draftN7settingS730(id, data, default_value) {
    const enabled = _M0FP36vectie18moongate_2dbrowser3dom3own(data, id);
    return new _M0TP36vectie18moongate_2dbrowser10operations8Override(enabled, enabled ? _M0FP36vectie18moongate_2dbrowser10operations6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, id)) : default_value);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations13create__draft() {
    if (_M0FP36vectie18moongate_2dbrowser10operations6policy.app_id === _M0FP36vectie18moongate_2dbrowser10operations3app()) {
      const _bind = _M0FP36vectie18moongate_2dbrowser10operations9inventory();
      let providers;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        providers = _ok._0;
      } else {
        return _bind;
      }
      if (providers.length > 0) {
        const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations12integer__map("routing-policy-weights");
        let weights;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          weights = _ok._0;
        } else {
          return _bind$2;
        }
        const _bind$3 = _M0FP36vectie18moongate_2dbrowser10operations12integer__map("routing-policy-limits");
        let limits;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          limits = _ok._0;
        } else {
          return _bind$3;
        }
        let _bind_buf = [{ _0: weights, _1: true }, { _0: limits, _1: false }];
        let _bind_len = 2;
        const _bind$4 = _bind_len;
        const _bind$5 = _bind_buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$4) {
            const _foreach_element = _bind$5[_];
            const _data = _foreach_element._0;
            const _weight = _foreach_element._1;
            const _bind$6 = _M0FP36vectie18moongate_2dbrowser10operations4keys(_data);
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$7) {
                const key = _bind$8[_$2];
                const _bind$9 = _M0FP36vectie18moongate_2dbrowser10operations18allocation__number(_M0FP36vectie18moongate_2dbrowser10operations6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(_data, key)), _weight);
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _ok._0;
                } else {
                  return _bind$9;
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
        const rows = new _M0TPB5ArrayGRP36vectie18moongate_2dbrowser10operations10AllocationE([], 0);
        const _bind$6 = providers.length;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$6) {
            const provider = providers[_];
            const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "id"));
            _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser10operations10AllocationE(rows, new _M0TP36vectie18moongate_2dbrowser10operations10Allocation(id, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "name")), _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "enabled")), _M0FP36vectie18moongate_2dbrowser10operations13create__draftN7settingS730(id, weights, "1"), _M0FP36vectie18moongate_2dbrowser10operations13create__draftN7settingS730(id, limits, "0")));
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(new _M0TP36vectie18moongate_2dbrowser10operations5Draft(_M0FP36vectie18moongate_2dbrowser10operations3app(), _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(providers, false), _M0FP36vectie18moongate_2dbrowser10operations14form__identity(), _M0FP36vectie18moongate_2dbrowser10operations16policy__identity(), rows, weights, limits, "", false, false));
      } else {
        return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("No configured providers for this app. Add one through Providers first."));
      }
    } else {
      return new _M0DTPC16result6ResultGRP36vectie18moongate_2dbrowser10operations5DraftRP36vectie18moongate_2dbrowser10operations10InputErrorE3Err(new _M0DTPC15error5Error63vectie_2fmoongate_2dbrowser_2foperations_2eInputError_2eInvalid("Wait for the selected app’s shadow policy to load successfully."));
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10operations5start() {
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _x$2 = _x.busy;
      if (_x$2 === true) {
        return undefined;
      }
    }
    let draft;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations13create__draft();
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          draft = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      _M0FP36vectie18moongate_2dbrowser10operations4note(_message);
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser10operations6editor.val = draft;
    _M0FP36vectie18moongate_2dbrowser10operations14clear__preview();
    _M0FP36vectie18moongate_2dbrowser10operations6render();
    _M0FP36vectie18moongate_2dbrowser10operations4note("Edit several provider allocations, then preview. These are configured identities, not proof of eligibility or expected traffic.");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations5field(data, snake, camel) {
    return _M0FP36vectie18moongate_2dbrowser3dom3own(data, snake) ? _M0FP36vectie18moongate_2dbrowser3dom4prop(data, snake) : _M0FP36vectie18moongate_2dbrowser10operations3get(data, camel);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations12milliseconds(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(v) ? "No samples" : `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser10operations6invoke("number", [v]), "toLocaleString", []))} ms`;
  }
  function _M0FP36vectie18moongate_2dbrowser10operations6update(id, value) {
    _M0FP36vectie18moongate_2dbrowser10operations6invoke("text", [id, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, snake, camel) {
    const value = _M0FP36vectie18moongate_2dbrowser10operations5field(data, snake, camel);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(value) ? "0" : _M0FP36vectie18moongate_2dbrowser10operations6string(value);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7monitor(data) {
    const latency = _M0FP36vectie18moongate_2dbrowser10operations3get(data, "latency");
    const first = _M0FP36vectie18moongate_2dbrowser10operations5field(data, "first_token", "firstToken");
    const p95 = _M0FP36vectie18moongate_2dbrowser10operations5field(latency, "p95_ms", "p95Ms");
    const ttft = _M0FP36vectie18moongate_2dbrowser10operations5field(first, "p95_ms", "p95Ms");
    const _p = _M0FP36vectie18moongate_2dbrowser10operations12milliseconds(_M0FP36vectie18moongate_2dbrowser10operations5field(latency, "p50_ms", "p50Ms"));
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-latency-p50", _p);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom6absent(p95) ? "" : `p95: ${_M0FP36vectie18moongate_2dbrowser10operations12milliseconds(p95)}`;
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-latency-p95", _p$2);
    const _p$3 = _M0FP36vectie18moongate_2dbrowser10operations12milliseconds(_M0FP36vectie18moongate_2dbrowser10operations5field(latency, "p99_ms", "p99Ms"));
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-latency-p99", _p$3);
    const _p$4 = _M0FP36vectie18moongate_2dbrowser3dom6absent(ttft) ? "" : `First token p95: ${_M0FP36vectie18moongate_2dbrowser10operations12milliseconds(ttft)}`;
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-ttft-p95", _p$4);
    const _p$5 = _M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, "inflight_requests", "inflightRequests");
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-inflight", _p$5);
    const _p$6 = _M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, "circuit_open_count", "circuitOpenCount");
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-circuits", _p$6);
    const _p$7 = `Failovers: ${_M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, "failover_count", "failoverCount")}`;
    _M0FP36vectie18moongate_2dbrowser10operations6update("operations-failovers", _p$7);
    const configured = _M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, "quota_configured_count", "quotaConfiguredCount");
    const exceeded = _M0FP36vectie18moongate_2dbrowser10operations7monitorN5countS774(data, "quota_exceeded_count", "quotaExceededCount");
    const noun = configured === "1" ? "quota" : "quotas";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$8 = "Recent request window: ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, configured);
    const _p$9 = " configured ";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, noun);
    const _p$10 = ", ";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, exceeded);
    const _p$11 = " exceeded.";
    _string_builder.val = `${_string_builder.val}${_p$11}`;
    _M0FP36vectie18moongate_2dbrowser10operations14status_2einner("operations-monitor-status", _string_builder.val, false);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(message, bad) {
    _M0FP36vectie18moongate_2dbrowser10operations14status_2einner("routing-policy-status", message, bad);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14render__policy(data, app_id) {
    const _p = _M0FP36vectie18moongate_2dbrowser10operations3app();
    if (!(app_id === _p)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser10operations6policy.app_id = app_id;
    _M0FP36vectie18moongate_2dbrowser10operations6policy.data = data;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "operationsPolicyState", data);
    const draft = _M0FP36vectie18moongate_2dbrowser10operations3get(data, "draft");
    const active = _M0FP36vectie18moongate_2dbrowser10operations3get(data, "active");
    const last = _M0FP36vectie18moongate_2dbrowser10operations3get(data, "lastShadowDecision");
    const revision = _M0FP36vectie18moongate_2dbrowser10operations3get(draft, "revision");
    const id = _M0FP36vectie18moongate_2dbrowser10operations5field(draft, "policy_id", "policyId");
    const mode = _M0FP36vectie18moongate_2dbrowser10operations3get(draft, "mode");
    if (_M0FP36vectie18moongate_2dbrowser10operations5truth(id)) {
      _M0FP36vectie18moongate_2dbrowser10operations10set__value("routing-policy-id", id);
    }
    if (_M0FP36vectie18moongate_2dbrowser10operations5truth(mode)) {
      _M0FP36vectie18moongate_2dbrowser10operations10set__value("routing-policy-mode", mode);
    }
    if (_M0FP36vectie18moongate_2dbrowser10operations5truth(draft)) {
      _M0FP36vectie18moongate_2dbrowser10operations11write__maps(_M0FP36vectie18moongate_2dbrowser10operations8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(draft, "weights"), _M0FP36vectie18moongate_2dbrowser3dom3obj()), _M0FP36vectie18moongate_2dbrowser10operations8fallback(_M0FP36vectie18moongate_2dbrowser10operations5field(draft, "concurrency_limits", "concurrencyLimits"), _M0FP36vectie18moongate_2dbrowser3dom3obj()));
    }
    const count = _M0FP36vectie18moongate_2dbrowser10operations8fallback(_M0FP36vectie18moongate_2dbrowser10operations3get(data, "shadowDecisionCount"), 0);
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(revision)) {
      const _p$2 = "None";
      _tmp = _p$2;
    } else {
      _tmp = revision;
    }
    _M0FP36vectie18moongate_2dbrowser10operations6update("routing-draft-revision", _tmp);
    _M0FP36vectie18moongate_2dbrowser10operations6update("routing-shadow-count", count);
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser10operations5field(last, "selected_provider_id", "selectedProviderId");
    const _p$2 = "None";
    _M0FP36vectie18moongate_2dbrowser10operations6update("routing-shadow-choice", _M0FP36vectie18moongate_2dbrowser10operations8fallback(_tmp$2, _p$2));
    const _tmp$3 = _M0FP36vectie18moongate_2dbrowser10operations5field(active, "policy_id", "policyId");
    const _p$3 = "Priority default";
    _M0FP36vectie18moongate_2dbrowser10operations6update("routing-active-policy", _M0FP36vectie18moongate_2dbrowser10operations8fallback(_tmp$3, _p$3));
    _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(_M0FP36vectie18moongate_2dbrowser10operations5truth(draft) ? `${_M0FP36vectie18moongate_2dbrowser10operations6string(count)} shadow decision(s); revision ${_M0FP36vectie18moongate_2dbrowser10operations6string(revision)}` : "No shadow policy", false);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations18replace__inventory(app_id, probe) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("frameworkRows");
    const _p = (row) => {
      const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "id"));
      return !(_p$2 === app_id);
    };
    const rows = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "filter", [_p]);
    const entry = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "id", app_id);
    const ok = _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(probe, "ok"));
    const empty = [];
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "providers", ok ? _M0FP36vectie18moongate_2dbrowser10operations6invoke("objectRows", [_M0FP36vectie18moongate_2dbrowser3dom4prop(probe, "data")]) : empty);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "error", ok ? _M0FP36vectie18moongate_2dbrowser10operations3nil() : _M0FP36vectie18moongate_2dbrowser3dom4prop(probe, "error"));
    _M0FP36vectie18moongate_2dbrowser3dom4call(rows, "push", [entry]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "frameworkRows", rows);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations12save__shadow(event) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(event)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
    }
    if (_M0FP36vectie18moongate_2dbrowser10operations6policy.saving) {
      return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
    }
    let data;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP36vectie18moongate_2dbrowser10operations15ordinary__input();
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
      _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(_message, true);
      return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
    }
    _M0FP36vectie18moongate_2dbrowser10operations6policy.saving = true;
    const request = _M0FP36vectie18moongate_2dbrowser10operations6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("routingPolicyConfigure"), data]);
    const saved = _M0FP36vectie18moongate_2dbrowser10operations5chain(request, (result) => {
      _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner("Saved in shadow mode; live routing is unchanged.", false);
      return _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser10operations3get(result, "policy")) ? _M0FP36vectie18moongate_2dbrowser10operations5chain(_M0FP36vectie18moongate_2dbrowser10operations4load(true), (_discard_) => result) : result;
    });
    const _tmp = _M0FP36vectie18moongate_2dbrowser10operations14handle_2einner(saved, "routing-policy-status");
    const _p = () => {
      _M0FP36vectie18moongate_2dbrowser10operations6policy.saving = false;
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "finally", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations4load(force) {
    _M0FP36vectie18moongate_2dbrowser10operations7install();
    _M0FP36vectie18moongate_2dbrowser10operations10init__apps();
    const app_id = _M0FP36vectie18moongate_2dbrowser10operations3app();
    const params = _M0FP36vectie18moongate_2dbrowser10operations9app__args(app_id);
    const inventory = _M0FP36vectie18moongate_2dbrowser10operations6invoke("sharedGetJson", [_M0FP36vectie18moongate_2dbrowser10operations6invoke("endpoint", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("providerCreate"), params])]);
    _M0FP36vectie18moongate_2dbrowser10operations6policy.generation = _M0FP36vectie18moongate_2dbrowser10operations6policy.generation + 1 | 0;
    const generation = _M0FP36vectie18moongate_2dbrowser10operations6policy.generation;
    return _M0FP36vectie18moongate_2dbrowser10operations5chain(inventory, (response) => {
      if (generation === _M0FP36vectie18moongate_2dbrowser10operations6policy.generation) {
        _M0FP36vectie18moongate_2dbrowser10operations18replace__inventory(app_id, response);
      }
      const preserve = !force && (_M0FP36vectie18moongate_2dbrowser10operations6policy.app_id === app_id && _M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser10operations6policy.data));
      const reads = [_M0FP36vectie18moongate_2dbrowser10operations6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("operationsMonitor")]), _M0FP36vectie18moongate_2dbrowser10operations6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser10operations6invoke("endpoint", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("routingPolicy"), params])])];
      return _M0FP36vectie18moongate_2dbrowser10operations5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [reads]), (results) => {
        let _tmp;
        if (generation !== _M0FP36vectie18moongate_2dbrowser10operations6policy.generation) {
          _tmp = true;
        } else {
          const _p = _M0FP36vectie18moongate_2dbrowser10operations3app();
          _tmp = !(app_id === _p);
        }
        if (_tmp) {
          return _M0FP36vectie18moongate_2dbrowser10operations3nil();
        }
        const stats = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(results, 0);
        const state = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(results, 1);
        if (_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(stats, "ok"))) {
          _M0FP36vectie18moongate_2dbrowser10operations7monitor(_M0FP36vectie18moongate_2dbrowser3dom4prop(stats, "data"));
        } else {
          _M0FP36vectie18moongate_2dbrowser10operations14status_2einner("operations-monitor-status", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(stats, "error")), true);
        }
        if (_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(state, "ok"))) {
          if (!preserve) {
            _M0FP36vectie18moongate_2dbrowser10operations14render__policy(_M0FP36vectie18moongate_2dbrowser3dom4prop(state, "data"), app_id);
          }
        } else {
          _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(state, "error")), true);
        }
        return _M0FP36vectie18moongate_2dbrowser10operations3nil();
      });
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7installN6buttonS827(section, key, title, callback) {
    const id = `routing-allocation-${key}`;
    const item = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "button", title, id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "type", "button");
    _M0FP36vectie18moongate_2dbrowser10operations4bind(id, "click", callback);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7install() {
    const form = _M0FP36vectie18moongate_2dbrowser10operations4node("routing-policy-form");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(form) || !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser10operations4node("routing-allocation"))) {
      return undefined;
    }
    const section = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(form, "details", "", "routing-allocation");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(section, "className", "span-2 advanced-disclosure");
    _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "summary", "Allocate across configured providers", "");
    _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "p", "Load the current app inventory already read by the dashboard. Set relative weights and concurrency caps together, inspect the exact input, then save the shadow policy. A listed provider may be disabled, outside the routing pool or otherwise ineligible. Weights are used only by modes that support them; a cap of 0 is unlimited by this policy. No traffic share or availability is promised.", "");
    _M0FP36vectie18moongate_2dbrowser10operations7installN6buttonS827(section, "load", "Load allocation rows (replace row edits)", _M0FP36vectie18moongate_2dbrowser10operations5start);
    const _p = () => {
      const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.busy;
        if (_x$2 === true) {
          return undefined;
        }
      }
      _M0FP36vectie18moongate_2dbrowser10operations6editor.val = undefined;
      _M0FP36vectie18moongate_2dbrowser10operations14clear__preview();
      _M0FP36vectie18moongate_2dbrowser10operations4note("Row edits discarded. The ordinary policy form is unchanged.");
      _M0FP36vectie18moongate_2dbrowser10operations6render();
    };
    _M0FP36vectie18moongate_2dbrowser10operations7installN6buttonS827(section, "clear", "Discard allocation row edits", _p);
    _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "div", "", "routing-allocation-rows");
    _M0FP36vectie18moongate_2dbrowser10operations7installN6buttonS827(section, "preview", "Preview allocations", _M0FP36vectie18moongate_2dbrowser10operations7preview);
    _M0FP36vectie18moongate_2dbrowser10operations7installN6buttonS827(section, "save", "Save allocations as shadow", _M0FP36vectie18moongate_2dbrowser10operations17save__allocations);
    const status = _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "p", "No allocation rows loaded.", "routing-allocation-status");
    const _p$2 = "role";
    const _p$3 = "status";
    _M0FP36vectie18moongate_2dbrowser3dom4call(status, "setAttribute", [_p$2, _p$3]);
    _M0FP36vectie18moongate_2dbrowser10operations11add_2einner(section, "pre", "", "routing-allocation-payload");
    _M0FP36vectie18moongate_2dbrowser10operations6render();
  }
  function _M0FP36vectie18moongate_2dbrowser10operations17save__allocations() {
    _L: {
      const _bind = _M0FP36vectie18moongate_2dbrowser10operations6editor.val;
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _draft = _Some;
        if (!_draft.busy) {
          let data;
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations8prepared(_draft);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                data = _ok._0;
              } else {
                const _err = _bind$2;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            const _Invalid = _try_err;
            const _message = _Invalid._0;
            _M0FP36vectie18moongate_2dbrowser10operations4note(_message);
            _M0FP36vectie18moongate_2dbrowser10operations6render();
            return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
          }
          let _tmp;
          if (_draft.preview === "") {
            _tmp = true;
          } else {
            const _p = _draft.preview;
            const _p$2 = _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(data, false);
            _tmp = !(_p === _p$2);
          }
          if (_tmp) {
            _M0FP36vectie18moongate_2dbrowser10operations4note("Preview the current allocations before saving.");
            return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
          }
          _draft.busy = true;
          _M0FP36vectie18moongate_2dbrowser10operations6render();
          _M0FP36vectie18moongate_2dbrowser10operations11write__maps(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "weights"), _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "concurrencyLimits"));
          return _M0FP36vectie18moongate_2dbrowser10operations5chain(_M0FP36vectie18moongate_2dbrowser10operations12save__shadow(_M0FP36vectie18moongate_2dbrowser10operations3nil()), (result) => {
            _draft.busy = false;
            if (_M0FP36vectie18moongate_2dbrowser10operations11same__draft(_draft)) {
              _draft.unknown = true;
              _draft.preview = "";
              _M0FP36vectie18moongate_2dbrowser10operations4note(_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser10operations3get(result, "policy")) ? "Shadow save acknowledged. Continue with the ordinary Observe Shadow Decision button. Load allocation rows to edit again; activation remains a separate governed action." : "Save was not acknowledged. The prepared maps remain in the ordinary form. Refresh and inspect the shadow policy before deliberately loading rows or saving again; no automatic retry occurred.");
              _M0FP36vectie18moongate_2dbrowser10operations6render();
            }
            return _M0FP36vectie18moongate_2dbrowser10operations3nil();
          });
        } else {
          break _L;
        }
      }
    }
    return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7observe() {
    const app_id = _M0FP36vectie18moongate_2dbrowser10operations3app();
    const request = _M0FP36vectie18moongate_2dbrowser10operations6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("routingPolicyShadow"), _M0FP36vectie18moongate_2dbrowser10operations9app__args(app_id)]);
    return _M0FP36vectie18moongate_2dbrowser10operations14handle_2einner(_M0FP36vectie18moongate_2dbrowser10operations5chain(request, (result) => {
      if (app_id === _M0FP36vectie18moongate_2dbrowser10operations3app()) {
        _M0FP36vectie18moongate_2dbrowser10operations14render__policy(result, app_id);
        _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner("Shadow decision recorded; live routing was unchanged.", false);
      }
      return _M0FP36vectie18moongate_2dbrowser10operations3nil();
    }), "routing-policy-status");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations17authorized__input(revision, activate) {
    const data = _M0FP36vectie18moongate_2dbrowser10operations9app__args(_M0FP36vectie18moongate_2dbrowser10operations3app());
    const _bind = _M0FP36vectie18moongate_2dbrowser10operations9reference("routing-actor-principal", "moonsuite.principal-ref.v1");
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "actorPrincipal", _tmp);
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser10operations9reference("routing-authority-decision", "moonsuite.authority-decision-ref.v1");
    let _tmp$2;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp$2 = _ok._0;
    } else {
      return _bind$2;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "authorityDecision", _tmp$2);
    if (activate) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "expectedRevision", revision);
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser10operations10InputErrorE2Ok(data);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations14change__policy(activate) {
    const revision = _M0FP36vectie18moongate_2dbrowser10operations3get(_M0FP36vectie18moongate_2dbrowser10operations3get(_M0FP36vectie18moongate_2dbrowser10operations6policy.data, "draft"), "revision");
    let _tmp;
    if (activate) {
      let _tmp$2;
      if (!_M0FP36vectie18moongate_2dbrowser10operations5truth(revision)) {
        _tmp$2 = true;
      } else {
        const _p = _M0FP36vectie18moongate_2dbrowser10operations6policy.app_id;
        const _p$2 = _M0FP36vectie18moongate_2dbrowser10operations3app();
        _tmp$2 = !(_p === _p$2);
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner("A shadow policy is required before activation.", true);
      return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
    }
    const question = activate ? "Activate this reviewed provider-routing policy for its bounded canary fraction?" : "Roll back to the previous provider-routing policy?";
    if (!_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "confirm", [question]))) {
      return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
    }
    let data;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP36vectie18moongate_2dbrowser10operations17authorized__input(revision, activate);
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
      _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(_message, true);
      return _M0FP36vectie18moongate_2dbrowser10operations8resolved();
    }
    const path = activate ? "routingPolicyActivate" : "routingPolicyRollback";
    const request = _M0FP36vectie18moongate_2dbrowser10operations6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint(path), data]);
    return _M0FP36vectie18moongate_2dbrowser10operations14handle_2einner(_M0FP36vectie18moongate_2dbrowser10operations5chain(request, (receipt) => {
      const _p = _M0FP36vectie18moongate_2dbrowser10operations17stringify_2einner(receipt, false);
      _M0FP36vectie18moongate_2dbrowser10operations6update("routing-receipt", _p);
      _M0FP36vectie18moongate_2dbrowser10operations22policy__status_2einner(activate ? "Policy activated with a durable receipt." : "Rollback completed with a durable receipt.", false);
      return _M0FP36vectie18moongate_2dbrowser10operations4load(true);
    }), "routing-policy-status");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations9benchmark() {
    _M0FP36vectie18moongate_2dbrowser10operations14status_2einner("benchmark-status", "Running fixed contract fixture…", false);
    const request = _M0FP36vectie18moongate_2dbrowser10operations6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser10operations8endpoint("deterministicBenchmark")]);
    const rendered = _M0FP36vectie18moongate_2dbrowser10operations5chain(request, (report) => {
      const _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(report, "mode");
      const _p = "deterministic-fixture";
      _M0FP36vectie18moongate_2dbrowser10operations6update("benchmark-mode", _M0FP36vectie18moongate_2dbrowser10operations8fallback(_tmp, _p));
      _M0FP36vectie18moongate_2dbrowser10operations6update("benchmark-claim", _M0FP36vectie18moongate_2dbrowser10operations5field(report, "claim_ceiling", "claimCeiling"));
      const _p$2 = _M0FP36vectie18moongate_2dbrowser10operations12milliseconds(_M0FP36vectie18moongate_2dbrowser10operations5field(_M0FP36vectie18moongate_2dbrowser3dom4prop(report, "latency"), "p95_ms", "p95Ms"));
      _M0FP36vectie18moongate_2dbrowser10operations6update("benchmark-p95", _p$2);
      const throughput = _M0FP36vectie18moongate_2dbrowser10operations5field(report, "output_tokens_per_second_milli", "outputTokensPerSecondMilli");
      const milli = _M0FP36vectie18moongate_2dbrowser10operations6invoke("number", [throughput]);
      const _p$3 = milli / 1000;
      const _p$4 = `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_p$3, "toLocaleString", []))} fixture tokens/s`;
      _M0FP36vectie18moongate_2dbrowser10operations6update("benchmark-throughput", _p$4);
      const live = _M0FP36vectie18moongate_2dbrowser3dom4prop(report, "live_provider");
      const fixture = _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(live) && !_M0FP36vectie18moongate_2dbrowser10operations5truth(live);
      _M0FP36vectie18moongate_2dbrowser10operations14status_2einner("benchmark-status", fixture ? "Fixture complete. No provider request was timed." : "Unexpected live-provider flag; do not use this result as a fixture claim.", !fixture);
      return _M0FP36vectie18moongate_2dbrowser10operations3nil();
    });
    return _M0FP36vectie18moongate_2dbrowser10operations14handle_2einner(rendered, "benchmark-status");
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7_2amainN16load__operationsS875(options) {
    return _M0FP36vectie18moongate_2dbrowser10operations4load(_M0FP36vectie18moongate_2dbrowser10operations5truth(_M0FP36vectie18moongate_2dbrowser10operations3get(options, "forcePolicy")));
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8activateS876() {
    return _M0FP36vectie18moongate_2dbrowser10operations14change__policy(true);
  }
  function _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8rollbackS877() {
    return _M0FP36vectie18moongate_2dbrowser10operations14change__policy(false);
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "operationsPolicyState", _M0FP36vectie18moongate_2dbrowser10operations3nil());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "operationsAppType", _M0FP36vectie18moongate_2dbrowser10operations3app);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "installRoutingAllocationEditor", _M0FP36vectie18moongate_2dbrowser10operations7install);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadOperations", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN16load__operationsS875);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderOperationsMonitor", _M0FP36vectie18moongate_2dbrowser10operations7monitor);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "saveRoutingShadow", _M0FP36vectie18moongate_2dbrowser10operations12save__shadow);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "observeRoutingShadow", _M0FP36vectie18moongate_2dbrowser10operations7observe);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "activateRoutingPolicy", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8activateS876);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "rollbackRoutingPolicy", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8rollbackS877);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "runDeterministicBenchmark", _M0FP36vectie18moongate_2dbrowser10operations9benchmark);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("routing-policy-form", "submit", _M0FP36vectie18moongate_2dbrowser10operations12save__shadow);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("routing-policy-observe", "click", _M0FP36vectie18moongate_2dbrowser10operations7observe);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("routing-policy-activate", "click", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8activateS876);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("routing-policy-rollback", "click", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN8rollbackS877);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("benchmark-run", "click", _M0FP36vectie18moongate_2dbrowser10operations9benchmark);
    _M0FP36vectie18moongate_2dbrowser10operations4bind("operations-app", "change", _M0FP36vectie18moongate_2dbrowser10operations7_2amainN16load__operationsS875);
  })();
})();
