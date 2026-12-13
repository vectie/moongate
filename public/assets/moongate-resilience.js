// Generated from MoonBit in browser/resilience. See browser/README.md.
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
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object = (n) => Object.is(typeof n, "object");
  function _M0TPB8MutLocalGbE(param0) {
    this.val = param0;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  function _M0TPB5ArrayGUssbEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS356 = { _0: "circuit-failure-threshold", _1: "failureThreshold", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS357 = { _0: "circuit-success-threshold", _1: "successThreshold", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS358 = { _0: "circuit-timeout-seconds", _1: "timeoutSeconds", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS359 = { _0: "circuit-error-rate-threshold", _1: "errorRateThreshold", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS360 = { _0: "circuit-min-requests", _1: "minRequests", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS361 = { _0: "stream-timeout-secs", _1: "timeoutSecs", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS362 = { _0: "stream-max-retries", _1: "maxRetries", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS363 = { _0: "stream-degraded-threshold-ms", _1: "degradedThresholdMs", _2: true };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS364 = { _0: "stream-codex-model", _1: "codexModel", _2: false };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS365 = { _0: "stream-claude-model", _1: "claudeModel", _2: false };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS366 = { _0: "stream-gemini-model", _1: "geminiModel", _2: false };
  var _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS367 = { _0: "stream-test-prompt", _1: "testPrompt", _2: false };
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser10resilience12limits__textN5tupleS311 = { _0: "daily", _1: "Day" };
  var _M0FP36vectie18moongate_2dbrowser10resilience12limits__textN5tupleS312 = { _0: "monthly", _1: "Month" };
  var _M0FP36vectie18moongate_2dbrowser10resilience12limits__textN6recordS313 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser10resilience15render__resultsN6recordS275 = new _M0TPC16string10StringView(" | ", 0, 3);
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
  function _M0MPC15array5Array4joinGsE(self, separator) {
    return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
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
  function _M0FP36vectie18moongate_2dbrowser3dom6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "getElementById", [id]);
  }
  function _M0IP36vectie18moongate_2dbrowser10resilience4FormPB2Eq5equal(_x_166, _x_167) {
    if (_x_166 === 0) {
      if (_x_167 === 0) {
        return true;
      } else {
        return false;
      }
    } else {
      if (_x_167 === 1) {
        return true;
      } else {
        return false;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience6invoke(name, args) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name, args);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5label(s) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience6invoke("uiLabel", [s]));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience7escaped(s) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience6invoke("escapeHtml", [s]));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience7billing(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience6invoke("billingLabel", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5field(row, keys, fallback) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience6invoke("firstString", [row, keys, fallback]));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience15provider__label(row) {
    const id = _M0FP36vectie18moongate_2dbrowser10resilience5field(row, ["providerId", "id"], "");
    const name = _M0FP36vectie18moongate_2dbrowser10resilience5field(row, ["providerName", "name"], id);
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "id", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "name", name);
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience3get(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? _M0FP36vectie18moongate_2dbrowser3dom6global("undefined") : _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5input(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience3get(_M0FP36vectie18moongate_2dbrowser3dom6by__id(id), "value"));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience18selected__provider() {
    return _M0FP36vectie18moongate_2dbrowser10resilience5input("resilience-provider");
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience17render__providers(providers) {
    const select = _M0FP36vectie18moongate_2dbrowser3dom6by__id("resilience-provider");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(select)) {
      return "";
    }
    const previous = _M0FP36vectie18moongate_2dbrowser10resilience18selected__provider();
    const restore = new _M0TPB8MutLocalGbE(false);
    const options = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0FP36vectie18moongate_2dbrowser3dom4each(providers, (p) => {
      const item = _M0FP36vectie18moongate_2dbrowser10resilience15provider__label(p);
      const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "id"));
      if (id === previous) {
        restore.val = true;
      }
      const name = _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "name")));
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<option value=\"";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(id));
      const _p$2 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
      const _p$3 = "</option>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _p$4 = _string_builder.val;
      options.val = `${options.val}${_p$4}`;
    });
    const html = options.val;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(select, "innerHTML", html === "" ? "<option value=\"\">No providers</option>" : html);
    if (restore.val) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(select, "value", previous);
    }
    return _M0FP36vectie18moongate_2dbrowser10resilience18selected__provider();
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience6append(target, cls, html) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _p = "div";
    const div = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(div, "className", cls);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(div, "innerHTML", html);
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "appendChild", [div]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5truth(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience13render__stack(id, rows, empty, action, inventory) {
    const target = _M0FP36vectie18moongate_2dbrowser3dom6by__id(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", "");
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(rows, "length");
    if (n === 0) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<div class=\"row-card\"><strong>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser10resilience5label(empty)));
      const _p$2 = "</strong></div>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", _string_builder.val);
      return undefined;
    }
    const remove = action === "remove-failover";
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
        const entry = _M0FP36vectie18moongate_2dbrowser10resilience15provider__label(row);
        const id$2 = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "id");
        const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser10resilience6invoke("content", [_M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "name")]));
        const key = _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser3dom4text(id$2));
        const found = _M0FP36vectie18moongate_2dbrowser3dom4call(inventory, "get", [id$2]);
        const provider = _M0FP36vectie18moongate_2dbrowser3dom6absent(found) ? row : found;
        const config = _M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "settingsConfig");
        const source = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser10resilience5truth(config) ? config : provider, "billingSource");
        let number;
        if (remove) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, i + 1 | 0);
          const _p = ". ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          number = _string_builder.val;
        } else {
          number = "";
        }
        let move_action;
        if (remove && i !== 0) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<button type=\"button\" class=\"button-secondary\" data-resilience-action=\"first\" data-provider-id=\"";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "\">";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser10resilience5label("Move to first")));
          const _p$3 = "</button>";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          move_action = _string_builder.val;
        } else {
          move_action = "";
        }
        const cls = remove ? "danger-ghost" : "button-secondary";
        const title = remove ? "Remove" : "Add";
        const billing_title = _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser10resilience5label("Billing source"));
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<div>\n  <strong>";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, number);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$2 = "</strong>\n  <small>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, billing_title);
        const _p$3 = ": ";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0FP36vectie18moongate_2dbrowser10resilience7billing(source)));
        const _p$4 = "</small>\n</div>\n";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, move_action);
        const _p$5 = "\n<button type=\"button\" class=\"";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, cls);
        const _p$6 = "\" data-resilience-action=\"";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(action));
        const _p$7 = "\" data-provider-id=\"";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
        const _p$8 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
        const _p$9 = "</button>";
        _string_builder.val = `${_string_builder.val}${_p$9}`;
        const html = _string_builder.val;
        _M0FP36vectie18moongate_2dbrowser10resilience6append(target, "row-card", html);
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience6string(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience15render__results(rows) {
    const target = _M0FP36vectie18moongate_2dbrowser3dom6by__id("stream-check-results");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", "");
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(rows, "length");
    if (n === 0) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(target, "innerHTML", "<div class=\"log-item\"><strong>No connection-test results</strong><small>Run Connection Test to check configured providers.</small></div>");
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      const pair = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [row]));
      const id = pair ? _M0FP36vectie18moongate_2dbrowser10resilience6string(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, 0)) : _M0FP36vectie18moongate_2dbrowser10resilience5field(row, ["providerId", "id"], "-");
      const result = pair ? _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, 1) : row;
      const status = _M0FP36vectie18moongate_2dbrowser10resilience5field(result, ["status", "message"], "unknown");
      const model = _M0FP36vectie18moongate_2dbrowser10resilience5field(result, ["modelUsed", "model"], "");
      const elapsed = _M0FP36vectie18moongate_2dbrowser10resilience5field(result, ["responseTimeMs"], "");
      const parts = new _M0TPB5ArrayGsE([status], 1);
      const _p = "";
      if (!(model === _p)) {
        _M0MPC15array5Array4pushGsE(parts, model);
      }
      const _p$2 = "";
      if (!(elapsed === _p$2)) {
        _M0MPC15array5Array4pushGsE(parts, `${elapsed} ms`);
      }
      const detail = _M0FP36vectie18moongate_2dbrowser10resilience7escaped(_M0MPC15array5Array4joinGsE(parts, _M0FP36vectie18moongate_2dbrowser10resilience15render__resultsN6recordS275));
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "<strong>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10resilience7escaped(id));
      const _p$4 = "</strong><small>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, detail);
      const _p$5 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0FP36vectie18moongate_2dbrowser10resilience6append(target, "log-item", _string_builder.val);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience15backup__previewN6sourceS289(p) {
    return `${_M0FP36vectie18moongate_2dbrowser10resilience6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(p, "name"))} (${_M0FP36vectie18moongate_2dbrowser10resilience7billing(_M0FP36vectie18moongate_2dbrowser3dom4prop(p, "billing"))})`;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience15backup__preview(next) {
    if (!_M0FP36vectie18moongate_2dbrowser10resilience5truth(next)) {
      return "";
    }
    if (_M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "policy"))) {
      return _M0FP36vectie18moongate_2dbrowser10resilience5label("Routing policy active");
    }
    const first = _M0FP36vectie18moongate_2dbrowser3dom4prop(next, "first");
    let on;
    if (_M0FP36vectie18moongate_2dbrowser10resilience5truth(first)) {
      on = _M0FP36vectie18moongate_2dbrowser10resilience15backup__previewN6sourceS289(first);
    } else {
      const message = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("localRouteErrors"), "get", [_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "error")]));
      on = _M0FP36vectie18moongate_2dbrowser10resilience5label(message === "" ? "No eligible provider" : message);
    }
    const direct = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "queue")) ? _M0FP36vectie18moongate_2dbrowser3dom4prop(next, "direct") : first;
    const off = _M0FP36vectie18moongate_2dbrowser10resilience5truth(direct) ? _M0FP36vectie18moongate_2dbrowser10resilience15backup__previewN6sourceS289(direct) : _M0FP36vectie18moongate_2dbrowser10resilience5label("No eligible provider");
    return `${_M0FP36vectie18moongate_2dbrowser10resilience5label("With backup")}: ${on} · ${_M0FP36vectie18moongate_2dbrowser10resilience5label("Without backup")}: ${off}`;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5chain(promise, callback) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [callback]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience10generation() {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resilienceLoadGeneration");
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience16next__generation() {
    const current = _M0FP36vectie18moongate_2dbrowser10resilience10generation() + 1 | 0;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resilienceLoadGeneration", current);
    return current;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(warning, stale) {
    const summary = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(summary, "warningCount", warning ? 1 : 0);
    if (stale) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(summary, "stale", true);
    }
    return summary;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience5probe(key, params) {
    const endpoint = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), key);
    let path;
    if (params.$tag === 1) {
      const _Some = params;
      const _values = _Some._0;
      path = _M0FP36vectie18moongate_2dbrowser10resilience6invoke("endpoint", [endpoint, _values]);
    } else {
      path = endpoint;
    }
    return _M0FP36vectie18moongate_2dbrowser10resilience6invoke("safeGetJson", [path]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience3all(reads) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [reads]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience2ok(response) {
    return _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "ok"));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience12limits__text(data) {
    const amounts = new _M0TPB5ArrayGsE([], 0);
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser10resilience12limits__textN5tupleS311, _M0FP36vectie18moongate_2dbrowser10resilience12limits__textN5tupleS312];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _key = _foreach_element._0;
        const _title = _foreach_element._1;
        const limit = _M0FP36vectie18moongate_2dbrowser10resilience3get(data, `${_key}Limit`);
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(limit)) {
          const usage = _M0FP36vectie18moongate_2dbrowser10resilience6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, `${_key}Usage`));
          const warning = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, `${_key}Exceeded`)) ? ` · ${_M0FP36vectie18moongate_2dbrowser10resilience5label("Limit reached")}` : "";
          _M0MPC15array5Array4pushGsE(amounts, `${_M0FP36vectie18moongate_2dbrowser10resilience5label(_title)} $${usage} / $${_M0FP36vectie18moongate_2dbrowser10resilience6string(limit)}${warning}`);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return amounts.len === 0 ? _M0FP36vectie18moongate_2dbrowser10resilience5label("No limit") : _M0MPC15array5Array4joinGsE(amounts, _M0FP36vectie18moongate_2dbrowser10resilience12limits__textN6recordS313);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience13selected__app() {
    const app = _M0FP36vectie18moongate_2dbrowser10resilience5input("resilience-app");
    return app === "" ? "openclaw" : app;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience6update(id, value) {
    _M0FP36vectie18moongate_2dbrowser10resilience6invoke("text", [id, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience14load__provider() {
    const seq = _M0FP36vectie18moongate_2dbrowser10resilience16next__generation();
    const id = _M0FP36vectie18moongate_2dbrowser10resilience18selected__provider();
    if (id === "") {
      let _bind_buf = ["resilience-circuit-state", "resilience-limit-state"];
      let _bind_len = 2;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          const _p = "No provider selected";
          _M0FP36vectie18moongate_2dbrowser10resilience6update(key, _p);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", [_M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(false, false)]);
    }
    const params = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(params, "appType", _M0FP36vectie18moongate_2dbrowser10resilience13selected__app());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(params, "providerId", id);
    const reads = _M0FP36vectie18moongate_2dbrowser10resilience3all([_M0FP36vectie18moongate_2dbrowser10resilience5probe("circuitStats", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(params)), _M0FP36vectie18moongate_2dbrowser10resilience5probe("providerLimits", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(params))]);
    return _M0FP36vectie18moongate_2dbrowser10resilience5chain(reads, (values) => {
      if (seq !== _M0FP36vectie18moongate_2dbrowser10resilience10generation()) {
        return _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(false, true);
      }
      const stats = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 0);
      const limits = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 1);
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser10resilience2ok(stats)) {
        const _p = _M0FP36vectie18moongate_2dbrowser10resilience5field(_M0FP36vectie18moongate_2dbrowser3dom4prop(stats, "data"), ["state"], "Unknown");
        _tmp = _p;
      } else {
        _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(stats, "error");
      }
      _M0FP36vectie18moongate_2dbrowser10resilience6update("resilience-circuit-state", _tmp);
      let _tmp$2;
      if (_M0FP36vectie18moongate_2dbrowser10resilience2ok(limits)) {
        const _p = _M0FP36vectie18moongate_2dbrowser10resilience12limits__text(_M0FP36vectie18moongate_2dbrowser3dom4prop(limits, "data"));
        _tmp$2 = _p;
      } else {
        _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom4prop(limits, "error");
      }
      _M0FP36vectie18moongate_2dbrowser10resilience6update("resilience-limit-state", _tmp$2);
      return _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(!_M0FP36vectie18moongate_2dbrowser10resilience2ok(stats) || !_M0FP36vectie18moongate_2dbrowser10resilience2ok(limits), false);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience11empty__rows() {
    const rows = [];
    return rows;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience4rows(response) {
    return _M0FP36vectie18moongate_2dbrowser10resilience2ok(response) ? _M0FP36vectie18moongate_2dbrowser10resilience6invoke("arrayFrom", [_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "data"), _M0FP36vectie18moongate_2dbrowser10resilience11empty__rows()]) : _M0FP36vectie18moongate_2dbrowser10resilience11empty__rows();
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience13apply__backup(response) {
    const backup = _M0FP36vectie18moongate_2dbrowser10resilience2ok(response) ? _M0FP36vectie18moongate_2dbrowser3dom4prop(response, "data") : _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
    const value = _M0FP36vectie18moongate_2dbrowser10resilience3get(backup, "enabled");
    const enabled = _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) && _M0FP36vectie18moongate_2dbrowser10resilience5truth(value);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resilienceAutoFailoverEnabled", enabled);
    const button = _M0FP36vectie18moongate_2dbrowser3dom6by__id("resilience-toggle-auto");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(button, "disabled", !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(button, "textContent", _M0FP36vectie18moongate_2dbrowser10resilience5label(enabled ? "Turn Automatic Backup Off" : "Turn Automatic Backup On"));
    }
    const _p = _M0FP36vectie18moongate_2dbrowser10resilience15backup__preview(_M0FP36vectie18moongate_2dbrowser10resilience3get(backup, "next"));
    _M0FP36vectie18moongate_2dbrowser10resilience6update("backup-preview", _p);
    _M0FP36vectie18moongate_2dbrowser10resilience6update("resilience-auto-state", _M0FP36vectie18moongate_2dbrowser10resilience6invoke("stateText", [value]));
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form11dirty__flag(self) {
    if (self === 0) {
      return "circuitFormDirty";
    } else {
      return "streamFormDirty";
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience10set__input(id, value) {
    const node = _M0FP36vectie18moongate_2dbrowser3dom6by__id(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(node, "value", _M0FP36vectie18moongate_2dbrowser3dom6absent(value) ? "" : _M0FP36vectie18moongate_2dbrowser10resilience6string(value));
      return;
    } else {
      return;
    }
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form6fields(self) {
    if (self === 0) {
      return new _M0TPB5ArrayGUssbEE([_M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS356, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS357, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS358, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS359, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS360], 5);
    } else {
      return new _M0TPB5ArrayGUssbEE([_M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS361, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS362, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS363, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS364, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS365, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS366, _M0MP36vectie18moongate_2dbrowser10resilience4Form6fieldsN5tupleS367], 7);
    }
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form4fill(self, config) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(config) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(config)) {
      return undefined;
    }
    const _bind = _M0MP36vectie18moongate_2dbrowser10resilience4Form6fields(self);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _id = _foreach_element._0;
        const _key = _foreach_element._1;
        _M0FP36vectie18moongate_2dbrowser10resilience10set__input(_id, _M0FP36vectie18moongate_2dbrowser3dom4prop(config, _key));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form5apply(self, result) {
    const ok = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "ok"));
    const dirty = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom6global(_M0MP36vectie18moongate_2dbrowser10resilience4Form11dirty__flag(self)));
    if (ok && !dirty) {
      _M0MP36vectie18moongate_2dbrowser10resilience4Form4fill(self, _M0FP36vectie18moongate_2dbrowser3dom4prop(result, "data"));
    }
    const status = dirty ? "Unsaved changes" : ok ? "Configured" : "Unavailable";
    const id = _M0IP36vectie18moongate_2dbrowser10resilience4FormPB2Eq5equal(self, 0) ? "resilience-circuit-status" : "resilience-stream-status";
    const _p = ok && !dirty;
    _M0FP36vectie18moongate_2dbrowser10resilience6invoke("setSetupState", [id, status, _p]);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience15apply__response(values, providers) {
    const circuit = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 0);
    const stream = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 1);
    const queue = _M0FP36vectie18moongate_2dbrowser10resilience4rows(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 3));
    const available = _M0FP36vectie18moongate_2dbrowser10resilience4rows(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 4));
    _M0FP36vectie18moongate_2dbrowser10resilience13apply__backup(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, 2));
    _M0FP36vectie18moongate_2dbrowser10resilience6update("resilience-queue-count", _M0FP36vectie18moongate_2dbrowser10resilience6invoke("compact", [_M0FP36vectie18moongate_2dbrowser3dom4prop(queue, "length")]));
    _M0MP36vectie18moongate_2dbrowser10resilience4Form5apply(0, circuit);
    _M0MP36vectie18moongate_2dbrowser10resilience4Form5apply(1, stream);
    const args = [];
    const inventory = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
    _M0FP36vectie18moongate_2dbrowser3dom4each(providers, (p) => {
      const id = _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(p, "id")) ? _M0FP36vectie18moongate_2dbrowser3dom4prop(p, "id") : _M0FP36vectie18moongate_2dbrowser3dom4prop(p, "providerId");
      _M0FP36vectie18moongate_2dbrowser3dom4call(inventory, "set", [id, p]);
    });
    _M0FP36vectie18moongate_2dbrowser10resilience13render__stack("failover-queue", queue, "No backup providers yet", "remove-failover", inventory);
    _M0FP36vectie18moongate_2dbrowser10resilience13render__stack("available-failover", available, "No other providers available", "add-failover", inventory);
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience6failed(response) {
    if (!_M0FP36vectie18moongate_2dbrowser10resilience2ok(response)) {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "error"));
      const _p$2 = "No provider selected";
      return !(_p === _p$2);
    } else {
      return false;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience4load() {
    const seq = _M0FP36vectie18moongate_2dbrowser10resilience16next__generation();
    const params = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(params, "appType", _M0FP36vectie18moongate_2dbrowser10resilience13selected__app());
    const preview = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(preview, "appType", _M0FP36vectie18moongate_2dbrowser10resilience13selected__app());
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(preview, "preview", true);
    return _M0FP36vectie18moongate_2dbrowser10resilience5chain(_M0FP36vectie18moongate_2dbrowser10resilience5probe("providerCreate", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(params)), (res) => {
      if (seq !== _M0FP36vectie18moongate_2dbrowser10resilience10generation()) {
        return _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(false, true);
      }
      const providers = _M0FP36vectie18moongate_2dbrowser10resilience2ok(res) ? _M0FP36vectie18moongate_2dbrowser10resilience6invoke("objectRows", [_M0FP36vectie18moongate_2dbrowser3dom4prop(res, "data")]) : _M0FP36vectie18moongate_2dbrowser10resilience11empty__rows();
      _M0FP36vectie18moongate_2dbrowser10resilience17render__providers(providers);
      const reads = _M0FP36vectie18moongate_2dbrowser10resilience3all([_M0FP36vectie18moongate_2dbrowser10resilience5probe("circuitConfig", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__), _M0FP36vectie18moongate_2dbrowser10resilience5probe("streamCheckConfig", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__), _M0FP36vectie18moongate_2dbrowser10resilience5probe("autoFailover", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(preview)), _M0FP36vectie18moongate_2dbrowser10resilience5probe("failoverQueue", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(params)), _M0FP36vectie18moongate_2dbrowser10resilience5probe("availableFailover", new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(params))]);
      return _M0FP36vectie18moongate_2dbrowser10resilience5chain(reads, (values) => {
        if (seq !== _M0FP36vectie18moongate_2dbrowser10resilience10generation()) {
          return _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(false, true);
        }
        _M0FP36vectie18moongate_2dbrowser10resilience15apply__response(values, providers);
        return _M0FP36vectie18moongate_2dbrowser10resilience5chain(_M0FP36vectie18moongate_2dbrowser10resilience14load__provider(), (summary) => _M0FP36vectie18moongate_2dbrowser10resilience14result_2einner(_M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(summary, "warningCount")) || (_M0FP36vectie18moongate_2dbrowser10resilience6failed(res) || _M0FP36vectie18moongate_2dbrowser10resilience5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(values, "some", [_M0FP36vectie18moongate_2dbrowser10resilience6failed]))), false));
      });
    });
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form8endpoint(self) {
    if (self === 0) {
      return "circuitConfig";
    } else {
      return "streamCheckConfig";
    }
  }
  function _M0MP36vectie18moongate_2dbrowser10resilience4Form7payload(self) {
    const data = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    const _bind = _M0MP36vectie18moongate_2dbrowser10resilience4Form6fields(self);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _id = _foreach_element._0;
        const _key = _foreach_element._1;
        const _numeric = _foreach_element._2;
        const _p = _M0FP36vectie18moongate_2dbrowser10resilience5input(_id);
        const value = _p;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, _key, _numeric ? _M0FP36vectie18moongate_2dbrowser10resilience6invoke("number", [value]) : value);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return data;
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience4saveN9stringifyS417(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser10resilience4save(kind) {
    const form = kind === "circuit" ? 0 : 1;
    const payload = _M0MP36vectie18moongate_2dbrowser10resilience4Form7payload(form);
    const path = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), _M0MP36vectie18moongate_2dbrowser10resilience4Form8endpoint(form));
    const request = _M0FP36vectie18moongate_2dbrowser10resilience6invoke("postJson", [path, payload]);
    return _M0FP36vectie18moongate_2dbrowser10resilience5chain(request, (_result) => {
      if (_M0FP36vectie18moongate_2dbrowser10resilience4saveN9stringifyS417(_M0MP36vectie18moongate_2dbrowser10resilience4Form7payload(form)) === _M0FP36vectie18moongate_2dbrowser10resilience4saveN9stringifyS417(payload)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, _M0MP36vectie18moongate_2dbrowser10resilience4Form11dirty__flag(form), false);
      }
      return _M0FP36vectie18moongate_2dbrowser10resilience4load();
    });
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resilienceLoadGeneration", 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resilienceAutoFailoverEnabled", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "circuitFormDirty", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "streamFormDirty", false);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectedResilienceApp", _M0FP36vectie18moongate_2dbrowser10resilience13selected__app);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectedResilienceProvider", _M0FP36vectie18moongate_2dbrowser10resilience18selected__provider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setInputValue", _M0FP36vectie18moongate_2dbrowser10resilience10set__input);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fillCircuitForm", (data) => {
      _M0MP36vectie18moongate_2dbrowser10resilience4Form4fill(0, data);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "fillStreamForm", (data) => {
      _M0MP36vectie18moongate_2dbrowser10resilience4Form4fill(1, data);
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "compactProviderLabel", _M0FP36vectie18moongate_2dbrowser10resilience15provider__label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderResilienceProviders", _M0FP36vectie18moongate_2dbrowser10resilience17render__providers);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderProviderActionStack", _M0FP36vectie18moongate_2dbrowser10resilience13render__stack);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderStreamCheckResults", _M0FP36vectie18moongate_2dbrowser10resilience15render__results);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "circuitConfigPayload", () => _M0MP36vectie18moongate_2dbrowser10resilience4Form7payload(0));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "streamConfigPayload", () => _M0MP36vectie18moongate_2dbrowser10resilience4Form7payload(1));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "backupPreview", _M0FP36vectie18moongate_2dbrowser10resilience15backup__preview);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadResilience", _M0FP36vectie18moongate_2dbrowser10resilience4load);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadResilienceProvider", _M0FP36vectie18moongate_2dbrowser10resilience14load__provider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "saveResilienceConfig", _M0FP36vectie18moongate_2dbrowser10resilience4save);
  })();
})();
