// Generated from MoonBit in browser/suite. See browser/README.md.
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
  function _M0TPB12MutArrayViewGRP36vectie18moongate_2dbrowser5suite11ApplicationE(param0, param1, param2) {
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
  function _M0TPC13ref3RefGiE(param0) {
    this.val = param0;
  }
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRP36vectie18moongate_2dbrowser5suite11ApplicationE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP36vectie18moongate_2dbrowser5suite11Application(param0, param1, param2, param3, param4) {
    this.id = param0;
    this.label = param1;
    this.priority = param2;
    this.published = param3;
    this.setup = param4;
  }
  function $compare_float(a, b) {
    return (a >= b) - (a <= b);
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
  var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string10StringView4findN6constrS251 = 0;
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS697 = new _M0TPC16string10StringView("&", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS698 = new _M0TPC16string10StringView("&amp;", 0, 5);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS699 = new _M0TPC16string10StringView("<", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS700 = new _M0TPC16string10StringView("&lt;", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS701 = new _M0TPC16string10StringView(">", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS702 = new _M0TPC16string10StringView("&gt;", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS703 = new _M0TPC16string10StringView("\"", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS704 = new _M0TPC16string10StringView("&quot;", 0, 6);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS705 = new _M0TPC16string10StringView("'", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS706 = new _M0TPC16string10StringView("&#39;", 0, 5);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0MPC16string6String4trimN6recordS401 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5suite23suite__load__generation = _M0MPC13ref3Ref3RefGiE(0);
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser5suite11ApplicationEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP36vectie18moongate_2dbrowser5suite11ApplicationEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser5suite11ApplicationE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(src, allocate_len, src_offset, dst_offset, len);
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
        return _M0MPC16string10StringView4findN6constrS251;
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
  function _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser5suite11ApplicationE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS401;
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
  function _M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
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
  function _M0FPB16find__streak__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, cmp) {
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
  function _M0FPB9merge__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, mid, cmp) {
    const buf_len = (arr.end - arr.start | 0) - mid | 0;
    const buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr.buf, buf_len, buf_len, arr.start + mid | 0, 0);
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
      _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr.buf, arr.start, buf, 0, buf_remaining + 1 | 0);
      return;
    } else {
      return;
    }
  }
  function _M0MPC15array12MutArrayView4swapGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, i, j) {
    const temp = arr.buf[arr.start + i | 0];
    arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
    arr.buf[arr.start + j | 0] = temp;
  }
  function _M0MPC15array12MutArrayView19insertion__sort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, cmp) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j > 0 && cmp(arr.buf[arr.start + j | 0], arr.buf[arr.start + (j - 1 | 0) | 0]) < 0) {
            _M0MPC15array12MutArrayView4swapGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, j, j - 1 | 0);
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
  function _M0MPC15array12MutArrayView5sliceGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, start, end) {
    const _bind = arr.end - arr.start | 0;
    if (start < 0 || (start > end || end > _bind)) {
      $panic();
    }
    return new _M0TPB12MutArrayViewGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr.buf, start + arr.start | 0, end + arr.start | 0);
  }
  function _M0FPB26provide__sorted__batch__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, start, end, cmp) {
    const len = arr.end - arr.start | 0;
    if ((end - start | 0) < 10 && end < len) {
      const _p = start + 10 | 0;
      const sort_end = len > _p ? _p : len;
      _M0MPC15array12MutArrayView19insertion__sort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(_M0MPC15array12MutArrayView5sliceGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, start, sort_end), cmp);
      return sort_end;
    } else {
      return end;
    }
  }
  function _M0MPC15array5Array6removeGRPB10TimSortRunE(self, index) {
    if (index >= 0 && index < self.len) {
      const value = self.buf[index];
      _M0MPB18UninitializedArray12unsafe__blitGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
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
  function _M0MPC15array12MutArrayView14rev__in__placeGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr) {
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
  function _M0FPB11timsort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    if (len <= 20) {
      _M0MPC15array12MutArrayView19insertion__sort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, cmp);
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
        const _bind$2 = _M0FPB16find__streak__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(new _M0TPB12MutArrayViewGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr.buf, start + arr.start | 0, _bind + arr.start | 0), cmp);
        const _streak_end = _bind$2._0;
        const _was_reversed = _bind$2._1;
        const end$2 = end + _streak_end | 0;
        if (_was_reversed) {
          const _bind$3 = arr.end - arr.start | 0;
          if (start < 0 || (start > end$2 || end$2 > _bind$3)) {
            $panic();
          }
          _M0MPC15array12MutArrayView14rev__in__placeGRP36vectie18moongate_2dbrowser5suite11ApplicationE(new _M0TPB12MutArrayViewGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr.buf, start + arr.start | 0, end$2 + arr.start | 0));
        }
        const end$3 = _M0FPB26provide__sorted__batch__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, start, end$2, cmp);
        const _bind$3 = end$3 - start | 0;
        _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser5suite11ApplicationE(runs, new _M0TPB10TimSortRun(_bind$3, start));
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
            _M0FPB9merge__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(_M0MPC15array12MutArrayView5sliceGRP36vectie18moongate_2dbrowser5suite11ApplicationE(arr, left.start, right.start + right.len | 0), left.len, cmp);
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
  function _M0MPC15array12MutArrayView16stable__sort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, cmp) {
    _M0FPB11timsort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(self, cmp);
  }
  function _M0MPC13ref3Ref3RefGiE(x) {
    return new _M0TPC13ref3RefGiE(x);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGbE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "getElementById", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser5suite5usage(id) {
    switch (id) {
      case "moondesk": {
        return "Controls health, providers, models, and usage";
      }
      case "moonclaw": {
        return "Sends AI requests through MoonGate";
      }
      case "moonbook": {
        return "Reads usage summaries for reports";
      }
      case "moontown": {
        return "Checks MoonGate health for scheduled work";
      }
      default: {
        return "Uses MoonGate services";
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5suite7escaped(s) {
    return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(s, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS697, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS698), _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS699, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS700), _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS701, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS702), _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS703, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS704), _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS705, _M0FP36vectie18moongate_2dbrowser5suite7escapedN6recordS706);
  }
  function _M0FP36vectie18moongate_2dbrowser5suite10identifier(entry) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(entry)) {
      let _bind_buf = ["id", "app", "name"];
      let _bind_len = 3;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, key);
          const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(value), undefined);
          if (!((_p.end - _p.start | 0) === 0)) {
            return _M0FP36vectie18moongate_2dbrowser3dom4text(value);
          }
          if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value) || _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value)) {
            return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return "-";
  }
  function _M0FP36vectie18moongate_2dbrowser5suite12applications(entries, integrations, frameworks) {
    const _bind = [];
    const catalog = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
    _M0FP36vectie18moongate_2dbrowser3dom4each(frameworks, (app) => {
      const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(app, "id"));
      if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita2js5ValueE(catalog, id)) {
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(catalog, id, app);
        return;
      } else {
        return;
      }
    });
    const result = new _M0TPB5ArrayGRP36vectie18moongate_2dbrowser5suite11ApplicationE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(entries, (entry) => {
      const id = _M0FP36vectie18moongate_2dbrowser5suite10identifier(entry);
      const rank = _M0FP36vectie18moongate_2dbrowser3dom6absent(entry) ? entry : _M0FP36vectie18moongate_2dbrowser3dom4prop(entry, "priority");
      let priority;
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(rank)) {
        priority = id === "moondesk" ? 0 : 100;
      } else {
        const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [rank]);
        priority = n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value ? n : 0;
      }
      const published = _M0FP36vectie18moongate_2dbrowser3dom3own(integrations, id) && _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [_M0FP36vectie18moongate_2dbrowser3dom4prop(integrations, id)]);
      let label;
      let setup;
      _L: {
        const _bind$2 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(catalog, id);
        if (_bind$2.$tag === 0) {
          label = id;
          setup = undefined;
          break _L;
        } else {
          const _Some = _bind$2;
          const _app = _Some._0;
          const label$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_app, "label"));
          const action = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_app, "bindingMode")) === "manual" ? "Manual setup" : "Review connection";
          label = label$2 === "" ? id : label$2;
          setup = action;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGRP36vectie18moongate_2dbrowser5suite11ApplicationE(result, new _M0TP36vectie18moongate_2dbrowser5suite11Application(id, label, priority, published, setup));
    });
    const _bind$2 = result.len;
    _M0MPC15array12MutArrayView16stable__sort__byGRP36vectie18moongate_2dbrowser5suite11ApplicationE(new _M0TPB12MutArrayViewGRP36vectie18moongate_2dbrowser5suite11ApplicationE(result.buf, 0, _bind$2), (a, b) => $compare_float(a.priority, b.priority));
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, s) {
    return _M0FP36vectie18moongate_2dbrowser5suite7escaped(translate(s));
  }
  function _M0FP36vectie18moongate_2dbrowser5suite6markup(apps, failed, translate) {
    if (failed || apps.len === 0) {
      const message = failed ? "Integration list unavailable. Try Refresh." : "No published integrations.";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<tr><td colspan=\"3\">";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, message));
      const _p$2 = "</td></tr>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return _string_builder.val;
    }
    const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind = apps.len;
    const _bind$2 = apps.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const app = _bind$2[_];
        let action;
        if (!app.published) {
          action = _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, "Not published");
        } else {
          const _bind$3 = app.setup;
          if (_bind$3 === undefined) {
            action = _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, "Supported");
          } else {
            const _Some = _bind$3;
            const _setup = _Some;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "<button class=\"text-action\" data-connection=\"";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5suite7escaped(app.id));
            const _p$2 = "\">";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, _setup));
            const _p$3 = "</button>";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            action = _string_builder.val;
          }
        }
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<tr><td><span data-i18n-scope=\"content\">";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5suite7escaped(app.label));
        const _p$2 = "</span></td><td>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5suite6markupN2uiS742(translate, _M0FP36vectie18moongate_2dbrowser5suite5usage(app.id)));
        const _p$3 = "</td><td>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, action);
        const _p$4 = "</td></tr>";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        const _p$5 = _string_builder.val;
        output.val = `${output.val}${_p$5}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return output.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5suite19render__suite__apps(entries, integrations, error) {
    const target = _M0FP36vectie18moongate_2dbrowser3dom6by__id("suite-app-rows");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    const frameworks = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readFrameworkApps", []);
    const apps = _M0FP36vectie18moongate_2dbrowser5suite12applications(entries, integrations, frameworks);
    const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(error);
    const html = _M0FP36vectie18moongate_2dbrowser5suite6markup(apps, !(_p === ""), (s) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "uiLabel", [s])));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(target, "innerHTML", html);
  }
  function _M0FP36vectie18moongate_2dbrowser5suite11load__suiteN5probeS770(endpoints, key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "safeGetJson", [_M0FP36vectie18moongate_2dbrowser3dom4prop(endpoints, key)]);
  }
  function _M0FP36vectie18moongate_2dbrowser5suite11load__suite() {
    _M0FP36vectie18moongate_2dbrowser5suite23suite__load__generation.val = _M0FP36vectie18moongate_2dbrowser5suite23suite__load__generation.val + 1 | 0;
    const generation = _M0FP36vectie18moongate_2dbrowser5suite23suite__load__generation.val;
    const _p = "moongate-endpoints";
    const endpoints = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readShellJson", [_p, _M0FP36vectie18moongate_2dbrowser3dom3obj()]);
    const pending = [_M0FP36vectie18moongate_2dbrowser5suite11load__suiteN5probeS770(endpoints, "suiteManifest"), _M0FP36vectie18moongate_2dbrowser5suite11load__suiteN5probeS770(endpoints, "suiteStatus")];
    const complete = (results) => {
      const response = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(response, "warningCount", 0);
      if (generation !== _M0FP36vectie18moongate_2dbrowser5suite23suite__load__generation.val) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(response, "stale", true);
        return response;
      }
      const manifest_probe = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(results, 0);
      const status_probe = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(results, 1);
      const ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGbE(manifest_probe, "ok");
      const available = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGbE(status_probe, "ok");
      const manifest = ok ? _M0FP36vectie18moongate_2dbrowser3dom4prop(manifest_probe, "data") : _M0FP36vectie18moongate_2dbrowser3dom3obj();
      const status = available ? _M0FP36vectie18moongate_2dbrowser3dom4prop(status_probe, "data") : _M0FP36vectie18moongate_2dbrowser3dom3obj();
      const status_path = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(status, "statusPath"));
      const fallback = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(manifest, "statusFile"));
      let path;
      const _p$2 = _M0MPC16string6String4trim(status_path, undefined);
      if (!((_p$2.end - _p$2.start | 0) === 0)) {
        path = status_path;
      } else {
        const _p$3 = _M0MPC16string6String4trim(fallback, undefined);
        if (!((_p$3.end - _p$3.start | 0) === 0)) {
          path = fallback;
        } else {
          path = "-";
        }
      }
      const _p$3 = "suite-status-path";
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "text", [_p$3, path]);
      const empty = [];
      const entries = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "arrayFrom", [_M0FP36vectie18moongate_2dbrowser3dom4prop(manifest, "apps"), empty]);
      const _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(manifest, "suiteIntegrations");
      const _p$4 = ok ? "" : "unavailable";
      _M0FP36vectie18moongate_2dbrowser5suite19render__suite__apps(entries, _tmp, _p$4);
      if (!ok || !available) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(response, "warningCount", 1);
      }
      return response;
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [pending]), "then", [complete]);
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderSuiteApps", _M0FP36vectie18moongate_2dbrowser5suite19render__suite__apps);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadSuite", _M0FP36vectie18moongate_2dbrowser5suite11load__suite);
  })();
})();
