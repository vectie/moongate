// Generated from MoonBit in browser/setup. See browser/README.md.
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
  function _M0TPB4IterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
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
  function _M0TPB8MutLocalGORPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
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
  function _M0TPB5ArrayGUssbEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS113GRP319moonbit_2dcommunity7rabbita2js5ValueE = 0;
  var _M0MPB4Iter4nextN6constrS114GRP319moonbit_2dcommunity7rabbita2js5ValueE = 0;
  var _M0MPB4Iter4IterN6constrS123GRP319moonbit_2dcommunity7rabbita2js5ValueE = 0;
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS911 = { _0: "serviceConfigured", _1: "Service configured", _2: "Service not configured" };
  var _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS912 = { _0: "workspaceInitialized", _1: "Workspace initialized", _2: "Workspace not initialized" };
  var _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS913 = { _0: "takeoverEnabled", _1: "Routing enabled", _2: "Routing disabled" };
  var _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN6recordS914 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5setup12source__listN6recordS737 = new _M0TPC16string10StringView(", ", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser5setup8forecastN6recordS742 = new _M0TPC16string10StringView(" → ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5setup8forecastN6recordS743 = new _M0TPC16string10StringView("<br>", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5setup10disclosureN6recordS863 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5setup6editorN6recordS948 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FP36vectie18moongate_2dbrowser5setup12index__entryN6recordS978 = new _M0TPC16string10StringView("", 0, 0);
  var _M0MPC16string10StringView4findN6constrS244 = 0;
  var _M0FP36vectie18moongate_2dbrowser5setup4goodN6recordS1065 = new _M0TPC16string10StringView("good", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5setup12graph__pathsN6recordS1156 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5setup5graphN6recordS1193 = new _M0TPC16string10StringView("<br>", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5setup5stageN6recordS685 = new _M0TPC16string10StringView(" + ", 0, 3);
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
  function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
  function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
    logger.method_table.method_0(logger.self, self ? "true" : "false");
  }
  function _M0MPB4Iter4nextGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result.$tag === 1) {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS113GRP319moonbit_2dcommunity7rabbita2js5ValueE;
      }
    } else {
      self.size_hint = _M0MPB4Iter4nextN6constrS114GRP319moonbit_2dcommunity7rabbita2js5ValueE;
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPB4Iter4IterGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS123GRP319moonbit_2dcommunity7rabbita2js5ValueE;
    }
    return new _M0TPB4IterGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, size_hint$2);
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
        return _M0MPC16string10StringView4findN6constrS244;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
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
  function _M0MPB3Map6valuesGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind = curr_entry.val;
          if (_bind === undefined) {
            break _L;
          } else {
            const _Some = _bind;
            const _x = _Some;
            const _value = _x.value;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_value);
          }
        } else {
          break _L;
        }
      }
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    }, len);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(self, key, value) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom2on(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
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
  function _M0FP36vectie18moongate_2dbrowser9dashboard5watch(promise) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "catch", [_M0FP36vectie18moongate_2dbrowser3dom6global("showError")]);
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
  function _M0FP36vectie18moongate_2dbrowser5setup9scope__of(row) {
    const app = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "app");
    return _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "providerAppType"), _M0FP36vectie18moongate_2dbrowser3dom4prop(app, "id"));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12provider__id(provider) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(provider, "id"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(provider, "providerId"));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup3app(row) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "app");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7app__id(row) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "id");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7binding(row) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "binding");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6target(row) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "bindingTarget"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "id")));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8identity(row, id) {
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    const matches = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers"), (p) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup12provider__id(p)) === id);
    let _tmp;
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) {
      let _tmp$2;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3yes(b, "installed")) {
        let _tmp$3;
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingMode");
        const _p$2 = "manual";
        if (!(_p === _p$2)) {
          _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(matches) === 1;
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
      const p = _M0FP36vectie18moongate_2dbrowser9dashboard2at(matches, 0);
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled") && !_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn")) {
        const config = _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "settingsConfig");
        const _p = _M0FP36vectie18moongate_2dbrowser5setup7app__id(row);
        const _tmp$2 = { _0: "app", _1: _p };
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
        const _tmp$3 = { _0: "target", _1: _p$2 };
        const _tmp$4 = { _0: "installed", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "installed") };
        const _tmp$5 = { _0: "address", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "configuredUrl") };
        const _tmp$6 = { _0: "expected", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "expectedUrl") };
        const _tmp$7 = { _0: "service", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "serviceConfigured") };
        const _tmp$8 = { _0: "workspace", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "workspaceInitialized") };
        const _tmp$9 = { _0: "takeover", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "takeoverEnabled") };
        const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(b, "bound");
        const _tmp$10 = { _0: "bound", _1: _p$3 };
        const _tmp$11 = { _0: "mode", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "bindingMode") };
        const _tmp$12 = { _0: "state", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "bindingState") };
        const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId");
        const _tmp$13 = { _0: "current", _1: _p$4 };
        const _tmp$14 = { _0: "provider", _1: id };
        const _p$5 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "baseUrl");
        const _tmp$15 = { _0: "endpoint", _1: _p$5 };
        const _p$6 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "apiFormat");
        const _tmp$16 = { _0: "format", _1: _p$6 };
        const _tmp$17 = { _0: "models", _1: _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping"), _M0FP36vectie18moongate_2dbrowser3dom3obj()) };
        const _p$7 = !_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled");
        const public_fields = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "enabled", _1: _p$7 }, { _0: "revision", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "routeRevision") }, { _0: "billing", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(config, "billingSource") }, { _0: "daily", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(config, "limitDailyUsd") }, { _0: "monthly", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(config, "limitMonthlyUsd") }, { _0: "enforcement", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(config, "limitMode") }, { _0: "next", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "next") }], 23));
        return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [public_fields]));
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4plan() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("bindingPlan");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4busy() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingPlanBusy"));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7pending(status) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4some(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "status") === status);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4rows() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("bindingRows");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8get__row(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5setup4rows(), (row) => _M0FP36vectie18moongate_2dbrowser5setup7app__id(row) === id);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4mark(item, status, note) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(item, "status", status);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(item, "note", note);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup9confirmed(row, id) {
    return !_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning") && (_M0FP36vectie18moongate_2dbrowser9dashboard3yes(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "bound") && _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "currentProviderId") === id);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12read__change(item) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadBindingRow", [_M0FP36vectie18moongate_2dbrowser5setup3app(item)]);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12render__planN6appendS641(panel, tag, title) {
    const el = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createElement", [tag]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(el, "textContent", title);
    _M0FP36vectie18moongate_2dbrowser3dom4call(panel, "appendChild", [el]);
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12render__plan() {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-change-plan");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5setup4plan()) === 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(panel, "innerHTML", "<h3>Staged app connections</h3><p>Apply writes each app configuration in order, stopping at the first problem. No automatic rollback.</p>");
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => {
      const title = `${_M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "affected")}: ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "before")} → ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "providerId")} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "status"))} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "note"))}`;
      _M0FP36vectie18moongate_2dbrowser5setup12render__planN6appendS641(panel, "p", title);
    });
    const uncertain = _M0FP36vectie18moongate_2dbrowser5setup7pending("uncertain");
    let _bind_buf = [{ _0: "Apply staged changes", _1: _M0FP36vectie18moongate_2dbrowser5setup11apply__plan, _2: _M0FP36vectie18moongate_2dbrowser5setup7pending("staged") && !uncertain }, { _0: "Reconcile uncertain changes", _1: _M0FP36vectie18moongate_2dbrowser5setup9reconcile, _2: uncertain }, { _0: "Discard reviewed plan", _1: () => {
      _M0FP36vectie18moongate_2dbrowser5setup7discard();
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }, _2: _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5setup4plan()) > 0 }];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _title = _foreach_element._0;
        const _action = _foreach_element._1;
        const _enabled = _foreach_element._2;
        const button = _M0FP36vectie18moongate_2dbrowser5setup12render__planN6appendS641(panel, "button", _title);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(button, "type", "button");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(button, "disabled", _M0FP36vectie18moongate_2dbrowser5setup4busy() || !_enabled);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(button, "onclick", () => _M0FP36vectie18moongate_2dbrowser9dashboard5watch(_action()));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11apply__plan() {
    return _M0FP36vectie18moongate_2dbrowser5setup7execute(false);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7execute(review) {
    if (_M0FP36vectie18moongate_2dbrowser5setup4busy() || !review && _M0FP36vectie18moongate_2dbrowser5setup7pending("uncertain")) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingPlanBusy", true);
    _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
    const attempt = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil()), (_discard_) => _M0FP36vectie18moongate_2dbrowser5setup4step(0, review));
    let result;
    if (review) {
      result = attempt;
    } else {
      const _p = (_discard_) => {
        if (!_M0FP36vectie18moongate_2dbrowser5setup7pending("uncertain")) {
          const item = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "status") === "staged");
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(item)) {
            _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "stale", "Could not recheck configuration; refresh and stage again");
          }
        }
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      };
      result = _M0FP36vectie18moongate_2dbrowser3dom4call(attempt, "catch", [_p]);
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(result, () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingPlanBusy", false);
      _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
      return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("refresh", []);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4step(index, review) {
    const state = review ? "uncertain" : "staged";
    const i = new _M0TPB8MutLocalGiE(index);
    while (true) {
      let _tmp;
      if (i.val < _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5setup4plan())) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(_M0FP36vectie18moongate_2dbrowser5setup4plan(), i.val), "status");
        _tmp = !(_p === state);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        i.val = i.val + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (i.val === _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5setup4plan())) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const item = _M0FP36vectie18moongate_2dbrowser9dashboard2at(_M0FP36vectie18moongate_2dbrowser5setup4plan(), i.val);
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(item, "providerId");
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5setup12read__change(item), (fresh) => {
      if (review) {
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(fresh, "warning")) {
          if (_M0FP36vectie18moongate_2dbrowser5setup9confirmed(fresh, id)) {
            _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "applied", "Read-back verified configuration; no second write");
          } else {
            _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "stale", "Read-back differs; refresh and explicitly stage a new change");
          }
        }
        return _M0FP36vectie18moongate_2dbrowser5setup4step(i.val + 1 | 0, true);
      }
      const _bind = _M0FP36vectie18moongate_2dbrowser5setup8identity(fresh, id);
      if (_bind === undefined) {
        _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "stale", "Could not recheck configuration; refresh and stage again");
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      } else {
        const _Some = _bind;
        const _snapshot = _Some;
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(item, "identity");
        if (!(_snapshot === _p)) {
          _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "stale", "Configuration changed; refresh and stage again");
          return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        }
        _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "uncertain", "Write attempted; read configuration before any retry");
        _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5setup7app__id(item);
        const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _p$2 }, { _0: "providerId", _1: id }], 2));
        const write = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("appBinding"), payload]);
        const read_back = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(write, (_discard_) => _M0FP36vectie18moongate_2dbrowser5setup12read__change(item));
        return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(read_back, (latest) => {
          if (!_M0FP36vectie18moongate_2dbrowser5setup9confirmed(latest, id)) {
            return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
          }
          _M0FP36vectie18moongate_2dbrowser5setup4mark(item, "applied", "Configuration verified; provider availability not tested");
          return _M0FP36vectie18moongate_2dbrowser5setup4step(i.val + 1 | 0, false);
        });
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7discard() {
    if (_M0FP36vectie18moongate_2dbrowser5setup4busy()) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingPlan", _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "status") === "uncertain"));
    _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
  }
  function _M0FP36vectie18moongate_2dbrowser5setup9reconcile() {
    return _M0FP36vectie18moongate_2dbrowser5setup7execute(true);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup5stage(id) {
    if (!_M0FP36vectie18moongate_2dbrowser5setup4busy()) {
      const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
        const provider = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectedBindingProvider", [id]));
        const _p = "";
        if (!(provider === _p)) {
          const key = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
          const prev = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "target") === key);
          const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(prev, "status");
          const _p$3 = "uncertain";
          if (!(_p$2 === _p$3)) {
            const _bind = _M0FP36vectie18moongate_2dbrowser5setup8identity(row, provider);
            if (_bind === undefined) {
              $panic("App or selected provider unavailable; refresh and review again");
              return;
            } else {
              const _Some = _bind;
              const _snapshot = _Some;
              const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
              if (_M0FP36vectie18moongate_2dbrowser9dashboard3yes(b, "bound") && _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId") === provider) {
                $panic("This app already uses that provider");
              }
              let _tmp;
              if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(prev, "status") === "staged") {
                const _p$4 = _M0FP36vectie18moongate_2dbrowser5setup7app__id(prev);
                _tmp = !(_p$4 === id);
              } else {
                _tmp = false;
              }
              if (_tmp) {
                if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(prev, "providerId") === provider) {
                  const _p$4 = "moondesk";
                  if (!(id === _p$4)) {
                    return undefined;
                  }
                } else {
                  $panic(_M0FP36vectie18moongate_2dbrowser9dashboard5label("This workspace already has a different staged provider."));
                }
              }
              const affected = new _M0TPB5ArrayGsE([], 0);
              _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5setup4rows(), (r) => {
                if (_M0FP36vectie18moongate_2dbrowser5setup6target(r) === key) {
                  _M0MPC15array5Array4pushGsE(affected, _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup3app(r), "label"));
                  return;
                } else {
                  return;
                }
              });
              const next = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => {
                const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "target");
                return !(_p$4 === key);
              });
              const _tmp$2 = { _0: "app", _1: _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), _M0FP36vectie18moongate_2dbrowser5setup3app(row)]) };
              const _tmp$3 = { _0: "target", _1: key };
              const _p$4 = _M0MPC15array5Array4joinGsE(affected, _M0FP36vectie18moongate_2dbrowser5setup5stageN6recordS685);
              const _tmp$4 = { _0: "affected", _1: _p$4 };
              const _tmp$5 = { _0: "providerId", _1: provider };
              const _p$5 = _M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "bound") ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId") : _M0FP36vectie18moongate_2dbrowser9dashboard5label("Not connected");
              const _tmp$6 = { _0: "before", _1: _p$5 };
              const _tmp$7 = { _0: "identity", _1: _snapshot };
              const _p$6 = "staged";
              const _tmp$8 = { _0: "status", _1: _p$6 };
              const _p$7 = "Awaiting explicit Apply";
              const draft = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "note", _1: _p$7 }], 8));
              _M0FP36vectie18moongate_2dbrowser3dom4call(next, "push", [draft]);
              _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingPlan", next);
              _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
              return;
            }
          } else {
            $panic("Reconcile the uncertain change before replacing it");
            return;
          }
        } else {
          $panic("Choose a provider first");
          return;
        }
      } else {
        $panic("Refresh the app list first");
        return;
      }
    } else {
      $panic("Wait for the binding plan to finish");
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4fact(row) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("connectionFacts", [row]);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8selector(id) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "[data-binding-provider=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
    const _p$2 = "\"]";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0FP36vectie18moongate_2dbrowser3dom5query(_tmp, _string_builder.val);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8selected(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup8selector(id), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4mode(choice) {
    const box = _M0FP36vectie18moongate_2dbrowser9dashboard3get(choice, "nextElementSibling");
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(box) ? "" : _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser3dom5query(box, "input:checked"), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7actions(row) {
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    const key = _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7app__id(row));
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed") && !_M0FP36vectie18moongate_2dbrowser9dashboard2no(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "detectionSupported")) {
      return "";
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingMode") === "manual") {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<button type=\"button\" class=\"button-secondary\" data-binding-action=\"manual\" data-app=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
      const _p$2 = "\">Manual Steps</button>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return _string_builder.val;
    }
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed")) {
      return "";
    }
    const providers = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers");
    const needs = !_M0FP36vectie18moongate_2dbrowser9dashboard4some(providers, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn"));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<button type=\"button\" data-binding-action=\"add-provider\" data-app=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
    const _p$2 = "\">Add Provider First</button>";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    const add = _string_builder.val;
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$3 = "<button type=\"button\" class=\"button-secondary\" data-binding-action=\"test-provider\" data-app=\"";
    _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, key);
    const _p$4 = "\">Review Provider</button>";
    _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
    const review = _string_builder$2.val;
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "managedBindingFound") && needs) {
      return add;
    }
    const saved = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(b, "bound") || _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingState") === "stale";
    if (!saved && !_M0FP36vectie18moongate_2dbrowser9dashboard4some(providers, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn") && !_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled"))) {
      return review;
    }
    const action = !saved ? "Connect App" : _M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "bound") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "selectionRequired") ? "Apply Provider" : "Repair Connection";
    let primary;
    if (needs) {
      primary = add;
    } else {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "<button type=\"button\" data-binding-action=\"bind\" data-label=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, action);
      const _p$6 = "\" data-app=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, key);
      const _p$7 = "\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      const _p$8 = "disabled";
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, saved ? ` ${_p$8}` : "");
      const _p$9 = ">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP36vectie18moongate_2dbrowser9dashboard4html(action));
      const _p$10 = "</button>";
      _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
      primary = _string_builder$3.val;
    }
    const secondary = saved && (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "selectionRequired") && !needs) ? review : "";
    let disconnect;
    if (saved) {
      const name = _M0FP36vectie18moongate_2dbrowser5setup6target(row) === "moon-workspace" ? "Disconnect workspace" : "Disconnect";
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "<button type=\"button\" class=\"danger-ghost\" data-binding-action=\"unbind\" data-app=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, key);
      const _p$6 = "\">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP36vectie18moongate_2dbrowser9dashboard4html(name));
      const _p$7 = "</button>";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      disconnect = _string_builder$3.val;
    } else {
      disconnect = "";
    }
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$5 = "<div class=\"inline-actions\">";
    _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, primary);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, secondary);
    const _p$6 = "\n<details class=\"local-menu\"><summary>";
    _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP36vectie18moongate_2dbrowser9dashboard4html("More"));
    const _p$7 = "</summary>\n<button type=\"button\" class=\"button-secondary\" data-binding-action=\"stage\" data-app=\"";
    _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, key);
    const _p$8 = "\">Stage change</button>\n<button type=\"button\" class=\"button-secondary\" data-binding-action=\"verify\" data-app=\"";
    _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, key);
    const _p$9 = "\">Verify</button>\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, disconnect);
    const _p$10 = "</details></div>";
    _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
    return _string_builder$3.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7account(row, id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers"), (p) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup12provider__id(p)) === id && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "builtIn"));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7billing(p) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("billingLabel", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "billing")]));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12route__error(next) {
    const message = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("localRouteErrors"), "get", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "error")]);
    const _p = "No eligible provider";
    return _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(message, _p)));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6source(p, compact) {
    const model = !compact && _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "model") ? ` · ${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "model"))}` : "";
    return `${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "name"))}${model} (${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7billing(p))})`;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12source__list(items, compact) {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(items) === 0) {
      return "";
    }
    const values = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(items, (p) => {
      _M0MPC15array5Array4pushGsE(values, _M0FP36vectie18moongate_2dbrowser5setup6source(p, compact));
    });
    return `: ${_M0MPC15array5Array4joinGsE(values, _M0FP36vectie18moongate_2dbrowser5setup12source__listN6recordS737)}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8forecast(next, scope, compact, saved) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(next)) {
      return "";
    }
    const lines = new _M0TPB5ArrayGsE([], 0);
    const policy = _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy");
    if (policy) {
      _M0MPC15array5Array4pushGsE(lines, `${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Routing policy active")}${_M0FP36vectie18moongate_2dbrowser5setup12source__list(_M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "candidates"), compact)}`);
    }
    const first = _M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "first");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "queue")) {
      let link;
      if (compact) {
        link = "";
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = " <button type=\"button\" class=\"button-secondary\" data-queue-scope=\"";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(scope));
        const _p$2 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Edit order"));
        const _p$3 = "</button>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        link = _string_builder.val;
      }
      const order = new _M0TPB5ArrayGsE([], 0);
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(first)) {
        _M0MPC15array5Array4pushGsE(order, _M0FP36vectie18moongate_2dbrowser5setup6source(first, compact));
      }
      const backups = _M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "backups");
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(backups)) {
        _M0FP36vectie18moongate_2dbrowser3dom4each(backups, (p) => {
          if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(p)) {
            _M0MPC15array5Array4pushGsE(order, _M0FP36vectie18moongate_2dbrowser5setup6source(p, compact));
            return;
          } else {
            return;
          }
        });
      }
      if (order.len === 0) {
        _M0MPC15array5Array4pushGsE(lines, `${_M0FP36vectie18moongate_2dbrowser5setup12route__error(next)}${_M0FP36vectie18moongate_2dbrowser5setup12source__list(_M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "restricted"), true)}${link}`);
      } else {
        _M0MPC15array5Array4pushGsE(lines, `${_M0FP36vectie18moongate_2dbrowser9dashboard4html(policy ? "Baseline queue" : "Queue order")}: ${_M0MPC15array5Array4joinGsE(order, _M0FP36vectie18moongate_2dbrowser5setup8forecastN6recordS742)}${link}`);
      }
      const direct = _M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "direct");
      if (!compact && (saved && (!policy && (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(direct) && _M0FP36vectie18moongate_2dbrowser9dashboard5field(next, "error") === "moongate_fallback_restricted")))) {
        let shared;
        if (scope === "openclaw") {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<span class=\"shared-impact\">";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Affects MoonDesk and MoonClaw"));
          const _p$2 = "</span>";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          shared = _string_builder.val;
        } else {
          shared = "";
        }
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<button type=\"button\" class=\"button-secondary\" data-direct-scope=\"";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(scope));
        const _p$2 = "\" data-provider-id=\"";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(direct, "id")));
        const _p$3 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Turn off backup and use"));
        const _p$4 = " ";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup6source(direct, true));
        const _p$5 = "</button> ";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, shared);
        _M0MPC15array5Array4pushGsE(lines, _string_builder.val);
      }
    } else {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "error") && !policy) {
        _M0MPC15array5Array4pushGsE(lines, _M0FP36vectie18moongate_2dbrowser5setup12route__error(next));
      } else {
        if (!policy && _M0FP36vectie18moongate_2dbrowser9dashboard5truth(first)) {
          _M0MPC15array5Array4pushGsE(lines, compact ? _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7billing(first)) : `${_M0FP36vectie18moongate_2dbrowser9dashboard4html("First choice")}: ${_M0FP36vectie18moongate_2dbrowser5setup6source(first, false)}`);
        }
      }
    }
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "over")) {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(next, "limitMode");
      const _p$2 = "stop";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0MPC15array5Array4pushGsE(lines, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(next, "limitMode") === "warn" ? "Limit reached: warning only" : "Limit reached: policy routes only"));
    }
    return _M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5setup8forecastN6recordS743);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8decisionN6optionS760(_env, mode, title, value) {
    const unchanged = _env._2;
    const row = _env._1;
    const scope = _env._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<label><input type=\"radio\" name=\"intent-";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7app__id(row)));
    const _p$2 = "\" value=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, mode);
    const _p$3 = "\"";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    const _p$4 = "checked";
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, unchanged ? ` ${_p$4}` : "");
    const _p$5 = ">\n<span><strong>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(title));
    const _p$6 = "</strong><br>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup8forecast(value, scope, true, false));
    const _p$7 = "</span></label>";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8decision(next, row, id, unchanged) {
    const scope = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup9scope__of(row));
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "priority")) {
      const summary = _M0FP36vectie18moongate_2dbrowser5setup8forecast(next, scope, true, false);
      if (unchanged && _M0FP36vectie18moongate_2dbrowser9dashboard5truth(next)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "error") ? "" : summary;
      }
      return summary === "" ? _M0FP36vectie18moongate_2dbrowser9dashboard4html("Refresh to check routing") : summary;
    }
    const _env = { _0: scope, _1: row, _2: unchanged };
    const fork = unchanged ? "" : "<div class=\"fork\" aria-hidden=\"true\">\n<svg viewBox=\"0 0 98 100\" preserveAspectRatio=\"none\">\n<path d=\"M8 50 H27 C49 50 54 25 76 25 H93 M88 20 L93 25 L88 30\" />\n<path d=\"M8 50 H27 C49 50 54 75 76 75 H93 M88 70 L93 75 L88 80\" />\n<circle cx=\"7\" cy=\"50\" r=\"5\" />\n</svg></div>";
    const keep = unchanged ? "" : _M0FP36vectie18moongate_2dbrowser5setup8decisionN6optionS760(_env, "default", "Change default only", next);
    const promote = _M0FP36vectie18moongate_2dbrowser5setup8decisionN6optionS760(_env, "promote", unchanged ? "Move to first place" : "Change default and use first", _M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "priority"));
    const note = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard3get(next, "queueOrder"), "includes", [id])) ? "" : _M0FP36vectie18moongate_2dbrowser9dashboard4html("This adds the account to the backup queue.");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<fieldset><legend>";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Choose what changes"));
    const _p$2 = "</legend>\n<div class=\"decision\">";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, fork);
    const _p$3 = "<div>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, keep);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, promote);
    const _p$4 = "</div></div>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, note);
    const _p$5 = "</fieldset>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup16disabled__option(select) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "selectedOptions"), "0"), "disabled");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11model__name(p) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "modelMapping"), "defaultModel"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "model"));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11show__model(p) {
    const model = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-model");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(model)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(model, "disabled", !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(p));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(model, "title", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Edit account model"));
    const _tmp = _M0FP36vectie18moongate_2dbrowser5setup11model__name(p);
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard5truth(p) ? "App default" : "—");
    const name = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(name));
    const _p$2 = "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><path d=\"m15 5 4 4M4 20l5-1L21 7l-4-4L5 15z\" /></svg>";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(model, "innerHTML", _string_builder.val);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup14update__choiceN6buttonS787(id, action) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "[data-binding-action=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, action);
    const _p$2 = "\"][data-app=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
    const _p$3 = "\"]";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return _M0FP36vectie18moongate_2dbrowser3dom5query(_tmp, _string_builder.val);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup14update__choice(select) {
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "dataset"), "bindingProvider");
    const apply = _M0FP36vectie18moongate_2dbrowser5setup14update__choiceN6buttonS787(id, "bind");
    const stage = _M0FP36vectie18moongate_2dbrowser5setup14update__choiceN6buttonS787(id, "stage");
    const preview = _M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "preview");
    const waiting = !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(preview) || (_M0FP36vectie18moongate_2dbrowser5setup16disabled__option(select) || _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingBusy"), "has", [id])));
    const intent = _M0FP36vectie18moongate_2dbrowser5setup4mode(select);
    const unchanged = _M0FP36vectie18moongate_2dbrowser9dashboard3has(select, "sameDefault");
    const priority = _M0FP36vectie18moongate_2dbrowser9dashboard3has(preview, "priority");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(apply)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(apply, "hidden", unchanged && !priority);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(apply, "disabled", waiting || priority && intent === "");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(apply, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label(intent === "promote" ? "Use first" : _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(apply, "dataset"), "label")));
    }
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(stage)) {
      let _tmp;
      if (waiting) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (unchanged) {
          _tmp$2 = true;
        } else {
          let _tmp$3;
          if (priority) {
            const _p = "default";
            _tmp$3 = !(intent === _p);
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        }
        _tmp = _tmp$2;
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(stage, "disabled", _tmp);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7preview(select, row) {
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(select, "value");
    const cell = _M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "nextElementSibling");
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    const unchanged = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(b, "bound") && id === _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId");
    _M0FP36vectie18moongate_2dbrowser5setup11show__model(_M0FP36vectie18moongate_2dbrowser5setup7account(row, id));
    const cancel = _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "[data-binding-action=\"cancel\"]");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(cancel)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(cancel, "hidden", unchanged || id === "");
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(select, "sameDefault", unchanged);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "preview", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(cell, "textContent", "");
    _M0FP36vectie18moongate_2dbrowser5setup14update__choice(select);
    let _tmp;
    if (id === "") {
      _tmp = true;
    } else {
      let _tmp$2;
      if (_M0FP36vectie18moongate_2dbrowser5setup16disabled__option(select)) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        if (unchanged) {
          let _tmp$4;
          if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "next"), "queue")) {
            _tmp$4 = true;
          } else {
            const _p = "details:not([open])";
            _tmp$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(select, "closest", [_p]));
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(cell, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Loading…"));
    const round = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "previewRound", round);
    const _p = _M0FP36vectie18moongate_2dbrowser5setup7app__id(row);
    const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _p }, { _0: "previewProviderId", _1: id }], 2));
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url("appBinding", payload)]), (result) => {
      let _tmp$2;
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(select, "isConnected")) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(select, "value");
        if (!(_p$2 === id)) {
          _tmp$3 = true;
        } else {
          _tmp$3 = !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "previewRound"), round);
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      const next = _M0FP36vectie18moongate_2dbrowser9dashboard3has(result, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "data") : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(select, "preview", next);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(cell, "innerHTML", _M0FP36vectie18moongate_2dbrowser5setup8decision(next, row, id, unchanged));
      _M0FP36vectie18moongate_2dbrowser5setup14update__choice(select);
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup10on__change(event) {
    const input = _M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target");
    const _p = ".binding-preview input";
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(input, "matches", [_p]))) {
      const _p$2 = ".binding-preview";
      const box = _M0FP36vectie18moongate_2dbrowser3dom4call(input, "closest", [_p$2]);
      _M0FP36vectie18moongate_2dbrowser5setup14update__choice(_M0FP36vectie18moongate_2dbrowser3dom4prop(box, "previousElementSibling"));
      return undefined;
    }
    const _p$2 = "[data-binding-provider]";
    const select = _M0FP36vectie18moongate_2dbrowser3dom4call(input, "closest", [_p$2]);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      return undefined;
    }
    const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "dataset"), "bindingProvider"));
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
      const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts");
      const _p$3 = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
      _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "set", [_p$3, _M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "value")]);
      _M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser5setup7preview(select, row));
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6choice(row) {
    const _p = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
    const key = _p;
    const drafts = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts");
    const saved = _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "bound") ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "currentProviderId") : "";
    const draft = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(drafts, "get", [key]));
    let _tmp;
    const _p$2 = "";
    if (!(draft === _p$2)) {
      _tmp = !(saved === draft);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const p = _M0FP36vectie18moongate_2dbrowser5setup7account(row, draft);
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(p) && !_M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled")) {
        return draft;
      }
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(drafts, "delete", [key]);
    return saved;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7compareN4rankS822(row) {
    const p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "priority");
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(p) ? 100 : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [p]);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7compare(a, b) {
    const p = _M0FP36vectie18moongate_2dbrowser5setup7compareN4rankS822(a) - _M0FP36vectie18moongate_2dbrowser5setup7compareN4rankS822(b) | 0;
    if (p !== 0) {
      return p;
    }
    let _bind_buf = ["installed", "bound"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5setup7binding(a), key);
        const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5setup7binding(b), key);
        if (!(_p === _p$2)) {
          return _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5setup7binding(a), key) ? -1 : 1;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(a), "label"), "localeCompare", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(b), "label")]);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7disable(target_node, selector) {
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(target_node, "querySelectorAll", [selector]), (el) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "disabled", true);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838(title, value) {
    return `<div><span>${_M0FP36vectie18moongate_2dbrowser9dashboard4html(title)}</span><strong>${value}</strong></div>`;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8dispatchN4nameS839(p) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "name"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "id")));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8dispatch(groups, current) {
    const facts = _M0FP36vectie18moongate_2dbrowser5setup4fact(_M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "row"));
    const selected = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "selected");
    const first = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "first");
    const next = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "next");
    const state = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "state");
    const model = _M0FP36vectie18moongate_2dbrowser5setup11model__name(selected);
    let first_label;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(first)) {
      let extra;
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(first, "billing")) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(first, "billing");
        const _p$2 = "unknown";
        _tmp = !(_p === _p$2);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        extra = ` · ${_M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser5setup7billing(first))}`;
      } else {
        extra = "";
      }
      first_label = `${_M0FP36vectie18moongate_2dbrowser5setup8dispatchN4nameS839(first)}${extra}`;
    } else {
      first_label = _M0FP36vectie18moongate_2dbrowser9dashboard4html(!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(selected) ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(state, "label") : !_M0FP36vectie18moongate_2dbrowser9dashboard3has(state, "running") ? "Routing stopped" : _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy") ? "Routing policy active" : _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "error") ? "Route blocked" : "Unavailable");
    }
    let scope;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(groups) > 1) {
      const choices = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0FP36vectie18moongate_2dbrowser3dom4each(groups, (g) => {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<option data-i18n-scope=\"content\" value=\"";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup6target(_M0FP36vectie18moongate_2dbrowser9dashboard3get(g, "row"))));
        const _p$2 = "\"";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard4same(g, current);
        const _p$4 = "selected";
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _p$3 ? ` ${_p$4}` : "");
        const _p$5 = ">";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(g, "names")));
        const _p$6 = "</option>";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        const _p$7 = _string_builder.val;
        choices.val = `${choices.val}${_p$7}`;
      });
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<select id=\"dispatch-scope\" aria-label=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Current scope"));
      const _p$2 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, choices.val);
      const _p$3 = "</select>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      scope = _string_builder.val;
    } else {
      scope = _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "names"));
    }
    const opened = !_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden");
    const fields = `${_M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838("Current scope", scope)}${_M0FP36vectie18moongate_2dbrowser9dashboard5truth(selected) ? `${_M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838("Default account", _M0FP36vectie18moongate_2dbrowser5setup8dispatchN4nameS839(selected))}${_M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838("Default model", _M0FP36vectie18moongate_2dbrowser9dashboard5truth(model) ? _M0FP36vectie18moongate_2dbrowser9dashboard7content(model) : _M0FP36vectie18moongate_2dbrowser9dashboard4html("App default"))}${_M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838("First choice", first_label)}` : _M0FP36vectie18moongate_2dbrowser5setup8dispatchN4cellS838("Connection status", first_label)}`;
    const title = _M0FP36vectie18moongate_2dbrowser9dashboard4html(opened ? "Close" : _M0FP36vectie18moongate_2dbrowser9dashboard5truth(selected) ? "Switch" : "Set up");
    const bar = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-bar");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(bar, "hidden", false);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, fields);
    const _p = "<button type=\"button\" class=\"button-secondary\" id=\"dispatch-switch\" aria-controls=\"binding-editor\" aria-expanded=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGbE(_string_builder, opened);
    const _p$2 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
    const _p$3 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(bar, "innerHTML", _string_builder.val);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup10disclosure(row, scope, states) {
    const activity = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "activity");
    const latest = _M0FP36vectie18moongate_2dbrowser9dashboard3get(activity, "latest");
    const detail = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("recentActivity", [activity]));
    if (detail === "") {
      return `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Send a message in the app to verify delivery.")}</small>`;
    }
    const title = _M0FP36vectie18moongate_2dbrowser9dashboard4html(scope === "openclaw" ? "Shared activity" : "Activity");
    let description;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(latest)) {
      const refused = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("unsentRoute", [latest]);
      const items = new _M0TPB5ArrayGsE([], 0);
      let _bind_buf = [_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(refused, "name"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(latest, "providerName")), _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("requestResult", [latest]), _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("routeTime", [latest])];
      let _bind_len = 3;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const value = _bind$2[_];
          if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(value)) {
            _M0MPC15array5Array4pushGsE(items, _M0FP36vectie18moongate_2dbrowser9dashboard7content(value));
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      description = `: ${_M0MPC15array5Array4joinGsE(items, _M0FP36vectie18moongate_2dbrowser5setup10disclosureN6recordS863)}`;
    } else {
      description = "";
    }
    const opened = _M0FP36vectie18moongate_2dbrowser9dashboard4some(states, (s) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(s, "tone") === "bad");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<details class=\"activity-proof\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    const _p$2 = "open";
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, opened ? ` ${_p$2}` : "");
    const _p$3 = ">\n<summary>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, description);
    const _p$4 = "</summary>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, detail);
    const _p$5 = "</details>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8priority(facts) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("priorityNotice", [facts]));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7options(row) {
    const providers = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers"), (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3yes(p, "builtIn"));
    const custom = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("sortedProviderRows", [providers]);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(custom) === 0) {
      return "";
    }
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    const current = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId");
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "bound") && _M0FP36vectie18moongate_2dbrowser9dashboard4some(custom, (p) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup12provider__id(p)) === current) ? current : "";
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    if (id === "") {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<option value=\"\" disabled selected>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Choose provider"));
      const _p$2 = "</option>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      const _p$3 = _string_builder.val;
      out.val = `${out.val}${_p$3}`;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(custom, (p) => {
      const key = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup12provider__id(p));
      const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "name"), _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "providerName"), key)));
      const paused = _M0FP36vectie18moongate_2dbrowser9dashboard2no(p, "enabled");
      const suffix = paused ? ` (${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Paused")})` : "";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<option value=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(key));
      const _p$2 = "\" data-i18n-scope=\"content\"";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      const _p$3 = id === key;
      const _p$4 = "selected";
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _p$3 ? ` ${_p$4}` : "");
      const _p$5 = "disabled";
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, paused ? ` ${_p$5}` : "");
      const _p$6 = ">";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(`${name}${suffix}`));
      const _p$7 = "</option>";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      const _p$8 = _string_builder.val;
      out.val = `${out.val}${_p$8}`;
    });
    return out.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup14provider__cell(row) {
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed") || _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingMode") === "manual") {
      return "";
    }
    const choices = _M0FP36vectie18moongate_2dbrowser5setup7options(row);
    if (choices === "") {
      return "";
    }
    const key = _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7app__id(row));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<label for=\"dispatch-account\">";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("New default account"));
    const _p$2 = "</label>\n<select id=\"dispatch-account\" data-binding-provider=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
    const _p$3 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, choices);
    const _p$4 = "</select><div class=\"binding-preview\" aria-live=\"polite\"></div>\n<span id=\"model-label\">";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Default model"));
    const _p$5 = "</span>\n<button type=\"button\" id=\"dispatch-model\" aria-describedby=\"model-label\" class=\"button-secondary\" disabled></button>\n<button type=\"button\" class=\"button-secondary\" data-binding-action=\"cancel\" data-app=\"";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
    const _p$6 = "\" hidden>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Cancel"));
    const _p$7 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8recovery(facts, key) {
    const selected = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "selected");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(selected)) {
      return "";
    }
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "state"), "enabled")) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<button class=\"button-secondary recover\" data-binding-action=\"resume\" data-app=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
      const _p$2 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Resume provider"));
      const _p$3 = "</button>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return _string_builder.val;
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "next"), "error") === "moongate_provider_quota_exhausted") {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<button class=\"button-secondary recover\" data-account=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(selected, "id")));
      const _p$2 = "\" data-scope=\"";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(facts, "scope")));
      const _p$3 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("View limits"));
      const _p$4 = "</button>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      return _string_builder.val;
    } else {
      return "";
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup15shared__details(group) {
    const detail = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0FP36vectie18moongate_2dbrowser3dom4each(group, (row) => {
      const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
      const checks = new _M0TPB5ArrayGsE([], 0);
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) {
        _M0MPC15array5Array4pushGsE(checks, _M0FP36vectie18moongate_2dbrowser9dashboard5label("Connection unavailable"));
      } else {
        _M0MPC15array5Array4pushGsE(checks, _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed") ? "Installed" : "Not installed"));
        let _bind_buf = [_M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS911, _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS912, _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN5tupleS913];
        let _bind_len = 3;
        const _bind = _bind_len;
        const _bind$2 = _bind_buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            const _foreach_element = _bind$2[_];
            const _key = _foreach_element._0;
            const _positive = _foreach_element._1;
            const _negative = _foreach_element._2;
            if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(b, _key))) {
              _M0MPC15array5Array4pushGsE(checks, _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, _key) ? _positive : _negative));
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<small>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "label")));
      const _p$2 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0MPC15array5Array4joinGsE(checks, _M0FP36vectie18moongate_2dbrowser5setup15shared__detailsN6recordS914)));
      const _p$3 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _p$4 = _string_builder.val;
      detail.val = `${detail.val}${_p$4}`;
    });
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<details class=\"binding-impact\"><summary>";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Switching or disconnecting affects both apps."));
    const _p$2 = "</summary>\n";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, detail.val);
    const _p$3 = "<small>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Changes the shared provider entry. Codex settings stay unchanged."));
    const _p$4 = "</small></details>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7summaryN7addressS932(b, key) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, key);
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label("Unknown");
    return _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7summary(row, state) {
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    const stale = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingState") === "stale";
    let drift;
    if (stale && !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "configuredUrl"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "expectedUrl"))) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<small>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Actual address"));
      const _p$2 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup7summaryN7addressS932(b, "configuredUrl"));
      const _p$3 = "</small>\n<small>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Expected address"));
      const _p$4 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup7summaryN7addressS932(b, "expectedUrl"));
      const _p$5 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      drift = _string_builder.val;
    } else {
      drift = "";
    }
    const models = _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "modelDrift");
    let mismatch;
    if (stale && _M0FP36vectie18moongate_2dbrowser9dashboard5truth(models)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<small>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("App model"));
      const _p$2 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(models, "configured")));
      const _p$3 = "</small>\n<small>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Gateway model"));
      const _p$4 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(models, "expected")));
      const _p$5 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      mismatch = _string_builder.val;
    } else {
      mismatch = "";
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard5field(state, "section");
    let status;
    switch (_bind) {
      case "setup": {
        status = "";
        break;
      }
      case "manual": {
        status = "";
        break;
      }
      case "other": {
        status = "";
        break;
      }
      default: {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<span class=\"app-status ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(state, "tone")));
        const _p$2 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(state, "label")));
        const _p$3 = "</span>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        status = _string_builder.val;
      }
    }
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "<div class=\"app-health\"><h3>";
    _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "label")));
    const _p$5 = "</h3>";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, status);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, drift);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, mismatch);
    const _p$6 = "</div>";
    _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
    return _string_builder$2.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6editor(current) {
    const row = _M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "row");
    const group = _M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "group");
    const states = _M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "states");
    const facts = _M0FP36vectie18moongate_2dbrowser5setup4fact(row);
    const next = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "next");
    const scope = _M0FP36vectie18moongate_2dbrowser9dashboard5field(facts, "scope");
    const selected = _M0FP36vectie18moongate_2dbrowser9dashboard3has(facts, "selected");
    const key = _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7app__id(row));
    const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(row);
    let queue;
    let _tmp;
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) {
      let _tmp$2;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed")) {
        let _tmp$3;
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingMode");
        const _p$2 = "manual";
        if (!(_p === _p$2)) {
          _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard4some(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providers"), (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "builtIn"));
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
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<button type=\"button\" class=\"text-action\" data-queue-scope=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(scope));
      const _p$2 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Manage queue"));
      const _p$3 = "</button>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      queue = _string_builder.val;
    } else {
      queue = "";
    }
    let controls;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<button class=\"button-secondary\" data-refresh>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Refresh"));
      const _p$2 = "</button>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      controls = _string_builder.val;
    } else {
      controls = _M0FP36vectie18moongate_2dbrowser9dashboard2no(b, "workspaceInitialized") && _M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "installed") ? "<code>moonclaw onboard init</code>" : `${_M0FP36vectie18moongate_2dbrowser5setup14provider__cell(row)}${_M0FP36vectie18moongate_2dbrowser5setup7actions(row)}`;
    }
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingErrors");
    const _p = _M0FP36vectie18moongate_2dbrowser5setup7app__id(row);
    const error = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "get", [_p]));
    let warning;
    const _p$2 = "";
    if (!(error === _p$2)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "<p class=\"route-issue\" role=\"alert\">";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(error));
      const _p$4 = "</p>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      warning = _string_builder.val;
    } else {
      warning = "";
    }
    const prediction = _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "over") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "error") && _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "state"), "enabled")) ? _M0FP36vectie18moongate_2dbrowser5setup8forecast(next, scope, false, true) : "";
    let preview;
    const _p$3 = "";
    if (!(prediction === _p$3)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "<div class=\"forecast\">";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, prediction);
      const _p$5 = "</div>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      preview = _string_builder.val;
    } else {
      preview = "";
    }
    let title;
    if (!selected) {
      title = _M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "names");
    } else {
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard4size(group) > 1 ? "Switch shared account" : "Switch account");
      title = _p$4;
    }
    const impact = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group) > 1 ? _M0FP36vectie18moongate_2dbrowser5setup15shared__details(group) : "";
    let stale;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4some(group, (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(r), "bindingState") === "stale")) {
      const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group);
      let _tmp$3;
      if (_p$4 <= 0) {
        _tmp$3 = new _M0TPB5ArrayGsE([], 0);
      } else {
        const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$4);
        let _tmp$4 = 0;
        while (true) {
          const _p$6 = _tmp$4;
          if (_p$6 < _p$4) {
            const _p$7 = _M0FP36vectie18moongate_2dbrowser5setup7summary(_M0FP36vectie18moongate_2dbrowser9dashboard2at(group, _p$6), _M0FP36vectie18moongate_2dbrowser9dashboard2at(states, _p$6));
            _p$5.buf[_p$6] = _p$7;
            _tmp$4 = _p$6 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _p$5;
      }
      stale = _M0MPC15array5Array4joinGsE(_tmp$3, _M0FP36vectie18moongate_2dbrowser5setup6editorN6recordS948);
    } else {
      stale = "";
    }
    let last;
    if (selected) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "<section class=\"last-delivery\"><h3>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Last request"));
      const _p$5 = "</h3>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup10disclosure(row, scope, states));
      const _p$6 = "</section>";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      last = _string_builder.val;
    } else {
      last = "";
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "<section data-binding-row=\"";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
    const _p$5 = "\" class=\"connection-item\">\n<div class=\"editor-head\"><h2>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(title));
    const _p$6 = "</h2>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, queue);
    const _p$7 = "</div>\n";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, impact);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, stale);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup8priority(facts));
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, preview);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup8recovery(facts, key));
    const _p$8 = "\n<div class=\"connection-controls\">";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, controls);
    const _p$9 = "</div>";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, warning);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, last);
    const _p$10 = "</section>";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12index__entry(item) {
    const group = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "group");
    const states = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "states");
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group);
    let items;
    if (_p <= 0) {
      items = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          const _p$4 = _M0FP36vectie18moongate_2dbrowser9dashboard2at(states, _p$3);
          const _p$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$6 = "<span class=\"app-pair\">";
          _p$5.val = `${_p$5.val}${_p$6}`;
          _M0MPB13StringBuilder13write__objectGsE(_p$5, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(_M0FP36vectie18moongate_2dbrowser9dashboard2at(group, _p$3)), "label")));
          const _p$7 = "<span class=\"app-status ";
          _p$5.val = `${_p$5.val}${_p$7}`;
          _M0MPB13StringBuilder13write__objectGsE(_p$5, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_p$4, "tone")));
          const _p$8 = "\">";
          _p$5.val = `${_p$5.val}${_p$8}`;
          _M0MPB13StringBuilder13write__objectGsE(_p$5, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_p$4, "label")));
          const _p$9 = "</span></span>";
          _p$5.val = `${_p$5.val}${_p$9}`;
          const _p$10 = _p$5.val;
          _p$2.buf[_p$3] = _p$10;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      items = _p$2;
    }
    const shared = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group) > 1 ? `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Shared configuration")}</small>` : "";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "<button type=\"button\" data-target=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup6target(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "row"))));
    const _p$3 = "\" aria-controls=\"binding-editor\">";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MPC15array5Array4joinGsE(items, _M0FP36vectie18moongate_2dbrowser5setup12index__entryN6recordS978));
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, shared);
    const _p$4 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8sections(data, render, root) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("connectionSections", [data, render, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("expandedGroups", [root])]));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12render__rows(data) {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingRows", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4call(data, "slice", []), "sort", [_M0FP36vectie18moongate_2dbrowser5setup7compare]));
    const index = _M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-index");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(index)) {
      return undefined;
    }
    const groups = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    const scroll = _M0FP36vectie18moongate_2dbrowser9dashboard3get(index, "scrollTop");
    const body = _M0FP36vectie18moongate_2dbrowser5setup8sections(_M0FP36vectie18moongate_2dbrowser5setup4rows(), (item) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(item, "absent")) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<div class=\"absent-app\">";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "names")));
        const _p$2 = "<span>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Not detected"));
        const _p$3 = "</span></div>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        return _string_builder.val;
      } else {
        _M0FP36vectie18moongate_2dbrowser3dom4call(groups, "push", [item]);
        return _M0FP36vectie18moongate_2dbrowser5setup12index__entry(item);
      }
    }, index);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(index, "innerHTML", body);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(index, "scrollTop", scroll);
    const preferred = _M0FP36vectie18moongate_2dbrowser3dom6global("preferredBindingProvider");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("preferredBindingProvider", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    const matched = _M0FP36vectie18moongate_2dbrowser9dashboard4find(groups, (g) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser5setup9scope__of(_M0FP36vectie18moongate_2dbrowser9dashboard3get(g, "row")), _M0FP36vectie18moongate_2dbrowser9dashboard3get(preferred, "scope")));
    const current = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(matched) ? matched : _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard4find(groups, (g) => _M0FP36vectie18moongate_2dbrowser5setup6target(_M0FP36vectie18moongate_2dbrowser9dashboard3get(g, "row")) === _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("dispatchTarget"))), _M0FP36vectie18moongate_2dbrowser9dashboard2at(groups, 0));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-status"), "hidden", true);
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-editor");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(current));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-bar"), "hidden", !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(current));
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(current)) {
      return undefined;
    }
    const row = _M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "row");
    const key = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchTarget", key);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(matched) && _M0FP36vectie18moongate_2dbrowser9dashboard3has(preferred, "id")) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts"), "set", [key, _M0FP36vectie18moongate_2dbrowser9dashboard3get(preferred, "id")]);
    }
    const _p = "button[data-target]";
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(index, "querySelectorAll", [_p]), (button) => {
      const pressed = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(button, "dataset"), "target") === key;
      const _p$2 = "aria-pressed";
      const _p$3 = pressed ? "true" : "false";
      _M0FP36vectie18moongate_2dbrowser3dom4call(button, "setAttribute", [_p$2, _p$3]);
      if (pressed) {
        const _p$4 = "details";
        const section = _M0FP36vectie18moongate_2dbrowser3dom4call(button, "closest", [_p$4]);
        if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(section)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(section, "open", true);
          return;
        } else {
          return;
        }
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5setup8dispatch(groups, current);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(panel, "innerHTML", _M0FP36vectie18moongate_2dbrowser5setup6editor(current));
    const select = _M0FP36vectie18moongate_2dbrowser3dom5query(panel, "[data-binding-provider]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(select)) {
      const id = _M0FP36vectie18moongate_2dbrowser5setup6choice(row);
      const entries = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "from", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "options")]);
      let _tmp;
      const _p$2 = "";
      if (!(id === _p$2)) {
        _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard4some(entries, (o) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(o, "value") === id);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(select, "value", id);
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser5setup7preview(select, row));
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(matched) && _M0FP36vectie18moongate_2dbrowser9dashboard3has(preferred, "focus")) {
        _M0FP36vectie18moongate_2dbrowser3dom4call(select, "focus", []);
      }
    }
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingBusy");
    const _p$2 = _M0FP36vectie18moongate_2dbrowser5setup7app__id(row);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "has", [_p$2]))) {
      _M0FP36vectie18moongate_2dbrowser5setup7disable(panel, "button,input,select");
    }
    _M0FP36vectie18moongate_2dbrowser5setup12render__plan();
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11run__action(id, action) {
    const active = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingBusy");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(active, "has", [id]))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(active, "add", [id]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingErrors"), "delete", [id]);
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "[data-binding-row=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
    const _p$2 = "\"] :is(button,select,input)";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0FP36vectie18moongate_2dbrowser5setup7disable(_tmp, _string_builder.val);
    const start = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil()), (_discard_) => _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(action, [id]));
    const _p$3 = (err) => {
      const message = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(err, "message"), _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("String", [err]));
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingErrors"), "set", [id, message]);
    };
    const result = _M0FP36vectie18moongate_2dbrowser3dom4call(start, "catch", [_p$3]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(result, () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(active, "delete", [id]);
      return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderBindingRows", [_M0FP36vectie18moongate_2dbrowser5setup4rows()]);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup9on__click(event) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target");
    const _p = "button[data-binding-action]";
    const button = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "closest", [_p]);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
      return undefined;
    }
    const dataset = _M0FP36vectie18moongate_2dbrowser9dashboard3get(button, "dataset");
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(dataset, "app");
    const action = _M0FP36vectie18moongate_2dbrowser9dashboard5field(dataset, "bindingAction");
    _L: {
      switch (action) {
        case "stage": {
          let _try_err;
          _L$2: {
            _L$3: {
              const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
                _M0FP36vectie18moongate_2dbrowser5setup5stage(id);
                return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
              }, undefined);
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                const _err = _bind;
                _try_err = _err._0;
                break _L$3;
              }
              break _L$2;
            }
            const _Error_ = _try_err;
            const _e = _Error_._0;
            _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("showError", [_e]);
          }
          return;
        }
        case "bind": {
          break _L;
        }
        case "unbind": {
          break _L;
        }
        case "resume": {
          break _L;
        }
        case "verify": {
          break _L;
        }
        case "manual": {
          const _p$2 = "connect";
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("navigateToPage", [_p$2]);
          return;
        }
        default: {
          const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
            return undefined;
          }
          if (action === "cancel") {
            const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts");
            const _p$3 = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
            _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "delete", [_p$3]);
            _M0FP36vectie18moongate_2dbrowser5setup12render__rows(_M0FP36vectie18moongate_2dbrowser5setup4rows());
            const select = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-account");
            if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
              _M0FP36vectie18moongate_2dbrowser3dom4call(select, "focus", []);
              return;
            } else {
              return;
            }
          } else {
            if (action === "test-provider" || action === "add-provider") {
              const provider = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("configuredConnectionProvider", [row]);
              let key;
              if (action === "add-provider") {
                const _p$3 = "";
                key = _p$3;
              } else {
                const _p$3 = _M0FP36vectie18moongate_2dbrowser5setup8selected(id);
                key = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p$3, _M0FP36vectie18moongate_2dbrowser5setup12provider__id(provider));
              }
              _M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("openDispatchAccount", [button, row, key]));
              return;
            } else {
              return;
            }
          }
        }
      }
    }
    let callback;
    switch (action) {
      case "bind": {
        callback = "bindApp";
        break;
      }
      case "unbind": {
        callback = "unbindApp";
        break;
      }
      case "resume": {
        callback = "resumeProvider";
        break;
      }
      default: {
        callback = "verifyBinding";
      }
    }
    _M0FP36vectie18moongate_2dbrowser5setup11run__action(id, _M0FP36vectie18moongate_2dbrowser3dom6global(callback));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12bind__events() {
    const root = _M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-rows");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(root)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser3dom2on(root, "click", _M0FP36vectie18moongate_2dbrowser5setup9on__click);
    _M0FP36vectie18moongate_2dbrowser3dom2on(root, "change", _M0FP36vectie18moongate_2dbrowser5setup10on__change);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7refresh() {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("invalidateSharedReads", []);
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("refresh", []);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6change(id, disconnect) {
    if (_M0FP36vectie18moongate_2dbrowser5setup4busy()) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Wait for the binding plan to finish");
    }
    const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
      const key = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4some(_M0FP36vectie18moongate_2dbrowser5setup4plan(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "target") === key && _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "status") === "uncertain")) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Reconcile the uncertain change before changing this app");
      }
      const provider = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectedBindingProvider", [id]));
      if (!disconnect && provider === "") {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Choose a provider before connecting the app");
      }
      const choice = _M0FP36vectie18moongate_2dbrowser5setup8selector(id);
      const intent = _M0FP36vectie18moongate_2dbrowser5setup4mode(choice);
      const promote = !disconnect && intent === "promote";
      if (!disconnect && (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(choice, "preview"), "priority") && intent === "")) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Choose what changes"));
      }
      const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: id }], 1));
      let write;
      if (disconnect) {
        write = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("deleteJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("appBinding"), payload]), (_discard_) => {
          const select = _M0FP36vectie18moongate_2dbrowser5setup8selector(id);
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
            _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(select, "value", "");
          }
          return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        });
      } else {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(payload, "providerId", provider);
        if (promote) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(payload, "promote", true);
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(payload, "priorityOnly", _M0FP36vectie18moongate_2dbrowser9dashboard3get(choice, "sameDefault"));
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(payload, "preview", _M0FP36vectie18moongate_2dbrowser9dashboard3get(choice, "preview"));
        }
        write = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("appBinding"), payload]);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(write, _M0FP36vectie18moongate_2dbrowser5setup7refresh), (_discard_) => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts"), "delete", [key]);
        const current = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
        const b = _M0FP36vectie18moongate_2dbrowser5setup7binding(current);
        const verified = disconnect ? !_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "bound") && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "managedBindingFound") : _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "bindingState") === "bound" && (_M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "currentProviderId") === provider && (!promote || _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "queueHead") === provider));
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(current) || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(current, "warning") || !verified)) {
          return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Could not verify the change. Check the app configuration."));
        }
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label(disconnect ? "Disconnected" : "Configuration verified");
        return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("showToast", [_p]);
      });
    } else {
      return _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Refresh the app list first");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup3all(values) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [values]);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup10generation() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("setupLoadGeneration");
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12first__value(probe, keys) {
    const data = _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(data) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(data)) {
      const _bind = keys.len;
      const _bind$2 = keys.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, key);
          if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
            return value;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4good(probe, keys) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok")) {
      return false;
    }
    const value = _M0FP36vectie18moongate_2dbrowser5setup12first__value(probe, keys);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
      return keys.len === 0;
    }
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value)) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(value);
    }
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value)) {
      const n = value;
      return n > 0;
    }
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value)) {
      return _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateClass", [value])), _M0FP36vectie18moongate_2dbrowser5setup4goodN6recordS1065);
    }
    return true;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4list(id, entries) {
    const el = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      return undefined;
    }
    const body = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind = entries.len;
    const _bind$2 = entries.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _name = _foreach_element._0;
        const _value = _foreach_element._1;
        const _ok = _foreach_element._2;
        const _p = _ok ? "ok" : _value;
        const tone = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateClass", [_p]));
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "<div class=\"setup-row\"><span>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_name));
        const _p$3 = "</span><strong class=\"";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(tone));
        const _p$4 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_value));
        const _p$5 = "</strong></div>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        const _p$6 = _string_builder.val;
        body.val = `${body.val}${_p$6}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(el, "innerHTML", body.val);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11probe__text(probe, keys, fallback) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok")) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard5field(probe, "error");
    }
    const value = _M0FP36vectie18moongate_2dbrowser5setup12first__value(probe, keys);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(value) ? (fallback === "" ? "Available" : fallback) : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateText", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup5state(id, value, good) {
    const el = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(el, "textContent", value);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(el, "className", good ? "state good" : "state warn");
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5setup15render__details(probes) {
    const runtime = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 0);
    const proxy = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 1);
    const mcp = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 2);
    const plugin = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 3);
    const applied = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 4);
    const settings = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 5);
    let authenticated = 0;
    const accounts = new _M0TPB5ArrayGUssbEE([], 0);
    let _bind_buf = ["Codex OAuth", "GitHub Copilot"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const name = _bind$2[i];
        const probe = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, i + 6 | 0);
        const flags = new _M0TPB5ArrayGsE(["authenticated", "hasAccount", "loggedIn"], 3);
        if (_M0FP36vectie18moongate_2dbrowser5setup4good(probe, flags)) {
          authenticated = authenticated + 1 | 0;
        }
        _M0MPC15array5Array4pushGsE(flags, "status");
        _M0MPC15array5Array4pushGsE(accounts, { _0: name, _1: _M0FP36vectie18moongate_2dbrowser5setup11probe__text(probe, flags, "No account"), _2: _M0FP36vectie18moongate_2dbrowser5setup4good(probe, flags) });
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$2;
    if (authenticated > 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, authenticated);
      const _p = " active";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _tmp$2 = _string_builder.val;
    } else {
      _tmp$2 = "No accounts";
    }
    _M0FP36vectie18moongate_2dbrowser5setup5state("setup-auth-state", _tmp$2, authenticated > 0);
    _M0FP36vectie18moongate_2dbrowser5setup4list("setup-auth-rows", accounts);
    const running = _M0FP36vectie18moongate_2dbrowser9dashboard3has(proxy, "ok") && _M0FP36vectie18moongate_2dbrowser9dashboard3yes(proxy, "data");
    const status = running ? "Running" : "Stopped";
    _M0FP36vectie18moongate_2dbrowser5setup5state("setup-runtime-state", status, running);
    const portable = _M0FP36vectie18moongate_2dbrowser9dashboard3has(runtime, "ok") ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateText", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(runtime, "data")])) : "Unavailable";
    _M0FP36vectie18moongate_2dbrowser5setup4list("setup-runtime-rows", new _M0TPB5ArrayGUssbEE([{ _0: "Local request gateway", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3has(proxy, "ok") ? status : _M0FP36vectie18moongate_2dbrowser9dashboard5field(proxy, "error"), _2: running }, { _0: "Portable storage (advanced)", _1: _M0FP36vectie18moongate_2dbrowser5setup11probe__text(runtime, new _M0TPB5ArrayGsE([], 0), portable), _2: _M0FP36vectie18moongate_2dbrowser9dashboard3has(runtime, "ok") }, { _0: "MoonGate settings", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3has(settings, "ok") ? "Loaded" : _M0FP36vectie18moongate_2dbrowser9dashboard5field(settings, "error"), _2: _M0FP36vectie18moongate_2dbrowser9dashboard3has(settings, "ok") }], 3));
    const keys = ["servers", "items"];
    const count = _M0FP36vectie18moongate_2dbrowser9dashboard3has(mcp, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("recordCount", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(mcp, "data"), keys]) : 0;
    const exists = _M0FP36vectie18moongate_2dbrowser5setup4good(plugin, new _M0TPB5ArrayGsE(["exists"], 1));
    const detected = count > 0 || (exists || _M0FP36vectie18moongate_2dbrowser9dashboard3has(applied, "ok") && _M0FP36vectie18moongate_2dbrowser9dashboard3yes(applied, "data"));
    _M0FP36vectie18moongate_2dbrowser5setup5state("setup-mcp-state", detected ? "Detected" : "None", detected);
    let _tmp$3;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(mcp, "ok")) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, count);
      const _p = " configured";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _tmp$3 = _string_builder.val;
    } else {
      _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(mcp, "error");
    }
    _M0FP36vectie18moongate_2dbrowser5setup4list("setup-mcp-rows", new _M0TPB5ArrayGUssbEE([{ _0: "MCP connections", _1: _tmp$3, _2: count > 0 }, { _0: "Claude extension file", _1: _M0FP36vectie18moongate_2dbrowser5setup11probe__text(plugin, new _M0TPB5ArrayGsE(["exists"], 1), "Unavailable"), _2: exists }, { _0: "Claude extension active", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3has(applied, "ok") ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateText", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(applied, "data")])) : _M0FP36vectie18moongate_2dbrowser9dashboard5field(applied, "error"), _2: _M0FP36vectie18moongate_2dbrowser9dashboard3yes(applied, "data") }], 3));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup8warnings(warn) {
    const _p = warn ? 1 : 0;
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: _p }], 1));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup7details() {
    const round = _M0FP36vectie18moongate_2dbrowser5setup10generation() + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("setupLoadGeneration", round);
    const data = _M0FP36vectie18moongate_2dbrowser5setup4rows();
    const requests = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    let _bind_buf = ["portableMode", "proxyRunning", "mcpServers", "pluginClaudeStatus", "pluginClaudeApplied", "settings"];
    let _bind_len = 6;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser3dom4call(requests, "push", [_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(key)])]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$2 = ["codex_oauth", "github_copilot"];
    let _bind_len$2 = 2;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const provider = _bind$4[_];
        const path = _M0FP36vectie18moongate_2dbrowser9dashboard3url("authStatus", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "authProvider", _1: provider }], 1)));
        _M0FP36vectie18moongate_2dbrowser3dom4call(requests, "push", [_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [path])]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5setup3all(requests), (probes) => {
      if (_M0FP36vectie18moongate_2dbrowser5setup10generation() !== round) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: 0 }, { _0: "stale", _1: true }], 2));
      }
      _M0FP36vectie18moongate_2dbrowser5setup15render__details(probes);
      return _M0FP36vectie18moongate_2dbrowser5setup8warnings(_M0FP36vectie18moongate_2dbrowser9dashboard4some(data, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) || _M0FP36vectie18moongate_2dbrowser9dashboard4some(probes, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok")));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup11graph__test(provider, scope) {
    const latest = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("savedProviderTestResult", [provider, scope, _M0FP36vectie18moongate_2dbrowser5setup12provider__id(provider)]);
    const passed = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(latest, "networkRequestPerformed") && _M0FP36vectie18moongate_2dbrowser9dashboard3yes(latest, "success");
    const tone = !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(latest) ? "warn" : passed ? "good" : "bad";
    const title = !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(latest) ? "Not tested" : passed ? "Tested: passed" : "Tested: failed";
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passed", _1: passed }, { _0: "tone", _1: tone }, { _0: "label", _1: title }], 3));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup14graph__account(provider, scope) {
    const result = _M0FP36vectie18moongate_2dbrowser5setup11graph__test(provider, scope);
    const available = _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard2no(provider, "enabled") ? "Provider paused" : "Available for routing");
    const caption = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("providerCaption", [provider]));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<button type=\"button\" class=\"account-link\" data-account=\"";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(provider, "id")));
    const _p$2 = "\" data-scope=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(scope));
    const _p$3 = "\">\n";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, caption);
    const _p$4 = "<small>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, available);
    const _p$5 = " · ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(result, "label")));
    const _p$6 = "</small></button>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup4line(solid, observed) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<span aria-hidden=\"true\" class=\"route-line";
    _string_builder.val = `${_string_builder.val}${_p}`;
    const _p$2 = "solid";
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, solid ? ` ${_p$2}` : "");
    const _p$3 = "observed";
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, observed ? ` ${_p$3}` : "");
    const _p$4 = "\"></span>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12graph__paths(row, facts) {
    const scope = _M0FP36vectie18moongate_2dbrowser9dashboard5field(facts, "scope");
    const first = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "first");
    const sent = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "sent");
    const selected_id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "selected"), "id");
    const first_id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(first, "id");
    const last_id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(sent, "providerId");
    const shown = new _M0TPB5ArrayGsE([], 0);
    let _bind_buf = [selected_id, first_id, last_id];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        let _tmp$2;
        const _p = "";
        if (!(id === _p)) {
          _tmp$2 = !_M0MPC15array5Array8containsGsE(shown, id);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          _M0MPC15array5Array4pushGsE(shown, id);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const candidates = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers"), (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "builtIn") || selected_id === _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "id"));
    const paths = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind$3 = shown.len;
    const _bind$4 = shown.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const id = _bind$4[_];
        const p = _M0FP36vectie18moongate_2dbrowser9dashboard4find(candidates, (item) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(item, "id") === id);
        const receiving = id === last_id;
        const flags = new _M0TPB5ArrayGsE([], 0);
        if (id === selected_id) {
          _M0MPC15array5Array4pushGsE(flags, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Default provider"));
        }
        if (id === first_id && !(id === selected_id)) {
          _M0MPC15array5Array4pushGsE(flags, _M0FP36vectie18moongate_2dbrowser9dashboard4html("First choice"));
        }
        if (receiving) {
          _M0MPC15array5Array4pushGsE(flags, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Last sent to"));
        }
        const title = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(p) ? _M0FP36vectie18moongate_2dbrowser5setup14graph__account(p, scope) : receiving ? _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(sent, "providerName"), id)) : _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(first, "name"));
        let proof;
        if (receiving) {
          const model = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(sent, "sentModel"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(sent, "model"));
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<small>";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(model));
          const _p$2 = " · ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("routeTime", [sent])));
          const _p$3 = "</small>";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          proof = _string_builder.val;
        } else {
          proof = "";
        }
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<div class=\"route-end";
        _string_builder.val = `${_string_builder.val}${_p}`;
        const _p$2 = "observed";
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, receiving ? ` ${_p$2}` : "");
        const _p$3 = "\">\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup4line(id === selected_id || receiving, receiving));
        const _p$4 = "\n<div><small>";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MPC15array5Array4joinGsE(flags, _M0FP36vectie18moongate_2dbrowser5setup12graph__pathsN6recordS1156));
        const _p$5 = "</small>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, proof);
        const _p$6 = "</div></div>";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        const _p$7 = _string_builder.val;
        paths.val = `${paths.val}${_p$7}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const others = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0FP36vectie18moongate_2dbrowser3dom4each(candidates, (p) => {
      if (!_M0MPC15array5Array8containsGsE(shown, _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "id"))) {
        const _p = _M0FP36vectie18moongate_2dbrowser5setup14graph__account(p, scope);
        others.val = `${others.val}${_p}`;
        return;
      } else {
        return;
      }
    });
    const extra = others.val;
    return { _0: paths.val, _1: extra === "" ? "" : `<p>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Other saved providers")}</p>${extra}` };
  }
  function _M0FP36vectie18moongate_2dbrowser5setup5graph(data) {
    const root = _M0FP36vectie18moongate_2dbrowser9dashboard4node("connection-graph-routes");
    const expanded = new _M0TPB5ArrayGsE([], 0);
    const _p = "details[open]";
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(root, "querySelectorAll", [_p]), (el) => {
      _M0MPC15array5Array4pushGsE(expanded, _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "dataset"), "graphSection"));
    });
    const body = _M0FP36vectie18moongate_2dbrowser5setup8sections(data, (item) => {
      const row = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "row");
      const group = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "group");
      const states = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "states");
      const names = _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "names"));
      let status;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(group) > 1) {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group);
        let _tmp;
        if (_p$2 <= 0) {
          _tmp = new _M0TPB5ArrayGsE([], 0);
        } else {
          const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$2);
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = `${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(_M0FP36vectie18moongate_2dbrowser9dashboard2at(group, _p$4)), "label"))}: ${_M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(states, _p$4), "label"))}`;
              _p$3.buf[_p$4] = _p$5;
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp = _p$3;
        }
        status = _M0MPC15array5Array4joinGsE(_tmp, _M0FP36vectie18moongate_2dbrowser5setup5graphN6recordS1193);
      } else {
        status = _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard2at(states, 0), "label"));
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(item, "absent")) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "<div class=\"absent-app\">";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, names);
        const _p$3 = "<span>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, status);
        const _p$4 = "</span></div>";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        return _string_builder.val;
      }
      const facts = _M0FP36vectie18moongate_2dbrowser5setup4fact(row);
      const selected = _M0FP36vectie18moongate_2dbrowser9dashboard3has(facts, "selected");
      const next = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "next");
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5setup7app__id(row));
      const _bind = _M0FP36vectie18moongate_2dbrowser5setup12graph__paths(row, facts);
      const _paths = _bind._0;
      const _others = _bind._1;
      const button = _M0FP36vectie18moongate_2dbrowser9dashboard4size(group) > 1 ? status : `${names}<small>${status}</small>`;
      let route;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy")) {
        route = "Routing policy active";
      } else {
        const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "routeLabel");
        const _p$2 = "Local AI route";
        route = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p$2));
      }
      const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5setup3app(row), "routePath");
      const _p$2 = "MoonGate local API";
      const path = _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p$2));
      let review;
      if (selected && _M0FP36vectie18moongate_2dbrowser9dashboard4some(states, (s) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(s, "section") === "attention")) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "<button class=\"text-action\" data-connection=\"";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
        const _p$4 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Review connection"));
        const _p$5 = "</button>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        review = _string_builder.val;
      } else {
        review = "";
      }
      let shown;
      const _p$3 = "";
      if (!(_paths === _p$3)) {
        shown = _paths;
      } else {
        const title = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "bindingMode") === "manual" ? "Manual setup" : "Review connection";
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$4 = "<div class=\"route-end\">";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup4line(false, false));
        const _p$5 = "<button class=\"text-action\" data-connection=\"";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
        const _p$6 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(title));
        const _p$7 = "</button></div>";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        shown = _string_builder.val;
      }
      let issue;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "error") && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(next, "policy")) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$4 = "<p class=\"route-issue\">";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup12route__error(next));
        const _p$5 = "</p>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        issue = _string_builder.val;
      } else {
        issue = "";
      }
      const prediction = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(next) ? `<p>${_M0FP36vectie18moongate_2dbrowser5setup8forecast(next, _M0FP36vectie18moongate_2dbrowser9dashboard5field(facts, "scope"), false, true)}</p>` : "";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "<section class=\"route-map\">\n<div class=\"route-lane\"><button type=\"button\" class=\"app-link\" data-connection=\"";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
      const _p$5 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, button);
      const _p$6 = "</button>\n";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup4line(selected, _M0FP36vectie18moongate_2dbrowser9dashboard3has(facts, "sent")));
      const _p$7 = "\n<div class=\"route-middle\"><strong>MoonGate</strong><small>";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(route));
      const _p$8 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, review);
      const _p$9 = "</div>\n<div>";
      _string_builder.val = `${_string_builder.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, shown);
      const _p$10 = "</div></div>";
      _string_builder.val = `${_string_builder.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5setup8priority(facts));
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, issue);
      const _p$11 = "\n<details class=\"graph-detail\" data-graph-section=\"";
      _string_builder.val = `${_string_builder.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, id);
      const _p$12 = "\"";
      _string_builder.val = `${_string_builder.val}${_p$12}`;
      const _p$13 = _M0MPC15array5Array8containsGsE(expanded, _M0FP36vectie18moongate_2dbrowser5setup7app__id(row));
      const _p$14 = "open";
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _p$13 ? ` ${_p$14}` : "");
      const _p$15 = ">\n<summary>";
      _string_builder.val = `${_string_builder.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Connection details"));
      const _p$16 = "</summary><code>";
      _string_builder.val = `${_string_builder.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
      const _p$17 = "</code>";
      _string_builder.val = `${_string_builder.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, prediction);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _others);
      const _p$18 = "\n</details></section>";
      _string_builder.val = `${_string_builder.val}${_p$18}`;
      return _string_builder.val;
    }, root);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(root, "innerHTML", body);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6groups(data) {
    const _bind = [];
    const entries = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
    const result = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    _M0FP36vectie18moongate_2dbrowser3dom4each(data, (row) => {
      const key = _M0FP36vectie18moongate_2dbrowser5setup6target(row);
      const _bind$2 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(entries, key);
      let group;
      if (_bind$2.$tag === 1) {
        const _Some = _bind$2;
        group = _Some._0;
      } else {
        const value = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(entries, key, value);
        _M0FP36vectie18moongate_2dbrowser3dom4call(result, "push", [value]);
        group = value;
      }
      _M0FP36vectie18moongate_2dbrowser3dom4call(group, "push", [row]);
    });
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser5setup9load__rowN7requestS1237(key, app) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3url(key, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: app }], 1)));
  }
  function _M0FP36vectie18moongate_2dbrowser5setup9load__row(item, read) {
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "id");
    const scope = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "providerAppType"), id);
    const first_reader = !_M0FP36vectie18moongate_2dbrowser3dom6absent(read) ? read : _M0FP36vectie18moongate_2dbrowser3dom6global("safeGetJson");
    const first = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(first_reader, [_M0FP36vectie18moongate_2dbrowser5setup9load__rowN7requestS1237("appBinding", id)]);
    const second = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("sharedGetJson", [_M0FP36vectie18moongate_2dbrowser5setup9load__rowN7requestS1237("providerCreate", scope)]);
    const requests = [first, second];
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5setup3all(requests), (probes) => {
      const b = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 0);
      const p = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 1);
      let binding;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "ok")) {
        binding = _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "data");
      } else {
        const _tmp = { _0: "appType", _1: id };
        const _tmp$2 = { _0: "installed", _1: false };
        const _tmp$3 = { _0: "bound", _1: false };
        const _p = "manual";
        const _tmp$4 = { _0: "bindingMode", _1: _p };
        const _p$2 = "unavailable";
        binding = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "bindingState", _1: _p$2 }, { _0: "detectionError", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "error") }], 6));
      }
      const providers = _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("objectRows", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "data")]) : _M0FP36vectie18moongate_2dbrowser9dashboard5array();
      const _tmp = { _0: "app", _1: item };
      const _tmp$2 = { _0: "binding", _1: binding };
      const _tmp$3 = { _0: "providers", _1: providers };
      const _p = !_M0FP36vectie18moongate_2dbrowser9dashboard3has(b, "ok") || !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok");
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "warning", _1: _p }], 4));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup10load__apps(activity) {
    const apps = _M0FP36vectie18moongate_2dbrowser3dom6global("frameworkApps");
    const requests = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser9dashboard4size(apps), (i) => {
      const item = _M0FP36vectie18moongate_2dbrowser9dashboard2at(apps, i);
      if (!activity) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadBindingRow", [item]);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadBindingRow", [item, _M0FP36vectie18moongate_2dbrowser3dom6global("sharedGetJson")]), (row) => {
        const facts = _M0FP36vectie18moongate_2dbrowser5setup4fact(row);
        const selected = _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "selected");
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(selected)) {
          return row;
        }
        const _p = "activity";
        const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "view", _1: _p }, { _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(facts, "scope") }, { _0: "providerId", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(selected, "id") }], 3));
        return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("sharedGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url("usageLogs", payload)]), (probe) => {
          const activity$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data") : _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "failed", _1: true }], 1));
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "activity", activity$2);
          return row;
        });
      });
    });
    return _M0FP36vectie18moongate_2dbrowser5setup3all(requests);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup12load__status(options) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5setup10load__apps(true), (data) => {
      _M0FP36vectie18moongate_2dbrowser5setup12render__rows(data);
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(options, "graph")) {
        _M0FP36vectie18moongate_2dbrowser5setup5graph(data);
      }
      return _M0FP36vectie18moongate_2dbrowser5setup8warnings(_M0FP36vectie18moongate_2dbrowser9dashboard4some(data, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "activity"), "failed")));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup13load__summary() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5setup10load__apps(false), (data) => {
      const unavailable = _M0FP36vectie18moongate_2dbrowser9dashboard4some(data, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning"));
      const _bind = [];
      const scopes = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
      _M0FP36vectie18moongate_2dbrowser3dom4each(data, (row) => {
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(scopes, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5setup9scope__of(row)), _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providers"));
      });
      let count = 0;
      const _it = _M0MPB3Map6valuesGsRP319moonbit_2dcommunity7rabbita2js5ValueE(scopes);
      while (true) {
        const _bind$2 = _M0MPB4Iter4nextGRP319moonbit_2dcommunity7rabbita2js5ValueE(_it);
        if (_bind$2.$tag === 1) {
          const _Some = _bind$2;
          const _providers = _Some._0;
          count = count + _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(_providers, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "builtIn"))) | 0;
          continue;
        } else {
          break;
        }
      }
      const verified = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(data, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5setup4fact(row), "selected")));
      let title;
      if (unavailable) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label("Unavailable");
        title = _p;
      } else {
        title = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("compact", [verified]);
      }
      const _p = "framework-total";
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("text", [_p, title]);
      const _p$2 = "framework-detail";
      const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard5label("Verified app bindings");
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("text", [_p$2, _p$3]);
      let _tmp;
      if (unavailable) {
        _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      } else {
        const _p$4 = count;
        _tmp = _p$4;
      }
      const stats = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "providerCount", _1: _tmp }, { _0: "frameworkErrorCount", _1: 0 }], 2));
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("mergeReadinessState", [stats]);
      return _M0FP36vectie18moongate_2dbrowser5setup8warnings(unavailable);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5setup16resume__provider(id) {
    const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
    const provider = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "currentProviderId");
    if (provider === "") {
      return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Choose a default provider"));
    }
    const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser5setup9scope__of(row) }, { _0: "resumeProviderId", _1: provider }], 2));
    const request = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("providerUpdate"), payload]);
    const _p = (err) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(err, "message") === "provider_selection_changed" ? _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("The default changed. Check the app connection.")) : _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "reject", [err]);
    const result = _M0FP36vectie18moongate_2dbrowser3dom4call(request, "catch", [_p]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(result, _M0FP36vectie18moongate_2dbrowser5setup7refresh);
  }
  function _M0FP36vectie18moongate_2dbrowser5setup6verify(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadSetupStatus", []), (_discard_) => {
      const row = _M0FP36vectie18moongate_2dbrowser5setup8get__row(id);
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(row) || _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "warning")) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6reject(_M0FP36vectie18moongate_2dbrowser9dashboard5label("Connection unavailable"));
      }
      const message = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5setup7binding(row), "bindingState") === "bound" ? "Configuration verified" : "Not connected";
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label(message);
      return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("showToast", [_p]);
    });
  }
  (() => {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingRows", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingPlan", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("preferredBindingProvider", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    let _bind_buf = ["bindingErrors", "bindingDrafts"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const name = _bind$2[_];
        const args = [];
        const map = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(name, map);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const args = [];
    const busy = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Set"), args);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("bindingBusy", busy);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "dispatchTarget", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setupLoadGeneration", 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindingPlanBusy", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindingTarget", _M0FP36vectie18moongate_2dbrowser5setup6target);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectedBindingProvider", _M0FP36vectie18moongate_2dbrowser5setup8selected);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "stageBindingChange", _M0FP36vectie18moongate_2dbrowser5setup5stage);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "discardBindingPlan", _M0FP36vectie18moongate_2dbrowser5setup7discard);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "applyBindingPlan", _M0FP36vectie18moongate_2dbrowser5setup11apply__plan);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "reconcileBindingPlan", _M0FP36vectie18moongate_2dbrowser5setup9reconcile);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderBindingPlan", _M0FP36vectie18moongate_2dbrowser5setup12render__plan);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindApp", (id) => _M0FP36vectie18moongate_2dbrowser5setup6change(id, false));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "unbindApp", (id) => _M0FP36vectie18moongate_2dbrowser5setup6change(id, true));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resumeProvider", _M0FP36vectie18moongate_2dbrowser5setup16resume__provider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "verifyBinding", _M0FP36vectie18moongate_2dbrowser5setup6verify);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "runBindingAction", _M0FP36vectie18moongate_2dbrowser5setup11run__action);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindSetupEvents", _M0FP36vectie18moongate_2dbrowser5setup12bind__events);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadBindingRow", _M0FP36vectie18moongate_2dbrowser5setup9load__row);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadSetupStatus", _M0FP36vectie18moongate_2dbrowser5setup12load__status);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadConnectionSummary", _M0FP36vectie18moongate_2dbrowser5setup13load__summary);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setSetupState", _M0FP36vectie18moongate_2dbrowser5setup5state);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadSetupDetails", _M0FP36vectie18moongate_2dbrowser5setup7details);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderBindingRows", _M0FP36vectie18moongate_2dbrowser5setup12render__rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionGraphTestState", _M0FP36vectie18moongate_2dbrowser5setup11graph__test);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderConnectionGraph", _M0FP36vectie18moongate_2dbrowser5setup5graph);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "routePreview", _M0FP36vectie18moongate_2dbrowser5setup8forecast);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "updateChoice", _M0FP36vectie18moongate_2dbrowser5setup14update__choice);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "previewBinding", _M0FP36vectie18moongate_2dbrowser5setup7preview);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindingGroups", _M0FP36vectie18moongate_2dbrowser5setup6groups);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindingActions", _M0FP36vectie18moongate_2dbrowser5setup7actions);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionRecovery", _M0FP36vectie18moongate_2dbrowser5setup8recovery);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWssbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "dispatchChoice", _M0FP36vectie18moongate_2dbrowser5setup6choice);
  })();
})();
