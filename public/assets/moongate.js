// Generated from MoonBit in browser/shell. See browser/README.md.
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
  function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS77GcE = 0;
  var _M0MPB4Iter4nextN6constrS78GcE = 0;
  var _M0MPB4Iter4IterN6constrS87GcE = 0;
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string10StringView4findN6constrS225 = 0;
  var _M0FP36vectie18moongate_2dbrowser5shell12core__resultN6recordS570 = new _M0TPC16string10StringView("good", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5shell12core__resultN6recordS571 = new _M0TPC16string10StringView("good", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5shell11descriptionN6recordS944 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5shell18connection__valuesN6recordS927 = new _M0TPC16string10StringView(":", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5shell18connection__valuesN6recordS928 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FP36vectie18moongate_2dbrowser5shell16bind__resilienceN5tupleS830 = { _0: "reset-circuit", _1: "resetCircuit" };
  var _M0FP36vectie18moongate_2dbrowser5shell16bind__resilienceN5tupleS831 = { _0: "add-selected", _1: "failoverQueue" };
  var _M0FP36vectie18moongate_2dbrowser5shell10round__keyN6recordS732 = new _M0TPC16string10StringView("round/", 0, 6);
  var _M0FP36vectie18moongate_2dbrowser5shell14open__locationN6recordS739 = new _M0TPC16string10StringView("#", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5shell14open__locationN6recordS740 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS894 = { _0: "suite-write-status", _1: "suiteWriteStatus" };
  var _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS895 = { _0: "suite-write-moonclaw", _1: "suiteWriteMoonclawProviders" };
  var _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS896 = { _0: "setup-import-mcp", _1: "mcpImportApps" };
  var _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN8selectorS897 = ".graph-detail[open]";
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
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
      self.size_hint = _M0MPB4Iter4nextN6constrS78GcE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS77GcE;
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
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS87GcE;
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
  function _M0MPB13StringBuilder11write__iter(self, iter) {
    while (true) {
      const _bind = _M0MPB4Iter4nextGcE(iter);
      if (_bind === -1) {
        return;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
        continue;
      }
    }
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
        return _M0MPC16string10StringView4findN6constrS225;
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
  function _M0MPC16string10StringView13strip__prefix(self, prefix) {
    const prefix_len = prefix.end - prefix.start | 0;
    return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
  }
  function _M0MPC16string6String13strip__prefix(self, prefix) {
    return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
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
  function _M0MPC16string6String7replace(self, old, new$$) {
    const _bind = _M0MPC16string6String4find(self, old);
    if (_bind === undefined) {
      return self;
    } else {
      const _Some = _bind;
      const _end = _Some;
      const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, 0, _end)));
      _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new$$));
      _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, _end + (old.end - old.start | 0) | 0, self.length)));
      const _p = _self;
      return _p.val;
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
  function _M0MPC16double6Double7to__int(self) {
    return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
  }
  function _M0MPC16double6Double5floor(_tmp) {
    return Math.floor(_tmp);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(self, key, value) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom5query(root, selector) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(root, "querySelector", [selector]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom2on(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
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
  function _M0FP36vectie18moongate_2dbrowser5shell3doc() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("document");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5query(selector) {
    return _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser5shell3doc(), selector);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8expanded() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5shell5query(".overview-details"), "open");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8bindings() {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderBindingRows", [_M0FP36vectie18moongate_2dbrowser3dom6global("bindingRows")]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell9templates() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser3dom6global("builtinProviderTemplates")) > 0 ? _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil()) : _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadProviderTemplates", []);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, promise) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(jobs, "push", [promise]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6panels(id) {
    const jobs = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    _L: {
      _L$2: {
        switch (id) {
          case "overview": {
            break _L$2;
          }
          case "connections": {
            break _L$2;
          }
          case "providers": {
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadFrameworks", []));
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser5shell9templates());
            break;
          }
          case "usage": {
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadUsageExplorer", []));
            break;
          }
          case "requests": {
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("ensureRequestExplorer", []));
            break;
          }
          case "suite": {
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadSuite", []));
            break;
          }
          case "operations": {
            _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadOperations", []));
            break;
          }
          case "advanced": {
            if (_M0FP36vectie18moongate_2dbrowser5shell8expanded()) {
              _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadConnectionSummary", []));
            }
            if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("routing-settings"), "open")) {
              _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadResilience", []));
            }
            break;
          }
        }
        break _L;
      }
      const _p = id === "connections";
      _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadSetupStatus", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "graph", _1: _p }], 1))]));
    }
    const force = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("refreshBindings"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshBindings", false);
    let _tmp;
    const _p = "overview";
    if (!(id === _p)) {
      const _p$2 = "connections";
      _tmp = !(id === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      if (force || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingRows")) === 0 || (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden") || id === "providers"))) {
        _M0FP36vectie18moongate_2dbrowser5shell6panelsN3addS469(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadSetupStatus", []));
      } else {
        _M0FP36vectie18moongate_2dbrowser5shell8bindings();
      }
    }
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "allSettled", [jobs]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell3win() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("window");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7message(key, params, default_value) {
    const api = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3win(), "MoonSuiteI18n");
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(api, "message")) {
      return default_value;
    }
    const translated = _M0FP36vectie18moongate_2dbrowser3dom4call(api, "message", [key, params]);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(translated) ? default_value : _M0FP36vectie18moongate_2dbrowser3dom4text(translated);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell3num(value) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("number", [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4page() {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("activePage"));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6create(tag) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "createElement", [tag]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7dataset(element) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3get(element, "dataset");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4hide(id, hidden) {
    const el = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "hidden", hidden);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell2on(el, event, f) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0FP36vectie18moongate_2dbrowser3dom2on(el, event, f);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6string(value) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [value]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6update(id, value) {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("text", [id, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10error__box(err, heading) {
    const box = _M0FP36vectie18moongate_2dbrowser9dashboard4node("error-box");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(box)) {
      const title = _M0FP36vectie18moongate_2dbrowser3dom5query(box, "strong");
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(title)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(title, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label(heading));
      }
      const previous = _M0FP36vectie18moongate_2dbrowser3dom5query(box, "[data-error-recovery]");
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(previous)) {
        _M0FP36vectie18moongate_2dbrowser3dom4call(previous, "remove", []);
      }
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom5query(box, "[data-error-dismiss]"))) {
        const close = _M0FP36vectie18moongate_2dbrowser5shell6create("button");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(close, "type", "button");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(close, "className", "error-box-dismiss");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(close), "errorDismiss", "true");
        const _p = "aria-label";
        const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5label("Close");
        _M0FP36vectie18moongate_2dbrowser3dom4call(close, "setAttribute", [_p, _p$2]);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(close, "textContent", "×");
        _M0FP36vectie18moongate_2dbrowser5shell2on(close, "click", (_discard_) => {
          _M0FP36vectie18moongate_2dbrowser5shell4hide("error-box", true);
        });
        _M0FP36vectie18moongate_2dbrowser3dom4call(box, "appendChild", [close]);
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(box, "hidden", false);
    }
    const message = _M0FP36vectie18moongate_2dbrowser9dashboard4node("error-message");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(message)) {
      const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(err, "message");
      const _p = _M0FP36vectie18moongate_2dbrowser5shell6string(err);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(message, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p))));
    }
    if (heading === "Data refresh failed") {
      _M0FP36vectie18moongate_2dbrowser5shell6update("ui-updated", "Refresh failed");
      _M0FP36vectie18moongate_2dbrowser5shell6update("topbar-updated", "Refresh failed");
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11show__error(err, heading) {
    const _p = "Data refresh failed";
    _M0FP36vectie18moongate_2dbrowser5shell10error__box(err, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(heading, _p)));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7updated(id, probes, results) {
    const failed = _M0FP36vectie18moongate_2dbrowser9dashboard4find(results, (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "status") === "rejected");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(failed) && id === _M0FP36vectie18moongate_2dbrowser5shell4page()) {
      _M0FP36vectie18moongate_2dbrowser5shell11show__error(_M0FP36vectie18moongate_2dbrowser9dashboard3get(failed, "reason"), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const warnings = new _M0TPB8MutLocalGiE(_M0FP36vectie18moongate_2dbrowser9dashboard4some(probes, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok")) ? 1 : 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(results, (result) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(result, "status") === "rejected") {
        warnings.val = warnings.val + 1 | 0;
        return;
      } else {
        warnings.val = warnings.val + _M0MPC16double6Double7to__int(_M0FP36vectie18moongate_2dbrowser5shell3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "value"), "warningCount"))) | 0;
        return;
      }
    });
    let suffix;
    if (warnings.val <= 0) {
      suffix = "";
    } else {
      const plural = warnings.val === 1 ? "" : "s";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = " with ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, warnings.val);
      const _p$2 = " section warning";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, plural);
      suffix = _string_builder.val;
    }
    const args = [];
    const now = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), args);
    const time = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(now, "toLocaleTimeString", []));
    const title = `Updated${suffix} ${time}`;
    _M0FP36vectie18moongate_2dbrowser5shell6update("ui-updated", _M0FP36vectie18moongate_2dbrowser5shell7message("stat.updated", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "suffix", _1: suffix }, { _0: "time", _1: time }], 2)), title));
    _M0FP36vectie18moongate_2dbrowser5shell6update("topbar-updated", title);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11class__name(id, value) {
    const el = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(el, "className", value);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5first(value, keys, otherwise) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("firstString", [value, keys, otherwise]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10invalidate(reason) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("invalidateCohortComparison"))) {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("invalidateCohortComparison", [reason]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7compact(n) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("compact", [n]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell9readiness(card, state) {
    const ready = _M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "ready");
    const waiting = _M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "waiting");
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "id");
    switch (_bind) {
      case "gateway": {
        const ok = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(state, "healthOk");
        const _tmp = ok ? ready : waiting;
        const _tmp$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "gatewayDetail");
        const _p = "Local API health";
        return { _0: ok, _1: _tmp, _2: _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp$2, _p)) };
      }
      case "proxy": {
        const ok$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3yes(state, "proxyRunning");
        const _tmp$3 = ok$2 ? ready : waiting;
        const _tmp$4 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "proxyDetail");
        const _p$2 = "AI routing status";
        return { _0: ok$2, _1: _tmp$3, _2: _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp$4, _p$2)) };
      }
      case "providers": {
        const providers = _M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "providerCount");
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(providers)) {
          return { _0: false, _1: _M0FP36vectie18moongate_2dbrowser9dashboard5label("Unavailable"), _2: _M0FP36vectie18moongate_2dbrowser9dashboard5label("Refresh") };
        }
        const n = _M0FP36vectie18moongate_2dbrowser5shell3num(providers);
        const errors = _M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "frameworkErrorCount");
        const detail = _M0FP36vectie18moongate_2dbrowser5shell3num(errors) > 0 ? _M0FP36vectie18moongate_2dbrowser5shell7message("stat.framework_warnings", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "count", _1: errors }], 1)), `${_M0FP36vectie18moongate_2dbrowser5shell6string(errors)} framework warnings`) : n > 0 ? "Ready for app binding" : "Choose a template to add one";
        return { _0: n > 0, _1: `${_M0FP36vectie18moongate_2dbrowser5shell7compact(n)} configured`, _2: detail };
      }
      case "usage": {
        const requests = _M0FP36vectie18moongate_2dbrowser5shell3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "totalRequests"));
        const title = requests > 0 ? `${_M0FP36vectie18moongate_2dbrowser5shell7compact(requests)} ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(requests === 1 ? "request" : "requests")}` : waiting;
        const cost = _M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "totalCost");
        return { _0: requests > 0, _1: title, _2: _M0FP36vectie18moongate_2dbrowser3dom6absent(cost) ? "Spend tracker" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("money", [cost])) };
      }
      default: {
        return { _0: false, _1: waiting, _2: _M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "label") };
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell17render__readiness(state) {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("readiness-cards");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    const body = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom6global("readinessCards"), (card) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "id") === "requests") {
        return undefined;
      }
      const _bind = _M0FP36vectie18moongate_2dbrowser5shell9readiness(card, state);
      const _ok = _bind._0;
      const _title = _bind._1;
      const _detail = _bind._2;
      const tone = _ok ? "good" : "warn";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<a class=\"readiness-card ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, tone);
      const _p$2 = "\" href=\"";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "target")));
      const _p$3 = "\">\n<span>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(card, "label")));
      const _p$4 = "</span><strong>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_title));
      const _p$5 = "</strong><small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_detail));
      const _p$6 = "</small></a>";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      const _p$7 = _string_builder.val;
      body.val = `${body.val}${_p$7}`;
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(panel, "innerHTML", body.val);
    const alert = _M0FP36vectie18moongate_2dbrowser9dashboard4node("service-alert");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(alert) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_M0FP36vectie18moongate_2dbrowser9dashboard3get(state, "healthOk"))) {
      return undefined;
    }
    const healthy = _M0FP36vectie18moongate_2dbrowser9dashboard3has(state, "healthOk");
    const hidden = healthy && _M0FP36vectie18moongate_2dbrowser9dashboard3has(state, "proxyRunning");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(alert, "hidden", hidden);
    if (!hidden) {
      const title = _M0FP36vectie18moongate_2dbrowser9dashboard4html(healthy ? "Routing stopped" : "MoonGate unavailable");
      const action = _M0FP36vectie18moongate_2dbrowser9dashboard4html(healthy ? "Start routing" : "Retry gateway check");
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<span>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
      const _p$2 = "</span><button type=\"button\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, action);
      const _p$3 = "</button>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(alert, "innerHTML", _string_builder.val);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5merge(next) {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard2no(next, "healthOk")) {
      _M0FP36vectie18moongate_2dbrowser5shell10invalidate("Gateway unavailable; capture again after recovery");
    }
    const state = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), _M0FP36vectie18moongate_2dbrowser3dom6global("readinessState"), next]);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("readinessState", state);
    _M0FP36vectie18moongate_2dbrowser5shell17render__readiness(state);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7present(value, keys, otherwise) {
    const _bind = keys.len;
    const _bind$2 = keys.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const v = _M0FP36vectie18moongate_2dbrowser9dashboard3get(value, key);
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(v)) {
          return v;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return otherwise;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11probe__data(probe, other) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data") : other;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell12state__class(value) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateClass", [value]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell12core__result(probes) {
    const h = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 0);
    const s = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 1);
    const p = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 2);
    const totals = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 3);
    const models = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 4);
    const health = _M0FP36vectie18moongate_2dbrowser5shell11probe__data(h, _M0FP36vectie18moongate_2dbrowser3dom3obj());
    const status = _M0FP36vectie18moongate_2dbrowser5shell11probe__data(s, _M0FP36vectie18moongate_2dbrowser3dom3obj());
    const proxy = _M0FP36vectie18moongate_2dbrowser5shell11probe__data(p, _M0FP36vectie18moongate_2dbrowser3dom3obj());
    const summary = _M0FP36vectie18moongate_2dbrowser5shell11probe__data(totals, _M0FP36vectie18moongate_2dbrowser3dom3obj());
    const gateway = _M0FP36vectie18moongate_2dbrowser9dashboard3has(h, "ok") ? _M0FP36vectie18moongate_2dbrowser5shell5first(health, ["status", "state", "ok"], "-") : "Unavailable";
    _M0FP36vectie18moongate_2dbrowser5shell6update("gateway-state", gateway);
    _M0FP36vectie18moongate_2dbrowser5shell11class__name("gateway-state", _M0FP36vectie18moongate_2dbrowser5shell12state__class(gateway));
    const healthy = _M0FP36vectie18moongate_2dbrowser9dashboard3has(h, "ok") && _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5shell12state__class(gateway), _M0FP36vectie18moongate_2dbrowser5shell12core__resultN6recordS570);
    _M0FP36vectie18moongate_2dbrowser5shell11class__name("gateway-dot", healthy ? "dot good" : "dot bad");
    _M0FP36vectie18moongate_2dbrowser5shell11class__name("sidebar-gateway-dot", healthy ? "dot good pulse" : "dot bad");
    _M0FP36vectie18moongate_2dbrowser5shell6update("sidebar-gateway-state", healthy ? "MoonGate connected" : "MoonGate unavailable");
    const gateway_detail = _M0FP36vectie18moongate_2dbrowser9dashboard3has(s, "ok") ? _M0FP36vectie18moongate_2dbrowser5shell5first(status, ["address", "baseUrl", "url"], "Local API ready") : _M0FP36vectie18moongate_2dbrowser9dashboard5field(s, "error");
    _M0FP36vectie18moongate_2dbrowser5shell6update("gateway-detail", gateway_detail);
    const value = _M0FP36vectie18moongate_2dbrowser5shell7present(proxy, new _M0TPB5ArrayGsE(["status", "state", "running", "enabled"], 4), _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
    const state = !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok") ? "Unavailable" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value) ? (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(value) ? "Running" : "Stopped") : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("stateText", [value]));
    _M0FP36vectie18moongate_2dbrowser5shell6update("proxy-state", state);
    _M0FP36vectie18moongate_2dbrowser5shell11class__name("proxy-state", _M0FP36vectie18moongate_2dbrowser5shell12state__class(state));
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(totals, "ok") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(s, "ok")) {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("updateTotals", [summary, status]);
    } else {
      _M0FP36vectie18moongate_2dbrowser5shell6update("request-total", "Unavailable");
      _M0FP36vectie18moongate_2dbrowser5shell6update("cost-total", "Unavailable");
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(models, "ok")) {
      const keys = ["models", "items", "data"];
      const labels = ["model", "modelId", "name"];
      const rows = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("arrayFrom", [_M0FP36vectie18moongate_2dbrowser5shell11probe__data(models, _M0FP36vectie18moongate_2dbrowser3dom3obj()), keys]);
      const _p = "model-usage";
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderStack", [_p, rows, labels]);
    } else {
      const _p = "model-usage";
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderStackError", [_p, _M0FP36vectie18moongate_2dbrowser9dashboard3get(models, "error")]);
    }
    const running = _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok") && _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5shell12state__class(state), _M0FP36vectie18moongate_2dbrowser5shell12core__resultN6recordS571);
    _M0FP36vectie18moongate_2dbrowser5shell4hide("proxy-start", running);
    _M0FP36vectie18moongate_2dbrowser5shell4hide("proxy-stop", !running);
    const detail = _M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok") ? _M0FP36vectie18moongate_2dbrowser5shell5first(proxy, ["model", "activeModel", "provider"], "AI routing status") : _M0FP36vectie18moongate_2dbrowser9dashboard5field(p, "error");
    const requests = _M0FP36vectie18moongate_2dbrowser5shell7present(summary, new _M0TPB5ArrayGsE(["totalRequests", "requests", "requestCount"], 3), _M0FP36vectie18moongate_2dbrowser5shell7present(status, new _M0TPB5ArrayGsE(["total_requests", "totalRequests"], 2), 0));
    const cost = _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(summary, "estimatedRequests"), 0) && _M0FP36vectie18moongate_2dbrowser9dashboard3has(summary, "totalRequests") ? _M0FP36vectie18moongate_2dbrowser9dashboard3nil() : _M0FP36vectie18moongate_2dbrowser5shell7present(summary, new _M0TPB5ArrayGsE(["totalCostUsd", "costUsd", "totalCost"], 3), _M0FP36vectie18moongate_2dbrowser5shell7present(status, new _M0TPB5ArrayGsE(["totalCostUsd", "costUsd"], 2), _M0FP36vectie18moongate_2dbrowser3dom6global("undefined")));
    _M0FP36vectie18moongate_2dbrowser5shell5merge(_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "healthOk", _1: healthy }, { _0: "gatewayDetail", _1: gateway_detail }, { _0: "proxyRunning", _1: running }, { _0: "proxyDetail", _1: detail }, { _0: "totalRequests", _1: requests }, { _0: "totalCost", _1: cost }], 6)));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell18refresh__dashboard() {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshQueued", false);
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("invalidateSharedReads", []);
    const id = _M0FP36vectie18moongate_2dbrowser5shell4page();
    const overview = id === "advanced" && _M0FP36vectie18moongate_2dbrowser5shell8expanded();
    _M0FP36vectie18moongate_2dbrowser5shell4hide("error-box", true);
    const jobs = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    let _bind_buf = ["health", "status", "proxy", "usageSummary", "modelStats"];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const request = !overview && (key === "usageSummary" || key === "modelStats") ? _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: true }, { _0: "data", _1: _M0FP36vectie18moongate_2dbrowser3dom3obj() }], 2)) : _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(key)]);
        _M0FP36vectie18moongate_2dbrowser3dom4call(jobs, "push", [request]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [jobs]), (probes) => {
      _M0FP36vectie18moongate_2dbrowser5shell12core__result(probes);
      return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5shell6panels(id), (results) => {
        _M0FP36vectie18moongate_2dbrowser5shell7updated(id, probes, results);
        return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("refreshQueued")) ? _M0FP36vectie18moongate_2dbrowser5shell18refresh__dashboard() : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      });
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7refresh() {
    const current = _M0FP36vectie18moongate_2dbrowser3dom6global("refreshInFlight");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(current)) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshQueued", true);
      return current;
    }
    const task = _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(_M0FP36vectie18moongate_2dbrowser5shell18refresh__dashboard(), () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshInFlight", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshInFlight", task);
    return task;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8interval(value) {
    let _bind_buf = [0, 5000, 10000, 30000, 60000];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const n = _bind$2[_];
        if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(value, n)) {
          return n;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 30000;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7editing() {
    return !_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-tools"), "hidden") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingBusy"), "size") || (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingPlanBusy")) || (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden") || _M0FP36vectie18moongate_2dbrowser5shell4page() === "overview" && (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingDrafts"), "size") || _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5shell5query("#bindings :focus, #bindings details[open]"))))));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell3run(promise) {
    _M0FP36vectie18moongate_2dbrowser9dashboard5watch(promise);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8scheduleN4tickS618() {
    const active = !_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "hidden") && (!_M0FP36vectie18moongate_2dbrowser5shell7editing() && !_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["operations", "advanced", "transcripts", "requests"], 4), _M0FP36vectie18moongate_2dbrowser5shell4page()));
    if (active) {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser5shell7refresh()), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell8schedule()));
      return;
    } else {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell8schedule());
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8schedule() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("settings")]), (settings) => {
      const delay = _M0FP36vectie18moongate_2dbrowser5shell8interval(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell11probe__data(settings, _M0FP36vectie18moongate_2dbrowser9dashboard3nil()), "usageDashboardRefreshIntervalMs"));
      if (delay === 0) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setTimeout", [_M0FP36vectie18moongate_2dbrowser5shell8scheduleN4tickS618, delay]);
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4data(el, key) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5shell7dataset(el), key);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4view(name) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser5shell3doc();
    const _p = "[data-page-view]";
    const views = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "querySelectorAll", [_p]);
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "from", [views]), (el) => _M0FP36vectie18moongate_2dbrowser5shell4data(el, "pageView") === name);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7history(op, value) {
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("history");
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    const _p = "";
    const _p$2 = `#${value}`;
    _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, op, [_tmp$2, _p, _p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4hash() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3win(), "location"), "hash");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4back(parent) {
    const button = _M0FP36vectie18moongate_2dbrowser9dashboard4node("context-return");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(button, "hidden", parent === "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(button), "goto", parent);
    let title;
    switch (parent) {
      case "advanced": {
        title = "Back to Settings";
        break;
      }
      case "guide": {
        title = "Back to help";
        break;
      }
      default: {
        title = "Back to Activity";
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(button, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label(title));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell3all(selector, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "querySelectorAll", [selector]), f);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10scroll__to(position) {
    const _tmp = { _0: "top", _1: position };
    const _p = "auto";
    const options = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "behavior", _1: _p }], 2));
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5shell3win(), "scrollTo", [options]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(el, keep) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      return undefined;
    }
    if (keep) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(el, "focus", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return;
    } else {
      _M0FP36vectie18moongate_2dbrowser3dom4call(el, "focus", []);
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11close__tool() {
    const tools = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-tools");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(tools, "hidden")) {
      return undefined;
    }
    const provider = _M0FP36vectie18moongate_2dbrowser9dashboard4node("provider-editor");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(tools, "contains", [provider]))) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5shell5query(".provider-master-detail"), "append", [provider]);
    }
    const routing = _M0FP36vectie18moongate_2dbrowser9dashboard4node("resilience");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(tools, "contains", [routing]))) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard4node("routing-settings"), "append", [routing]);
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(tools, "hidden", true);
    _M0FP36vectie18moongate_2dbrowser3dom4call(tools, "replaceChildren", []);
    const trigger = _M0FP36vectie18moongate_2dbrowser3dom6global("dispatchReturn");
    _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3has(trigger, "isConnected") ? trigger : _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-account"), true);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchReturn", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser5shell18scroll__into__view(el) {
    const _p = "start";
    _M0FP36vectie18moongate_2dbrowser3dom4call(el, "scrollIntoView", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p }], 1))]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell16toggle__dispatch(show) {
    _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
    const host = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel");
    if (show) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchScroll", _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3win(), "scrollY"));
    }
    const restore = !show && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(host, "hidden");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(host, "hidden", !show);
    let destination;
    let _tmp;
    if (show) {
      const _p = _M0FP36vectie18moongate_2dbrowser5shell4page();
      const _p$2 = "overview";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      destination = host;
    } else {
      destination = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-home");
    }
    _M0FP36vectie18moongate_2dbrowser3dom4call(destination, "append", [_M0FP36vectie18moongate_2dbrowser9dashboard4node("service-alert"), _M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection"), _M0FP36vectie18moongate_2dbrowser9dashboard4node("bindings")]);
    _M0FP36vectie18moongate_2dbrowser3dom6toggle(_M0FP36vectie18moongate_2dbrowser9dashboard4node("bindings"), "focused", show);
    if (show) {
      _M0FP36vectie18moongate_2dbrowser5shell18scroll__into__view(destination);
    }
    if (restore) {
      _M0FP36vectie18moongate_2dbrowser5shell10scroll__to(_M0FP36vectie18moongate_2dbrowser3dom6global("dispatchScroll"));
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5unset(el, key) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Reflect"), "deleteProperty", [_M0FP36vectie18moongate_2dbrowser5shell7dataset(el), key]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell2go(name, preserve) {
    const id = name === "bindings" ? "overview" : name;
    const target = _M0FP36vectie18moongate_2dbrowser5shell4view(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      return undefined;
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5shell4page();
    const changed = !(id === _p);
    const preferred = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("preferredBindingProvider"));
    const positions = _M0FP36vectie18moongate_2dbrowser3dom6global("pagePositions");
    if (changed) {
      const current = _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden") ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3win(), "scrollY") : _M0FP36vectie18moongate_2dbrowser3dom6global("dispatchScroll");
      const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell4page();
      _M0FP36vectie18moongate_2dbrowser3dom4call(positions, "set", [_p$2, current]);
    }
    if (changed || (preferred || id === "overview")) {
      _M0FP36vectie18moongate_2dbrowser5shell16toggle__dispatch(false);
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("activePage", id);
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection");
    if (!preserve && !_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      _M0FP36vectie18moongate_2dbrowser5shell5unset(panel, "round");
      _M0FP36vectie18moongate_2dbrowser5shell5unset(panel, "request");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", true);
    }
    const _p$2 = "operations";
    if (!(id === _p$2)) {
      _M0FP36vectie18moongate_2dbrowser5shell10invalidate("Comparison cleared after navigation; capture a new snapshot");
    }
    _M0FP36vectie18moongate_2dbrowser5shell3all("[data-page-view]", (el) => {
      _M0FP36vectie18moongate_2dbrowser3dom6toggle(el, "active", _M0FP36vectie18moongate_2dbrowser9dashboard4same(el, target));
    });
    let parent;
    switch (id) {
      case "operations": {
        parent = "advanced";
        break;
      }
      case "suite": {
        parent = "advanced";
        break;
      }
      case "guide": {
        parent = "advanced";
        break;
      }
      case "transcripts": {
        parent = "requests";
        break;
      }
      default: {
        parent = "";
      }
    }
    const item = id === "connections" || id === "connect" ? "overview" : parent === "" ? id : parent;
    _M0FP36vectie18moongate_2dbrowser5shell3all("[data-page]", (el) => {
      const active = _M0FP36vectie18moongate_2dbrowser5shell4data(el, "page") === item;
      _M0FP36vectie18moongate_2dbrowser3dom6toggle(el, "active", active);
      if (active) {
        const _p$3 = "aria-current";
        const _p$4 = "page";
        _M0FP36vectie18moongate_2dbrowser3dom4call(el, "setAttribute", [_p$3, _p$4]);
        return;
      } else {
        const _p$3 = "aria-current";
        _M0FP36vectie18moongate_2dbrowser3dom4call(el, "removeAttribute", [_p$3]);
        return;
      }
    });
    const _p$3 = _M0FP36vectie18moongate_2dbrowser5shell4data(target, "pageTitle");
    _M0FP36vectie18moongate_2dbrowser5shell6update("page-title", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p$3, id)));
    _M0FP36vectie18moongate_2dbrowser5shell4back(parent);
    let _tmp;
    if (!preserve) {
      const _p$4 = _M0FP36vectie18moongate_2dbrowser5shell4hash();
      const _p$5 = `#${id}`;
      _tmp = !(_p$4 === _p$5);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser5shell7history("replaceState", id);
    }
    const position = preferred ? 0 : _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser3dom4call(positions, "get", [id]), 0);
    _M0FP36vectie18moongate_2dbrowser5shell10scroll__to(position);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("dashboardStarted"))) {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8navigate(name) {
    const id = name === "bindings" ? "overview" : name;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5shell4view(id))) {
      return undefined;
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5shell4hash();
    const _p$2 = `#${id}`;
    if (!(_p === _p$2)) {
      _M0FP36vectie18moongate_2dbrowser5shell7history("pushState", id);
    }
    _M0FP36vectie18moongate_2dbrowser5shell2go(id, false);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7closest(event, selector) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target"), "closest", [selector]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell13notify__error(message) {
    _M0FP36vectie18moongate_2dbrowser5shell10error__box(message, "Data refresh failed");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10open__tool(element, trigger) {
    _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
    const tools = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-tools");
    const back = _M0FP36vectie18moongate_2dbrowser5shell6create("button");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(back, "className", "button-secondary");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(back, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Back to switch"));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(back, "onclick", () => {
      _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
      _M0FP36vectie18moongate_2dbrowser5shell18scroll__into__view(_M0FP36vectie18moongate_2dbrowser9dashboard4node("bindings"));
    });
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchReturn", trigger);
    _M0FP36vectie18moongate_2dbrowser3dom4call(tools, "append", [back, element]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(tools, "hidden", false);
    _M0FP36vectie18moongate_2dbrowser5shell18scroll__into__view(tools);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6prefer(scope) {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("preferredBindingProvider", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scope", _1: scope }, { _0: "focus", _1: true }], 2)));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7prevent(event) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell15resilience__app() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectedResilienceApp", []);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell9run__call(name) {
    _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke(name, []));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5scope(app) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "providerAppType"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(app, "id")));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11when__ready(promise, action) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(promise, (_discard_) => {
      action();
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5links(event) {
    const account = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-account]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(account)) {
      _M0FP36vectie18moongate_2dbrowser5shell8navigate("providers");
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell11when__ready(_M0FP36vectie18moongate_2dbrowser3dom6global("refreshInFlight"), () => {
        if (_M0FP36vectie18moongate_2dbrowser5shell4page() === "providers") {
          const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(account, "scope");
          const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell4data(account, "account");
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("editProvider", [_p, _p$2]);
          return;
        } else {
          return;
        }
      }));
      return undefined;
    }
    const review = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-review-scope]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(review)) {
      const provider = _M0FP36vectie18moongate_2dbrowser5shell4data(review, "reviewScope");
      const app = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom6global("frameworkApps"), (a) => _M0FP36vectie18moongate_2dbrowser5shell5scope(a) === provider);
      const manual = _M0FP36vectie18moongate_2dbrowser9dashboard5field(app, "bindingMode") === "manual";
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(app) && !manual) {
        _M0FP36vectie18moongate_2dbrowser5shell6prefer(provider);
      }
      _M0FP36vectie18moongate_2dbrowser5shell8navigate(manual ? "connect" : "overview");
      _M0FP36vectie18moongate_2dbrowser5shell4back("requests");
      return undefined;
    }
    const link = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-connection]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(link)) {
      const app = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom6global("frameworkApps"), (a) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(a, "id") === _M0FP36vectie18moongate_2dbrowser5shell4data(link, "connection"));
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5field(app, "bindingMode") === "manual") {
        _M0FP36vectie18moongate_2dbrowser5shell8navigate("connect");
        return undefined;
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(app)) {
        _M0FP36vectie18moongate_2dbrowser5shell6prefer(_M0FP36vectie18moongate_2dbrowser5shell5scope(app));
      }
      _M0FP36vectie18moongate_2dbrowser5shell8navigate("overview");
      return undefined;
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-refresh]"))) {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
      return undefined;
    }
    const direct = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-direct-scope]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(direct)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(direct, "disabled", true);
      const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(direct, "directScope");
      const _tmp = { _0: "appType", _1: _p };
      const _tmp$2 = { _0: "enabled", _1: false };
      const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell4data(direct, "providerId");
      const body = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "expectedProviderId", _1: _p$2 }], 3));
      const request = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("autoFailover"), body]), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell7refresh());
      _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(_M0FP36vectie18moongate_2dbrowser9dashboard5watch(request), () => {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(direct, "disabled", false);
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      });
      return undefined;
    }
    const queue = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-queue-scope]");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(queue)) {
      const id = _M0FP36vectie18moongate_2dbrowser5shell4data(queue, "queueScope");
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("circuitFormDirty"))) {
        const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5shell15resilience__app());
        _tmp = !(_p === id);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0FP36vectie18moongate_2dbrowser5shell13notify__error("Unsaved changes");
        return undefined;
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser9dashboard4node("resilience-app"), "value", id);
      _M0FP36vectie18moongate_2dbrowser5shell10open__tool(_M0FP36vectie18moongate_2dbrowser9dashboard4node("resilience"), queue);
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadResilience");
      return undefined;
    }
    const current = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, ".local-menu");
    _M0FP36vectie18moongate_2dbrowser5shell3all(".local-menu[open]", (menu) => {
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard4same(menu, current)) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(menu, "open", false);
        return;
      } else {
        return;
      }
    });
    const action = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-goto]");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(action)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
    const _p = ".guide-card";
    const guide = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(action, "closest", [_p]));
    _M0FP36vectie18moongate_2dbrowser5shell8navigate(_M0FP36vectie18moongate_2dbrowser5shell4data(action, "goto"));
    if (guide) {
      _M0FP36vectie18moongate_2dbrowser5shell4back("guide");
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5count(v) {
    return _M0FP36vectie18moongate_2dbrowser5shell6string(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("Number", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11route__time(row) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("localRequestTime", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "createdAt")]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell18inspection__markupN6buttonS704(id, action, title) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<button type=\"button\" class=\"button-secondary\" data-";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, action);
    const _p$2 = "=\"";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(id));
    const _p$3 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(title));
    const _p$4 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell18inspection__markup(detail, message, id, retry) {
    let title;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(detail)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<strong class=\"inspection-title\">";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Request details"));
      const _p$2 = " · ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser5shell11route__time(detail)));
      const _p$3 = " · HTTP ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5shell5count(_M0FP36vectie18moongate_2dbrowser9dashboard3get(detail, "statusCode")));
      const _p$4 = "</strong>";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      title = _string_builder.val;
    } else {
      title = "";
    }
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label(message);
    const body = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("requestDetailMarkup", [detail, _p]));
    return `${title}${body}${retry ? _M0FP36vectie18moongate_2dbrowser5shell18inspection__markupN6buttonS704(id, "reread", "Read again") : ""}${_M0FP36vectie18moongate_2dbrowser5shell18inspection__markupN6buttonS704(id, "inspect", "Close")}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11read__roundN7currentS716(_env) {
    const panel = _env._1;
    const key = _env._0;
    return _M0FP36vectie18moongate_2dbrowser5shell4data(panel, "round") === key && _M0FP36vectie18moongate_2dbrowser5shell4page() === "overview";
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11read__round(panel, key) {
    const _env = { _0: key, _1: panel };
    if (!_M0FP36vectie18moongate_2dbrowser5shell11read__roundN7currentS716(_env)) {
      return undefined;
    }
    const _p = "round";
    const path = _M0FP36vectie18moongate_2dbrowser9dashboard3url("usageLogs", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "view", _1: _p }], 1)));
    const _p$2 = "GET";
    const request = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("controlJson", [path, _p$2, _M0FP36vectie18moongate_2dbrowser9dashboard3nil(), true, key]);
    const _p$3 = () => _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    const checked = _M0FP36vectie18moongate_2dbrowser3dom4call(request, "catch", [_p$3]);
    _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(checked, (result) => {
      if (!_M0FP36vectie18moongate_2dbrowser5shell11read__roundN7currentS716(_env)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      const phase = _M0FP36vectie18moongate_2dbrowser9dashboard5field(result, "phase");
      let message;
      let waiting;
      _L: {
        switch (phase) {
          case "received": {
            message = "Request received";
            waiting = true;
            break _L;
          }
          case "waiting": {
            message = "Waiting for model output";
            waiting = true;
            break _L;
          }
          case "forwarding": {
            message = "Forwarding output";
            waiting = true;
            break _L;
          }
          case "unobserved": {
            message = "Request not observed";
            waiting = false;
            break _L;
          }
          default: {
            message = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(result) ? "Request no longer available" : "Could not read request";
            waiting = false;
            break _L;
          }
        }
      }
      const markup = _M0FP36vectie18moongate_2dbrowser5shell18inspection__markup(_M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "detail"), message, key, !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(result) || phase === "unobserved");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(panel, "innerHTML", markup);
      if (waiting) {
        const _p$4 = () => {
          _M0FP36vectie18moongate_2dbrowser5shell11read__round(panel, key);
        };
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setTimeout", [_p$4, 2000]);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10round__key(location) {
    _L: {
      const _bind = _M0MPC16string6String13strip__prefix(location, _M0FP36vectie18moongate_2dbrowser5shell10round__keyN6recordS732);
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _key = _Some;
        if ((_key.end - _key.start | 0) === 36) {
          const _p = _M0MPC16string10StringView4iter(_key);
          let _tmp;
          while (true) {
            const _p$2 = _M0MPB4Iter4nextGcE(_p);
            if (_p$2 === -1) {
              _tmp = true;
              break;
            } else {
              const _p$3 = _p$2;
              const _p$4 = _p$3;
              if (_p$4 === 45 || (_p$4 >= 48 && _p$4 <= 57 || _p$4 >= 97 && _p$4 <= 102)) {
              } else {
                _tmp = false;
                break;
              }
              continue;
            }
          }
          if (_tmp) {
            return _M0MPC16string10StringView9to__owned(_key);
          } else {
            return undefined;
          }
        } else {
          break _L;
        }
      }
    }
    return undefined;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14open__location() {
    const route = _M0MPC16string6String7replace(_M0FP36vectie18moongate_2dbrowser5shell4hash(), _M0FP36vectie18moongate_2dbrowser5shell14open__locationN6recordS739, _M0FP36vectie18moongate_2dbrowser5shell14open__locationN6recordS740);
    const round = _M0FP36vectie18moongate_2dbrowser5shell10round__key(route);
    _M0FP36vectie18moongate_2dbrowser5shell2go(round === undefined ? (route === "" ? "overview" : route) : "overview", !(round === undefined));
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser5shell5unset(panel, "round");
    if (round === undefined) {
      return;
    } else {
      const _Some = round;
      const _key = _Some;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(panel), "round", _key);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(panel), "request", _key);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", false);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(panel, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Loading…"));
      _M0FP36vectie18moongate_2dbrowser5shell11read__round(panel, _key);
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell16bind__navigation() {
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell5query(".nav"), "click", (event) => {
      const link = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-page]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(link)) {
        _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
        _M0FP36vectie18moongate_2dbrowser5shell8navigate(_M0FP36vectie18moongate_2dbrowser5shell4data(link, "page"));
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "click", _M0FP36vectie18moongate_2dbrowser5shell5links);
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "keydown", (event) => {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(event, "key");
      const _p$2 = "Escape";
      if (!(_p === _p$2)) {
        return undefined;
      }
      const menu = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, ".local-menu[open]");
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(menu)) {
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-tools"), "hidden")) {
          _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
        } else {
          if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden")) {
            _M0FP36vectie18moongate_2dbrowser5shell16toggle__dispatch(false);
            _M0FP36vectie18moongate_2dbrowser5shell8bindings();
          }
        }
        return undefined;
      }
      _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(menu, "open", false);
      _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser3dom5query(menu, "summary"), false);
    });
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell3win(), "hashchange", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser5shell14open__location();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell6listen(id, event, f) {
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser9dashboard4node(id), event, f);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5click(id, f) {
    _M0FP36vectie18moongate_2dbrowser5shell6listen(id, "click", (_discard_) => {
      f();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5input(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard4node(id), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14choose__target(key, index) {
    _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
    _M0FP36vectie18moongate_2dbrowser5shell4hide("route-inspection", true);
    _M0FP36vectie18moongate_2dbrowser5shell5unset(_M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection"), "request");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchTarget", key);
    _M0FP36vectie18moongate_2dbrowser5shell8bindings();
    const target = index ? _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-index"), "[aria-pressed=\"true\"]") : _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-scope");
    _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(target, true);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5clean() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser3dom6global("savedEditorRevision"), _M0FP36vectie18moongate_2dbrowser3dom6global("providerFormRevision"));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14open__dispatch(trigger, row, provider) {
    const app = _M0FP36vectie18moongate_2dbrowser5shell5scope(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "app"));
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("provider-editor");
    const id = _M0FP36vectie18moongate_2dbrowser3dom4text(provider);
    let unchanged;
    const _p = "";
    if (!(id === _p)) {
      unchanged = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-original-app") === app && _M0FP36vectie18moongate_2dbrowser5shell5input("provider-original-id") === id;
    } else {
      unchanged = false;
    }
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(panel, "hidden") && (!_M0FP36vectie18moongate_2dbrowser5shell5clean() && !unchanged)) {
      _M0FP36vectie18moongate_2dbrowser5shell13notify__error("Save or close the open account draft first.");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const jobs = [_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadFrameworks", []), _M0FP36vectie18moongate_2dbrowser5shell9templates()];
    return _M0FP36vectie18moongate_2dbrowser5shell11when__ready(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [jobs]), () => {
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(trigger, "isConnected") || !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("bindingTarget", [row]), _M0FP36vectie18moongate_2dbrowser3dom6global("dispatchTarget"))) {
        return undefined;
      }
      _M0FP36vectie18moongate_2dbrowser5shell10open__tool(panel, trigger);
      if (!unchanged || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(panel, "hidden") || _M0FP36vectie18moongate_2dbrowser5shell5clean())) {
        const _p$2 = "";
        if (!(id === _p$2)) {
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("editProvider", [app, provider]);
        } else {
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("startProvider", [app]);
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderProviderTemplates", []);
        }
      }
      const _p$2 = "";
      if (!(id === _p$2)) {
        _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard4node("provider-default-model"), false);
        return;
      } else {
        return;
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14bind__dispatch() {
    _M0FP36vectie18moongate_2dbrowser5shell6listen("dispatch-bar", "change", (e) => {
      _M0FP36vectie18moongate_2dbrowser5shell14choose__target(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(e, "target"), "value"), false);
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("dispatch-bar", "click", (e) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5shell7closest(e, "#dispatch-switch"))) {
        return undefined;
      }
      const opening = _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-panel"), "hidden");
      _M0FP36vectie18moongate_2dbrowser5shell16toggle__dispatch(opening);
      if (!opening || _M0FP36vectie18moongate_2dbrowser5shell4page() === "overview") {
        _M0FP36vectie18moongate_2dbrowser5shell8bindings();
        if (!opening) {
          _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-switch"), true);
          return undefined;
        }
        _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-account"), _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser9dashboard4node("binding-editor"), "button")), false);
        return;
      } else {
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell11when__ready(_M0FP36vectie18moongate_2dbrowser5shell7refresh(), () => {
          _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-account"), false);
        }));
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("binding-index", "click", (event) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-target]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(button)) {
        _M0FP36vectie18moongate_2dbrowser5shell14choose__target(_M0FP36vectie18moongate_2dbrowser5shell4data(button, "target"), true);
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("binding-editor", "click", (event) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "#dispatch-model");
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
        return undefined;
      }
      const select = _M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-account");
      const row = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser3dom6global("bindingRows"), (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(r, "app"), "id") === _M0FP36vectie18moongate_2dbrowser5shell4data(select, "bindingProvider"));
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(row)) {
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell14open__dispatch(button, row, _M0FP36vectie18moongate_2dbrowser9dashboard3get(select, "value")));
        return;
      } else {
        return;
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4edit(row) {
    const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(row, "providerApp");
    const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell4data(row, "providerId");
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("editProvider", [_p, _p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell15bind__providersN6actionS780(name) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("runProviderAction", [_M0FP36vectie18moongate_2dbrowser3dom6global(name)]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell15bind__providers() {
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-query", "input", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("filterAccounts", []);
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-rows", "click", (event) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button[data-provider-edit]");
      const row = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "tr[data-provider-row]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(row) && _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-provider-requests]"))) {
        const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(row, "providerApp");
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell4data(row, "providerId");
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("openProviderRequests", [_p, _p$2]);
        return;
      } else {
        const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "providerEdit");
        const _p$2 = "";
        if (!(_p === _p$2)) {
          const _p$3 = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "providerApp");
          const _p$4 = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "providerEdit");
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("editProvider", [_p$3, _p$4]);
          return;
        } else {
          if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(row)) {
            _M0FP36vectie18moongate_2dbrowser5shell4edit(row);
            return;
          } else {
            return;
          }
        }
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-rows", "keydown", (event) => {
      if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["Enter", " "], 2), _M0FP36vectie18moongate_2dbrowser9dashboard5field(event, "key")) || _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button, select, input, a"))) {
        return undefined;
      }
      const row = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "tr[data-provider-row]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(row)) {
        _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
        _M0FP36vectie18moongate_2dbrowser5shell4edit(row);
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-clear", () => {
      const _p = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-app");
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("startProvider", [_p]);
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-close", () => {
      const within = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard4node("dispatch-tools"), "contains", [_M0FP36vectie18moongate_2dbrowser9dashboard4node("provider-editor")]));
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("closeProvider", []);
      if (within) {
        _M0FP36vectie18moongate_2dbrowser5shell11close__tool();
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-app", "change", (_discard_) => {
      const _p = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-app");
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("switchProviderAppScope", [_p]);
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderProviderTemplates", []);
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-api-format", "change", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("syncProviderProtocolFields", []);
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-template", "change", (_discard_) => {
      if (_M0FP36vectie18moongate_2dbrowser5shell5input("provider-template") === "custom") {
        const _p = "custom";
        const options = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preserveTemplate", _1: _p }, { _0: "expandAdvanced", _1: true }], 2));
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-app");
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("clearProviderForm", [_p$2, options]);
        return;
      } else {
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("applyProviderTemplate", []);
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("syncProviderProtocolFields", []);
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-template-load", () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard4node("provider-template-file"), "click", []);
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-template-reload", () => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadProviderTemplates");
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-template-file", "change", (event) => {
      const el = _M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target");
      const file = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "files"), "0");
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(file)) {
        _M0FP36vectie18moongate_2dbrowser9dashboard11finally__do(_M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadProviderTemplateFile", [file])), () => {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(el, "value", "");
          return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        });
        return;
      } else {
        return;
      }
    });
    let _bind_buf = ["input", "change"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const kind = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-form", kind, (event) => {
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("providerFormChanged", [event]);
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-form", "submit", (event) => {
      _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5shell15bind__providersN6actionS780("saveProvider"), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell7refresh()));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-delete", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser5shell15bind__providersN6actionS780("deleteProviderFromForm"), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell7refresh()));
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("provider-form-status", "click", (event) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-review-binding]");
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
        return undefined;
      }
      _M0FP36vectie18moongate_2dbrowser5shell6prefer(_M0FP36vectie18moongate_2dbrowser5shell4data(button, "reviewBinding"));
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setProviderStatus", [_p]);
      _M0FP36vectie18moongate_2dbrowser5shell8navigate("bindings");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-test", () => {
      _M0FP36vectie18moongate_2dbrowser5shell15bind__providersN6actionS780("testProviderFromForm");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-models-refresh", () => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("refreshProviderModels");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("provider-connect-app", () => {
      const _p = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-original-app");
      const _tmp$2 = { _0: "scope", _1: _p };
      const _p$2 = _M0FP36vectie18moongate_2dbrowser5shell5input("provider-original-id");
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("preferredBindingProvider", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "id", _1: _p$2 }], 2)));
      _M0FP36vectie18moongate_2dbrowser5shell8navigate("bindings");
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14bind__requests() {
    _M0FP36vectie18moongate_2dbrowser5shell5click("usage-apply", () => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadUsageExplorer");
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("request-investigation", "toggle", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderRequestCollection", []);
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("request-filters", "submit", (e) => {
      _M0FP36vectie18moongate_2dbrowser5shell7prevent(e);
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("applyRequestFilters");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-latest", () => {
      const query = _M0FP36vectie18moongate_2dbrowser3dom6global("requestQuery");
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(query)) {
        _M0FP36vectie18moongate_2dbrowser5shell9run__call("applyRequestFilters");
        return undefined;
      }
      const ms = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", []);
      const now = _M0MPC16double6Double5floor(ms / 1000);
      const updated = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), query]);
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(query, "startDate"))) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(updated, "startDate", now - (_M0FP36vectie18moongate_2dbrowser5shell3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(query, "endDate")) - _M0FP36vectie18moongate_2dbrowser5shell3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(query, "startDate"))));
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(updated, "endDate", now);
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestQuery", updated);
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestPage", 0);
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadRequestExplorer");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-reset", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("applyRequestFilters", [true]));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-prev", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("changeRequestPage", [-1]));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-next", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("changeRequestPage", [1]));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-retry", () => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadRequestExplorer");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-detail-retry", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectRequestDetail", [_M0FP36vectie18moongate_2dbrowser3dom6global("requestSelectedId")]));
    });
    let _bind_buf = ["page", "detail"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const kind = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser5shell5click(`request-export-${kind}`, () => {
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("downloadRequestExport", [kind]);
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell6listen("request-log", "click", (e) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(e, "button[data-request-id]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(button)) {
        const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "requestId");
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectRequestDetail", [_p]));
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-close", () => {
      const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSelectedId"));
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("clearRequestSelection", []);
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("updateRequestControls", []);
      const _tmp$2 = _M0FP36vectie18moongate_2dbrowser5shell3doc();
      const _p = "[data-request-id]";
      const candidates = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "querySelectorAll", [_p]);
      const buttons = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "from", [candidates]);
      _M0FP36vectie18moongate_2dbrowser5shell13focus_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard4find(buttons, (el) => _M0FP36vectie18moongate_2dbrowser5shell4data(el, "requestId") === id), false);
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("request-more", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setExtraFilters", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard4node("request-extra"), "hidden")]);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14refresh__queue(_discard_) {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("invalidateSharedReads", []);
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadResilience", []);
    const _p = _M0FP36vectie18moongate_2dbrowser5shell4page() === "connections";
    const jobs = [_tmp, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("loadSetupStatus", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "graph", _1: _p }], 1))])];
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [jobs]);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell16bind__resilience() {
    _M0FP36vectie18moongate_2dbrowser5shell6listen("resilience-app", "change", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadResilience");
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("resilience-provider", "change", (_discard_) => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadResilienceProvider");
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("resilience-refresh", () => {
      _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadResilience");
    });
    let _bind_buf = ["circuit", "stream"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const kind = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser5shell6listen(`${kind}-form`, "submit", (event) => {
          _M0FP36vectie18moongate_2dbrowser5shell7prevent(event);
          _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("saveResilienceConfig", [kind]));
        });
        _M0FP36vectie18moongate_2dbrowser5shell6listen(`${kind}-form`, "input", (_discard_) => {
          _M0FP36vectie18moongate_2dbrowser9dashboard3set(`${kind}FormDirty`, true);
          const _p = `resilience-${kind}-status`;
          const _p$2 = "Unsaved changes";
          _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setSetupState", [_p, _p$2, false]);
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell5click("resilience-toggle-auto", () => {
      const _tmp$2 = { _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser5shell15resilience__app() };
      const _p = !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("resilienceAutoFailoverEnabled"));
      const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "enabled", _1: _p }], 2));
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url("autoFailover", payload)]), _M0FP36vectie18moongate_2dbrowser5shell14refresh__queue));
    });
    let _bind_buf$2 = [_M0FP36vectie18moongate_2dbrowser5shell16bind__resilienceN5tupleS830, _M0FP36vectie18moongate_2dbrowser5shell16bind__resilienceN5tupleS831];
    let _bind_len$2 = 2;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const _foreach_element = _bind$4[_];
        const _id = _foreach_element._0;
        const _key = _foreach_element._1;
        _M0FP36vectie18moongate_2dbrowser5shell5click(`resilience-${_id}`, () => {
          const provider = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("selectedResilienceProvider", []);
          if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(provider)) {
            const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser5shell15resilience__app() }, { _0: "providerId", _1: provider }], 2));
            _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(_key), payload]), _M0FP36vectie18moongate_2dbrowser5shell14refresh__queue));
            return;
          } else {
            return;
          }
        });
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell6listen("resilience", "click", (event) => {
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button[data-resilience-action]");
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
        return undefined;
      }
      const _tmp$3 = { _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser5shell15resilience__app() };
      const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "providerId");
      const body = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "providerId", _1: _p }], 2));
      const _bind$5 = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "resilienceAction");
      let verb;
      switch (_bind$5) {
        case "remove-failover": {
          verb = "deleteJson";
          break;
        }
        case "add-failover": {
          verb = "postJson";
          break;
        }
        case "first": {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(body, "moveFirst", true);
          verb = "postJson";
          break;
        }
        default: {
          return undefined;
        }
      }
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke(verb, [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("failoverQueue"), body]), _M0FP36vectie18moongate_2dbrowser5shell14refresh__queue));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("resilience-stream-check", () => {
      const payload = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "appType", _1: _M0FP36vectie18moongate_2dbrowser5shell15resilience__app() }, { _0: "proxyTargetsOnly", _1: true }], 2));
      const response = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("streamCheckAll"), payload]);
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(response, (rows) => {
        const list = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [rows])) ? rows : _M0FP36vectie18moongate_2dbrowser9dashboard5array();
        return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderStreamCheckResults", [list]);
      }));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell4base() {
    const shell = _M0FP36vectie18moongate_2dbrowser5shell5query("[data-moongate-api-base]");
    const value = _M0FP36vectie18moongate_2dbrowser3dom6absent(shell) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4attr(shell, "data-moongate-api-base");
    return value === "" ? _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3win(), "location"), "origin") : value;
  }
  function _M0FP36vectie18moongate_2dbrowser5shell15connection__url(path) {
    const address = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [path, _M0FP36vectie18moongate_2dbrowser5shell4base()]);
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(address, "toString", []));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell10copy__text(value) {
    const clipboard = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global("navigator"), "clipboard");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(clipboard, "writeText")) {
      return _M0FP36vectie18moongate_2dbrowser3dom4call(clipboard, "writeText", [value]);
    }
    const input = _M0FP36vectie18moongate_2dbrowser5shell6create("textarea");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(input, "value", value);
    const _p = "readonly";
    const _p$2 = "true";
    _M0FP36vectie18moongate_2dbrowser3dom4call(input, "setAttribute", [_p, _p$2]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(input, "style"), "position", "fixed");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(input, "style"), "opacity", "0");
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "body"), "appendChild", [input]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(input, "select", []);
    const _tmp = _M0FP36vectie18moongate_2dbrowser5shell3doc();
    const _p$3 = "copy";
    _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "execCommand", [_p$3]);
    _M0FP36vectie18moongate_2dbrowser3dom4call(input, "remove", []);
    return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser5shell7snippet(kind) {
    switch (kind) {
      case "openai-env": {
        return `OPENAI_BASE_URL=${_M0FP36vectie18moongate_2dbrowser5shell15connection__url("v1")}\nOPENAI_API_KEY=moongate`;
      }
      case "anthropic-env": {
        return `ANTHROPIC_BASE_URL=${_M0FP36vectie18moongate_2dbrowser5shell4base()}\nANTHROPIC_API_KEY=moongate`;
      }
      case "openclaw-env": {
        return `OPENCLAW_BASE_URL=${_M0FP36vectie18moongate_2dbrowser5shell15connection__url("openclaw/v1")}\nOPENCLAW_API_KEY=moongate`;
      }
      case "metrics-url": {
        return _M0FP36vectie18moongate_2dbrowser5shell15connection__url("/metrics");
      }
      default: {
        return _M0FP36vectie18moongate_2dbrowser5shell4base();
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell5toast(value) {
    const el = _M0FP36vectie18moongate_2dbrowser9dashboard4node("toast");
    _M0FP36vectie18moongate_2dbrowser5shell6update("toast-text", value);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      return undefined;
    }
    const classes = _M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "classList");
    const _p = "show";
    _M0FP36vectie18moongate_2dbrowser3dom4call(classes, "add", [_p]);
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("clearTimeout", [_M0FP36vectie18moongate_2dbrowser3dom6global("toastTimer")]);
    const hide = () => {
      const _p$2 = "show";
      _M0FP36vectie18moongate_2dbrowser3dom4call(classes, "remove", [_p$2]);
    };
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("toastTimer", _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setTimeout", [hide, 1800]));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11copy__click(event) {
    const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button[data-copy-path]");
    const snippet_button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button[data-copy-snippet]");
    let value;
    let description;
    let message;
    _L: {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(button)) {
        const path = _M0FP36vectie18moongate_2dbrowser5shell4data(button, "copyPath");
        value = _M0FP36vectie18moongate_2dbrowser5shell15connection__url(path);
        description = `Copied ${path}`;
        message = "Endpoint copied";
        break _L;
      } else {
        if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(snippet_button)) {
          value = _M0FP36vectie18moongate_2dbrowser5shell7snippet(_M0FP36vectie18moongate_2dbrowser5shell4data(snippet_button, "copySnippet"));
          description = "Snippet copied";
          message = "Snippet copied";
          break _L;
        } else {
          return undefined;
        }
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell11when__ready(_M0FP36vectie18moongate_2dbrowser5shell10copy__text(value), () => {
      _M0FP36vectie18moongate_2dbrowser5shell6update("connection-copy-status", description);
      _M0FP36vectie18moongate_2dbrowser5shell5toast(message);
    }));
  }
  function _M0FP36vectie18moongate_2dbrowser5shell14inspect__route(id, reread) {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel) || id === "") {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(panel, "round");
    const _p$2 = "";
    if (!(_p === _p$2)) {
      _M0FP36vectie18moongate_2dbrowser5shell7history("replaceState", "overview");
    }
    _M0FP36vectie18moongate_2dbrowser5shell5unset(panel, "round");
    if (!reread && _M0FP36vectie18moongate_2dbrowser5shell4data(panel, "request") === id) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", true);
      _M0FP36vectie18moongate_2dbrowser5shell5unset(panel, "request");
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(panel, "hidden", false);
    _M0FP36vectie18moongate_2dbrowser5shell10scroll__to(0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(panel), "request", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(panel, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Loading…"));
    const path = `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("requestDetail"))}/${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("encodeURIComponent", [id]))}`;
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [path]), (probe) => {
      const _p$3 = _M0FP36vectie18moongate_2dbrowser5shell4data(panel, "request");
      if (!(_p$3 === id)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      const ok = _M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok");
      const detail = ok && _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data"), "requestId") === id ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data") : _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      const message = ok ? "Request no longer available" : "Could not read request";
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(panel, "innerHTML", _M0FP36vectie18moongate_2dbrowser5shell18inspection__markup(detail, message, id, !ok));
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN6failedS892(err) {
    _M0FP36vectie18moongate_2dbrowser5shell10error__box(err, "Could not stop routing");
    const button = _M0FP36vectie18moongate_2dbrowser5shell6create("button");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(button, "type", "button");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(button), "errorRecovery", "apps");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP36vectie18moongate_2dbrowser5shell7dataset(button), "goto", "bindings");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(button, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("Review app connections"));
    const box = _M0FP36vectie18moongate_2dbrowser9dashboard4node("error-box");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(box)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(box, "appendChild", [button]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN6toggleS893(event) {
    const target = _M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(target, "matches", [_M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN8selectorS897]))) {
      _M0FP36vectie18moongate_2dbrowser5shell3all(_M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN8selectorS897, (el) => {
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard4same(el, target)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "open", false);
          return;
        } else {
          return;
        }
      });
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__events() {
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell5query(".shell"), "click", _M0FP36vectie18moongate_2dbrowser5shell11copy__click);
    _M0FP36vectie18moongate_2dbrowser5shell5click("refresh", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshBindings", true);
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
    });
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS894, _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS895, _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN5tupleS896];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _id = _foreach_element._0;
        const _key = _foreach_element._1;
        _M0FP36vectie18moongate_2dbrowser5shell5click(_id, () => {
          const load = _key === "mcpImportApps" ? "loadSetupDetails" : "loadSuite";
          _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint(_key)]), (_discard_) => _M0FP36vectie18moongate_2dbrowser9dashboard6invoke(load, [])));
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5shell5click("proxy-start", () => {
      _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("proxyStart")]), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell7refresh()));
    });
    _M0FP36vectie18moongate_2dbrowser5shell5click("proxy-stop", () => {
      const request = _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("postJson", [_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("proxyStop")]), (_discard_) => _M0FP36vectie18moongate_2dbrowser5shell7refresh());
      _M0FP36vectie18moongate_2dbrowser3dom4call(request, "catch", [_M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN6failedS892]);
    });
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "click", (event) => {
      const retry = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-reread]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(retry)) {
        const _p = _M0FP36vectie18moongate_2dbrowser5shell4data(_M0FP36vectie18moongate_2dbrowser9dashboard4node("route-inspection"), "round");
        const _p$2 = "";
        if (!(_p === _p$2)) {
          _M0FP36vectie18moongate_2dbrowser5shell14open__location();
        } else {
          _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell14inspect__route(_M0FP36vectie18moongate_2dbrowser5shell4data(retry, "reread"), true));
        }
        return undefined;
      }
      const button = _M0FP36vectie18moongate_2dbrowser5shell7closest(event, "[data-inspect]");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(button)) {
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell14inspect__route(_M0FP36vectie18moongate_2dbrowser5shell4data(button, "inspect"), false));
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("service-alert", "click", (event) => {
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5shell7closest(event, "button"))) {
        return undefined;
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser3dom6global("readinessState"), "healthOk")) {
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard4node("proxy-start"), "click", []);
        return;
      } else {
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell5query(".setup-advanced"), "toggle", (event) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "currentTarget"), "open")) {
        _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadSetupDetails");
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell2on(_M0FP36vectie18moongate_2dbrowser5shell5query(".overview-details"), "toggle", (event) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target"), "open")) {
        _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell6listen("routing-settings", "toggle", (event) => {
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target"), "open")) {
        _M0FP36vectie18moongate_2dbrowser5shell9run__call("loadResilience");
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser5shell3all(".pane-divider", (el) => {
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("attachDivider", [el]);
    });
    const routes = _M0FP36vectie18moongate_2dbrowser9dashboard4node("connection-graph-routes");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(routes)) {
      const _p = "toggle";
      _M0FP36vectie18moongate_2dbrowser3dom4call(routes, "addEventListener", [_p, _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__eventsN6toggleS893, true]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5shell18connection__values() {
    const address = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [_M0FP36vectie18moongate_2dbrowser5shell4base()]);
    const protocol = _M0FP36vectie18moongate_2dbrowser9dashboard5field(address, "protocol");
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(address, "port");
    const _p = protocol === "https:" ? "443" : "80";
    const port = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p));
    _M0FP36vectie18moongate_2dbrowser5shell6update("gateway-endpoint", _M0FP36vectie18moongate_2dbrowser9dashboard5field(address, "host"));
    _M0FP36vectie18moongate_2dbrowser5shell6update("gateway-port", port);
    _M0FP36vectie18moongate_2dbrowser5shell6update("gateway-port-detail", `${_M0MPC16string6String7replace(protocol, _M0FP36vectie18moongate_2dbrowser5shell18connection__valuesN6recordS927, _M0FP36vectie18moongate_2dbrowser5shell18connection__valuesN6recordS928)} on ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(address, "hostname")}`);
    _M0FP36vectie18moongate_2dbrowser5shell3all("[data-url-path]", (el) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(el, "textContent", _M0FP36vectie18moongate_2dbrowser5shell15connection__url(_M0FP36vectie18moongate_2dbrowser5shell4data(el, "urlPath")));
    });
    _M0FP36vectie18moongate_2dbrowser5shell3all("[data-snippet]", (el) => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(el, "textContent", _M0FP36vectie18moongate_2dbrowser5shell7snippet(_M0FP36vectie18moongate_2dbrowser5shell4data(el, "snippet")));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11init__shell() {
    const _p = "overview";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("activePage", _p);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dashboardStarted", false);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshInFlight", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshQueued", false);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("refreshBindings", false);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchReturn", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dispatchScroll", 0);
    const args = [];
    const positions = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("pagePositions", positions);
    _M0FP36vectie18moongate_2dbrowser5shell19bind__shell__events();
    _M0FP36vectie18moongate_2dbrowser5shell14bind__dispatch();
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("bindSetupEvents", []);
    _M0FP36vectie18moongate_2dbrowser5shell14bind__requests();
    _M0FP36vectie18moongate_2dbrowser5shell16bind__resilience();
    _M0FP36vectie18moongate_2dbrowser5shell15bind__providers();
    _M0FP36vectie18moongate_2dbrowser5shell16bind__navigation();
    let _bind_buf = ["initProviderAppSelect", "initUsageAppSelect", "initRequestAppSelect", "initResilienceAppSelect", "loadCachedProviderTemplates"];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const name = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard6invoke(name, []);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "openclaw";
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("clearProviderForm", [_p$2]);
    _M0FP36vectie18moongate_2dbrowser5shell17render__readiness(_M0FP36vectie18moongate_2dbrowser3dom3obj());
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderRequestDetail", [_M0FP36vectie18moongate_2dbrowser9dashboard3nil()]);
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("renderStreamCheckResults", [_M0FP36vectie18moongate_2dbrowser9dashboard5array()]);
    _M0FP36vectie18moongate_2dbrowser5shell18connection__values();
    _M0FP36vectie18moongate_2dbrowser5shell14open__location();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5shell5query("link[rel=\"icon\"]")) && _M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "head")) {
      const icon = _M0FP36vectie18moongate_2dbrowser5shell6create("link");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(icon, "rel", "icon");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(icon, "type", "image/svg+xml");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(icon, "href", "/assets/moongate.svg");
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5shell3doc(), "head"), "appendChild", [icon]);
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("dashboardStarted", true);
    _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell7refresh());
    _M0FP36vectie18moongate_2dbrowser5shell3run(_M0FP36vectie18moongate_2dbrowser5shell8schedule());
  }
  function _M0FP36vectie18moongate_2dbrowser5shell11description(row, scenario) {
    const refused = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("unsentRoute", [row]);
    const parts = new _M0TPB5ArrayGsE([], 0);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(refused)) {
      _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(refused, "name")));
    } else {
      const sent = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "sentModel"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "model"));
      const requested = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "requestModel");
      let model;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(requested) && !_M0FP36vectie18moongate_2dbrowser9dashboard4same(requested, sent)) {
        const _p = `${_M0FP36vectie18moongate_2dbrowser5shell6string(requested)} → ${_M0FP36vectie18moongate_2dbrowser5shell6string(sent)}`;
        model = _p;
      } else {
        model = sent;
      }
      _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providerName")));
      _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(model));
      if (scenario) {
        _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("requestScenario", [row])));
      }
    }
    _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("requestResult", [row])));
    const _p = _M0FP36vectie18moongate_2dbrowser5shell11route__time(row);
    _M0MPC15array5Array4pushGsE(parts, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_p));
    return _M0MPC15array5Array4joinGsE(parts, _M0FP36vectie18moongate_2dbrowser5shell11descriptionN6recordS944);
  }
  function _M0FP36vectie18moongate_2dbrowser5shell8activity(value) {
    const latest = _M0FP36vectie18moongate_2dbrowser9dashboard3get(value, "latest");
    const issues = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(value, "incidents"), _M0FP36vectie18moongate_2dbrowser9dashboard5array());
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(value, "failed")) {
      return `<p class=\"route-issue\">${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Could not read recent requests.")}</p>`;
    }
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(latest)) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3has(value, "historical") ? `<p>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Settings changed. Earlier requests are in Activity.")}</p>` : "";
    }
    const lines = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const request = _M0FP36vectie18moongate_2dbrowser9dashboard5field(latest, "requestId");
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<p>";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Latest request"));
    const _p$2 = ": ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5shell11description(latest, false));
    const _p$3 = " <button type=\"button\" class=\"text-action\" data-inspect=\"";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(request));
    const _p$4 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Details"));
    const _p$5 = "</button></p>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    const _p$6 = _string_builder.val;
    lines.val = `${lines.val}${_p$6}`;
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(latest, "success") && _M0FP36vectie18moongate_2dbrowser9dashboard3has(value, "lastSuccess")) {
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "<p>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Last successful round"));
      const _p$8 = ": ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser5shell11description(_M0FP36vectie18moongate_2dbrowser9dashboard3get(value, "lastSuccess"), false));
      const _p$9 = "</p>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      const _p$10 = _string_builder$2.val;
      lines.val = `${lines.val}${_p$10}`;
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(issues, (issue) => {
      const row = _M0FP36vectie18moongate_2dbrowser9dashboard3get(issue, "latest");
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "requestId");
      const stage = _M0FP36vectie18moongate_2dbrowser9dashboard5field(issue, "stage");
      let title;
      switch (stage) {
        case "stream": {
          title = "Stream";
          break;
        }
        case "upstream": {
          title = "Upstream";
          break;
        }
        case "response": {
          title = "Response";
          break;
        }
        case "routing": {
          title = "Routing";
          break;
        }
        default: {
          title = "";
        }
      }
      const context = id === request ? "" : `${_M0FP36vectie18moongate_2dbrowser5shell11description(row, false)} · `;
      let inspect;
      if (id === request) {
        inspect = "";
      } else {
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "<button class=\"button-secondary\" type=\"button\" data-inspect=\"";
        _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(id));
        const _p$8 = "\">";
        _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Inspect request"));
        const _p$9 = "</button>";
        _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
        inspect = _string_builder$2.val;
      }
      const entry = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), row, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stage", _1: stage }], 1))]);
      const advice = _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("requestAdvice", [entry])));
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "<p class=\"route-issue\">";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, context);
      const _p$8 = "<strong>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard4html(title));
      const _p$9 = " · HTTP ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser5shell5count(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode")));
      const _p$10 = " × ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser5shell5count(_M0FP36vectie18moongate_2dbrowser9dashboard3get(issue, "count")));
      const _p$11 = "</strong> — ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, advice);
      const _p$12 = " ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, inspect);
      const _p$13 = "</p>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
      const _p$14 = _string_builder$2.val;
      lines.val = `${lines.val}${_p$14}`;
    });
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(value, "degraded"), _M0FP36vectie18moongate_2dbrowser9dashboard5array()), (change) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard5field(change, "requestId");
      let link;
      if (id === request && _M0FP36vectie18moongate_2dbrowser9dashboard4size(issues) === 0) {
        link = "";
      } else {
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "<button class=\"button-secondary\" data-inspect=\"";
        _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(id));
        const _p$8 = "\">";
        _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Details"));
        const _p$9 = "</button>";
        _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
        link = _string_builder$2.val;
      }
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "<p class=\"route-issue\"><strong>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(change, "from")));
      const _p$8 = " · HTTP ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser5shell5count(_M0FP36vectie18moongate_2dbrowser9dashboard3get(change, "status")));
      const _p$9 = "</strong> → ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(change, "to")));
      const _p$10 = " · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard3get(change, "model")));
      const _p$11 = " · ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Primary recovery not observed"));
      const _p$12 = " ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, link);
      const _p$13 = "</p>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
      const _p$14 = _string_builder$2.val;
      lines.val = `${lines.val}${_p$14}`;
    });
    const cases = _M0FP36vectie18moongate_2dbrowser9dashboard3get(value, "capabilities");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(cases) > 1) {
      const _p$7 = `<details><summary>${_M0FP36vectie18moongate_2dbrowser9dashboard4html("Observed scenarios")} (${_M0MPC13int3Int18to__string_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard4size(cases), 10)})</summary>`;
      lines.val = `${lines.val}${_p$7}`;
      _M0FP36vectie18moongate_2dbrowser3dom4each(cases, (row) => {
        const _p$8 = `<p>${_M0FP36vectie18moongate_2dbrowser5shell11description(row, true)}</p>`;
        lines.val = `${lines.val}${_p$8}`;
      });
      const _p$8 = "</details>";
      lines.val = `${lines.val}${_p$8}`;
    }
    return `<div class=\"route-activity\">${lines.val}</div>`;
  }
  (() => {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "mergeReadinessState", _M0FP36vectie18moongate_2dbrowser5shell5merge);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderReadiness", _M0FP36vectie18moongate_2dbrowser5shell17render__readiness);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "routeTime", _M0FP36vectie18moongate_2dbrowser5shell11route__time);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "recentActivity", _M0FP36vectie18moongate_2dbrowser5shell8activity);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "probeData", _M0FP36vectie18moongate_2dbrowser5shell11probe__data);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "refresh", _M0FP36vectie18moongate_2dbrowser5shell7refresh);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "showError", _M0FP36vectie18moongate_2dbrowser5shell11show__error);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "showToast", _M0FP36vectie18moongate_2dbrowser5shell5toast);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "shellApiBase", _M0FP36vectie18moongate_2dbrowser5shell4base);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "connectionUrl", _M0FP36vectie18moongate_2dbrowser5shell15connection__url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "clientSnippet", _M0FP36vectie18moongate_2dbrowser5shell7snippet);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderConnectionValues", _M0FP36vectie18moongate_2dbrowser5shell18connection__values);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "copyText", _M0FP36vectie18moongate_2dbrowser5shell10copy__text);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "openDispatchAccount", _M0FP36vectie18moongate_2dbrowser5shell14open__dispatch);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "goToPage", _M0FP36vectie18moongate_2dbrowser5shell2go);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "navigateToPage", _M0FP36vectie18moongate_2dbrowser5shell8navigate);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindProviderEvents", _M0FP36vectie18moongate_2dbrowser5shell15bind__providers);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWsbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "bindRequestEvents", _M0FP36vectie18moongate_2dbrowser5shell14bind__requests);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5shell5query(".shell"))) {
      _M0FP36vectie18moongate_2dbrowser5shell11init__shell();
      return;
    } else {
      return;
    }
  })();
})();
