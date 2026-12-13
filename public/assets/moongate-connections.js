// Generated from MoonBit in browser/connections. See browser/README.md.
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
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB5ArrayGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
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
  function _M0TPB5ArrayGUssEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS362 = { _0: "attention", _1: "Needs attention" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS363 = { _0: "wired", _1: "Connected apps" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS364 = { _0: "paused", _1: "Paused" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS365 = { _0: "setup", _1: "Not connected" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS366 = { _0: "manual", _1: "Manual setup" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS367 = { _0: "other", _1: "Other supported apps" };
  var _M0FP36vectie18moongate_2dbrowser11connections8sectionsN6recordS368 = new _M0TPC16string10StringView(" + ", 0, 3);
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
  function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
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
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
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
  function _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGsE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGsE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGsE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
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
  function _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueEE(len) {
    return new _M0TPB5ArrayGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueEE(new Array(len), len);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
  function _M0FP36vectie18moongate_2dbrowser11connections3nil() {
    const null_value = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return null_value;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections3get(data, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? _M0FP36vectie18moongate_2dbrowser3dom6global("undefined") : _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections4same(left, right) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "is", [left, right]);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections5truth(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections3yes(data, key) {
    const value = _M0FP36vectie18moongate_2dbrowser11connections3get(data, key);
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) && _M0FP36vectie18moongate_2dbrowser11connections5truth(value);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections2no(data, key) {
    const value = _M0FP36vectie18moongate_2dbrowser11connections3get(data, key);
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) && !_M0FP36vectie18moongate_2dbrowser11connections5truth(value);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections8fallback(value, other) {
    return _M0FP36vectie18moongate_2dbrowser11connections5truth(value) ? value : other;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections9scope__of(row) {
    const app = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "app");
    return _M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "providerAppType"), _M0FP36vectie18moongate_2dbrowser3dom4prop(app, "id"));
  }
  function _M0FP36vectie18moongate_2dbrowser11connections12provider__id(provider) {
    return _M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser11connections3get(provider, "id"), _M0FP36vectie18moongate_2dbrowser11connections3get(provider, "providerId"));
  }
  function _M0FP36vectie18moongate_2dbrowser11connections10configured(row) {
    const binding = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "binding");
    const providers = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providers");
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(providers, "length");
    let first = _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
    let enabled = _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const p = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(providers, i);
        const custom = !_M0FP36vectie18moongate_2dbrowser11connections3yes(p, "builtIn");
        if ((custom || _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "bound"))) && _M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser11connections12provider__id(p), _M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "currentProviderId"))) {
          return p;
        }
        if (custom) {
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(first)) {
            first = p;
          }
          if (_M0FP36vectie18moongate_2dbrowser3dom6absent(enabled) && !_M0FP36vectie18moongate_2dbrowser11connections2no(p, "enabled")) {
            enabled = p;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser11connections8fallback(enabled, first);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections5state(row, provider, runtime) {
    const binding = _M0FP36vectie18moongate_2dbrowser11connections3get(row, "binding");
    const app = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "app");
    const _tmp = _M0FP36vectie18moongate_2dbrowser11connections12provider__id(provider);
    const _p = "";
    const id = _M0FP36vectie18moongate_2dbrowser11connections8fallback(_tmp, _p);
    const saved = _M0FP36vectie18moongate_2dbrowser11connections5truth(provider);
    const probe = saved ? _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "savedProviderTestResult", [provider, _M0FP36vectie18moongate_2dbrowser11connections9scope__of(row), id]) : _M0FP36vectie18moongate_2dbrowser11connections3nil();
    const enabled = saved && !_M0FP36vectie18moongate_2dbrowser11connections2no(provider, "enabled");
    const selected = saved && _M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "currentProviderId"), id);
    const binding_state = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "bindingState"));
    const wired = selected && (_M0FP36vectie18moongate_2dbrowser11connections3yes(binding, "bound") && (binding_state === "bound" && !_M0FP36vectie18moongate_2dbrowser11connections2no(binding, "takeoverEnabled")));
    const tested = _M0FP36vectie18moongate_2dbrowser11connections3yes(probe, "networkRequestPerformed") && _M0FP36vectie18moongate_2dbrowser11connections3yes(probe, "success");
    const health = _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(runtime) ? _M0FP36vectie18moongate_2dbrowser3dom6global("readinessState") : runtime;
    const running = _M0FP36vectie18moongate_2dbrowser11connections3yes(health, "healthOk") && _M0FP36vectie18moongate_2dbrowser11connections3yes(health, "proxyRunning");
    const next = _M0FP36vectie18moongate_2dbrowser11connections3get(binding, "next");
    const blocked = _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "error")) && !_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "policy"));
    const warning = _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "warning"));
    const manual = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "bindingMode")) === "manual";
    const ready = !warning && (_M0FP36vectie18moongate_2dbrowser11connections3yes(binding, "installed") && (!manual && (wired && (enabled && (running && !blocked)))));
    let label;
    let tone;
    _L: {
      if (warning) {
        label = "Connection unavailable";
        tone = "bad";
        break _L;
      } else {
        if (!_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "installed")) && !_M0FP36vectie18moongate_2dbrowser11connections2no(app, "detectionSupported")) {
          label = "Not installed";
          tone = "warn";
          break _L;
        } else {
          if (manual) {
            label = "Manual setup";
            tone = "warn";
            break _L;
          } else {
            if (!saved) {
              label = "Add a provider";
              tone = "warn";
              break _L;
            } else {
              if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "selectionRequired"))) {
                label = "Choose a default provider";
                tone = "warn";
                break _L;
              } else {
                if (selected && binding_state === "stale") {
                  label = "Needs repair";
                  tone = "bad";
                  break _L;
                } else {
                  if (!enabled) {
                    label = "Provider paused";
                    tone = "warn";
                    break _L;
                  } else {
                    if (binding_state === "stale" || _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(binding, "bound")) && !wired) {
                      label = "Needs repair";
                      tone = "bad";
                      break _L;
                    } else {
                      if (!wired) {
                        label = "Not connected";
                        tone = "warn";
                        break _L;
                      } else {
                        if (!running) {
                          label = "Routing stopped";
                          tone = "warn";
                          break _L;
                        } else {
                          if (blocked) {
                            label = "Route blocked";
                            tone = "warn";
                            break _L;
                          } else {
                            label = "Connected";
                            tone = "good";
                            break _L;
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
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    let _bind_buf = [{ _0: "saved", _1: saved }, { _0: "enabled", _1: enabled }, { _0: "selected", _1: selected }, { _0: "wired", _1: wired }, { _0: "tested", _1: tested }, { _0: "running", _1: running }, { _0: "ready", _1: ready }];
    let _bind_len = 7;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _name = _foreach_element._0;
        const _value = _foreach_element._1;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, _name, _value);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "label", label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "tone", tone);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "test", probe);
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections5facts(row) {
    const binding = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "binding");
    const provider = _M0FP36vectie18moongate_2dbrowser11connections10configured(row);
    const connection = _M0FP36vectie18moongate_2dbrowser11connections5state(row, provider, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    const wired = !_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "warning")) && (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "installed")) && _M0FP36vectie18moongate_2dbrowser11connections3yes(connection, "wired"));
    const selected = wired ? provider : _M0FP36vectie18moongate_2dbrowser11connections3nil();
    const next = wired ? _M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "next") : _M0FP36vectie18moongate_2dbrowser11connections3nil();
    const first = _M0FP36vectie18moongate_2dbrowser11connections5truth(next) && (!_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "policy")) && (!_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(next, "error")) && _M0FP36vectie18moongate_2dbrowser11connections3yes(connection, "running"))) ? _M0FP36vectie18moongate_2dbrowser3dom4prop(next, "first") : _M0FP36vectie18moongate_2dbrowser11connections3nil();
    const different = _M0FP36vectie18moongate_2dbrowser11connections5truth(first) && !_M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(first, "id"), _M0FP36vectie18moongate_2dbrowser3dom4prop(selected, "id"));
    const latest = wired ? _M0FP36vectie18moongate_2dbrowser11connections3get(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "activity"), "latest") : _M0FP36vectie18moongate_2dbrowser11connections3nil();
    const id = _M0FP36vectie18moongate_2dbrowser11connections3get(latest, "providerId");
    let sent;
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(id)) {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(id);
      const _p$2 = "unknown";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      sent = latest;
    } else {
      sent = _M0FP36vectie18moongate_2dbrowser11connections3nil();
    }
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "scope", _M0FP36vectie18moongate_2dbrowser11connections9scope__of(row));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "state", connection);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "selected", selected);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "next", next);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "first", first);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(result, "different", different);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "sent", sent);
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections11label__html(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "escapeHtml", [_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "uiLabel", [value])]));
  }
  function _M0FP36vectie18moongate_2dbrowser11connections3any(array, predicate) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(array)) {
      return false;
    }
    return _M0FP36vectie18moongate_2dbrowser3dom4call(array, "some", [predicate]);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections14status_2einner(label, section, tone) {
    const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "label", label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "section", section);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(result, "tone", tone);
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner(label, tone) {
    return _M0FP36vectie18moongate_2dbrowser11connections14status_2einner(label, "attention", tone);
  }
  function _M0FP36vectie18moongate_2dbrowser11connections6healthN7currentS336(_env, item) {
    const now = _env._1;
    const selected = _env._0;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(item) || !_M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "selectedProvider"), _M0FP36vectie18moongate_2dbrowser3dom4prop(selected, "id"))) {
      return false;
    }
    const created = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "createdAt")]);
    return created <= now && now - created < 86400;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections6health(row, provided, time) {
    const info = _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(provided) ? _M0FP36vectie18moongate_2dbrowser11connections5facts(row) : provided;
    const binding = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "binding");
    const activity = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "activity");
    const selected = _M0FP36vectie18moongate_2dbrowser3dom4prop(info, "selected");
    const connection = _M0FP36vectie18moongate_2dbrowser3dom4prop(info, "state");
    const different = _M0FP36vectie18moongate_2dbrowser11connections3yes(info, "different");
    const next = _M0FP36vectie18moongate_2dbrowser3dom4prop(info, "next");
    const sent = _M0FP36vectie18moongate_2dbrowser3dom4prop(info, "sent");
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "warning"))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Cannot verify", "bad");
    }
    if (!_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "installed")) && !_M0FP36vectie18moongate_2dbrowser11connections2no(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "app"), "detectionSupported")) {
      return _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Not detected", "other", "");
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "bindingMode")) === "manual") {
      return _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Manual setup", "manual", "");
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections2no(binding, "workspaceInitialized")) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Initialize workspace", "warn");
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "selectionRequired"))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Choose a default provider", "bad");
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "bindingState")) === "stale" || _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(binding, "bound")) && !_M0FP36vectie18moongate_2dbrowser11connections5truth(selected)) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Needs repair", "bad");
    }
    if (!_M0FP36vectie18moongate_2dbrowser11connections5truth(selected)) {
      return _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Not connected", "setup", "");
    }
    const running = _M0FP36vectie18moongate_2dbrowser11connections3yes(connection, "running");
    if (!_M0FP36vectie18moongate_2dbrowser11connections3yes(connection, "enabled")) {
      if (different) {
        return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Default paused; backup active", "warn");
      }
      if (running && _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "policy"))) {
        return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Default paused; check policy", "warn");
      }
      return _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Provider paused", "paused", "warn");
    }
    const wired = _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Setup verified", "wired", "");
    if (!running) {
      return wired;
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "error")) && !_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "policy"))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Route blocked", "bad");
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(activity, "failed"))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Cannot verify", "bad");
    }
    const latest = _M0FP36vectie18moongate_2dbrowser11connections3get(activity, "latest");
    let now;
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(time)) {
      const ms = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", []);
      now = ms / 1000;
    } else {
      now = time;
    }
    const _env = { _0: selected, _1: now };
    const shared = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(info, "scope")) === "openclaw";
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser11connections6healthN7currentS336(_env, latest)) {
      let _tmp$2;
      if (!_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(latest, "selectionError"))) {
        let _tmp$3;
        if (_M0FP36vectie18moongate_2dbrowser11connections2no(latest, "success")) {
          const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(latest, "outcome"));
          const _p$2 = "cancelled";
          _tmp$3 = !(_p === _p$2);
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
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner(shared ? "Shared request failed" : "Request failed", "bad");
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections3any(_M0FP36vectie18moongate_2dbrowser11connections3get(activity, "incidents"), (issue) => _M0FP36vectie18moongate_2dbrowser11connections6healthN7currentS336(_env, _M0FP36vectie18moongate_2dbrowser3dom4prop(issue, "latest")))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner(shared ? "Shared route needs review" : "Unresolved failure", "warn");
    }
    if (different || _M0FP36vectie18moongate_2dbrowser11connections6healthN7currentS336(_env, sent) && (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(sent, "success")) && _M0FP36vectie18moongate_2dbrowser11connections3any(_M0FP36vectie18moongate_2dbrowser11connections3get(activity, "degraded"), (d) => _M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(d, "requestId"), _M0FP36vectie18moongate_2dbrowser3dom4prop(sent, "requestId"))))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner(different ? "Different first choice" : "Backup used", "warn");
    }
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser11connections3get(next, "over"))) {
      return _M0FP36vectie18moongate_2dbrowser11connections17attention_2einner("Limit reached", "warn");
    }
    return !shared && (_M0FP36vectie18moongate_2dbrowser11connections6healthN7currentS336(_env, sent) && (_M0FP36vectie18moongate_2dbrowser11connections4same(_M0FP36vectie18moongate_2dbrowser3dom4prop(sent, "providerId"), _M0FP36vectie18moongate_2dbrowser3dom4prop(selected, "id")) && _M0FP36vectie18moongate_2dbrowser11connections3yes(sent, "success"))) ? _M0FP36vectie18moongate_2dbrowser11connections14status_2einner("Working", "wired", "good") : wired;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections8sections(rows, render, expanded) {
    const headings = new _M0TPB5ArrayGUssEE([_M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS362, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS363, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS364, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS365, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS366, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN5tupleS367], 6);
    const _p = headings.len;
    let buckets;
    if (_p <= 0) {
      buckets = new _M0TPB5ArrayGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueEE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          const _p$4 = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
          _p$2.buf[_p$3] = _p$4;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      buckets = _p$2;
    }
    const groups = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindingGroups", [rows]);
    _M0FP36vectie18moongate_2dbrowser3dom4each(groups, (group) => {
      const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(group, "length");
      if (n === 0) {
        return undefined;
      }
      const row = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
      const priority = new _M0TPB8MutLocalGiE(headings.len - 1 | 0);
      const names = new _M0TPB5ArrayGsE([], 0);
      const states = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(n, (i) => {
        const item = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(group, i);
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(row.val) && (_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "binding"), "installed")) && !_M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "warning")))) {
          row.val = item;
        }
        _M0MPC15array5Array4pushGsE(names, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "app"), "label")));
        const result = _M0FP36vectie18moongate_2dbrowser11connections6health(item, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
        const section = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "section"));
        const _bind = headings.len;
        const _bind$2 = headings.buf;
        let _tmp = 0;
        while (true) {
          const index = _tmp;
          if (index < _bind) {
            const heading = _bind$2[index];
            if (heading._0 === section) {
              const _p$2 = priority.val;
              priority.val = _p$2 < index ? _p$2 : index;
            }
            _tmp = index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      });
      const entry = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "row", _M0FP36vectie18moongate_2dbrowser11connections8fallback(row.val, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(group, 0)));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "group", group);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "states", states);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "names", _M0MPC15array5Array4joinGsE(names, _M0FP36vectie18moongate_2dbrowser11connections8sectionsN6recordS368));
      const _bind = priority.val;
      if (_bind < 0 || _bind >= headings.len) {
        $panic();
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(entry, "absent", headings.buf[_bind]._0 === "other");
      const _bind$2 = priority.val;
      if (_bind$2 < 0 || _bind$2 >= buckets.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(buckets.buf[_bind$2], entry);
    });
    const html = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind = headings.len;
    const _bind$2 = headings.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const heading = _bind$2[i];
        _L: {
          if (i < 0 || i >= buckets.len) {
            $panic();
          }
          const bucket = buckets.buf[i];
          if (bucket.len === 0) {
            break _L;
          }
          const key = heading._0;
          const _p$2 = heading._1;
          const title = _M0FP36vectie18moongate_2dbrowser11connections11label__html(_p$2);
          const collapsible = key === "other" || key === "manual";
          if (collapsible) {
            const open = _M0FP36vectie18moongate_2dbrowser11connections5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(expanded, "has", [key])) ? "open" : "";
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$3 = "<details class=\"other-apps\" data-group=\"";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
            const _p$4 = "\" ";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, open);
            const _p$5 = "><summary>";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
            const _p$6 = "</summary>";
            _string_builder.val = `${_string_builder.val}${_p$6}`;
            const _p$7 = _string_builder.val;
            html.val = `${html.val}${_p$7}`;
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$3 = "<h2 class=\"health-heading\">";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
            const _p$4 = "</h2>";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            const _p$5 = _string_builder.val;
            html.val = `${html.val}${_p$5}`;
          }
          const _p$3 = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(bucket.len, (j) => {
            if (j < 0 || j >= bucket.len) {
              $panic();
            }
            return bucket.buf[j];
          });
          const body = _M0FP36vectie18moongate_2dbrowser3dom4call(_p$3, "map", [render]);
          const _p$4 = "";
          const _p$5 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(body, "join", [_p$4]));
          html.val = `${html.val}${_p$5}`;
          if (collapsible) {
            const _p$6 = "</details>";
            html.val = `${html.val}${_p$6}`;
          }
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return html.val;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections16expanded__groups(target) {
    const args = [];
    const result = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Set"), args);
    const _p = ".other-apps[open]";
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(target, "querySelectorAll", [_p]), (el) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(result, "add", [_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(el, "dataset"), "group")]);
    });
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections15billing__source(provider) {
    return _M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "billingSource"), _M0FP36vectie18moongate_2dbrowser11connections3get(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "settingsConfig"), "billingSource"));
  }
  function _M0FP36vectie18moongate_2dbrowser11connections7captionN7contentS415(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "content", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser11connections7caption(provider) {
    const model = _M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser11connections3get(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "modelMapping"), "defaultModel"), _M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "model"));
    const billing = _M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "billing"), _M0FP36vectie18moongate_2dbrowser11connections15billing__source(provider));
    let label = _M0FP36vectie18moongate_2dbrowser11connections7captionN7contentS415(_M0FP36vectie18moongate_2dbrowser11connections8fallback(_M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "name"), _M0FP36vectie18moongate_2dbrowser3dom4prop(provider, "id")));
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(model)) {
      label = `${label} · ${_M0FP36vectie18moongate_2dbrowser11connections7captionN7contentS415(model)}`;
    }
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser11connections5truth(billing)) {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(billing);
      const _p$2 = "unknown";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const name = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "billingLabel", [billing]);
      label = `${label} · ${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "escapeHtml", [name]))}`;
    }
    return label;
  }
  function _M0FP36vectie18moongate_2dbrowser11connections6notice(info) {
    if (!_M0FP36vectie18moongate_2dbrowser11connections3yes(info, "different") || !_M0FP36vectie18moongate_2dbrowser11connections3yes(_M0FP36vectie18moongate_2dbrowser3dom4prop(info, "state"), "enabled")) {
      return "";
    }
    const plan = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser11connections15billing__source(_M0FP36vectie18moongate_2dbrowser3dom4prop(info, "selected"))) === "plan";
    const label = plan && _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(info, "first"), "billing")) === "metered" ? "A pay-per-use account goes before your plan." : "Queue priority overrides the default.";
    return `<p class=\"priority-notice\">${_M0FP36vectie18moongate_2dbrowser11connections11label__html(label)}</p>`;
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionState", _M0FP36vectie18moongate_2dbrowser11connections5state);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "configuredConnectionProvider", _M0FP36vectie18moongate_2dbrowser11connections10configured);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionFacts", _M0FP36vectie18moongate_2dbrowser11connections5facts);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "appHealth", _M0FP36vectie18moongate_2dbrowser11connections6health);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionSections", _M0FP36vectie18moongate_2dbrowser11connections8sections);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "expandedGroups", _M0FP36vectie18moongate_2dbrowser11connections16expanded__groups);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "providerCaption", _M0FP36vectie18moongate_2dbrowser11connections7caption);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "priorityNotice", _M0FP36vectie18moongate_2dbrowser11connections6notice);
  })();
})();
