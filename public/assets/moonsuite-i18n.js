// Generated from MoonBit in browser/i18n. See browser/README.md.
(() => {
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
  function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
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
  function _M0TPB5ArrayGcE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
    this.val = param0;
  }
  function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  function _M0TPB5ArrayGRP36vectie18moongate_2dbrowser7catalog4PartE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTP36vectie18moongate_2dbrowser7catalog4Part4Text(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser7catalog4Part4Text.prototype.$tag = 0;
  function _M0DTP36vectie18moongate_2dbrowser7catalog4Part5Field(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moongate_2dbrowser7catalog4Part5Field.prototype.$tag = 1;
  function _M0TPB9ArrayViewGcE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP36vectie18moongate_2dbrowser4i18n8Template(param0, param1, param2) {
    this.regex = param0;
    this.names = param1;
    this.target = param2;
  }
  function _M0TPB5ArrayGRP36vectie18moongate_2dbrowser4i18n8TemplateE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP36vectie18moongate_2dbrowser4i18n8Messages(param0, param1, param2) {
    this.catalogs = param0;
    this.translations = param1;
    this.templates = param2;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS183GRPC16string10StringViewE = 0;
  var _M0MPB4Iter4nextN6constrS184GRPC16string10StringViewE = 0;
  var _M0MPB4Iter4nextN6constrS191GcE = 0;
  var _M0MPB4Iter4nextN6constrS192GcE = 0;
  var _M0MPB4Iter4IterN6constrS201GRPC16string10StringViewE = 0;
  var _M0MPB4Iter4IterN6constrS207GcE = 0;
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string10StringView4findN6constrS364 = 0;
  var _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS996 = new _M0TPC16string10StringView("_", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS997 = new _M0TPC16string10StringView("-", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS998 = new _M0TPC16string10StringView("zh-hans", 0, 7);
  var _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS999 = new _M0TPC16string10StringView("zh-cn", 0, 5);
  var _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS1000 = new _M0TPC16string10StringView("zh-sg", 0, 5);
  var _M0MPC16string10StringView4trimN6recordS568 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS950 = new _M0TPC16string10StringView(";", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS951 = new _M0TPC16string10StringView("moonsuite_interface_locale=", 0, 27);
  var _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS952 = new _M0TPC16string10StringView("moonsuite-locale:", 0, 17);
  var _M0MP36vectie18moongate_2dbrowser4i18n8Messages7messageN6recordS907 = new _M0TPC16string10StringView("{", 0, 1);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN5tupleS976 = { _0: "en-US", _1: "English" };
  var _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN5tupleS977 = { _0: "zh-Hans", _1: "简体中文" };
  var _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN6systemS978 = "System / 跟随系统";
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser7catalog4PartEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser7catalog4PartE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser7catalog4PartEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser7catalog4PartE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser7catalog4PartE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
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
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser7catalog4PartE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser7catalog4PartE(src, allocate_len, src_offset, dst_offset, len);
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
        let _tmp;
        const _p = str.charCodeAt(base + start | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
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
          const _p = str.charCodeAt(base + _e | 0);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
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
    return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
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
  function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS184GRPC16string10StringViewE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS183GRPC16string10StringViewE;
      }
    }
    return result;
  }
  function _M0MPB4Iter4nextGcE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result === -1) {
      self.size_hint = _M0MPB4Iter4nextN6constrS192GcE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS191GcE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS201GRPC16string10StringViewE;
    }
    return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
  }
  function _M0MPB4Iter4IterGcE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS207GcE;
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
  function _M0MPC16string6String11from__array(chars) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(chars.end - chars.start | 0, 4) | 0);
    const _bind = chars.end - chars.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const c = chars.buf[chars.start + _ | 0];
        _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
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
        return _M0MPC16string10StringView4findN6constrS364;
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
  function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
    return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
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
  function _M0MPC15array5Array8capacityGcE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser7catalog4PartE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser7catalog4PartE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser7catalog4PartE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGcE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGcE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser7catalog4PartE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser7catalog4PartE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser7catalog4PartE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGcE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser7catalog4PartE(self, self.len + 1 | 0);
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
  function _M0MPC16string10StringView4trim(self, chars$46$opt) {
    let chars;
    if (chars$46$opt === undefined) {
      chars = _M0MPC16string10StringView4trimN6recordS568;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string10StringView12trim_2einner(self, chars);
  }
  function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
    return new _M0TPB4IterGRPC16string10StringViewE(() => {
      const _bind = _M0MPB4Iter4nextGcE(self);
      if (_bind === -1) {
        return undefined;
      } else {
        const _Some = _bind;
        const _x = _Some;
        return f(_x);
      }
    }, self.size_hint);
  }
  function _M0IPC14char4CharPB4Show10to__string(self) {
    return String.fromCodePoint(self);
  }
  function _M0MPC16string10StringView5split(self, sep) {
    const sep_len = sep.end - sep.start | 0;
    if (sep_len === 0) {
      return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
        const _bind = _M0IPC14char4CharPB4Show10to__string(c);
        return new _M0TPC16string10StringView(_bind, 0, _bind.length);
      });
    }
    const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
    return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
      const _bind = remaining.val;
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _view = _Some;
        const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
        if (_bind$2 === undefined) {
          remaining.val = undefined;
          return _view;
        } else {
          const _Some$2 = _bind$2;
          const _end = _Some$2;
          remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
          return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
        }
      }
    }, undefined);
  }
  function _M0MPC16string6String5split(self, sep) {
    return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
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
  function _M0MPC16string6String9to__array(self) {
    const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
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
        _M0MPC15array5Array4pushGcE(chars, _decoded_char);
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return chars;
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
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
  function _M0FPB8new__mapGssE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
  function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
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
  function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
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
  function _M0MPB3Map10push__awayGssE(self, idx, entry) {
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
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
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
  function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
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
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGssE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGssE(self) {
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
        _M0MPB3Map20rehash__place__entryGssE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
            _M0MPB3Map4growGssE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGssE(self, key, value) {
    _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGssE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGssE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGssE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3getGssE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
        if (_entry.hash === hash && _entry.key === key) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(self, key, value) {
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGWRP319moonbit_2dcommunity7rabbita2js5ValueEuRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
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
  function _M0FP36vectie18moongate_2dbrowser7catalog6letter(c) {
    return 97 <= c && c <= 122 || 65 <= c && c <= 90;
  }
  function _M0FP36vectie18moongate_2dbrowser7catalog5parts(text) {
    const chars = _M0MPC16string6String9to__array(text);
    const out = new _M0TPB5ArrayGRP36vectie18moongate_2dbrowser7catalog4PartE([], 0);
    let start = 0;
    let i = 0;
    while (true) {
      if ((i + 2 | 0) < chars.len) {
        let _tmp;
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] !== 123) {
          _tmp = true;
        } else {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = !_M0FP36vectie18moongate_2dbrowser7catalog6letter(chars.buf[_bind$2]);
        }
        if (_tmp) {
          i = i + 1 | 0;
          continue;
        }
        let end = i + 2 | 0;
        while (true) {
          let _tmp$2;
          if (end < chars.len) {
            let _tmp$3;
            const _bind$2 = end;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (_M0FP36vectie18moongate_2dbrowser7catalog6letter(chars.buf[_bind$2])) {
              _tmp$3 = true;
            } else {
              let _tmp$4;
              const _bind$3 = end;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              const _p = chars.buf[_bind$3];
              if (48 <= _p && _p <= 57) {
                _tmp$4 = true;
              } else {
                const _bind$4 = end;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                _tmp$4 = chars.buf[_bind$4] === 95;
              }
              _tmp$3 = _tmp$4;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            end = end + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$2;
        if (end < chars.len) {
          const _bind$2 = end;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 125;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          if (i > start) {
            const _bind$2 = start;
            const _bind$3 = i;
            const _bind$4 = chars.len;
            const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
            const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
            _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(out, new _M0DTP36vectie18moongate_2dbrowser7catalog4Part4Text(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5))));
          }
          const _bind$2 = i + 1 | 0;
          const _bind$3 = end;
          const _bind$4 = chars.len;
          const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
          const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
          _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(out, new _M0DTP36vectie18moongate_2dbrowser7catalog4Part5Field(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5))));
          start = end + 1 | 0;
          i = start;
        } else {
          i = end;
        }
        continue;
      } else {
        break;
      }
    }
    if (start < chars.len) {
      const _bind = start;
      const _bind$2 = chars.len;
      const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
      _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(out, new _M0DTP36vectie18moongate_2dbrowser7catalog4Part4Text(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(chars.buf, _bind$3, _bind$2))));
    }
    return out;
  }
  function _M0FP36vectie18moongate_2dbrowser7catalog6render(template, get) {
    const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind = template.len;
    const _bind$2 = template.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const part = _bind$2[_];
        if (part.$tag === 0) {
          const _Text = part;
          const _s = _Text._0;
          output.val = `${output.val}${_s}`;
        } else {
          const _Field = part;
          const _key = _Field._0;
          const _p = _M0MPC16option6Option10unwrap__orGsE(get(_key), `{${_key}}`);
          output.val = `${output.val}${_p}`;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return output.val;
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
  function _M0FP36vectie18moongate_2dbrowser3dom4attr(element, name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(element, "getAttribute", [name]));
  }
  function _M0FP36vectie18moongate_2dbrowser3dom9set__attr(element, name, value) {
    const _p = _M0FP36vectie18moongate_2dbrowser3dom4attr(element, name);
    if (!(_p === value)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(element, "setAttribute", [name, value]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n17compile__template(parts, target) {
    const names = new _M0TPB5ArrayGsE([], 0);
    const pattern = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(pattern, 94);
    const _bind = parts.len;
    const _bind$2 = parts.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const part = _bind$2[_];
        if (part.$tag === 0) {
          const _Text = part;
          const _s = _Text._0;
          const _bind$3 = _s.length;
          let _tmp$2 = 0;
          while (true) {
            const _string_index = _tmp$2;
            if (_string_index < _bind$3) {
              let _decoded_next_string_index;
              let _decoded_char;
              _L: {
                const _bind$4 = _s.charCodeAt(_string_index);
                if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
                  const _bind$5 = _s.charCodeAt(_string_index + 1 | 0);
                  if (_bind$5 >= 56320 && _bind$5 <= 57343) {
                    const _tmp$3 = _string_index + 2 | 0;
                    const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
                    _decoded_next_string_index = _tmp$3;
                    _decoded_char = _p;
                    break _L;
                  } else {
                    const _tmp$3 = _string_index + 1 | 0;
                    const _p = _bind$4;
                    _decoded_next_string_index = _tmp$3;
                    _decoded_char = _p;
                    break _L;
                  }
                } else {
                  const _tmp$3 = _string_index + 1 | 0;
                  const _p = _bind$4;
                  _decoded_next_string_index = _tmp$3;
                  _decoded_char = _p;
                  break _L;
                }
              }
              _L$2: {
                _L$3: {
                  switch (_decoded_char) {
                    case 46: {
                      break _L$3;
                    }
                    case 42: {
                      break _L$3;
                    }
                    case 43: {
                      break _L$3;
                    }
                    case 63: {
                      break _L$3;
                    }
                    case 94: {
                      break _L$3;
                    }
                    case 36: {
                      break _L$3;
                    }
                    case 123: {
                      break _L$3;
                    }
                    case 125: {
                      break _L$3;
                    }
                    case 40: {
                      break _L$3;
                    }
                    case 41: {
                      break _L$3;
                    }
                    case 124: {
                      break _L$3;
                    }
                    case 91: {
                      break _L$3;
                    }
                    case 93: {
                      break _L$3;
                    }
                    case 92: {
                      break _L$3;
                    }
                  }
                  break _L$2;
                }
                _M0IPB13StringBuilderPB6Logger11write__char(pattern, 92);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(pattern, _decoded_char);
              _tmp$2 = _decoded_next_string_index;
              continue;
            } else {
              break;
            }
          }
        } else {
          const _Field = part;
          const _name = _Field._0;
          _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(names, _name);
          if (_name === "count") {
            const _p = "([0-9]+)";
            pattern.val = `${pattern.val}${_p}`;
          } else {
            const _p = "(.+?)";
            pattern.val = `${pattern.val}${_p}`;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(pattern, 36);
    const regex = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGWRP319moonbit_2dcommunity7rabbita2js5ValueEuRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), [pattern.val]);
    return new _M0TP36vectie18moongate_2dbrowser4i18n8Template(regex, names, _M0FP36vectie18moongate_2dbrowser7catalog5parts(target));
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n8messages(catalogs) {
    const labels = _M0FP36vectie18moongate_2dbrowser3dom4prop(catalogs, "labels");
    const templates = new _M0TPB5ArrayGRP36vectie18moongate_2dbrowser4i18n8TemplateE([], 0);
    const _bind = [];
    const translations = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [labels]), (k) => {
      const source = _M0FP36vectie18moongate_2dbrowser3dom4text(k);
      _M0MPB3Map3setGssE(translations, source, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(labels, source)));
    });
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(catalogs, "templates"), (item) => {
      const source = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "source"));
      _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser7catalog4PartE(templates, _M0FP36vectie18moongate_2dbrowser4i18n17compile__template(_M0FP36vectie18moongate_2dbrowser7catalog5parts(source), _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "target"))));
    });
    return new _M0TP36vectie18moongate_2dbrowser4i18n8Messages(catalogs, translations, templates);
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages7message(self, locale, key, params) {
    const localized = _M0FP36vectie18moongate_2dbrowser3dom4prop(self.catalogs, locale);
    const en = _M0FP36vectie18moongate_2dbrowser3dom4prop(self.catalogs, "en-US");
    const s = _M0FP36vectie18moongate_2dbrowser3dom3own(localized, key) ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(localized, key)) : _M0FP36vectie18moongate_2dbrowser3dom3own(en, key) ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(en, key)) : key;
    if (!_M0MPC16string6String8contains(s, _M0MP36vectie18moongate_2dbrowser4i18n8Messages7messageN6recordS907)) {
      return s;
    }
    return _M0FP36vectie18moongate_2dbrowser7catalog6render(_M0FP36vectie18moongate_2dbrowser7catalog5parts(s), (name) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom3own(params, name)) {
        const value = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [_M0FP36vectie18moongate_2dbrowser3dom4prop(params, name)]);
        return value;
      } else {
        return undefined;
      }
    });
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages6lookup(self, core, templates) {
    const _bind = _M0MPB3Map3getGssE(self.translations, core);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _s = _Some;
      return _s;
    }
    if (templates) {
      const _bind$2 = self.templates;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const t = _bind$4[_];
          const result = _M0FP36vectie18moongate_2dbrowser3dom4call(t.regex, "exec", [core]);
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(result)) {
            const _bind$5 = [];
            const args = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
            const _bind$6 = t.names;
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$2 = 0;
            while (true) {
              const i = _tmp$2;
              if (i < _bind$7) {
                const name = _bind$8[i];
                _M0MPB3Map3setGssE(args, name, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, i + 1 | 0)));
                _tmp$2 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FP36vectie18moongate_2dbrowser7catalog6render(t.target, (name) => _M0MPB3Map3getGssE(args, name));
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return undefined;
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages9translate(self, value, templates) {
    const raw = value;
    const core = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(raw, "trim", []));
    _L: {
      const _p = "";
      if (!(core === _p)) {
        const _bind = _M0MP36vectie18moongate_2dbrowser4i18n8Messages6lookup(self, core, templates);
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _translated = _Some;
          const left = value.length - _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(raw, "trimStart", [])).length | 0;
          return `${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(value, 0, left))}${_translated}${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(value, left + core.length | 0, undefined))}`;
        }
      } else {
        break _L;
      }
    }
    return value;
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n10preference() {
    const params = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URLSearchParams"), [_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("location"), "search")]);
    const _p = "locale";
    const query = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(params, "get", [_p]));
    if (query === "system" || (query === "zh-Hans" || query === "en-US")) {
      return query;
    }
    const cookie = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "cookie"));
    const _it = _M0MPC16string6String5split(cookie, _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS950);
    while (true) {
      const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _part = _Some;
        const trimmed = _M0MPC16string10StringView4trim(_part, undefined);
        if (_M0MPC16string10StringView11has__prefix(trimmed, _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS951)) {
          const value = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView21clamped__view_2einner(trimmed, "moonsuite_interface_locale".length + 1 | 0, undefined));
          let decoded;
          let _try_err;
          _L: {
            _L$2: {
              const _bind$2 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("decodeURIComponent"), [value]), undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                decoded = _ok._0;
              } else {
                const _err = _bind$2;
                _try_err = _err._0;
                break _L$2;
              }
              break _L;
            }
            const _p$2 = "";
            decoded = _p$2;
          }
          const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(decoded);
          if (_p$2 === "system" || (_p$2 === "zh-Hans" || _p$2 === "en-US")) {
            return _M0FP36vectie18moongate_2dbrowser3dom4text(decoded);
          }
        }
        continue;
      }
    }
    const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "name"));
    if (_M0MPC16string6String11has__prefix(name, _M0FP36vectie18moongate_2dbrowser4i18n10preferenceN6recordS952)) {
      const v = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(name, "moonsuite-locale:".length, undefined));
      if (v === "system" || (v === "zh-Hans" || v === "en-US")) {
        return v;
      }
    }
    let stored;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
          const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
          const _p$2 = "moonsuite.interfaceLocale";
          return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "getItem", [_p$2]);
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
      const _p$2 = "";
      stored = _p$2;
    }
    const s = _M0FP36vectie18moongate_2dbrowser3dom4text(stored);
    return s === "system" || (s === "zh-Hans" || s === "en-US") ? s : "system";
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n5store(pref) {
    const value = pref === "system" || (pref === "zh-Hans" || pref === "en-US") ? pref : "system";
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "cookie", `moonsuite_interface_locale=${value}; Path=/; Max-Age=31536000; SameSite=Lax`);
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
          const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("localStorage");
          const _p = "moonsuite.interfaceLocale";
          return _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "setItem", [_p, value]);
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
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "name", `moonsuite-locale:${value}`);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("location"), "reload", []);
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n17install__selector(document, body, chinese) {
    const _p = "moonsuite-language";
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4call(document, "getElementById", [_p]))) {
      return undefined;
    }
    const _p$2 = "label";
    const label = _M0FP36vectie18moongate_2dbrowser3dom4call(document, "createElement", [_p$2]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(label, "id", "moonsuite-language");
    const title = chinese ? "界面语言" : "Interface language";
    _M0FP36vectie18moongate_2dbrowser3dom9set__attr(label, "aria-label", title);
    const _p$3 = "span";
    const caption = _M0FP36vectie18moongate_2dbrowser3dom4call(document, "createElement", [_p$3]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(caption, "textContent", title);
    _M0FP36vectie18moongate_2dbrowser3dom4call(label, "append", [caption]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0FP36vectie18moongate_2dbrowser3dom4prop(label, "style"), "cssText", "position:fixed;right:14px;bottom:14px;z-index:2147483647;padding:6px;border:1px solid rgba(148,163,184,.45);border-radius:10px;background:rgba(255,255,255,.94);box-shadow:0 8px 28px rgba(15,23,42,.16)");
    const _p$4 = "select";
    const select = _M0FP36vectie18moongate_2dbrowser3dom4call(document, "createElement", [_p$4]);
    _M0FP36vectie18moongate_2dbrowser3dom9set__attr(select, "aria-label", title);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0FP36vectie18moongate_2dbrowser3dom4prop(select, "style"), "cssText", "border:0;background:transparent;color:#0f172a;font:600 13px system-ui;cursor:pointer");
    let _bind_buf = [{ _0: "system", _1: _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN6systemS978 }, _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN5tupleS976, _M0FP36vectie18moongate_2dbrowser4i18n17install__selectorN5tupleS977];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const choice = _bind$2[_];
        const _p$5 = "option";
        const option = _M0FP36vectie18moongate_2dbrowser3dom4call(document, "createElement", [_p$5]);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(option, "value", choice._0);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(option, "textContent", choice._1);
        _M0FP36vectie18moongate_2dbrowser3dom4call(select, "append", [option]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(select, "value", _M0FP36vectie18moongate_2dbrowser4i18n10preference());
    _M0FP36vectie18moongate_2dbrowser3dom6listen(select, "change", () => {
      _M0FP36vectie18moongate_2dbrowser4i18n5store(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(select, "value")));
    });
    _M0FP36vectie18moongate_2dbrowser3dom4call(label, "append", [select]);
    const _p$5 = "interface-settings";
    const settings = _M0FP36vectie18moongate_2dbrowser3dom4call(document, "getElementById", [_p$5]);
    const root = _M0FP36vectie18moongate_2dbrowser3dom6absent(settings) ? body : settings;
    _M0FP36vectie18moongate_2dbrowser3dom4call(root, "append", [label]);
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n7resolve(pref, detected) {
    const _p = "system";
    if (!(pref === _p)) {
      return pref;
    }
    const tag = _M0MPC16string6String12replace__all(_M0MPC16string6String9to__lower(detected), _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS996, _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS997);
    return tag === "zh" || (_M0MPC16string6String11has__prefix(tag, _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS998) || (_M0MPC16string6String11has__prefix(tag, _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS999) || _M0MPC16string6String11has__prefix(tag, _M0FP36vectie18moongate_2dbrowser4i18n7resolveN6recordS1000))) ? "zh-Hans" : "en-US";
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n6locale() {
    const pref = _M0FP36vectie18moongate_2dbrowser4i18n10preference();
    const _p = "system";
    if (!(pref === _p)) {
      return pref;
    }
    const nav = _M0FP36vectie18moongate_2dbrowser3dom6global("navigator");
    const languages = _M0FP36vectie18moongate_2dbrowser3dom4prop(nav, "languages");
    const first = _M0FP36vectie18moongate_2dbrowser3dom6absent(languages) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(languages, 0));
    let _tmp;
    const _p$2 = "";
    if (!(first === _p$2)) {
      _tmp = first;
    } else {
      _tmp = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(nav, "language"));
    }
    return _M0FP36vectie18moongate_2dbrowser4i18n7resolve(pref, _tmp);
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n6within(element, selector) {
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4call(element, "closest", [selector]));
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n13for__matching(root, selector, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(root, "querySelectorAll", [selector]), (node) => {
      if (!_M0FP36vectie18moongate_2dbrowser4i18n6within(node, "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"]")) {
        f(node);
        return;
      } else {
        return;
      }
    });
    if (_M0FP36vectie18moongate_2dbrowser3dom4call(root, "matches", [selector])) {
      f(root);
      return;
    } else {
      return;
    }
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages5keyed(self, element, lang) {
    const raw = _M0FP36vectie18moongate_2dbrowser3dom4attr(element, "data-i18n-params");
    let params;
    if (raw === "") {
      params = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    } else {
      let _try_err;
      _L: {
        _L$2: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(raw);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            params = _ok._0;
          } else {
            const _err = _bind;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        params = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      }
    }
    const key = _M0FP36vectie18moongate_2dbrowser3dom4attr(element, "data-i18n");
    const _p = "";
    if (!(key === _p)) {
      const s = _M0MP36vectie18moongate_2dbrowser4i18n8Messages7message(self, lang, key, params);
      const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(element, "textContent"));
      if (!(_p$2 === s)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(element, "textContent", s);
      }
    }
    let _bind_buf = ["placeholder", "title", "aria-label"];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const name = _bind$2[_];
        const field = _M0FP36vectie18moongate_2dbrowser3dom4attr(element, `data-i18n-${name}`);
        const _p$2 = "";
        if (!(field === _p$2)) {
          _M0FP36vectie18moongate_2dbrowser3dom9set__attr(element, name, _M0MP36vectie18moongate_2dbrowser4i18n8Messages7message(self, lang, field, params));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(self, root) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(root) || _M0FP36vectie18moongate_2dbrowser4i18n6within(root, "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"]")) {
      return undefined;
    }
    const lang = _M0FP36vectie18moongate_2dbrowser4i18n6locale();
    _M0FP36vectie18moongate_2dbrowser4i18n13for__matching(root, "[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-aria-label]", (el) => {
      _M0MP36vectie18moongate_2dbrowser4i18n8Messages5keyed(self, el, lang);
    });
    const _p = "zh-Hans";
    if (!(lang === _p)) {
      return undefined;
    }
    const walker = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createTreeWalker", [root, 4]);
    let node = _M0FP36vectie18moongate_2dbrowser3dom4call(walker, "nextNode", []);
    while (true) {
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
        const parent = _M0FP36vectie18moongate_2dbrowser3dom4prop(node, "parentElement");
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(parent) && !_M0FP36vectie18moongate_2dbrowser4i18n6within(parent, "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"],[data-i18n],script,style,code,pre,textarea")) {
          const s = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "nodeValue"));
          const replacement = _M0MP36vectie18moongate_2dbrowser4i18n8Messages9translate(self, s, true);
          if (!(replacement === s)) {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(node, "nodeValue", replacement);
          }
        }
        node = _M0FP36vectie18moongate_2dbrowser3dom4call(walker, "nextNode", []);
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser4i18n13for__matching(root, "[placeholder],[title],[aria-label]", (el) => {
      let _bind_buf = ["placeholder", "title", "aria-label"];
      let _bind_len = 3;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const name = _bind$2[_];
          const s = _M0FP36vectie18moongate_2dbrowser3dom4attr(el, name);
          let _tmp$2;
          const _p$2 = "";
          if (!(s === _p$2)) {
            _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom4attr(el, `data-i18n-${name}`) === "";
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            _M0FP36vectie18moongate_2dbrowser3dom9set__attr(el, name, _M0MP36vectie18moongate_2dbrowser4i18n8Messages9translate(self, s, true));
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    });
  }
  function _M0MP36vectie18moongate_2dbrowser4i18n8Messages7observe(self, body) {
    const observer = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGWRP319moonbit_2dcommunity7rabbita2js5ValueEuRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("MutationObserver"), [(records) => {
      _M0FP36vectie18moongate_2dbrowser3dom4each(records, (record) => {
        const target = _M0FP36vectie18moongate_2dbrowser3dom4prop(record, "target");
        const _bind = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(record, "type"));
        switch (_bind) {
          case "childList": {
            _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(record, "addedNodes"), (node) => {
              const kind = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(node, "nodeType");
              if (kind === 1) {
                _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(self, node);
              }
              if (kind === 3) {
                _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(self, _M0FP36vectie18moongate_2dbrowser3dom4prop(node, "parentElement"));
                return;
              } else {
                return;
              }
            });
            return;
          }
          case "characterData": {
            _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(self, _M0FP36vectie18moongate_2dbrowser3dom4prop(target, "parentElement"));
            return;
          }
          case "attributes": {
            _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(self, target);
            return;
          }
          default: {
            return;
          }
        }
      });
    }]);
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    let _bind_buf = ["childList", "characterData", "attributes", "subtree"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const name = _bind$2[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(options, name, true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const attributes = ["placeholder", "title", "aria-label", "data-i18n", "data-i18n-params", "data-i18n-placeholder", "data-i18n-title", "data-i18n-aria-label"];
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(options, "attributeFilter", attributes);
    _M0FP36vectie18moongate_2dbrowser3dom4call(observer, "observe", [body, options]);
  }
  function _M0FP36vectie18moongate_2dbrowser4i18n4boot(messages) {
    const document = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const body = _M0FP36vectie18moongate_2dbrowser3dom4prop(document, "body");
    const html = _M0FP36vectie18moongate_2dbrowser3dom4prop(document, "documentElement");
    const lang = _M0FP36vectie18moongate_2dbrowser4i18n6locale();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "name", `moonsuite-locale:${_M0FP36vectie18moongate_2dbrowser4i18n10preference()}`);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(html, "lang", lang);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(html, "dir", "ltr");
    _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(messages, body);
    _M0FP36vectie18moongate_2dbrowser4i18n17install__selector(document, body, lang === "zh-Hans");
    _M0MP36vectie18moongate_2dbrowser4i18n8Messages7observe(messages, body);
  }
  (() => {
    let data;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string("{\"en-US\":{\"requests.page\":\"Showing {start}–{end} of {total} retained requests · Page {page}\",\"common.refresh\":\"Refresh\",\"common.save\":\"Save\",\"common.cancel\":\"Cancel\",\"common.open\":\"Open\",\"common.close\":\"Close\",\"common.search\":\"Search\",\"common.settings\":\"Settings\",\"common.loading\":\"Loading\",\"common.ready\":\"Ready\",\"common.start\":\"Start\",\"common.stop\":\"Stop\",\"common.status\":\"Status\",\"common.error\":\"Error\",\"common.apply\":\"Apply\",\"common.action\":\"Action\",\"common.name\":\"Name\",\"common.default\":\"Default\",\"common.enabled\":\"Enabled\",\"common.notes\":\"Notes\",\"stat.gateway\":\"Gateway\",\"stat.proxy\":\"Proxy\",\"stat.requests\":\"Requests\",\"stat.spend\":\"Spend\",\"stat.models\":\"Models\",\"stat.providers\":\"Providers\",\"stat.usage\":\"Usage\",\"stat.start_proxy\":\"Start Proxy\",\"stat.stop_proxy\":\"Stop Proxy\",\"stat.local_gateway\":\"Local gateway\",\"stat.operator_console\":\"Operator Console\",\"stat.waiting_data\":\"Waiting for data\",\"stat.refresh_failed\":\"Data refresh failed\",\"stat.headline\":\"Proxy, providers, and spend in one place.\",\"stat.overview\":\"Overview\",\"stat.frameworks\":\"Frameworks\",\"stat.setup\":\"Setup\",\"stat.suite\":\"Suite\",\"stat.resilience\":\"Resilience\",\"stat.explorer\":\"Explorer\",\"stat.metrics\":\"Metrics\",\"stat.readiness\":\"Readiness\",\"stat.gateway_checklist\":\"Standalone gateway checklist\",\"stat.workflow\":\"Workflow\",\"stat.operator_actions\":\"Operator Actions\",\"stat.sync_providers\":\"Sync Providers\",\"stat.sync_live\":\"Sync Live\",\"stat.check_setup\":\"Check Setup\",\"stat.check_streams\":\"Check Streams\",\"stat.write_suite_status\":\"Write Suite Status\",\"stat.connect\":\"Connect\",\"stat.client_endpoints\":\"Client Endpoints\",\"stat.copy_urls\":\"Copy full URLs\",\"stat.copy\":\"Copy\",\"stat.loading_status\":\"Loading status\",\"stat.loading_proxy\":\"Loading proxy\",\"stat.across_apps\":\"Across all apps\",\"stat.estimated_total\":\"Estimated total\",\"stat.provider_control\":\"Provider Control\",\"stat.framework\":\"Framework\",\"stat.mode\":\"Mode\",\"stat.current\":\"Current\",\"stat.provider_editor\":\"Provider Editor\",\"stat.new_provider\":\"New Provider\",\"stat.provider_id\":\"Provider ID\",\"stat.provider_type\":\"Provider Type\",\"stat.base_url\":\"Base URL\",\"stat.api_format\":\"API Format\",\"stat.api_key\":\"API Key\",\"stat.default_model\":\"Default Model\",\"stat.sonnet_model\":\"Sonnet Model\",\"stat.haiku_model\":\"Haiku Model\",\"stat.opus_model\":\"Opus Model\",\"stat.full_url\":\"Full URL\",\"stat.fast_mode\":\"Codex Fast Mode\",\"stat.save_provider\":\"Save Provider\",\"stat.delete_provider\":\"Delete Provider\",\"stat.test_provider\":\"Test Provider\",\"stat.integration_status\":\"Integration Status\",\"stat.refresh_setup\":\"Refresh Setup\",\"stat.import_mcp_apps\":\"Import MCP Apps\",\"stat.auth\":\"Auth\",\"stat.runtime\":\"Runtime\",\"stat.import_desktop\":\"Import Claude Desktop\",\"stat.mcp_plugin\":\"MCP and Plugin\",\"stat.config\":\"Config\",\"stat.proxy_takeover\":\"Proxy Takeover\",\"stat.suite_integration\":\"Moon Suite Integration\",\"stat.refresh_suite\":\"Refresh Suite\",\"stat.write_status\":\"Write Status\",\"stat.write_moonclaw\":\"Write MoonClaw\",\"stat.apps\":\"Apps\",\"stat.capabilities\":\"Capabilities\",\"stat.status_file\":\"Status File\",\"stat.app\":\"App\",\"stat.role\":\"Role\",\"stat.key_route\":\"Key Route\",\"stat.routing\":\"Routing\",\"stat.resilience_control\":\"Resilience Control\",\"stat.auto_failover\":\"Auto Failover\",\"stat.circuit\":\"Circuit\",\"stat.queue\":\"Queue\",\"stat.limits\":\"Limits\",\"stat.circuit_breaker\":\"Circuit Breaker\",\"stat.failure_threshold\":\"Failure Threshold\",\"stat.success_threshold\":\"Success Threshold\",\"stat.timeout_seconds\":\"Timeout Seconds\",\"stat.error_rate\":\"Error Rate\",\"stat.min_requests\":\"Min Requests\",\"stat.save_circuit\":\"Save Circuit\",\"stat.reset_selected\":\"Reset Selected\",\"stat.stream_check\":\"Stream Check\",\"stat.max_retries\":\"Max Retries\",\"stat.degraded_ms\":\"Degraded MS\",\"stat.prompt\":\"Prompt\",\"stat.save_stream\":\"Save Stream\",\"stat.check_app\":\"Check App\",\"stat.failover_queue\":\"Failover Queue\",\"stat.toggle_auto\":\"Toggle Auto\",\"stat.available_providers\":\"Available Providers\",\"stat.add_selected\":\"Add Selected\",\"stat.provider_health\":\"Provider Health\",\"stat.last_error\":\"Last Error\",\"stat.by_app\":\"By App\",\"stat.top_models\":\"Top Models\",\"stat.statistics\":\"Statistics\",\"stat.usage_explorer\":\"Usage Explorer\",\"stat.hours_24\":\"24 hours\",\"stat.days_7\":\"7 days\",\"stat.days_30\":\"30 days\",\"stat.all_time\":\"All time\",\"stat.cost\":\"Cost\",\"stat.tokens\":\"Tokens\",\"stat.cache_hit\":\"Cache Hit\",\"stat.provider_usage\":\"Provider Usage\",\"stat.model_usage\":\"Model Usage\",\"stat.recent\":\"Recent\",\"stat.request_log\":\"Request Log\",\"stat.request\":\"Request\",\"stat.request_detail\":\"Request Detail\",\"stat.no_selection\":\"No selection\",\"stat.unavailable\":\"Unavailable\",\"stat.running\":\"Running\",\"stat.needs_start\":\"Needs start\",\"stat.configured\":\"Configured\",\"stat.add_provider\":\"Add provider\",\"stat.tracking\":\"Tracking\",\"stat.no_traffic\":\"No traffic yet\",\"stat.recent_activity\":\"Recent activity\",\"stat.no_requests\":\"No requests yet\",\"stat.request_log_lower\":\"Request log\",\"stat.bring_online\":\"Bring local routing online\",\"stat.import_live\":\"Import current live configuration\",\"stat.validate_setup\":\"Validate auth, tools, MCP, and config\",\"stat.probe_providers\":\"Probe selected framework providers\",\"stat.publish_discovery\":\"Publish Moon suite discovery state\",\"stat.retry\":\"Retry\",\"stat.new_provider_lower\":\"New provider\",\"stat.available\":\"Available\",\"stat.portable_mode\":\"Portable Mode\",\"stat.proxy_running\":\"Proxy Running\",\"stat.tool_versions\":\"Tool Versions\",\"stat.gateway_token\":\"Gateway Token\",\"stat.mcp_servers\":\"MCP Servers\",\"stat.claude_plugin\":\"Claude Plugin\",\"stat.plugin_applied\":\"Plugin Applied\",\"stat.unknown\":\"Unknown\",\"stat.open_config\":\"Open Config\",\"stat.no_suite_contract\":\"No suite app contract data.\",\"stat.no_integrations\":\"No suite integrations\",\"stat.no_integration_metadata\":\"Manifest did not publish integration metadata.\",\"stat.no_providers\":\"No providers\",\"stat.codex_model\":\"Codex Model\",\"stat.claude_model\":\"Claude Model\",\"stat.gemini_model\":\"Gemini Model\",\"stat.empty_failover\":\"Failover queue is empty\",\"stat.no_provider_action\":\"No provider action available.\",\"stat.no_available_providers\":\"No available providers\",\"stat.no_stream_results\":\"No stream-check results\",\"stat.run_check_app\":\"Run Check App to probe configured providers.\",\"stat.providers_zero\":\"0 providers\",\"stat.provider\":\"Provider\",\"stat.model\":\"Model\",\"stat.no_health\":\"No provider health data yet.\",\"stat.no_data\":\"No data yet\",\"stat.populate_panel\":\"Use MoonGate through the proxy to populate this panel.\",\"stat.updated\":\"Updated{suffix} {time}\",\"stat.framework_warnings\":\"{count} framework warnings\",\"stat.openai_clients\":\"OpenAI-compatible clients\",\"stat.codex_clients\":\"Codex-style responses clients\",\"stat.claude_clients\":\"Claude-compatible clients\",\"stat.desktop_route\":\"Desktop gateway route\",\"stat.openclaw_route\":\"OpenClaw chat route\",\"stat.prometheus_scrape\":\"Prometheus scrape\",\"stat.openai_base\":\"Base URL for OpenAI-compatible clients\",\"stat.claude_base\":\"Base URL for Claude-compatible clients\",\"stat.openclaw_base\":\"Base URL for OpenClaw clients\",\"stat.prometheus_target\":\"Prometheus scrape target\",\"plain.local_router\":\"Local AI router\",\"plain.start\":\"Start\",\"plain.configure\":\"Configure\",\"plain.review\":\"Review\",\"plain.guide\":\"Guide\",\"plain.ai_routing\":\"AI routing\",\"plain.settings_access\":\"Settings access\",\"plain.this_mac\":\"This Mac only\",\"plain.start_routing\":\"Start Routing\",\"plain.stop_routing\":\"Stop Routing\",\"plain.view_usage\":\"View Usage\",\"plain.supported_apps\":\"Supported apps\",\"plain.local_port\":\"Local port\",\"plain.ready_use\":\"Ready to use\",\"plain.monitoring\":\"Monitoring data (advanced)\",\"plain.connect_app\":\"Connect an AI app\",\"plain.api_addresses\":\"API addresses\",\"plain.command_setup\":\"Command-line setup\",\"plain.app_readiness\":\"App readiness\",\"plain.check_again\":\"Check Again\",\"plain.detect_extensions\":\"Detect App Extensions\",\"plain.signed_accounts\":\"Signed-in accounts\",\"plain.installed_apps\":\"MoonGate & installed apps\",\"plain.app_extensions\":\"AI app extensions\",\"plain.settings_found\":\"Settings found\",\"plain.routed_moongate\":\"Routed through MoonGate\",\"plain.ai_app\":\"AI app\",\"plain.provider_choice\":\"Provider choice\",\"plain.save_routes\":\"Save Current Routes\",\"plain.provider_mode\":\"Provider mode\",\"plain.in_use\":\"In use\",\"plain.actions\":\"Actions\",\"plain.one_active\":\"One active\",\"plain.multiple_active\":\"Multiple active\",\"plain.import_existing\":\"Import Existing Setup\",\"plain.use_selected\":\"Use Selected\",\"plain.active_route\":\"Active route\",\"plain.provider_id_internal\":\"Provider ID (internal name)\",\"plain.provider_type_advanced\":\"Provider type (advanced)\",\"plain.api_protocol\":\"API protocol\",\"plain.connected_moon_apps\":\"Connected Moon apps\",\"plain.connection\":\"Connection\",\"plain.connected_apps\":\"Connected apps\",\"plain.shared_features\":\"Shared features\",\"plain.purpose\":\"Purpose\",\"plain.connection_check\":\"Connection check\",\"plain.advanced_suite\":\"Advanced suite files\",\"plain.backup_failure\":\"Backup & failure handling\",\"plain.show_advanced\":\"Show advanced failure controls\",\"plain.automatic_backup\":\"Automatic backup\",\"plain.backup_count\":\"Backup count\",\"plain.provider_limits\":\"Provider limits\",\"plain.backup_order\":\"Backup order\",\"plain.available_backups\":\"Available backups\",\"plain.pause_provider\":\"Pause a failing provider\",\"plain.streaming_test\":\"Streaming connection test\",\"plain.run_connection_test\":\"Run Connection Test\",\"plain.reused_input\":\"Reused input\",\"plain.ai_requests\":\"AI requests\",\"plain.copy_json_url\":\"Copy Developer JSON URL\",\"plain.open_settings_folder\":\"Open Settings Folder\",\"plain.detected_cli_apps\":\"Detected command-line apps\",\"plain.mcp_connections\":\"MCP connections\",\"plain.claude_extension\":\"Claude extension\",\"plain.extension_active\":\"Extension active\",\"plain.moon_plain\":\"MoonGate in plain language\",\"plain.pages_help\":\"What each page is for\",\"plain.phrase_guide\":\"Phrase guide\"},\"zh-Hans\":{\"requests.page\":\"第 {page} 页 · {start}–{end} / {total} 条请求\",\"common.refresh\":\"刷新\",\"common.save\":\"保存\",\"common.cancel\":\"取消\",\"common.open\":\"打开\",\"common.close\":\"关闭\",\"common.search\":\"搜索\",\"common.settings\":\"设置\",\"common.loading\":\"正在加载\",\"common.ready\":\"就绪\",\"common.start\":\"启动\",\"common.stop\":\"停止\",\"common.status\":\"状态\",\"common.error\":\"错误\",\"common.apply\":\"应用\",\"common.action\":\"操作\",\"common.name\":\"名称\",\"common.default\":\"默认\",\"common.enabled\":\"已启用\",\"common.notes\":\"备注\",\"stat.gateway\":\"网关\",\"stat.proxy\":\"代理\",\"stat.requests\":\"请求\",\"stat.spend\":\"支出\",\"stat.models\":\"模型\",\"stat.providers\":\"账户\",\"stat.usage\":\"用量\",\"stat.start_proxy\":\"启动代理\",\"stat.stop_proxy\":\"停止代理\",\"stat.local_gateway\":\"本地网关\",\"stat.operator_console\":\"操作员控制台\",\"stat.waiting_data\":\"正在等待数据\",\"stat.refresh_failed\":\"数据刷新失败\",\"stat.headline\":\"集中管理代理、账户与支出。\",\"stat.overview\":\"概览\",\"stat.frameworks\":\"框架\",\"stat.setup\":\"设置\",\"stat.suite\":\"套件\",\"stat.resilience\":\"容错\",\"stat.explorer\":\"分析\",\"stat.metrics\":\"指标\",\"stat.readiness\":\"就绪状态\",\"stat.gateway_checklist\":\"独立网关检查清单\",\"stat.workflow\":\"工作流\",\"stat.operator_actions\":\"操作员操作\",\"stat.sync_providers\":\"同步账户\",\"stat.sync_live\":\"同步实时配置\",\"stat.check_setup\":\"检查设置\",\"stat.check_streams\":\"检查流式连接\",\"stat.write_suite_status\":\"写入套件状态\",\"stat.connect\":\"连接\",\"stat.client_endpoints\":\"客户端端点\",\"stat.copy_urls\":\"复制完整 URL\",\"stat.copy\":\"复制\",\"stat.loading_status\":\"正在加载状态\",\"stat.loading_proxy\":\"正在加载代理\",\"stat.across_apps\":\"所有应用合计\",\"stat.estimated_total\":\"估算总额\",\"stat.provider_control\":\"账户控制\",\"stat.framework\":\"框架\",\"stat.mode\":\"模式\",\"stat.current\":\"当前\",\"stat.provider_editor\":\"账户编辑器\",\"stat.new_provider\":\"新建账户\",\"stat.provider_id\":\"账户 ID\",\"stat.provider_type\":\"账户类型\",\"stat.base_url\":\"基础 URL\",\"stat.api_format\":\"API 格式\",\"stat.api_key\":\"API 密钥\",\"stat.default_model\":\"默认模型\",\"stat.sonnet_model\":\"Sonnet 模型\",\"stat.haiku_model\":\"Haiku 模型\",\"stat.opus_model\":\"Opus 模型\",\"stat.full_url\":\"完整 URL\",\"stat.fast_mode\":\"Codex 快速模式\",\"stat.save_provider\":\"保存账户\",\"stat.delete_provider\":\"删除账户\",\"stat.test_provider\":\"测试账户\",\"stat.integration_status\":\"集成状态\",\"stat.refresh_setup\":\"刷新设置\",\"stat.import_mcp_apps\":\"导入 MCP 应用\",\"stat.auth\":\"身份验证\",\"stat.runtime\":\"运行时\",\"stat.import_desktop\":\"导入 Claude Desktop\",\"stat.mcp_plugin\":\"MCP 与插件\",\"stat.config\":\"配置\",\"stat.proxy_takeover\":\"代理接管\",\"stat.suite_integration\":\"Moon Suite 集成\",\"stat.refresh_suite\":\"刷新套件\",\"stat.write_status\":\"写入状态\",\"stat.write_moonclaw\":\"写入 MoonClaw\",\"stat.apps\":\"应用\",\"stat.capabilities\":\"能力\",\"stat.status_file\":\"状态文件\",\"stat.app\":\"应用\",\"stat.role\":\"角色\",\"stat.key_route\":\"关键路由\",\"stat.routing\":\"路由\",\"stat.resilience_control\":\"容错控制\",\"stat.auto_failover\":\"自动故障转移\",\"stat.circuit\":\"熔断器\",\"stat.queue\":\"队列\",\"stat.limits\":\"限额\",\"stat.circuit_breaker\":\"熔断器\",\"stat.failure_threshold\":\"失败阈值\",\"stat.success_threshold\":\"成功阈值\",\"stat.timeout_seconds\":\"超时秒数\",\"stat.error_rate\":\"错误率\",\"stat.min_requests\":\"最少请求数\",\"stat.save_circuit\":\"保存熔断设置\",\"stat.reset_selected\":\"重置所选项\",\"stat.stream_check\":\"流式连接检查\",\"stat.max_retries\":\"最大重试次数\",\"stat.degraded_ms\":\"降级阈值（毫秒）\",\"stat.prompt\":\"提示词\",\"stat.save_stream\":\"保存流式设置\",\"stat.check_app\":\"检查应用\",\"stat.failover_queue\":\"故障转移队列\",\"stat.toggle_auto\":\"切换自动模式\",\"stat.available_providers\":\"可用账户\",\"stat.add_selected\":\"添加所选项\",\"stat.provider_health\":\"账户健康状态\",\"stat.last_error\":\"最近错误\",\"stat.by_app\":\"按应用\",\"stat.top_models\":\"常用模型\",\"stat.statistics\":\"统计\",\"stat.usage_explorer\":\"用量分析\",\"stat.hours_24\":\"24 小时\",\"stat.days_7\":\"7 天\",\"stat.days_30\":\"30 天\",\"stat.all_time\":\"全部时间\",\"stat.cost\":\"费用\",\"stat.tokens\":\"令牌\",\"stat.cache_hit\":\"缓存命中\",\"stat.provider_usage\":\"账户用量\",\"stat.model_usage\":\"模型用量\",\"stat.recent\":\"最近\",\"stat.request_log\":\"请求日志\",\"stat.request\":\"请求\",\"stat.request_detail\":\"请求详情\",\"stat.no_selection\":\"未选择\",\"stat.unavailable\":\"不可用\",\"stat.running\":\"运行中\",\"stat.needs_start\":\"需要启动\",\"stat.configured\":\"已配置\",\"stat.add_provider\":\"添加账户\",\"stat.tracking\":\"跟踪中\",\"stat.no_traffic\":\"暂无流量\",\"stat.recent_activity\":\"近期有活动\",\"stat.no_requests\":\"暂无请求\",\"stat.request_log_lower\":\"请求日志\",\"stat.bring_online\":\"启动本地路由\",\"stat.import_live\":\"导入当前实时配置\",\"stat.validate_setup\":\"验证身份、工具、MCP 和配置\",\"stat.probe_providers\":\"探测所选框架的账户\",\"stat.publish_discovery\":\"发布 Moon 套件发现状态\",\"stat.retry\":\"重试\",\"stat.new_provider_lower\":\"新建账户\",\"stat.available\":\"可用\",\"stat.portable_mode\":\"便携模式\",\"stat.proxy_running\":\"代理运行状态\",\"stat.tool_versions\":\"工具版本\",\"stat.gateway_token\":\"网关令牌\",\"stat.mcp_servers\":\"MCP 服务器\",\"stat.claude_plugin\":\"Claude 插件\",\"stat.plugin_applied\":\"插件已应用\",\"stat.unknown\":\"未知\",\"stat.open_config\":\"打开配置\",\"stat.no_suite_contract\":\"暂无套件应用契约数据。\",\"stat.no_integrations\":\"暂无套件集成\",\"stat.no_integration_metadata\":\"清单未发布集成元数据。\",\"stat.no_providers\":\"暂无账户\",\"stat.codex_model\":\"Codex 模型\",\"stat.claude_model\":\"Claude 模型\",\"stat.gemini_model\":\"Gemini 模型\",\"stat.empty_failover\":\"故障转移队列为空\",\"stat.no_provider_action\":\"没有可用的账户操作。\",\"stat.no_available_providers\":\"没有可用账户\",\"stat.no_stream_results\":\"暂无流式检查结果\",\"stat.run_check_app\":\"运行“检查应用”以探测已配置的账户。\",\"stat.providers_zero\":\"0 个账户\",\"stat.provider\":\"账户\",\"stat.model\":\"模型\",\"stat.no_health\":\"暂无账户健康数据。\",\"stat.no_data\":\"暂无数据\",\"stat.populate_panel\":\"通过代理使用 MoonGate 后，此面板会显示数据。\",\"stat.updated\":\"更新于{suffix} {time}\",\"stat.framework_warnings\":\"{count} 个框架警告\",\"stat.openai_clients\":\"兼容 OpenAI 的客户端\",\"stat.codex_clients\":\"Codex 风格响应客户端\",\"stat.claude_clients\":\"兼容 Claude 的客户端\",\"stat.desktop_route\":\"桌面网关路由\",\"stat.openclaw_route\":\"OpenClaw 对话路由\",\"stat.prometheus_scrape\":\"Prometheus 抓取\",\"stat.openai_base\":\"兼容 OpenAI 客户端的基础 URL\",\"stat.claude_base\":\"兼容 Claude 客户端的基础 URL\",\"stat.openclaw_base\":\"OpenClaw 客户端的基础 URL\",\"stat.prometheus_target\":\"Prometheus 抓取目标\",\"plain.local_router\":\"本地 AI 路由器\",\"plain.start\":\"开始\",\"plain.configure\":\"配置\",\"plain.review\":\"查看\",\"plain.guide\":\"指南\",\"plain.ai_routing\":\"AI 路由\",\"plain.settings_access\":\"设置访问\",\"plain.this_mac\":\"仅限此 Mac\",\"plain.start_routing\":\"启动路由\",\"plain.stop_routing\":\"停止路由\",\"plain.view_usage\":\"查看用量\",\"plain.supported_apps\":\"支持的应用\",\"plain.local_port\":\"本地端口\",\"plain.ready_use\":\"使用就绪\",\"plain.monitoring\":\"监控数据（高级）\",\"plain.connect_app\":\"连接 AI 应用\",\"plain.api_addresses\":\"API 地址\",\"plain.command_setup\":\"命令行设置\",\"plain.app_readiness\":\"应用就绪状态\",\"plain.check_again\":\"重新检查\",\"plain.detect_extensions\":\"检测应用扩展\",\"plain.signed_accounts\":\"已登录账户\",\"plain.installed_apps\":\"MoonGate 与已安装应用\",\"plain.app_extensions\":\"AI 应用扩展\",\"plain.settings_found\":\"已找到设置\",\"plain.routed_moongate\":\"通过 MoonGate 路由\",\"plain.ai_app\":\"AI 应用\",\"plain.provider_choice\":\"账户选择\",\"plain.save_routes\":\"保存当前路由\",\"plain.provider_mode\":\"账户模式\",\"plain.in_use\":\"正在使用\",\"plain.actions\":\"操作\",\"plain.one_active\":\"一个生效\",\"plain.multiple_active\":\"多个生效\",\"plain.import_existing\":\"导入现有设置\",\"plain.use_selected\":\"使用所选项\",\"plain.active_route\":\"当前路由\",\"plain.provider_id_internal\":\"账户 ID（内部名称）\",\"plain.provider_type_advanced\":\"账户类型（高级）\",\"plain.api_protocol\":\"API 协议\",\"plain.connected_moon_apps\":\"已连接的 Moon 应用\",\"plain.connection\":\"连接\",\"plain.connected_apps\":\"已连接应用\",\"plain.shared_features\":\"共享功能\",\"plain.purpose\":\"用途\",\"plain.connection_check\":\"连接检查\",\"plain.advanced_suite\":\"高级套件文件\",\"plain.backup_failure\":\"备用与故障处理\",\"plain.show_advanced\":\"显示高级故障控制\",\"plain.automatic_backup\":\"自动备用\",\"plain.backup_count\":\"备用数量\",\"plain.provider_limits\":\"账户限制\",\"plain.backup_order\":\"备用顺序\",\"plain.available_backups\":\"可用备用账户\",\"plain.pause_provider\":\"暂停故障账户\",\"plain.streaming_test\":\"流式连接测试\",\"plain.run_connection_test\":\"运行连接测试\",\"plain.reused_input\":\"复用输入\",\"plain.ai_requests\":\"AI 请求\",\"plain.copy_json_url\":\"复制开发者 JSON 地址\",\"plain.open_settings_folder\":\"打开设置文件夹\",\"plain.detected_cli_apps\":\"检测到的命令行应用\",\"plain.mcp_connections\":\"MCP 连接\",\"plain.claude_extension\":\"Claude 扩展\",\"plain.extension_active\":\"扩展已启用\",\"plain.moon_plain\":\"用简单语言了解 MoonGate\",\"plain.pages_help\":\"每个页面的用途\",\"plain.phrase_guide\":\"术语指南\"},\"labels\":{\"None\":\"无\",\"Priority default\":\"默认优先级\",\"No shadow policy\":\"暂无模拟策略\",\"Sample conversation\":\"示例对话\",\"Opening transcript…\":\"正在打开对话记录…\",\"No transcript open.\":\"未打开对话记录。\",\"Filter accounts\":\"筛选账户\",\"Account, model or app\":\"账户、模型或应用\",\"No matching accounts\":\"没有匹配的账户\",\"No requests for this app and period.\":\"此应用在所选时间内没有请求。\",\"Choose the format named by your app\":\"按应用要求选择 API 格式\",\"For Prometheus dashboards; copy only\":\"供 Prometheus 使用，仅复制地址\",\"Back to help\":\"返回帮助\",\"Open transcript\":\"打开对话记录\",\"Download matching JSON\":\"下载匹配消息 JSON\",\"Download matching Markdown\":\"下载匹配消息 Markdown\",\"Reading view\":\"阅读方式\",\"Matching messages\":\"仅匹配消息\",\"Match with 2 nearby messages\":\"显示上下各 2 条消息\",\"Match with 5 nearby messages\":\"显示上下各 5 条消息\",\"Previous match\":\"上一条\",\"Next match\":\"下一条\",\"No matches. Change the text or speaker filter.\":\"没有匹配消息，请更换关键词或发言人。\",\"No samples\":\"暂无样本\",\"App and time totals\":\"按应用与时间汇总\",\"Copied\":\"已复制\",\"Gateway connecting\":\"正在连接网关\",\"Updating…\":\"更新中…\",\"Connecting…\":\"连接中…\",\"Used by apps on this Mac\":\"供本机应用使用\",\"Live checks\":\"实时检查\",\"Monitoring URL (advanced)\":\"监控地址（高级）\",\"OpenAI env\":\"OpenAI 环境变量\",\"Anthropic env\":\"Anthropic 环境变量\",\"OpenClaw env\":\"OpenClaw 环境变量\",\"Transcript Reader\":\"对话记录\",\"Local sources\":\"本地来源\",\"Open a transcript\":\"打开对话记录\",\"Open a local log without contacting a provider. MoonGate parses a copy and leaves the original unchanged.\":\"只读取本地日志的副本，不修改原件，也不请求模型。\",\"Exported log (up to 4 MiB)\":\"导出的日志（最多 4 MiB）\",\"Source format\":\"来源格式\",\"Detect automatically\":\"自动识别\",\"Role/content JSON or JSONL\":\"含 role、content 的 JSON 或 JSONL\",\"Or paste a transcript\":\"或粘贴对话记录\",\"Try a sample\":\"试用示例\",\"Clear\":\"清空\",\"Find text\":\"查找内容\",\"Search messages\":\"搜索消息\",\"Speaker\":\"发言人\",\"All speakers\":\"全部发言人\",\"Download visible JSON\":\"下载可见消息 JSON\",\"Download visible Markdown\":\"下载可见消息 Markdown\",\"Operations\":\"路由诊断\",\"Read-only retained requests\":\"只读请求历史\",\"Choose filters, then capture a snapshot\":\"先选筛选条件，再获取快照\",\"No snapshot captured\":\"尚无快照\",\"Live provider request telemetry\":\"账户请求实时数据\",\"Latency p50\":\"中位延迟 p50\",\"Latency p99\":\"延迟 p99\",\"In flight\":\"处理中\",\"Open circuits\":\"已熔断\",\"Recorded failovers\":\"已记录的故障切换\",\"Provider requests\":\"账户请求\",\"Routing policy\":\"路由策略\",\"Routing policy app\":\"策略适用的应用\",\"Save a policy into shadow mode first. Shadow observations never change live routing. Activation and rollback require a named operator and create durable receipts.\":\"先保存并观察模拟选择，不影响真实请求。启用和回滚均需要操作人身份，并保留记录。\",\"Edit policy draft\":\"编辑策略草稿\",\"Selection mode\":\"选择方式\",\"Priority\":\"优先级\",\"Smooth weighted round robin\":\"平滑加权轮询\",\"Least in flight\":\"最少并发\",\"Session sticky\":\"保持会话\",\"Policy ID\":\"策略 ID\",\"Provider weights (JSON object)\":\"账户权重（JSON 对象）\",\"Concurrency limits (JSON object)\":\"并发限制（JSON 对象）\",\"Save as Shadow\":\"保存为模拟策略\",\"Observe Shadow Decision\":\"查看模拟选择\",\"No policy loaded\":\"未加载策略\",\"Draft revision\":\"草稿版本\",\"Shadow decisions\":\"模拟次数\",\"Shadow choice\":\"模拟选择\",\"Active policy\":\"生效策略\",\"Activate or roll back a reviewed policy\":\"启用或回滚已审核的策略\",\"Activation changes only a bounded canary fraction of provider/model request selection. Paste host-issued MoonLib principal and authority-decision references; MoonGate does not mint authority. It never schedules agents or workflows.\":\"仅对一小部分请求应用新策略。请粘贴宿主签发的 MoonLib 身份与授权引用。MoonGate 不签发权限，也不调度智能体或工作流。\",\"Actor principal reference (JSON)\":\"操作人身份引用（JSON）\",\"Authority decision reference (JSON)\":\"授权决定引用（JSON）\",\"Activate Reviewed Policy\":\"启用已审核策略\",\"Roll Back\":\"回滚\",\"No activation receipt\":\"暂无启用记录\",\"Repeatable fixture\":\"固定样本\",\"Deterministic benchmark\":\"固定样本基准测试\",\"This benchmark checks MoonGate contract arithmetic with fixed samples. It is not a live provider latency or throughput claim.\":\"使用固定样本验证计算结果，不代表真实账户的延迟或吞吐量。\",\"Claim ceiling\":\"结果适用范围\",\"Fixture p95\":\"样本 p95\",\"Fixture throughput\":\"样本吞吐量\",\"Run Deterministic Fixture\":\"运行固定样本\",\"Not run\":\"尚未运行\",\"Loading operations telemetry…\":\"正在加载请求数据…\",\"Add or edit an upstream AI service and run a real network test. This does not connect an app.\":\"添加或编辑账户，发送真实请求测试。此操作不会接入应用。\",\"Copy the local API address for apps MoonGate cannot configure automatically.\":\"为需要手动配置的应用复制本地 API 地址。\",\"Inspect individual AI calls, including their provider, model, result, token count, latency, and cost.\":\"逐条核对请求的账户、模型、结果、用量、延迟与费用。\",\"Review request, token, reused-input, and estimated-spend totals for a selected period.\":\"按时间段查看请求量、用量、复用的输入和预估费用。\",\"MoonGate receiving a request from an AI app and sending it to the provider you selected.\":\"MoonGate 接收应用的请求，再转给你选择的账户。\",\"An AI service or account that answers requests, such as Codex OAuth or Volcengine Ark.\":\"响应请求的 AI 服务或账户，如 Codex OAuth 或火山方舟。\",\"App binding\":\"应用接入\",\"Verified route\":\"已验证的路线\",\"The provider may receive matching requests after an app is connected. It does not connect or enable an app by itself.\":\"应用接入后，MoonGate 可以把符合条件的请求发给此账户。仅开启此选项不会修改应用配置。\",\"The API format a provider accepts, such as Codex Responses or Claude Messages. The name does not prove that app is installed or connected.\":\"账户接受的 API 格式，如 Codex Responses 或 Claude Messages。这里的名称不代表已安装或接入对应应用。\",\"The specific AI model a provider should run, such as gpt-5.6-sol or kimi-k3.\":\"希望账户运行的模型，例如 gpt-5.6-sol 或 kimi-k3。\",\"API key\":\"API 密钥\",\"Signing in through an account instead of pasting an API key.\":\"通过账户登录，无需粘贴 API 密钥。\",\"Base URL / API address\":\"基础地址 / API 地址\",\"The network address where an AI app sends requests. MoonGate's address normally starts with http://127.0.0.1.\":\"应用发送请求的网络地址。MoonGate 的本机地址通常以 http://127.0.0.1 开头。\",\"The request format expected by a provider: OpenAI Responses, OpenAI Chat, Anthropic Messages, or Gemini Native.\":\"账户接受的请求格式：OpenAI Responses、OpenAI Chat、Anthropic Messages 或 Gemini Native。\",\"Template\":\"模板\",\"Command-line apps (previously called tools)\":\"命令行应用\",\"Installed programs such as Codex, Claude, Gemini, and OpenCode. MoonGate detects them only so it knows which apps it can configure.\":\"已安装的程序，如 Codex、Claude、Gemini 和 OpenCode。MoonGate 检测这些程序，以确定可以配置哪些应用。\",\"AI tools\":\"AI 工具\",\"Actions an AI model can call, such as reading a file or using a service. This is different from the installed apps shown in Apps → List.\":\"模型可以调用的操作，例如读取文件或使用服务。与连接页列出的应用不同。\",\"Model Context Protocol. It lets an AI app connect to external capabilities such as files or services. You only need it when an app or plugin asks for MCP.\":\"模型上下文协议，用于访问文件或外部服务。仅在应用或插件要求时配置。\",\"Backup provider / automatic backup\":\"备用账户 / 自动切换\",\"Another provider MoonGate may try when the active provider fails.\":\"当前账户失败后，MoonGate 可以尝试的其他账户。\",\"Pause a failing provider (circuit breaker)\":\"暂停故障账户（熔断）\",\"An advanced safety rule that temporarily stops sending requests to a repeatedly failing provider.\":\"账户反复失败时，暂时停止向它发送请求。\",\"Receiving an AI answer piece by piece instead of waiting for the whole response.\":\"分段接收回答，不用等整段生成完毕。\",\"Small pieces of text counted by AI providers for limits and billing.\":\"AI 服务用于计算限额和费用的文本单位。\",\"Reused input (cache hit)\":\"复用输入（命中缓存）\",\"Input the provider could reuse instead of processing again; this may reduce time or cost.\":\"服务可直接复用的输入，可能降低延迟或费用。\",\"Monitoring data / Prometheus metrics\":\"监控数据 / Prometheus 指标\",\"Machine-readable numbers for an external monitoring dashboard. It is not a MoonGate screen, so MoonGate only offers a Copy button for its URL.\":\"供外部监控面板读取的数据。仅提供复制地址操作。\",\"Portable storage\":\"便携存储\",\"An advanced mode that keeps MoonGate data beside the app instead of in the normal user-data folder.\":\"将数据放在应用旁边，而非默认的用户数据目录。\",\"Switch\":\"切换\",\"Current scope\":\"当前范围\",\"Default account\":\"默认账户\",\"New default account\":\"新默认账户\",\"Switch shared account\":\"切换共享账户\",\"Switch account\":\"切换账户\",\"Manage queue\":\"管理队列\",\"Edit account model\":\"编辑账户默认模型\",\"Last request\":\"最近一次实际请求\",\"Shared configuration\":\"共享配置\",\"Back to switch\":\"返回调度\",\"App default\":\"由应用决定\",\"Set up\":\"设置连接\",\"Connection status\":\"连接状态\",\"Save or close the open account draft first.\":\"请先保存或关闭正在编辑的账户。\",\"Disconnect apps in Connections before stopping routing.\":\"请先在“连接”中断开应用，再停止路由。\",\"Setup verified\":\"已接入\",\"Default paused; check policy\":\"默认已暂停，请检查路由策略\",\"In backup queue\":\"在备用队列中\",\"No verified default\":\"未设为应用默认\",\"Default paused; backup active\":\"默认已暂停，备用仍可用\",\"By pricing model\":\"按计价模型\",\"Needs attention\":\"需要处理\",\"Not detected\":\"未检测到\",\"Cannot verify\":\"无法确认\",\"Initialize workspace\":\"请先初始化工作区\",\"Shared request failed\":\"共享请求失败\",\"Shared route needs review\":\"共享路由需要检查\",\"Unresolved failure\":\"仍有请求失败\",\"Different first choice\":\"首选与默认不同\",\"Backup used\":\"已使用备用账户\",\"Working\":\"正常\",\"Shared activity\":\"共享请求\",\"Change default only\":\"只改默认，保留队列\",\"Change default and use first\":\"改为默认并优先使用\",\"Choose what changes\":\"选择变更范围\",\"Use first\":\"优先使用\",\"Move to first place\":\"移到队首\",\"This adds the account to the backup queue.\":\"这会将该账户加入备用队列。\",\"Routing changed. Review the new preview.\":\"路由已变化，请重新确认预览。\",\"Apply filters\":\"应用筛选\",\"Request failed\":\"请求失败\",\"Loading saved routes…\":\"正在读取连接…\",\"Local AI route\":\"本地路由\",\"Start routing\":\"启动路由\",\"Close editor\":\"关闭编辑器\",\"Send a message from your app or change the filters.\":\"从应用发送一条消息，或调整筛选条件。\",\"Verified app bindings\":\"已核对应用配置\",\"Settings changed. Earlier requests are in Activity.\":\"配置已更改。可在活动页查看之前的请求。\",\"Connections\":\"连接\",\"Activity\":\"活动\",\"Other supported apps\":\"其他支持的应用\",\"Change provider\":\"更换账户\",\"Default provider\":\"默认账户\",\"Last sent to\":\"上次发送至\",\"A pay-per-use account goes before your plan.\":\"按量计费的账户排在套餐账户之前。\",\"Queue priority overrides the default.\":\"队列首选与默认账户不同。\",\"Send a message in the app to verify delivery.\":\"在应用中发送一条消息，确认实际去向。\",\"Connection details\":\"连接详情\",\"Filters\":\"筛选\",\"Back to Activity\":\"返回活动\",\"Back to Settings\":\"返回设置\",\"No verified connection\":\"未确认连接\",\"Resize panes\":\"调整分区大小\",\"Tokens by period\":\"各时段的 Token 用量\",\"By Model\":\"按模型\",\"By Provider\":\"按账户\",\"Estimated cost\":\"预估费用\",\"request\":\"次请求\",\"requests\":\"次请求\",\"Service details\":\"服务详情\",\"Connections → Graph\":\"连接 → 连接图\",\"Connections → Manual setup\":\"连接 → 手动设置\",\"Connect an app, check its default provider and see where its last request went.\":\"接入应用，查看默认账户和最近一次请求的实际去向。\",\"Compare the saved default, queue priority and actual delivery. A dashed line is not a verified connection.\":\"对比默认账户、队列首选和实际去向。虚线不代表已确认连接。\",\"Manage the local gateway, routing policies, recovery rules and diagnostics.\":\"管理本地网关、路由策略、恢复规则和诊断。\",\"Pages use offsets and can shift as records expire. Usage shows aggregate totals. This is not a complete billing record; zero cost or latency can also mean unavailable.\":\"记录过期可能导致分页变化。用量页显示汇总数据，并非完整账单。费用或延迟为零也可能表示没有可用数据。\",\"Account\":\"账户\",\"Confirm deletion\":\"确认删除\",\"The saved workspace configuration does not match MoonGate.\":\"工作区的实际配置和 MoonGate 不一致。\",\"Service configured\":\"服务已配置\",\"Service not configured\":\"服务未配置\",\"Workspace initialized\":\"工作区已初始化\",\"Workspace not initialized\":\"工作区未初始化\",\"Routing enabled\":\"已接管\",\"Routing disabled\":\"未接管\",\"Changes the shared provider entry. Codex settings stay unchanged.\":\"只更改共享工作区的账户项，不改动 Codex 配置。\",\"Request metadata\":\"请求元数据\",\"Switching or disconnecting affects both apps.\":\"切换或断开将同时影响这两个应用。\",\"Choose provider\":\"请选择账户\",\"Actual address\":\"实际地址\",\"Expected address\":\"预期地址\",\"Disconnect workspace\":\"断开共享工作区\",\"Configuration verified\":\"配置已核对\",\"Could not verify the change. Check the app configuration.\":\"未能确认变更，请检查应用配置。\",\"This workspace already has a different staged provider.\":\"此工作区已暂存其他账户。\",\"Shared Moon apps route\":\"Moon 应用共享路由\",\"First choice\":\"优先使用\",\"Available for routing\":\"可用于路由\",\"Request details\":\"请求详情\",\"Queue order\":\"队列顺序\",\"Baseline queue\":\"未命中策略时\",\"Edit order\":\"调整顺序\",\"Move to first\":\"移到首位\",\"View limits\":\"查看限额\",\"Not sent\":\"未发送\",\"Refresh to check routing\":\"刷新以检查路由\",\"Estimated limit reached\":\"已达估算上限\",\"Providers temporarily unavailable\":\"账户暂时不可用\",\"No available capacity\":\"当前请求已满\",\"Billing or access change not allowed\":\"未允许切换计费或接入方式\",\"Blocked fallback\":\"已拦截的备用来源\",\"Review the backup queue in Apps or turn off backup to use the selected provider.\":\"在应用页检查备用队列，或关闭自动备用以使用选定的账户。\",\"Affects MoonDesk and MoonClaw\":\"同时影响 MoonDesk 和 MoonClaw\",\"Turn off backup and use\":\"关闭备用并使用\",\"Review connection\":\"查看连接\",\"App model\":\"应用中的模型\",\"Gateway model\":\"网关中的模型\",\"As of\":\"截至\",\"With backup\":\"开启时首选\",\"Without backup\":\"关闭后使用\",\"Turn Automatic Backup Off\":\"关闭自动备用\",\"Turn Automatic Backup On\":\"开启自动备用\",\"No backup providers yet\":\"尚未设置备用账户\",\"No other providers available\":\"没有其他可选账户\",\"No eligible provider\":\"没有可用的账户\",\"Choose a default provider\":\"选择默认账户\",\"Choose a default provider in Apps.\":\"请在应用页选择默认账户。\",\"Resume provider\":\"恢复账户\",\"Resume the provider or choose another in Apps.\":\"请在应用页恢复账户或选择其他账户。\",\"The default changed. Check the app connection.\":\"默认账户已更改，请检查应用连接。\",\"Keep the provider ID while it is selected or queued. You can change its name.\":\"当前选择或队列中的账户不能更改 ID，可以修改显示名称。\",\"Exact provider ID\":\"精确匹配账户 ID\",\"Confirm Delete\":\"确认删除\",\"Permanently delete:\":\"将永久删除：\",\"Switch providers or disconnect before deleting.\":\"删除前请先切换账户或断开连接。\",\"Backup order after deletion:\":\"删除后的备用顺序：\",\"No backups left\":\"没有剩余的备用账户\",\"Refresh providers before deleting.\":\"请先刷新账户列表再删除。\",\"Match provider\":\"匹配范围\",\"Related requests\":\"相关请求\",\"Sent to\":\"实际发送给\",\"Show latest\":\"查看最新\",\"Reread this page\":\"重读本页\",\"Read again\":\"重新读取\",\"Could not read request\":\"无法读取请求记录\",\"Request not observed\":\"尚未观察到这条请求\",\"Check the saved estimate limits and available backups.\":\"检查已保存的估算上限和可用的备用账户。\",\"Billing source\":\"计费来源\",\"Subscription or plan\":\"订阅或套餐\",\"Pay per use\":\"按量计费\",\"Daily estimate (USD)\":\"日估算上限（美元）\",\"Monthly estimate (USD)\":\"月估算上限（美元）\",\"At estimated limit\":\"达到估算上限时\",\"No limit\":\"不限\",\"Day\":\"当日\",\"Month\":\"当月\",\"Warn only\":\"仅提醒\",\"Stop new requests\":\"停止新请求\",\"Policy routes only\":\"只对策略路由生效\",\"Limit reached\":\"已达上限\",\"Limit reached: paused\":\"已达上限，暂停新请求\",\"Limit reached: warning only\":\"已达上限，仅提醒\",\"Limit reached: policy routes only\":\"已达上限，只对策略路由生效\",\"Backup order\":\"备用顺序\",\"Primary recovery not observed\":\"尚未观察到首选恢复\",\"Settings changed. Earlier requests are in Requests.\":\"配置已更改，可在请求页查看历史。\",\"Enter a non-negative USD amount with up to six decimal places.\":\"请填写非负美元金额，最多六位小数。\",\"Previous attempts\":\"先前尝试\",\"Stage\":\"阶段\",\"First event ms\":\"首个事件（毫秒）\",\"Request received\":\"已收到请求\",\"Waiting for model output\":\"等待模型首段输出\",\"Forwarding output\":\"正在转发输出\",\"Latest request\":\"最近请求\",\"Last successful round\":\"上次成功的模型轮次\",\"Observed scenarios\":\"有记录的场景\",\"Inspect request\":\"查看请求\",\"Request no longer available\":\"已找不到这条请求记录\",\"Check the failed scenario below.\":\"请查看下方未恢复的请求。\",\"Save a provider for MoonDesk.\":\"为 MoonDesk 保存一个账户。\",\"Choose a provider for the shared Moon workspace.\":\"为 Moon 共享工作区选择账户。\",\"Connected. Send a message in MoonDesk to see a request here.\":\"已连接。在 MoonDesk 发消息后，可在这里查看请求。\",\"Could not read recent requests.\":\"无法读取最近请求。\",\"Connected\":\"已连接\",\"Disconnected\":\"已断开\",\"Chat\":\"普通对话\",\"With tools\":\"携带工具\",\"Tool result sent\":\"回传工具结果\",\"Tool call returned\":\"模型已提出工具调用\",\"Incomplete output\":\"输出不完整\",\"Upstream failed\":\"上游失败\",\"Cancelled by client\":\"调用方取消\",\"Stream ended early\":\"流提前中断\",\"Outcome unknown\":\"结果未知\",\"Completed\":\"已完成\",\"Non-streaming\":\"非流式\",\"Stream\":\"流式传输\",\"Upstream\":\"上游\",\"Response\":\"响应\",\"Next step\":\"下一步\",\"Model outcome\":\"模型结果\",\"Scenario\":\"请求场景\",\"Access\":\"接入方式\",\"Selected provider\":\"选定账户\",\"Routing policy active\":\"路由策略已开启\",\"Fallback queue active\":\"故障切换队列已开启\",\"Switched provider\":\"已切换账户\",\"Selection error\":\"路由选择失败\",\"Blocked billing change\":\"已拦截跨计费切换\",\"Previous attempt\":\"先前尝试\",\"Requested model\":\"请求模型\",\"Forwarded model\":\"实际发送模型\",\"Reported model\":\"上游返回模型\",\"Routing override\":\"路由改写了推理强度\",\"Not specified\":\"未指定\",\"First event\":\"首个事件\",\"First output\":\"首段有效输出\",\"Check quota and rate limits before retrying.\":\"重试前请检查配额和限流。\",\"Check the provider credentials and model access.\":\"请检查账户凭据和模型权限。\",\"Check the selected provider and fallback queue.\":\"检查选定账户和故障切换队列。\",\"Check the output limit and model restrictions.\":\"检查输出上限和模型限制。\",\"Check the upstream stream and any partial output before retrying.\":\"重试前先检查上游连接和已收到的内容。\",\"Check the upstream status before retrying.\":\"重试前请检查上游服务状态。\",\"Reasoning effort\":\"推理强度\",\"Protocol\":\"协议\",\"Failed\":\"失败\",\"Default model\":\"默认模型\",\"Open saved usage\":\"打开已保存的用量\",\"Compare retained requests\":\"比较已保留的请求\",\"Connection Graph\":\"连接图\",\"Provider → MoonGate → app\":\"账户 → MoonGate → 应用\",\"Connection states\":\"连接状态说明\",\"Refresh Graph\":\"刷新连接图\",\"Fix Providers\":\"配置账户\",\"Fix App Bindings\":\"配置应用连接\",\"MoonGate route\":\"MoonGate 路由\",\"Saved\":\"已保存\",\"Not saved\":\"未保存\",\"No provider saved\":\"尚未保存账户\",\"Selected\":\"已选择\",\"Not selected\":\"未选择\",\"Waiting\":\"等待配置\",\"Retry connection check\":\"重试连接检查\",\"Could not read MoonDesk's connection. Retry before changing configuration.\":\"无法读取 MoonDesk 连接，请重试检查。\",\"The selected provider is paused.\":\"当前账户已暂停。\",\"Edit\":\"编辑\",\"App Bindings\":\"应用连接\",\"Detect Again\":\"重新检测\",\"Installed\":\"已安装\",\"Not installed\":\"未安装\",\"Not connected\":\"未连接\",\"Selected inside the app\":\"在应用内配置\",\"Manual Steps\":\"手动配置\",\"Add Provider First\":\"添加账户\",\"App diagnostics and extensions\":\"诊断与扩展\",\"Unsaved changes · test again after editing\":\"有未保存的更改，修改后请重新测试\",\"Provider type\":\"账户类型\",\"Sonnet model override\":\"Sonnet 模型覆盖\",\"Haiku model override\":\"Haiku 模型覆盖\",\"Opus model override\":\"Opus 模型覆盖\",\"Remove stored API key\":\"移除已保存的 API 密钥\",\"Base URL is the complete request URL\":\"基础 URL 是完整的请求地址\",\"Faster Codex requests\":\"加速 Codex 请求\",\"Clear all model mappings\":\"清除所有模型映射\",\"Initialize MoonDesk's MoonClaw workspace before connecting it\":\"请先初始化 MoonDesk 的 MoonClaw 工作区，再连接应用\",\"Saved Providers\":\"已保存的账户\",\"No providers configured.\":\"暂无账户\",\"Request type\":\"请求类型\",\"State\":\"状态\",\"Refresh models\":\"刷新模型\",\"Advanced provider options\":\"高级选项\",\"Available to MoonGate routing\":\"允许路由使用\",\"Not tested\":\"未测试\",\"Test passed\":\"测试通过\",\"Test failed\":\"测试失败\",\"Live test passed\":\"在线测试通过\",\"Live test failed\":\"在线测试失败\",\"Paste API key\":\"输入 API 密钥\",\"MoonGate connected\":\"MoonGate 已连接\",\"MoonGate unavailable\":\"MoonGate 无法连接\",\"healthy\":\"正常\",\"AI routing status\":\"路由状态\",\"Other devices cannot change settings\":\"其他设备无法修改设置\",\"Add a provider\":\"添加账户\",\"Choose a provider template, retain credentials as host secrets, then run its bounded connection test.\":\"选择账户，保存配置并测试连接。\",\"MoonGate is checking the local gateway before choosing the next safe action.\":\"正在检查网关状态。\",\"A provider exists. Start the local route before connecting an app.\":\"启动路由后即可连接应用。\",\"Bind one detected app to the tested provider and verify its real configuration.\":\"连接应用并验证配置。\",\"Connect an app\":\"连接应用\",\"Check readiness\":\"检查状态\",\"Verify\":\"验证\",\"Connect App\":\"连接应用\",\"Apply Provider\":\"应用账户\",\"Disconnect\":\"断开连接\",\"Stage change\":\"暂存更改\",\"Staged app connections\":\"暂存的应用连接\",\"Tested: passed\":\"测试通过\",\"Tested: failed\":\"测试失败\",\"Route ready\":\"路由就绪\",\"Route blocked\":\"路由不可用\",\"Route verified\":\"路由已验证\",\"Binding verified\":\"配置已验证\",\"Not wired\":\"未连接\",\"Bound\":\"已连接\",\"Not bound\":\"未连接\",\"Verified\":\"已验证\",\"Not verified\":\"未验证\",\"Moon apps\":\"Moon 系列应用\",\"Moon apps (shared)\":\"Moon 系列应用（共享）\",\"Unknown app\":\"未知应用\",\"Refresh snapshot\":\"刷新快照\",\"Retry snapshot\":\"重试快照\",\"Capture snapshot\":\"获取快照\",\"No current comparison available\":\"暂无可用对比\",\"Full report and methodology\":\"完整报告与统计方法\",\"Developer diagnostics\":\"开发者诊断\",\"Cohort comparison\":\"请求分组对比\",\"Streaming mode\":\"响应方式\",\"All modes\":\"所有方式\",\"Streaming only\":\"仅流式响应\",\"Non-streaming only\":\"仅非流式响应\",\"UTC interval\":\"时间范围（UTC）\",\"Last 24 hours\":\"最近 24 小时\",\"Last 7 days\":\"最近 7 天\",\"Last 30 days\":\"最近 30 天\",\"All retained before capture\":\"获取快照前的所有保留请求\",\"A: exact provider ID\":\"A：账户 ID\",\"A: explicit request model\":\"A：请求模型\",\"B: exact provider ID\":\"B：账户 ID\",\"B: explicit request model\":\"B：请求模型\",\"Export displayed comparison report\":\"导出对比报告\",\"Successful\":\"成功\",\"Compare two provider/model groups from the same retained-request snapshot.\":\"使用同一份已保留请求快照，对比两组供应商与模型。\",\"More\":\"更多\",\"Review Provider\":\"查看账户\",\"Apps\":\"应用\",\"Advanced\":\"高级\",\"List\":\"列表\",\"Graph\":\"连接图\",\"Provider\":\"账户\",\"Model\":\"模型\",\"Templates\":\"模板\",\"Provider preset\":\"账户预设\",\"Choose a provider\":\"选择账户\",\"Custom provider\":\"自定义账户\",\"Choose or enter a model ID\":\"选择或输入模型 ID\",\"Generated automatically\":\"自动生成\",\"Save to discover more models.\":\"保存后可获取更多模型。\",\"Connect app\":\"连接应用\",\"Back to Advanced\":\"返回高级设置\",\"Back to Requests\":\"返回请求\",\"Routing and diagnostics\":\"路由与诊断\",\"Backup and failure handling\":\"备用与故障处理\",\"Help\":\"帮助\",\"Manual setup\":\"手动配置\",\"Connection unavailable\":\"连接状态不可用\",\"Provider paused\":\"账户已暂停\",\"Supported Moon apps\":\"支持的 Moon 应用\",\"Supported\":\"支持\",\"Support\":\"支持情况\",\"Integration\":\"集成用途\",\"Investigation\":\"调查工具\",\"Filter and export details\":\"筛选与导出说明\",\"Time range\":\"时间范围\",\"All apps\":\"所有应用\",\"All retained history\":\"全部保留记录\",\"Provider name contains\":\"账户名称包含\",\"Model contains\":\"模型名称包含\",\"HTTP status\":\"HTTP 状态\",\"Apply / refresh interval\":\"应用筛选\",\"Reset filters\":\"重置筛选\",\"Export displayed page CSV\":\"导出本页 CSV\",\"Previous\":\"上一页\",\"Next\":\"下一页\",\"Reload page\":\"重新加载\",\"No retained requests on this page\":\"本页暂无保留的请求\",\"Any provider\":\"任意账户\",\"Any model\":\"任意模型\",\"Any status, e.g. 200\":\"任意状态，例如 200\",\"Details\":\"详情\",\"Retry details\":\"重试详情\",\"Export selected report\":\"导出所选请求\",\"Request ID\":\"请求 ID\",\"Created UTC\":\"创建时间（UTC）\",\"Provider ID\":\"账户 ID\",\"Request model\":\"请求模型\",\"Pricing model\":\"计价模型\",\"Estimated cost USD\":\"预估费用（USD）\",\"Input tokens\":\"输入令牌\",\"Output tokens\":\"输出令牌\",\"Cache read tokens\":\"缓存读取令牌\",\"Cache write tokens\":\"缓存写入令牌\",\"Latency ms\":\"延迟（毫秒）\",\"First token ms\":\"首个令牌（毫秒）\",\"Duration ms\":\"耗时（毫秒）\",\"Streaming\":\"流式输出\",\"Data source\":\"数据来源\",\"Change filters, go back a page, or apply again to refresh the time interval.\":\"可更改筛选、返回上一页，或重新应用时间范围。\",\"Unsaved changes\":\"有未保存的更改\",\"Other saved providers\":\"其他已保存账户\",\"No published integrations.\":\"暂无已发布的集成。\",\"Integration list unavailable. Try Refresh.\":\"无法加载集成列表，请刷新套件。\",\"Controls health, providers, models, and usage\":\"查看服务状态、账户、模型和用量\",\"Sends AI requests through MoonGate\":\"通过 MoonGate 发送 AI 请求\",\"Reads usage summaries for reports\":\"读取用量摘要以生成报告\",\"Checks MoonGate health for scheduled work\":\"为计划任务检查 MoonGate 状态\",\"Uses MoonGate services\":\"使用 MoonGate 服务\",\"Not published\":\"未发布\",\"Traffic was observed on the shared Moon apps route.\":\"已观察到 Moon 系列应用共享路由上的流量。\",\"Paused\":\"已暂停\",\"Disabled\":\"已停用\",\"Needs repair\":\"需要修复\",\"Repair Connection\":\"修复连接\",\"Routing stopped\":\"路由已停止\",\"Could not stop routing\":\"无法停止路由\",\"Review app connections\":\"查看应用连接\",\"Test provider\":\"测试账户\",\"Verify connection\":\"验证连接\",\"Connected and verified\":\"已连接并验证\",\"Provider test failed\":\"账户测试失败\",\"Test the saved provider used by MoonDesk.\":\"测试 MoonDesk 使用的已保存账户。\",\"Send a request from MoonDesk, then check the graph and route traffic.\":\"从 MoonDesk 发送请求，再检查连接图和路由流量。\",\"Refresh\":\"刷新\",\"Save\":\"保存\",\"Cancel\":\"取消\",\"Open\":\"打开\",\"Close\":\"关闭\",\"Search\":\"搜索\",\"Settings\":\"设置\",\"Loading\":\"正在加载\",\"Ready\":\"就绪\",\"Start\":\"开始\",\"Stop\":\"停止\",\"Status\":\"状态\",\"Error\":\"错误\",\"Apply\":\"应用\",\"Action\":\"操作\",\"Name\":\"名称\",\"Default\":\"默认\",\"Enabled\":\"已启用\",\"Notes\":\"备注\",\"Gateway\":\"网关\",\"Proxy\":\"代理\",\"Requests\":\"请求\",\"Spend\":\"支出\",\"Models\":\"模型\",\"Providers\":\"账户\",\"Usage\":\"用量\",\"Start Proxy\":\"启动代理\",\"Stop Proxy\":\"停止代理\",\"Local gateway\":\"本地网关\",\"Operator Console\":\"操作员控制台\",\"Waiting for data\":\"正在等待数据\",\"Data refresh failed\":\"数据刷新失败\",\"Proxy, providers, and spend in one place.\":\"集中管理代理、账户与支出。\",\"Overview\":\"概览\",\"Frameworks\":\"框架\",\"Setup\":\"设置\",\"Suite\":\"套件\",\"Resilience\":\"容错\",\"Explorer\":\"分析\",\"Metrics\":\"指标\",\"Readiness\":\"就绪状态\",\"Technical details\":\"技术详情\",\"Standalone gateway checklist\":\"独立网关检查清单\",\"Workflow\":\"工作流\",\"Operator Actions\":\"操作员操作\",\"Sync Providers\":\"同步账户\",\"Sync Live\":\"同步实时配置\",\"Check Setup\":\"检查设置\",\"Check Streams\":\"检查流式连接\",\"Write Suite Status\":\"写入套件状态\",\"Connect\":\"连接\",\"Client Endpoints\":\"客户端端点\",\"Copy full URLs\":\"复制完整 URL\",\"Copy\":\"复制\",\"Loading status\":\"正在加载状态\",\"Loading proxy\":\"正在加载代理\",\"Across all apps\":\"所有应用合计\",\"Estimated total\":\"估算总额\",\"Provider Control\":\"账户控制\",\"Framework\":\"框架\",\"Mode\":\"模式\",\"Current\":\"当前\",\"Provider Editor\":\"账户编辑器\",\"New Provider\":\"新建账户\",\"Provider Type\":\"账户类型\",\"Base URL\":\"基础 URL\",\"API Format\":\"API 格式\",\"API Key\":\"API 密钥\",\"Default Model\":\"默认模型\",\"Sonnet Model\":\"Sonnet 模型\",\"Haiku Model\":\"Haiku 模型\",\"Opus Model\":\"Opus 模型\",\"Full URL\":\"完整 URL\",\"Codex Fast Mode\":\"Codex 快速模式\",\"Save Provider\":\"保存账户\",\"Delete Provider\":\"删除账户\",\"Test Provider\":\"测试账户\",\"Integration Status\":\"集成状态\",\"Refresh Setup\":\"刷新设置\",\"Import MCP Apps\":\"导入 MCP 应用\",\"Auth\":\"身份验证\",\"Runtime\":\"运行时\",\"Import Claude Desktop\":\"导入 Claude Desktop\",\"MCP and Plugin\":\"MCP 与插件\",\"Config\":\"配置\",\"Proxy Takeover\":\"代理接管\",\"Moon Suite Integration\":\"Moon Suite 集成\",\"Refresh Suite\":\"刷新套件\",\"Write Status\":\"写入状态\",\"Write MoonClaw\":\"写入 MoonClaw\",\"Capabilities\":\"能力\",\"Status File\":\"状态文件\",\"App\":\"应用\",\"Role\":\"角色\",\"Key Route\":\"关键路由\",\"Routing\":\"路由\",\"Resilience Control\":\"容错控制\",\"Auto Failover\":\"自动故障转移\",\"Circuit\":\"熔断器\",\"Queue\":\"队列\",\"Limits\":\"限额\",\"Circuit Breaker\":\"熔断器\",\"Failure Threshold\":\"失败阈值\",\"Success Threshold\":\"成功阈值\",\"Timeout Seconds\":\"超时秒数\",\"Error Rate\":\"错误率\",\"Min Requests\":\"最少请求数\",\"Save Circuit\":\"保存熔断设置\",\"Reset Selected\":\"重置所选项\",\"Stream Check\":\"流式连接检查\",\"Max Retries\":\"最大重试次数\",\"Degraded MS\":\"降级阈值（毫秒）\",\"Prompt\":\"提示词\",\"Save Stream\":\"保存流式设置\",\"Check App\":\"检查应用\",\"Failover Queue\":\"故障转移队列\",\"Toggle Auto\":\"切换自动模式\",\"Available Providers\":\"可用账户\",\"Add Selected\":\"添加所选项\",\"Provider Health\":\"账户健康状态\",\"Last Error\":\"最近错误\",\"By App\":\"按应用\",\"Top Models\":\"常用模型\",\"Statistics\":\"统计\",\"Usage Explorer\":\"用量分析\",\"24 hours\":\"24 小时\",\"7 days\":\"7 天\",\"30 days\":\"30 天\",\"All time\":\"全部时间\",\"Cost\":\"费用\",\"Tokens\":\"令牌\",\"Cache Hit\":\"缓存命中\",\"Provider Usage\":\"账户用量\",\"Model Usage\":\"模型用量\",\"Recent\":\"最近\",\"Request Log\":\"请求日志\",\"Request\":\"请求\",\"Request Detail\":\"请求详情\",\"No selection\":\"未选择\",\"Unavailable\":\"不可用\",\"Running\":\"运行中\",\"Needs start\":\"需要启动\",\"Configured\":\"已配置\",\"Add provider\":\"添加账户\",\"Tracking\":\"跟踪中\",\"No traffic yet\":\"暂无流量\",\"Recent activity\":\"近期有活动\",\"No requests yet\":\"暂无请求\",\"Request log\":\"请求日志\",\"Bring local routing online\":\"启动本地路由\",\"Import current live configuration\":\"导入当前实时配置\",\"Validate auth, tools, MCP, and config\":\"验证身份、工具、MCP 和配置\",\"Probe selected framework providers\":\"探测所选框架的账户\",\"Publish Moon suite discovery state\":\"发布 Moon 套件发现状态\",\"Retry\":\"重试\",\"New provider\":\"新建账户\",\"Available\":\"可用\",\"Portable Mode\":\"便携模式\",\"Proxy Running\":\"代理运行状态\",\"Tool Versions\":\"工具版本\",\"Gateway Token\":\"网关令牌\",\"MCP Servers\":\"MCP 服务器\",\"Claude Plugin\":\"Claude 插件\",\"Plugin Applied\":\"插件已应用\",\"Unknown\":\"未知\",\"Open Config\":\"打开配置\",\"No suite app contract data.\":\"暂无套件应用契约数据。\",\"No suite integrations\":\"暂无套件集成\",\"Manifest did not publish integration metadata.\":\"清单未发布集成元数据。\",\"No providers\":\"暂无账户\",\"Codex Model\":\"Codex 模型\",\"Claude Model\":\"Claude 模型\",\"Gemini Model\":\"Gemini 模型\",\"Failover queue is empty\":\"故障转移队列为空\",\"No provider action available.\":\"没有可用的账户操作。\",\"No available providers\":\"没有可用账户\",\"No stream-check results\":\"暂无流式检查结果\",\"Run Check App to probe configured providers.\":\"运行“检查应用”以探测已配置的账户。\",\"0 providers\":\"0 个账户\",\"No provider health data yet.\":\"暂无账户健康数据。\",\"No data yet\":\"暂无数据\",\"Use MoonGate through the proxy to populate this panel.\":\"通过代理使用 MoonGate 后，此面板会显示数据。\",\"Updated{suffix} {time}\":\"更新于{suffix} {time}\",\"{count} framework warnings\":\"{count} 个框架警告\",\"OpenAI-compatible clients\":\"兼容 OpenAI 的客户端\",\"Codex-style responses clients\":\"Codex 风格响应客户端\",\"Claude-compatible clients\":\"兼容 Claude 的客户端\",\"Desktop gateway route\":\"桌面网关路由\",\"OpenClaw chat route\":\"OpenClaw 对话路由\",\"Prometheus scrape\":\"Prometheus 抓取\",\"Base URL for OpenAI-compatible clients\":\"兼容 OpenAI 客户端的基础 URL\",\"Base URL for Claude-compatible clients\":\"兼容 Claude 客户端的基础 URL\",\"Base URL for OpenClaw clients\":\"OpenClaw 客户端的基础 URL\",\"Prometheus scrape target\":\"Prometheus 抓取目标\",\"Local AI router\":\"本地 AI 路由器\",\"Configure\":\"配置\",\"Review\":\"查看\",\"Guide\":\"指南\",\"AI routing\":\"AI 路由\",\"Settings access\":\"设置访问\",\"This Mac only\":\"仅限此 Mac\",\"Start Routing\":\"启动路由\",\"Stop Routing\":\"停止路由\",\"View Usage\":\"查看用量\",\"Supported apps\":\"支持的应用\",\"Local port\":\"本地端口\",\"Ready to use\":\"使用就绪\",\"Monitoring data (advanced)\":\"监控数据（高级）\",\"Connect an AI app\":\"连接 AI 应用\",\"API addresses\":\"API 地址\",\"Command-line setup\":\"命令行设置\",\"App readiness\":\"应用就绪状态\",\"Check Again\":\"重新检查\",\"Detect App Extensions\":\"检测应用扩展\",\"Signed-in accounts\":\"已登录账户\",\"MoonGate & installed apps\":\"MoonGate 与已安装应用\",\"AI app extensions\":\"AI 应用扩展\",\"Settings found\":\"已找到设置\",\"Routed through MoonGate\":\"通过 MoonGate 路由\",\"AI app\":\"AI 应用\",\"Provider choice\":\"账户选择\",\"Save Current Routes\":\"保存当前路由\",\"Provider mode\":\"账户模式\",\"In use\":\"正在使用\",\"Actions\":\"操作\",\"One active\":\"一个生效\",\"Multiple active\":\"多个生效\",\"Import Existing Setup\":\"导入现有设置\",\"Use Selected\":\"使用所选项\",\"Active route\":\"当前路由\",\"Provider ID (internal name)\":\"账户 ID（内部名称）\",\"Provider type (advanced)\":\"账户类型（高级）\",\"API protocol\":\"API 协议\",\"Connected Moon apps\":\"已连接的 Moon 应用\",\"Connection\":\"连接\",\"Connected apps\":\"已连接应用\",\"Shared features\":\"共享功能\",\"Purpose\":\"用途\",\"Connection check\":\"连接检查\",\"Advanced suite files\":\"高级套件文件\",\"Backup & failure handling\":\"备用与故障处理\",\"Show advanced failure controls\":\"显示高级故障控制\",\"Automatic backup\":\"自动备用\",\"Backup count\":\"备用数量\",\"Provider limits\":\"账户限制\",\"Available backups\":\"可用备用账户\",\"Remove\":\"移除\",\"Add\":\"添加\",\"Pause a failing provider\":\"暂停故障账户\",\"Streaming connection test\":\"流式连接测试\",\"Run Connection Test\":\"运行连接测试\",\"Reused input\":\"复用输入\",\"AI requests\":\"AI 请求\",\"Copy Developer JSON URL\":\"复制开发者 JSON 地址\",\"Open Settings Folder\":\"打开设置文件夹\",\"Detected command-line apps\":\"检测到的命令行应用\",\"MCP connections\":\"MCP 连接\",\"Claude extension\":\"Claude 扩展\",\"Extension active\":\"扩展已启用\",\"MoonGate in plain language\":\"用简单语言了解 MoonGate\",\"What each page is for\":\"每个页面的用途\",\"Phrase guide\":\"术语指南\"},\"templates\":[{\"source\":\"First token p95: {time}\",\"target\":\"首字延迟 p95：{time}\"},{\"source\":\"Failovers: {n}\",\"target\":\"故障切换：{n}\"},{\"source\":\"Recent request window: {configured} configured quotas, {exceeded} exceeded.\",\"target\":\"近期请求：已配置 {configured} 项额度，{exceeded} 项超限。\"},{\"source\":\"Recent request window: 1 configured quota, {exceeded} exceeded.\",\"target\":\"近期请求：已配置 1 项额度，{exceeded} 项超限。\"},{\"source\":\"Match {i} of {count} · source message {n}\",\"target\":\"第 {i}/{count} 条匹配 · 原消息 {n}\"},{\"source\":\"{file} · {format} · {n} readable messages. {skipped} metadata or unsupported records omitted. Text and tool summaries only; original files are unchanged.\",\"target\":\"{file} · {format} · {n} 条消息，跳过 {skipped} 条元数据或无法识别的记录。仅显示文本和工具摘要。\"},{\"source\":\"{n} of {total} messages match. {visible} shown with nearby context. Downloads include only matching messages, in source order; nearby context outside the filter is excluded.\",\"target\":\"共 {total} 条，匹配 {n} 条，含上下文显示 {visible} 条。仅按原顺序下载匹配消息。\"},{\"source\":\"{n} of {total} messages match. {visible} shown. Downloads include only matching messages, in source order; nearby context outside the filter is excluded.\",\"target\":\"共 {total} 条，匹配 {n} 条，显示 {visible} 条。仅按原顺序下载匹配消息。\"},{\"source\":\"Provider for {app}\",\"target\":\"{app} 的账户\"},{\"source\":\"{count} provider\",\"target\":\"{count} 个账户\"},{\"source\":\"{count} providers\",\"target\":\"{count} 个账户\"},{\"source\":\"Created {id}\",\"target\":\"已创建 {id}\"},{\"source\":\"Updated {id}\",\"target\":\"已更新 {id}\"},{\"source\":\"Editing {id}\",\"target\":\"正在编辑 {id}\"},{\"source\":\"Deleted {id}\",\"target\":\"已删除 {id}\"},{\"source\":\"{count} model IDs found. Choose one, then Save Provider. Discovery does not prove model availability or change the active route.\",\"target\":\"已找到 {count} 个模型。选择后保存，再测试连接。\"},{\"source\":\"Updated{suffix} {time}\",\"target\":\"更新于{suffix} {time}\"},{\"source\":\"{count} framework warnings\",\"target\":\"{count} 个框架警告\"}]}");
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
      return;
    }
    const translations = _M0FP36vectie18moongate_2dbrowser4i18n8messages(data);
    const api = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(api, "label", (value) => _M0FP36vectie18moongate_2dbrowser4i18n6locale() === "zh-Hans" ? _M0MP36vectie18moongate_2dbrowser4i18n8Messages9translate(translations, value, true) : value);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(api, "locale", _M0FP36vectie18moongate_2dbrowser4i18n6locale);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(api, "preference", _M0FP36vectie18moongate_2dbrowser4i18n10preference);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(api, "message", (key, params) => _M0MP36vectie18moongate_2dbrowser4i18n8Messages7message(translations, _M0FP36vectie18moongate_2dbrowser4i18n6locale(), key, params));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(api, "translate", (root) => {
      _M0MP36vectie18moongate_2dbrowser4i18n8Messages15translate__root(translations, root);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "MoonSuiteI18n", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "freeze", [api]));
    const document = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(document, "readyState")) === "loading") {
      _M0FP36vectie18moongate_2dbrowser3dom6listen(document, "DOMContentLoaded", () => {
        _M0FP36vectie18moongate_2dbrowser4i18n4boot(translations);
      });
      return;
    } else {
      _M0FP36vectie18moongate_2dbrowser4i18n4boot(translations);
      return;
    }
  })();
})();
