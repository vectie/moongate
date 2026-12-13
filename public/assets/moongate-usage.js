// Generated from MoonBit in browser/usage. See browser/README.md.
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
  function _M0TPB4IterGsE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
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
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGUssEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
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
  function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB8MutLocalGdE(param0) {
    this.val = param0;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0MPB4Iter4nextN6constrS141GcE = 0;
  var _M0MPB4Iter4nextN6constrS142GcE = 0;
  var _M0MPB4Iter4nextN6constrS149GsE = 0;
  var _M0MPB4Iter4nextN6constrS150GsE = 0;
  var _M0MPB4Iter4IterN6constrS159GcE = 0;
  var _M0MPB4Iter4IterN6constrS165GsE = 0;
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string6String4trimN6recordS506 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser5usage8evidenceN6recordS917 = new _M0TPC16string10StringView("; ", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser5usage6reportN6recordS1736 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0MPC16string10StringView4findN6constrS324 = 0;
  var _M0FP36vectie18moongate_2dbrowser5usage9csv__cellN6recordS965 = new _M0TPC16string10StringView("\"", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage9csv__cellN6recordS966 = new _M0TPC16string10StringView("\"\"", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser5usage9csv__lineN6recordS980 = new _M0TPC16string10StringView(",", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage6adviceN6recordS1516 = new _M0TPC16string10StringView("provider_quota_exhausted", 0, 24);
  var _M0FP36vectie18moongate_2dbrowser5usage11render__logN6recordS1657 = new _M0TPC16string10StringView(" → ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5usage11render__logN6recordS1658 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5usage14query__summaryN6recordS1621 = new _M0TPC16string10StringView(" · ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN6recordS1550 = new _M0TPC16string10StringView(" → ", 0, 3);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1125 = new _M0TPC16string10StringView("\r\n", 0, 2);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1126 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1127 = new _M0TPC16string10StringView("\r", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1128 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1129 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1130 = new _M0TPC16string10StringView("\n  | ", 0, 5);
  var _M0FP36vectie18moongate_2dbrowser5usage13investigationN6recordS1160 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage11merge__planN9separatorS1022 = "\n\nImported review summary (operator-authored, unverified):\n";
  var _M0FP36vectie18moongate_2dbrowser5usage13render__mergeN6recordS1046 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage13parse__reviewN6recordS1084 = new _M0TPC16string10StringView("﻿", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN5tupleS1176 = { _0: "baseline", _1: "requestComparisonBaseline" };
  var _M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN5tupleS1177 = { _0: "candidate", _1: "requestComparisonCandidate" };
  var _M0FP36vectie18moongate_2dbrowser5usage14render__subsetN6recordS1383 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage12render__listN6recordS1253 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser5usage5stackN6recordS1423 = new _M0TPC16string10StringView(" · ", 0, 3);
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
  function _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, blit_len);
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
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, len);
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
      self.size_hint = _M0MPB4Iter4nextN6constrS142GcE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS141GcE;
      }
    }
    return result;
  }
  function _M0MPB4Iter4nextGsE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS150GsE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS149GsE;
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
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS159GcE;
    }
    return new _M0TPB4IterGcE(f, size_hint$2);
  }
  function _M0MPB4Iter4IterGsE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS165GsE;
    }
    return new _M0TPB4IterGsE(f, size_hint$2);
  }
  function _M0MPC15array10FixedArray5makeiGAsE(length, value) {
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
        return _M0MPC16string10StringView4findN6constrS324;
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
  function _M0MPC15array5Array8capacityGUssEE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGUssEE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(old_buf, new_capacity, copy_len, 0, 0);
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
  function _M0MPC15array5Array7reallocGUssEE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGUssEE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGUssEE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGUssEE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGUssEE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS506;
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
  function _M0MPC15array9ArrayView4iterGsE(self) {
    const i = new _M0TPB8MutLocalGiE(0);
    const len = self.end - self.start | 0;
    return _M0MPB4Iter4IterGsE(() => {
      if (i.val < len) {
        const elem = self.buf[self.start + i.val | 0];
        i.val = i.val + 1 | 0;
        return elem;
      } else {
        return undefined;
      }
    }, len);
  }
  function _M0MPC15array5Array4iterGsE(self) {
    return _M0MPC15array9ArrayView4iterGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len));
  }
  function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
    return new _M0TPB5ArrayGsE(new Array(len), len);
  }
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset) {
    return new _M0TPB5ArrayGUssEE(_M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
  }
  function _M0MPC16double6Double7to__int(self) {
    return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
  }
  function _M0MPC16double6Double5floor(_tmp) {
    return Math.floor(_tmp);
  }
  function _M0MPC16double6Double3max(self, other) {
    return self !== self ? other : other !== other ? self : self > other ? self : other;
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
  function _M0IPC15array5ArrayPB3Add3addGUssEE(self, other) {
    const len_self = self.len;
    const len_other = other.len;
    if (len_self === 0) {
      return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGUssEE(other.buf, len_other, len_other, 0, 0);
    } else {
      const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGUssEE(self.buf, len_self + len_other | 0, len_self, 0, 0);
      _M0MPB18UninitializedArray12unsafe__blitGUssEE(result.buf, len_self, other.buf, 0, len_other);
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
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(self, key, value) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom3own(obj, key) {
    return !_M0FP36vectie18moongate_2dbrowser3dom6absent(obj) && _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "Object"), "hasOwn", [obj, key]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6global(name) {
    return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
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
  function _M0FP36vectie18moongate_2dbrowser5usage6search() {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetSearch"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage10collection() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestCollection");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6lookup(items, id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(items, "get", [id]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5lower(s) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(s, "toLowerCase", []));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5notes() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationNotes");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8filtered() {
    const term = _M0FP36vectie18moongate_2dbrowser5usage5lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser5usage6search(), undefined)));
    if (term === "") {
      return _M0FP36vectie18moongate_2dbrowser5usage10collection();
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => {
      const note = _M0FP36vectie18moongate_2dbrowser5usage6lookup(_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"));
      return _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5usage5lower(_M0FP36vectie18moongate_2dbrowser3dom4text(note)), new _M0TPC16string10StringView(term, 0, term.length)) || _M0FP36vectie18moongate_2dbrowser9dashboard4some(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields"), (pair) => _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5usage5lower(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1))), new _M0TPC16string10StringView(term, 0, term.length)));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6append(parent, el) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(parent, "appendChild", [el]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6create(tag) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createElement", [tag]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12make_2einner(tag, title, id) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage6create(tag);
    const _p = "";
    if (!(title === _p)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "textContent", title);
    }
    const _p$2 = "";
    if (!(id === _p$2)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "id", `request-${id}`);
    }
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, tag, title, id) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage12make_2einner(tag, title, id);
    _M0FP36vectie18moongate_2dbrowser5usage6append(parent, el);
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(parent, id, title, action) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, "button", title, id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "type", "button");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "className", "button-secondary");
    const _p = "click";
    _M0FP36vectie18moongate_2dbrowser3dom4call(el, "addEventListener", [_p, action]);
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6buttonGbE(parent, id, title, action) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, "button", title, id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "type", "button");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "className", "button-secondary");
    const _p = "click";
    _M0FP36vectie18moongate_2dbrowser3dom4call(el, "addEventListener", [_p, action]);
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7control(parent, id, kind) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, "input", "", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "type", kind);
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8describe(parent, tag, title) {
    _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, tag, title, "");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4blob(value, mime) {
    const content = [value];
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Blob"), [content, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: mime }], 1))]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8download(value, mime, name) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
      return undefined;
    }
    const data = mime === "text/csv" ? `﻿${_M0FP36vectie18moongate_2dbrowser3dom4text(value)}` : _M0FP36vectie18moongate_2dbrowser3dom4text(value);
    const url = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "createObjectURL", [_M0FP36vectie18moongate_2dbrowser5usage4blob(data, `${mime};charset=utf-8`)]);
    const link = _M0FP36vectie18moongate_2dbrowser5usage6create("a");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(link, "href", url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(link, "download", name);
    _M0FP36vectie18moongate_2dbrowser5usage6append(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "body"), link);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "click", []);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "remove", []);
    const revoke = () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "revokeObjectURL", [url]);
    };
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("setTimeout", [revoke, 1000]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8contains(items, id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(items, "has", [id]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4push(items, item) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(items, "push", [item]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14note__document(observations, summary, notes) {
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    _M0FP36vectie18moongate_2dbrowser3dom4each(observations, (entry) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id");
      if (_M0FP36vectie18moongate_2dbrowser5usage8contains(notes, id)) {
        _M0FP36vectie18moongate_2dbrowser5usage4push(rows, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "requestId", _1: id }, { _0: "text", _1: _M0FP36vectie18moongate_2dbrowser5usage6lookup(notes, id) }], 2)));
        return;
      } else {
        return;
      }
    });
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "summary", _1: summary }, { _0: "notes", _1: rows }], 2));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8overview() {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationSummary"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8baseline() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestComparisonBaseline");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9candidate() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestComparisonCandidate");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11differences() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestComparisonDifferencesOnly"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4list(v) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5trace(row) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "route");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8attempts(row) {
    const values = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), "attempts");
    return _M0FP36vectie18moongate_2dbrowser5usage4list(values) ? _M0FP36vectie18moongate_2dbrowser9dashboard6filter(values, (a) => !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "providerId"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providerId"))) : _M0FP36vectie18moongate_2dbrowser9dashboard5array();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6string(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4join(values, separator) {
    const _p = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    const _p$2 = values.len;
    const _p$3 = values.buf;
    let _p$4;
    let _tmp = 0;
    while (true) {
      const _p$5 = _tmp;
      if (_p$5 < _p$2) {
        const _p$6 = _p$3[_p$5];
        if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_p$6)) {
          _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p, _p$6);
        }
        _tmp = _p$5 + 1 | 0;
        continue;
      } else {
        _p$4 = _p;
        break;
      }
    }
    const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$4.len);
    const _p$6 = _p$4.len;
    const _p$7 = _p$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$8 = _tmp$2;
      if (_p$8 < _p$6) {
        const _p$9 = _p$7[_p$8];
        const _p$10 = _M0FP36vectie18moongate_2dbrowser5usage6string(_p$9);
        _p$5.buf[_p$8] = _p$10;
        _tmp$2 = _p$8 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0MPC15array5Array4joinGsE(_p$5, new _M0TPC16string10StringView(separator, 0, separator.length));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6finite(v) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isFinite", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6number(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7measure(value, unit) {
    const n = _M0FP36vectie18moongate_2dbrowser5usage6number(value);
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
      _tmp = true;
    } else {
      let _tmp$2;
      const _p = "";
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(value, _p)) {
        _tmp$2 = true;
      } else {
        _tmp$2 = !_M0FP36vectie18moongate_2dbrowser5usage6finite(n) || n < 0;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      return "Unavailable";
    }
    return `${_M0FP36vectie18moongate_2dbrowser5usage6string(value)}${_M0FP36vectie18moongate_2dbrowser3dom4text(unit)}${n === 0 ? " (zero or unavailable)" : ""}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14request__value(value) {
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) || (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value) || _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(value))) {
      const s = _M0FP36vectie18moongate_2dbrowser5usage6string(value);
      const _p = _M0MPC16string6String4trim(s, undefined);
      if (!((_p.end - _p.start | 0) === 0)) {
        return s;
      }
    }
    return "Unavailable";
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5stage(row) {
    const route = _M0FP36vectie18moongate_2dbrowser5usage5trace(row);
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(route, "selectionError") ? "routing" : _M0FP36vectie18moongate_2dbrowser9dashboard3has(route, "outcome") ? (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "isStreaming") ? "stream" : "response") : _M0FP36vectie18moongate_2dbrowser9dashboard5truth(route) && _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode")) >= 400 ? "upstream" : "";
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8evidence(row) {
    const t = _M0FP36vectie18moongate_2dbrowser5usage5trace(row);
    const error = _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectionError");
    const outcome = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("localRouteErrors"), "has", [error])) ? error : _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "outcome");
    const previous = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage8attempts(row), (a) => {
      _M0MPC15array5Array4pushGUssEE(previous, _M0FP36vectie18moongate_2dbrowser5usage4join(new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "providerId"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "access"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "billing"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "status")], 4), " "));
    });
    const _tmp = { _0: "Model outcome", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(outcome) };
    const _p = _M0FP36vectie18moongate_2dbrowser5usage5stage(row);
    const _tmp$2 = { _0: "Stage", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_p) };
    const _tmp$3 = { _0: "Selected provider", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectedProvider")) };
    const _p$2 = _M0MPC15array5Array4joinGsE(previous, _M0FP36vectie18moongate_2dbrowser5usage8evidenceN6recordS917);
    return new _M0TPB5ArrayGUssEE([_tmp, _tmp$2, _tmp$3, { _0: "Previous attempts", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_p$2) }, { _0: "Access", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "access")) }, { _0: "Billing source", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "billing")) }, { _0: "Forwarded model", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "sentModel")) }, { _0: "Reported model", _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "reportedModel")) }, { _0: "First event ms", _1: _M0FP36vectie18moongate_2dbrowser5usage7measure(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "firstEventMs"), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()) }], 9);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6exists(items, id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4some(items, (item) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(item, "id"), id));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage3map(items, f) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(items, "map", [f]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(v, pretty) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", pretty ? [v, _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), 2] : [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9serializeN4keepS931(observations, id) {
    if (_M0FP36vectie18moongate_2dbrowser5usage6exists(observations, id)) {
      return id;
    } else {
      const _p = "";
      return _p;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9serialize(observations, annotations) {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(observations) === 0) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const annotated = _M0FP36vectie18moongate_2dbrowser9dashboard3has(annotations, "summary") || _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(annotations, "notes")) > 0;
    const extra = _M0FP36vectie18moongate_2dbrowser5usage8evidence(_M0FP36vectie18moongate_2dbrowser3dom3obj()).len;
    const extended = _M0FP36vectie18moongate_2dbrowser9dashboard4some(observations, (entry) => {
      const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields");
      const _p = -extra | 0;
      const tail = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "slice", [_p]);
      return _M0FP36vectie18moongate_2dbrowser9dashboard4some(tail, (pair) => {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1));
        const _p$3 = "Unavailable";
        return !(_p$2 === _p$3);
      });
    });
    const version = extended ? "3" : annotated ? "2" : "1";
    const _p = `moongate.request-review.v${version}`;
    const _tmp = { _0: "schema", _1: _p };
    const _p$2 = "Selected observations only; not complete history, current gateway evidence, or a billing statement";
    const doc = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "scope", _1: _p$2 }], 2));
    if (annotated || extended) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "annotations", annotations);
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "observations", _M0FP36vectie18moongate_2dbrowser5usage3map(observations, (entry) => {
      const fields = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields");
      const _tmp$2 = { _0: "id", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id") };
      const _tmp$3 = { _0: "observedAt", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "observedAt") };
      const _tmp$4 = { _0: "page", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "page") };
      const _tmp$5 = { _0: "query", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "query") };
      let _tmp$6;
      if (extended) {
        _tmp$6 = fields;
      } else {
        const _p$3 = -extra | 0;
        _tmp$6 = _M0FP36vectie18moongate_2dbrowser3dom4call(fields, "slice", [0, _p$3]);
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "fields", _1: _tmp$6 }], 5));
    }));
    const _tmp$2 = { _0: "baselineId", _1: _M0FP36vectie18moongate_2dbrowser5usage9serializeN4keepS931(observations, _M0FP36vectie18moongate_2dbrowser5usage8baseline()) };
    const _tmp$3 = { _0: "candidateId", _1: _M0FP36vectie18moongate_2dbrowser5usage9serializeN4keepS931(observations, _M0FP36vectie18moongate_2dbrowser5usage9candidate()) };
    const _p$3 = _M0FP36vectie18moongate_2dbrowser5usage11differences();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "comparison", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "differencesOnly", _1: _p$3 }], 3)));
    const _p$4 = `${_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(doc, true)}\n`;
    return _p$4;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12review__json() {
    return _M0FP36vectie18moongate_2dbrowser5usage9serialize(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser5usage14note__document(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser5usage8overview(), _M0FP36vectie18moongate_2dbrowser5usage5notes()));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6subset() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetIds");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12subset__json() {
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => _M0FP36vectie18moongate_2dbrowser5usage8contains(_M0FP36vectie18moongate_2dbrowser5usage6subset(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id")));
    const summary = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetIncludeSummary")) ? _M0FP36vectie18moongate_2dbrowser5usage8overview() : "";
    return _M0FP36vectie18moongate_2dbrowser5usage9serialize(rows, _M0FP36vectie18moongate_2dbrowser5usage14note__document(rows, summary, _M0FP36vectie18moongate_2dbrowser5usage5notes()));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage16download__review(partial) {
    if (partial) {
      _M0FP36vectie18moongate_2dbrowser5usage8download(_M0FP36vectie18moongate_2dbrowser5usage12subset__json(), "application/json", "moongate-request-subset.json");
      return;
    } else {
      _M0FP36vectie18moongate_2dbrowser5usage8download(_M0FP36vectie18moongate_2dbrowser5usage12review__json(), "application/json", "moongate-request-review.json");
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9attribute(el, key, value) {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(el, "setAttribute")) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(el, "setAttribute", [key, value]);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8page__of(entry) {
    const _p = _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "page")) + 1;
    return _M0FP36vectie18moongate_2dbrowser5usage6string(_p);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7loading() {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestListLoading"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4busy() {
    return _M0FP36vectie18moongate_2dbrowser5usage7loading() || _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestDetailLoading"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8disabled(ui, key, state) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(ui, key), "disabled", state);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7display(ui, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(ui, key), "textContent", value);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9increment(key) {
    const _p = _M0FP36vectie18moongate_2dbrowser3dom6global(key);
    const value = _p + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser9dashboard3set(key, value);
    return value;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14reset__pending() {
    const generation = _M0FP36vectie18moongate_2dbrowser5usage9increment("requestReviewGeneration");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestReviewPending", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestReviewMergeConfirmed", false);
    return generation;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage15review__message(message) {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestReviewMessage", message);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13reset__subset() {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage6subset(), "clear", []);
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetSearch", _p);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetIncludeSummary", false);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9csv__cell(value) {
    let prefix = "";
    let first = true;
    const _bind = value.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = value.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = value.charCodeAt(_string_index + 1 | 0);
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
        _L$2: {
          const control = _decoded_char < 32 || _decoded_char === 127;
          if (first && control) {
            prefix = "'";
            break;
          }
          first = false;
          if (control || (_M0MPC14char4Char14is__whitespace(_decoded_char) || _decoded_char === 65279)) {
            break _L$2;
          }
          if (_decoded_char === 61 || (_decoded_char === 43 || (_decoded_char === 45 || _decoded_char === 64))) {
            prefix = "'";
          }
          break;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return `\"${prefix}${_M0MPC16string6String12replace__all(value, _M0FP36vectie18moongate_2dbrowser5usage9csv__cellN6recordS965, _M0FP36vectie18moongate_2dbrowser5usage9csv__cellN6recordS966)}\"`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9csv__line(values) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGsE(values.len);
    const _p$2 = values.len;
    const _p$3 = values.buf;
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _M0FP36vectie18moongate_2dbrowser5usage9csv__cell(_p$5);
        _p.buf[_p$4] = _p$6;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return `${_M0MPC15array5Array4joinGsE(_p, _M0FP36vectie18moongate_2dbrowser5usage9csv__lineN6recordS980)}\r\n`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage15collection__csv() {
    const entries = _M0FP36vectie18moongate_2dbrowser5usage10collection();
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(entries) === 0) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const headers = new _M0TPB5ArrayGsE(["Export scope", "Observed UTC", "Source page", "Applied query"], 4);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard2at(entries, 0), "fields"), (pair) => {
      _M0MPC15array5Array4pushGUssEE(headers, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0)));
    });
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = _M0FP36vectie18moongate_2dbrowser5usage9csv__line(headers);
    out.val = `${out.val}${_p}`;
    _M0FP36vectie18moongate_2dbrowser3dom4each(entries, (entry) => {
      const scope = `Selected observations only; not complete history or a billing statement${_M0FP36vectie18moongate_2dbrowser9dashboard3has(entry, "fromReviewFile") ? "; unverified local review file" : ""}`;
      const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "observedAt");
      const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "page");
      const line = new _M0TPB5ArrayGsE([scope, _tmp, _M0MPC13int3Int18to__string_2einner(_p$2 + 1 | 0, 10), _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "query")], 4);
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields"), (pair) => {
        _M0MPC15array5Array4pushGUssEE(line, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1)));
      });
      const _p$3 = _M0FP36vectie18moongate_2dbrowser5usage9csv__line(line);
      out.val = `${out.val}${_p$3}`;
    });
    const _p$2 = out.val;
    return _p$2;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage20download__collection() {
    _M0FP36vectie18moongate_2dbrowser5usage8download(_M0FP36vectie18moongate_2dbrowser5usage15collection__csv(), "text/csv", "moongate-selected-request-observations.csv");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5bytes(value) {
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage4blob(value, "text/plain"), "size");
    return _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11first__text(data, keys, other) {
    const _bind = keys.len;
    const _bind$2 = keys.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const value = _M0FP36vectie18moongate_2dbrowser9dashboard5field(data, key);
        const _p = "";
        if (!(value === _p)) {
          return value;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return other;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4date(ms) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), [ms]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13request__time(value) {
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(value)) {
      _tmp = true;
    } else {
      let _tmp$2;
      const _p = "";
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(value, _p)) {
        _tmp$2 = true;
      } else {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage6number(value);
        _tmp$2 = !_M0FP36vectie18moongate_2dbrowser5usage6finite(_p$2);
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      return "Unavailable";
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5usage6number(value) * 1000;
    const d = _M0FP36vectie18moongate_2dbrowser5usage4date(_p);
    return _M0FP36vectie18moongate_2dbrowser5usage6finite(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "getTime", [])) ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "toISOString", [])) : "Unavailable";
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11description(q) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(q)) {
      return "No applied query";
    }
    const kind = _M0FP36vectie18moongate_2dbrowser9dashboard5label(!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "relatedProviderId")) ? "Exact provider ID" : !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "relatedProvider")) ? "Related requests" : "Sent to");
    const start = _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "startDate")) ? "earliest retained" : _M0FP36vectie18moongate_2dbrowser5usage13request__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "startDate"));
    return `App: ${_M0FP36vectie18moongate_2dbrowser5usage11first__text(q, new _M0TPB5ArrayGsE(["appType"], 1), "all")}; ${kind}: ${_M0FP36vectie18moongate_2dbrowser5usage11first__text(q, new _M0TPB5ArrayGsE(["relatedProviderId", "relatedProvider", "providerName"], 3), "any")}; model contains: ${_M0FP36vectie18moongate_2dbrowser5usage11first__text(q, new _M0TPB5ArrayGsE(["model"], 1), "any")}; status: ${_M0FP36vectie18moongate_2dbrowser5usage11first__text(q, new _M0TPB5ArrayGsE(["statusCode"], 1), "any")}; UTC interval: ${start} through ${_M0FP36vectie18moongate_2dbrowser5usage13request__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "endDate"))}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5pairs(values) {
    const _p = _M0MPC15array10FixedArray5makeiGAsE(values.len, (i) => {
      if (i < 0 || i >= values.len) {
        $panic();
      }
      const _tmp = values.buf[i]._0;
      if (i < 0 || i >= values.len) {
        $panic();
      }
      return [_tmp, values.buf[i]._1];
    });
    return _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8estimate(row) {
    const route = _M0FP36vectie18moongate_2dbrowser5usage5trace(row);
    const amount = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "totalCostUsd");
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(route)) {
      let _tmp$2;
      if (!_M0FP36vectie18moongate_2dbrowser9dashboard3yes(route, "usageReported")) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(route, "access");
        const _p$2 = "api";
        if (!(_p === _p$2)) {
          _tmp$3 = true;
        } else {
          _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(route, "billing") === "plan" || !_M0FP36vectie18moongate_2dbrowser9dashboard3has(route, "pricingKnown") && !(_M0FP36vectie18moongate_2dbrowser5usage6number(amount) > 0);
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return "Unavailable";
    }
    return _M0FP36vectie18moongate_2dbrowser5usage7measure(amount, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, key) {
    return _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, key));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN6tokensS1012(row, key) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage5trace(row)) && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), "usageReported") ? "Unavailable" : _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, key);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13basic__fields(row) {
    return new _M0TPB5ArrayGUssEE([{ _0: "Request ID", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "requestId") }, { _0: "Created UTC", _1: _M0FP36vectie18moongate_2dbrowser5usage13request__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "createdAt")) }, { _0: "App", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "appType") }, { _0: "Provider ID", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "providerId") }, { _0: "Provider", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "providerName") }, { _0: "Model", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "model") }, { _0: "Request model", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "requestModel") }, { _0: "Pricing model", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "pricingModel") }, { _0: "HTTP status", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "statusCode") }, { _0: "Estimated cost USD", _1: _M0FP36vectie18moongate_2dbrowser5usage8estimate(row) }, { _0: "Input tokens", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN6tokensS1012(row, "inputTokens") }, { _0: "Output tokens", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN6tokensS1012(row, "outputTokens") }, { _0: "Cache read tokens", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN6tokensS1012(row, "cacheReadTokens") }, { _0: "Cache write tokens", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN6tokensS1012(row, "cacheCreationTokens") }, { _0: "Latency ms", _1: _M0FP36vectie18moongate_2dbrowser5usage7measure(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "latencyMs"), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()) }, { _0: "First token ms", _1: _M0FP36vectie18moongate_2dbrowser5usage7measure(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "firstTokenMs"), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()) }, { _0: "Duration ms", _1: _M0FP36vectie18moongate_2dbrowser5usage7measure(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "durationMs"), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()) }, { _0: "Streaming", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "isStreaming") }, { _0: "Data source", _1: _M0FP36vectie18moongate_2dbrowser5usage13basic__fieldsN5fieldS1011(row, "dataSource") }], 19);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4safe(row) {
    return _M0IPC15array5ArrayPB3Add3addGUssEE(_M0FP36vectie18moongate_2dbrowser5usage13basic__fields(row), _M0FP36vectie18moongate_2dbrowser5usage8evidence(row));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8selected() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestSelectedDetail");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8snapshot() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestPageSnapshot");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11copy__notes() {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), [_M0FP36vectie18moongate_2dbrowser5usage5notes()]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4copy(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), v]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8imported(entry) {
    const item = _M0FP36vectie18moongate_2dbrowser5usage4copy(entry);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(item, "fromReviewFile", true);
    return item;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7pending() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestReviewPending");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11merge__plan() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage7pending())) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const observations = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage10collection(), "slice", []);
    const notes = _M0FP36vectie18moongate_2dbrowser5usage11copy__notes();
    const errors = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    const added = new _M0TPB8MutLocalGiE(0);
    const duplicates = new _M0TPB8MutLocalGiE(0);
    const notes_added = new _M0TPB8MutLocalGiE(0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage7pending(), "observations"), (entry) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id");
      const current = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (p) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(p, "id"), id));
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(current)) {
        _M0FP36vectie18moongate_2dbrowser5usage4push(observations, _M0FP36vectie18moongate_2dbrowser5usage8imported(entry));
        added.val = added.val + 1 | 0;
        return;
      } else {
        duplicates.val = duplicates.val + 1 | 0;
        const _p = _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(current, "fields"), false);
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields"), false);
        if (!(_p === _p$2)) {
          const _p$3 = `Different recorded metadata for request ${_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(id, false)}.`;
          _M0FP36vectie18moongate_2dbrowser5usage4push(errors, _p$3);
          return;
        } else {
          return;
        }
      }
    });
    const incoming = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage7pending(), "annotations");
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(incoming, "notes"), (note) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "requestId");
      const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "text");
      if (_M0FP36vectie18moongate_2dbrowser5usage8contains(notes, id)) {
        if (!_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser5usage6lookup(notes, id), value)) {
          const _p = `Different operator notes for request ${_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(id, false)}.`;
          _M0FP36vectie18moongate_2dbrowser5usage4push(errors, _p);
          return;
        } else {
          return;
        }
      } else {
        _M0FP36vectie18moongate_2dbrowser3dom4call(notes, "set", [id, value]);
        notes_added.val = notes_added.val + 1 | 0;
        return;
      }
    });
    const extra = _M0FP36vectie18moongate_2dbrowser9dashboard5field(incoming, "summary");
    let summary;
    let action;
    _L: {
      if (extra === "") {
        summary = _M0FP36vectie18moongate_2dbrowser5usage8overview();
        action = "Current summary kept.";
        break _L;
      } else {
        if (_M0FP36vectie18moongate_2dbrowser5usage8overview() === "") {
          summary = extra;
          action = "File summary will be adopted.";
          break _L;
        } else {
          let _tmp;
          const _p = _M0FP36vectie18moongate_2dbrowser5usage8overview();
          if (!(_p === extra)) {
            const _tmp$2 = _M0FP36vectie18moongate_2dbrowser5usage8overview();
            const _bind = `${_M0FP36vectie18moongate_2dbrowser5usage11merge__planN9separatorS1022}${extra}`;
            _tmp = !_M0MPC16string6String11has__suffix(_tmp$2, new _M0TPC16string10StringView(_bind, 0, _bind.length));
          } else {
            _tmp = false;
          }
          if (_tmp) {
            summary = `${_M0FP36vectie18moongate_2dbrowser5usage8overview()}${_M0FP36vectie18moongate_2dbrowser5usage11merge__planN9separatorS1022}${extra}`;
            action = "File summary will be appended below the current summary, with an unverified imported-summary label.";
            break _L;
          } else {
            summary = _M0FP36vectie18moongate_2dbrowser5usage8overview();
            action = "File summary already matches the current summary or its final imported-summary block; text kept once.";
            break _L;
          }
        }
      }
    }
    const annotations = _M0FP36vectie18moongate_2dbrowser5usage14note__document(observations, summary, notes);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(observations) > 100 || _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(observations, false)) > 2097152) {
      const _p = "Combined collection exceeds 100 observations or 2 MiB. Save your current review, then remove observations before merging.";
      _M0FP36vectie18moongate_2dbrowser5usage4push(errors, _p);
    }
    if (summary.length > 8000 || _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(annotations, false)) > 131072) {
      const _p = "Combined annotations exceed the 8000-character summary or 128 KiB total limit. Shorten notes or summaries before merging.";
      _M0FP36vectie18moongate_2dbrowser5usage4push(errors, _p);
    }
    const _tmp = { _0: "observations", _1: observations };
    const _tmp$2 = { _0: "annotations", _1: annotations };
    const _tmp$3 = { _0: "notes", _1: notes };
    const _p = added.val;
    const _tmp$4 = { _0: "added", _1: _p };
    const _p$2 = duplicates.val;
    const _tmp$5 = { _0: "duplicates", _1: _p$2 };
    const _p$3 = notes_added.val;
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "notesAdded", _1: _p$3 }, { _0: "errors", _1: errors }, { _0: "summaryAction", _1: action }], 8));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7checked(ui, key, state) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(ui, key), "checked", state);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage2ui() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestCollectionUI");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13render__merge() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage2ui())) {
      return undefined;
    }
    const plan = _M0FP36vectie18moongate_2dbrowser5usage11merge__plan();
    const confirmed = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestReviewMergeConfirmed"));
    const errors = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "errors");
    const blocked = _M0FP36vectie18moongate_2dbrowser9dashboard4size(errors) > 0;
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "mergeConfirm", _M0FP36vectie18moongate_2dbrowser3dom6absent(plan));
    _M0FP36vectie18moongate_2dbrowser5usage7checked(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "mergeConfirm", confirmed);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "mergeReview", _M0FP36vectie18moongate_2dbrowser3dom6absent(plan) || (!confirmed || blocked));
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(plan)) {
      _M0FP36vectie18moongate_2dbrowser5usage7display(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "mergePreview", "Choose a saved review to preview a merge. Current work stays unchanged until you merge.");
      return undefined;
    }
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "added");
    const added = _p;
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "duplicates");
    const duplicates = _p$2;
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "notesAdded");
    const count = _p$3;
    const _tmp = blocked ? "Merge blocked; nothing will change." : "Merge preview (nothing changed yet):";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, added);
    const _p$4 = " new observations; ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, duplicates);
    const _p$5 = " matching IDs keep the current observation and capture context; ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, count);
    const _p$6 = " new notes.";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    const lines = new _M0TPB5ArrayGsE([_tmp, _string_builder.val, _M0FP36vectie18moongate_2dbrowser9dashboard5field(plan, "summaryAction"), "Current comparison choices stay selected; file comparison choices are not imported."], 4);
    _M0FP36vectie18moongate_2dbrowser3dom4each(errors, (error) => {
      _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser3dom4text(error));
    });
    if (blocked) {
      _M0MPC15array5Array4pushGUssEE(lines, "Inspect both original reviews. Resolve conflicting notes or remove a conflicting current observation only after saving it, then check this preview again. No conflict is silently overwritten.");
    }
    _M0MPC15array5Array4pushGUssEE(lines, "Resulting operator summary (unverified):");
    _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage11first__text(_M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "annotations"), new _M0TPB5ArrayGsE(["summary"], 1), "No summary entered."));
    _M0FP36vectie18moongate_2dbrowser5usage7display(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "mergePreview", _M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5usage13render__mergeN6recordS1046));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7js__map() {
    const args = [];
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), args);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5exact(data, keys) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      let _tmp;
      if (!_M0FP36vectie18moongate_2dbrowser5usage4list(data)) {
        let _tmp$2;
        if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(data)) {
          let _tmp$3;
          if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [data])) === keys.len) {
            const _p = _M0MPC15array5Array4iterGsE(keys);
            let _tmp$4;
            while (true) {
              const _p$2 = _M0MPB4Iter4nextGsE(_p);
              if (_p$2 === undefined) {
                _tmp$4 = true;
                break;
              } else {
                const _p$3 = _p$2;
                const _p$4 = _p$3;
                if (_M0FP36vectie18moongate_2dbrowser3dom3own(data, _p$4)) {
                } else {
                  _tmp$4 = false;
                  break;
                }
                continue;
              }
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
      return _tmp;
    } else {
      return false;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7js__set() {
    const args = [];
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Set"), args);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13valid__fields(fields, labels, extra, id) {
    if (!_M0FP36vectie18moongate_2dbrowser5usage4list(fields) || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(fields) + extra | 0) !== labels.len) {
      return false;
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard4size(fields);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const pair = _M0FP36vectie18moongate_2dbrowser9dashboard2at(fields, i);
        let _tmp$2;
        if (!_M0FP36vectie18moongate_2dbrowser5usage4list(pair)) {
          _tmp$2 = true;
        } else {
          let _tmp$3;
          if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(pair) !== 2) {
            _tmp$3 = true;
          } else {
            let _tmp$4;
            const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0));
            if (i < 0 || i >= labels.len) {
              $panic();
            }
            const _p$2 = labels.buf[i]._0;
            if (!(_p === _p$2)) {
              _tmp$4 = true;
            } else {
              _tmp$4 = !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1));
            }
            _tmp$3 = _tmp$4;
          }
          _tmp$2 = _tmp$3;
        }
        if (_tmp$2) {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard2at(_M0FP36vectie18moongate_2dbrowser9dashboard2at(fields, 0), 1), id);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12valid__notes(annotations, ids) {
    const summary = _M0FP36vectie18moongate_2dbrowser9dashboard3get(annotations, "summary");
    const notes = _M0FP36vectie18moongate_2dbrowser9dashboard3get(annotations, "notes");
    if (!_M0FP36vectie18moongate_2dbrowser5usage5exact(annotations, new _M0TPB5ArrayGsE(["summary", "notes"], 2)) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(summary) || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(summary) > 8000 || (!_M0FP36vectie18moongate_2dbrowser5usage4list(notes) || _M0FP36vectie18moongate_2dbrowser9dashboard4size(notes) > 100)))) {
      return false;
    }
    const seen = _M0FP36vectie18moongate_2dbrowser5usage7js__set();
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard4size(notes);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const note = _M0FP36vectie18moongate_2dbrowser9dashboard2at(notes, i);
        const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "requestId");
        const value = _M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "text");
        if (!_M0FP36vectie18moongate_2dbrowser5usage5exact(note, new _M0TPB5ArrayGsE(["requestId", "text"], 2)) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(id) || (!_M0FP36vectie18moongate_2dbrowser5usage8contains(ids, id) || (_M0FP36vectie18moongate_2dbrowser5usage8contains(seen, id) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(value) < 1 || _M0FP36vectie18moongate_2dbrowser9dashboard4size(value) > 4000)))))) {
          return false;
        }
        _M0FP36vectie18moongate_2dbrowser3dom4call(seen, "add", [id]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(annotations, false)) <= 131072;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11valid__time(timestamp) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(timestamp) && (_M0FP36vectie18moongate_2dbrowser5usage6finite(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "parse", [timestamp])) && _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage4date(timestamp), "toISOString", []), timestamp));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5whole(v) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Number"), "isSafeInteger", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13parse__reviewN9valid__idS1083(_env, key) {
    const comparison = _env._1;
    const ids = _env._0;
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(comparison, key);
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(id) && (_M0FP36vectie18moongate_2dbrowser3dom4text(id) === "" || _M0FP36vectie18moongate_2dbrowser5usage8contains(ids, id));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13parse__review(contents) {
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(contents) && _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser3dom4text(contents)) <= 3145728) {
      const raw = _M0FP36vectie18moongate_2dbrowser3dom4text(contents);
      const _bind = _M0MPC16string6String13strip__prefix(raw, _M0FP36vectie18moongate_2dbrowser5usage13parse__reviewN6recordS1084);
      let source;
      if (_bind === undefined) {
        source = raw;
      } else {
        const _Some = _bind;
        const _rest = _Some;
        source = _M0MPC16string10StringView9to__owned(_rest);
      }
      let doc;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(source);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            doc = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        doc = $panic("Could not read JSON. Choose a file saved with Save review JSON.");
      }
      const version = _M0FP36vectie18moongate_2dbrowser9dashboard5field(doc, "schema");
      const extended = version === "moongate.request-review.v3";
      const annotated = extended || version === "moongate.request-review.v2";
      const keys = new _M0TPB5ArrayGsE(["schema", "scope", "observations", "comparison"], 4);
      if (annotated) {
        _M0MPC15array5Array4pushGUssEE(keys, "annotations");
      }
      let _tmp;
      if (!_M0FP36vectie18moongate_2dbrowser5usage5exact(doc, keys)) {
        _tmp = true;
      } else {
        let _tmp$2;
        let _tmp$3;
        if (!annotated) {
          const _p = "moongate.request-review.v1";
          _tmp$3 = !(version === _p);
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _tmp$2 = true;
        } else {
          const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(doc, "scope");
          const _p$2 = "Selected observations only; not complete history, current gateway evidence, or a billing statement";
          _tmp$2 = !(_p === _p$2);
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        $panic("Unsupported review format. Choose a file saved with Save review JSON (versions 1–3).");
      }
      const rows = _M0FP36vectie18moongate_2dbrowser9dashboard3get(doc, "observations");
      if (!_M0FP36vectie18moongate_2dbrowser5usage4list(rows) || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) < 1 || _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) > 100)) {
        $panic("A review must contain between 1 and 100 selected observations.");
      }
      const labels = _M0FP36vectie18moongate_2dbrowser5usage4safe(_M0FP36vectie18moongate_2dbrowser3dom3obj());
      const ids = _M0FP36vectie18moongate_2dbrowser5usage7js__set();
      const missing = extended ? _M0FP36vectie18moongate_2dbrowser9dashboard5array() : _M0FP36vectie18moongate_2dbrowser5usage5pairs(_M0FP36vectie18moongate_2dbrowser5usage8evidence(_M0FP36vectie18moongate_2dbrowser3dom3obj()));
      const normalized = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$2) {
          const entry = _M0FP36vectie18moongate_2dbrowser9dashboard2at(rows, i);
          const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id");
          const page = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "page");
          const fields = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields");
          let _tmp$3;
          if (!_M0FP36vectie18moongate_2dbrowser5usage5exact(entry, new _M0TPB5ArrayGsE(["id", "observedAt", "page", "query", "fields"], 5))) {
            _tmp$3 = true;
          } else {
            let _tmp$4;
            const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser3dom4text(id), undefined);
            if ((_p.end - _p.start | 0) === 0) {
              _tmp$4 = true;
            } else {
              _tmp$4 = _M0FP36vectie18moongate_2dbrowser5usage8contains(ids, id) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "query")) || (!_M0FP36vectie18moongate_2dbrowser5usage5whole(page) || (_M0FP36vectie18moongate_2dbrowser5usage6number(page) < 0 || (_M0FP36vectie18moongate_2dbrowser5usage6number(page) >= 9007199254740991 || (!_M0FP36vectie18moongate_2dbrowser5usage11valid__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "observedAt")) || !_M0FP36vectie18moongate_2dbrowser5usage13valid__fields(fields, labels, _M0FP36vectie18moongate_2dbrowser9dashboard4size(missing), id))))));
            }
            _tmp$3 = _tmp$4;
          }
          if (_tmp$3) {
            $panic("Invalid observation metadata. Each request needs a unique ID, original capture context and the complete allowed display fields.");
          }
          _M0FP36vectie18moongate_2dbrowser3dom4call(ids, "add", [id]);
          _M0FP36vectie18moongate_2dbrowser5usage4push(normalized, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: id }, { _0: "fields", _1: _M0FP36vectie18moongate_2dbrowser3dom4call(fields, "concat", [missing]) }, { _0: "observedAt", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "observedAt") }, { _0: "page", _1: page }, { _0: "query", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "query") }], 5)));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(normalized, false)) > 2097152) {
        $panic("Review metadata exceeds the collection’s 2 MiB limit.");
      }
      const comparison = _M0FP36vectie18moongate_2dbrowser9dashboard3get(doc, "comparison");
      const _env = { _0: ids, _1: comparison };
      if (!_M0FP36vectie18moongate_2dbrowser5usage5exact(comparison, new _M0TPB5ArrayGsE(["baselineId", "candidateId", "differencesOnly"], 3)) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_M0FP36vectie18moongate_2dbrowser9dashboard3get(comparison, "differencesOnly")) || (!_M0FP36vectie18moongate_2dbrowser5usage13parse__reviewN9valid__idS1083(_env, "baselineId") || !_M0FP36vectie18moongate_2dbrowser5usage13parse__reviewN9valid__idS1083(_env, "candidateId")))) {
        $panic("Invalid comparison choices. Select only request IDs contained in this review.");
      }
      let annotations;
      if (annotated) {
        annotations = _M0FP36vectie18moongate_2dbrowser9dashboard3get(doc, "annotations");
      } else {
        const _p = "";
        annotations = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "summary", _1: _p }, { _0: "notes", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5array() }], 2));
      }
      if (!_M0FP36vectie18moongate_2dbrowser5usage12valid__notes(annotations, ids)) {
        $panic("Invalid operator annotations. Notes must refer to kept request IDs (4000 characters each, summary 8000; 128 KiB total).");
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "observations", _1: normalized }, { _0: "comparison", _1: _M0FP36vectie18moongate_2dbrowser5usage4copy(comparison) }, { _0: "annotations", _1: annotations }], 3));
    } else {
      return $panic("Choose a MoonGate review JSON file no larger than 3 MiB.");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12status__node(parent, tag, id) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(parent, tag, "", id);
    _M0FP36vectie18moongate_2dbrowser5usage9attribute(el, "role", "status");
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8note__id() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationId");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage10set__input(ui, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(ui, key), "value", value);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5block(value) {
    const normalized = _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(value, _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1125, _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1126), _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1127, _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1128);
    return `  | ${_M0MPC16string6String12replace__all(normalized, _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1129, _M0FP36vectie18moongate_2dbrowser5usage5blockN6recordS1130)}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6chosen(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"), id));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage10comparable(row) {
    if (!_M0FP36vectie18moongate_2dbrowser5usage11differences()) {
      return true;
    } else {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "state");
      const _p$2 = "Same displayed value";
      return !(_p === _p$2);
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18comparison__number(value, kind) {
    const expression = kind === "count" ? "^(?:0|[1-9]\\d*)$" : "^(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$";
    const pattern = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), [expression]);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(pattern, "test", [value]))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const n = _M0FP36vectie18moongate_2dbrowser5usage6number(value);
    let _tmp;
    if (!_M0FP36vectie18moongate_2dbrowser5usage6finite(n)) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (n < 0) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        if (n > 9007199254740991) {
          _tmp$3 = true;
        } else {
          let _tmp$4;
          if (kind === "count" && !_M0FP36vectie18moongate_2dbrowser5usage5whole(n)) {
            _tmp$4 = true;
          } else {
            let _tmp$5;
            const _p = "count";
            if (!(kind === _p)) {
              _tmp$5 = n === 0;
            } else {
              _tmp$5 = false;
            }
            _tmp$4 = _tmp$5;
          }
          _tmp$3 = _tmp$4;
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    return n;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage16comparison__rows(a, b) {
    const right = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Map"), [_M0FP36vectie18moongate_2dbrowser9dashboard3get(b, "fields")]);
    return _M0FP36vectie18moongate_2dbrowser5usage3map(_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "fields"), (pair) => {
      const name = _M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0);
      const before = _M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1);
      let after;
      if (_M0FP36vectie18moongate_2dbrowser5usage8contains(right, name)) {
        after = _M0FP36vectie18moongate_2dbrowser5usage6lookup(right, name);
      } else {
        const _p = "Unavailable";
        after = _p;
      }
      const _bind = _M0FP36vectie18moongate_2dbrowser3dom4text(name);
      let kind;
      switch (_bind) {
        case "Estimated cost USD": {
          kind = "estimate";
          break;
        }
        case "Input tokens": {
          kind = "count";
          break;
        }
        case "Output tokens": {
          kind = "count";
          break;
        }
        case "Cache read tokens": {
          kind = "count";
          break;
        }
        case "Cache write tokens": {
          kind = "count";
          break;
        }
        case "Latency ms": {
          kind = "timing";
          break;
        }
        case "First token ms": {
          kind = "timing";
          break;
        }
        case "Duration ms": {
          kind = "timing";
          break;
        }
        default: {
          kind = "";
        }
      }
      const first = kind === "" ? _M0FP36vectie18moongate_2dbrowser9dashboard3nil() : _M0FP36vectie18moongate_2dbrowser5usage18comparison__number(before, kind);
      const second = kind === "" ? _M0FP36vectie18moongate_2dbrowser9dashboard3nil() : _M0FP36vectie18moongate_2dbrowser5usage18comparison__number(after, kind);
      let unavailable;
      if (_M0FP36vectie18moongate_2dbrowser3dom4text(before) === "Unavailable") {
        unavailable = true;
      } else {
        let _tmp;
        if (_M0FP36vectie18moongate_2dbrowser3dom4text(after) === "Unavailable") {
          _tmp = true;
        } else {
          let _tmp$2;
          const _p = "";
          if (!(kind === _p)) {
            _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom6absent(first) || _M0FP36vectie18moongate_2dbrowser3dom6absent(second);
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        }
        unavailable = _tmp;
      }
      const state = unavailable ? "Not comparable" : _M0FP36vectie18moongate_2dbrowser9dashboard4same(before, after) ? "Same displayed value" : "Different displayed value";
      let delta;
      if (kind === "") {
        delta = "Not a numeric measure";
      } else {
        if (unavailable) {
          delta = "Unavailable";
        } else {
          const diff = _M0FP36vectie18moongate_2dbrowser5usage6number(second) - _M0FP36vectie18moongate_2dbrowser5usage6number(first);
          let formatted;
          if (kind === "count") {
            formatted = _M0FP36vectie18moongate_2dbrowser5usage6string(diff);
          } else {
            const _p = _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser3dom4call(diff, "toPrecision", [12]));
            formatted = _M0FP36vectie18moongate_2dbrowser5usage6string(_p);
          }
          let units;
          switch (kind) {
            case "estimate": {
              units = " USD estimated (approx.)";
              break;
            }
            case "timing": {
              units = " ms (approx.)";
              break;
            }
            default: {
              units = " tokens";
            }
          }
          delta = `${diff > 0 ? "+" : ""}${formatted}${units}`;
        }
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "label", _1: name }, { _0: "before", _1: before }, { _0: "after", _1: after }, { _0: "state", _1: state }, { _0: "delta", _1: delta }], 5));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6source(entry) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(entry, "fromReviewFile") ? "Local review file (unverified; not refreshed)" : "Retained detail read in this tab (not a live refresh)";
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, title, value) {
    _M0MPC15array5Array4pushGUssEE(lines, `${title}:`);
    _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage5block(value));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13investigation() {
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection()) === 0) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const lines = new _M0TPB5ArrayGsE(["MoonGate request investigation", "Selected observations only; not complete history, current gateway evidence, or a billing statement.", "Operator annotations below are unverified interpretations, not gateway facts, approval, or incident closure.", "Gateway metadata uses the existing allowlist; notes are user-written and are NOT automatically redacted. Inspect before sharing.", "Estimated costs are not settled charges; zero cost/timing may be unavailable. No request was replayed for this report.", "", "Operator-authored investigation summary (unverified):", _M0FP36vectie18moongate_2dbrowser5usage5block(_M0FP36vectie18moongate_2dbrowser5usage8overview() === "" ? "No summary entered." : _M0FP36vectie18moongate_2dbrowser5usage8overview()), ""], 9);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => {
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Kept observation", _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "id"));
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Observation source", _M0FP36vectie18moongate_2dbrowser5usage6source(entry));
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Observed UTC", _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "observedAt"));
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Source page", _M0FP36vectie18moongate_2dbrowser5usage8page__of(entry));
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Applied query", _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "query"));
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields"), (pair) => {
        _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0)), _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1)));
      });
      const note = _M0FP36vectie18moongate_2dbrowser5usage6lookup(_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"));
      const _p = "No note entered.";
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Operator-authored note for this request (unverified)", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(note, _p)));
      _M0MPC15array5Array4pushGUssEE(lines, "");
    });
    const a = _M0FP36vectie18moongate_2dbrowser5usage6chosen(_M0FP36vectie18moongate_2dbrowser5usage8baseline());
    const b = _M0FP36vectie18moongate_2dbrowser5usage6chosen(_M0FP36vectie18moongate_2dbrowser5usage9candidate());
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(a) && (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(b) && !_M0FP36vectie18moongate_2dbrowser9dashboard4same(a, b))) {
      _M0MPC15array5Array4pushGUssEE(lines, "Comparison of kept observations (candidate minus baseline; no causal conclusion):");
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Baseline", _M0FP36vectie18moongate_2dbrowser9dashboard5field(a, "id"));
      _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, "Candidate", _M0FP36vectie18moongate_2dbrowser9dashboard5field(b, "id"));
      _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage11differences() ? "Identical displayed fields omitted." : "All displayed fields included.");
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5usage16comparison__rows(a, b), _M0FP36vectie18moongate_2dbrowser5usage10comparable), (row) => {
        _M0FP36vectie18moongate_2dbrowser5usage13investigationN4itemS1159(lines, _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "label"), `Baseline: ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "before")}`);
        _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage5block(`Candidate: ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "after")}`));
        _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage5block(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "state")));
        _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage5block(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "delta")));
      });
    }
    const _p = `${_M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5usage13investigationN6recordS1160)}\n`;
    return _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage23download__investigation() {
    _M0FP36vectie18moongate_2dbrowser5usage8download(_M0FP36vectie18moongate_2dbrowser5usage13investigation(), "text/plain", "moongate-request-investigation.txt");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7options(el, time) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "innerHTML", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(el, "option", "Choose a kept request", ""), "value", "");
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => {
      const title = `${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "id")}${time ? ` · observed ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "observedAt")}` : ""}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(el, "option", title, ""), "value", _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN7contextS1175(name, entry) {
    return `${name}: ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "id")}\nObserved UTC: ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "observedAt")}\nSource page: ${_M0FP36vectie18moongate_2dbrowser5usage8page__of(entry)}\n${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "query")}\nSource: ${_M0FP36vectie18moongate_2dbrowser5usage6source(entry)}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18render__comparison() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage2ui())) {
      return undefined;
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("requestComparisonUI"))) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonUI", _M0FP36vectie18moongate_2dbrowser5usage17mount__comparison());
    }
    const panel = _M0FP36vectie18moongate_2dbrowser3dom6global("requestComparisonUI");
    _M0FP36vectie18moongate_2dbrowser5usage7checked(panel, "differences", _M0FP36vectie18moongate_2dbrowser5usage11differences());
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN5tupleS1176, _M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN5tupleS1177];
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
        if (!_M0FP36vectie18moongate_2dbrowser5usage6exists(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser3dom6global(_key))) {
          const _p = "";
          _M0FP36vectie18moongate_2dbrowser9dashboard3set(_key, _p);
        }
        _M0FP36vectie18moongate_2dbrowser5usage7options(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, _id), true);
        _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, _id, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global(_key)));
        _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, _id, _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection()) === 0);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const a = _M0FP36vectie18moongate_2dbrowser5usage6chosen(_M0FP36vectie18moongate_2dbrowser5usage8baseline());
    const b = _M0FP36vectie18moongate_2dbrowser5usage6chosen(_M0FP36vectie18moongate_2dbrowser5usage9candidate());
    const invalid = _M0FP36vectie18moongate_2dbrowser3dom6absent(a) || (_M0FP36vectie18moongate_2dbrowser3dom6absent(b) || _M0FP36vectie18moongate_2dbrowser9dashboard4same(a, b));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "clear", _M0FP36vectie18moongate_2dbrowser3dom6absent(a) && _M0FP36vectie18moongate_2dbrowser3dom6absent(b));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "swap", invalid);
    const body = _M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, "body");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(body, "innerHTML", "");
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "context", "");
    if (invalid) {
      _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "status", _M0FP36vectie18moongate_2dbrowser9dashboard5truth(a) && _M0FP36vectie18moongate_2dbrowser9dashboard4same(a, b) ? "Choose two different kept request IDs. A request cannot be compared with itself." : "Keep two requests using Details and Keep selected metadata, then choose a baseline and candidate.");
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "context", `${_M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN7contextS1175("Baseline", a)}\n\n${_M0FP36vectie18moongate_2dbrowser5usage18render__comparisonN7contextS1175("Candidate", b)}`);
    const rows = _M0FP36vectie18moongate_2dbrowser5usage16comparison__rows(a, b);
    const changed = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(rows, (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "state") === "Different displayed value"));
    const unavailable = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(rows, (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "state") === "Not comparable"));
    const identical = (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) - changed | 0) - unavailable | 0;
    const title = _M0FP36vectie18moongate_2dbrowser5usage11differences() ? "Identical fields are hidden." : "All fields are shown.";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, changed);
    const _p = " differing displayed fields; ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, unavailable);
    const _p$2 = " unavailable or ambiguous; ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, identical);
    const _p$3 = " identical displayed fields. ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, title);
    const _p$4 = " Comparison uses kept observations, not a live refresh.";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "status", _string_builder.val);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(rows, _M0FP36vectie18moongate_2dbrowser5usage10comparable), (row) => {
      const tr = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(body, "tr", "", "");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(tr, "th", _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "label"), ""), "scope", "row");
      let _bind_buf$2 = ["before", "after", "state", "delta"];
      let _bind_len$2 = 4;
      const _bind$3 = _bind_len$2;
      const _bind$4 = _bind_buf$2;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const key = _bind$4[_];
          _M0FP36vectie18moongate_2dbrowser5usage8describe(tr, "td", _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, key));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17mount__comparisonN6selectS1211(controls, id, title, key) {
    const wrapper = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(controls, "label", title, "");
    const node = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(wrapper, "select", "", id);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(node, "change", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set(key, _M0FP36vectie18moongate_2dbrowser9dashboard3get(node, "value"));
      _M0FP36vectie18moongate_2dbrowser5usage18render__comparison();
    });
    return node;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17mount__comparison() {
    const section = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "section"), "section", "", "comparison");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "h3", "Compare two kept requests");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "p", "Choose a baseline and candidate from your kept observations. Differences describe recorded metadata only. These may be unrelated requests with different workloads or outcomes; they do not establish a cause, benchmark, savings or provider charges. Zero cost/timing remains ambiguous.");
    const controls = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "div", "", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(controls, "className", "request-filters");
    const left = _M0FP36vectie18moongate_2dbrowser5usage17mount__comparisonN6selectS1211(controls, "compare-baseline", "Baseline request", "requestComparisonBaseline");
    const right = _M0FP36vectie18moongate_2dbrowser5usage17mount__comparisonN6selectS1211(controls, "compare-candidate", "Candidate request", "requestComparisonCandidate");
    const swap = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(controls, "compare-swap", "Swap baseline and candidate", () => {
      const old = _M0FP36vectie18moongate_2dbrowser5usage8baseline();
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonBaseline", _M0FP36vectie18moongate_2dbrowser5usage9candidate());
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonCandidate", old);
      _M0FP36vectie18moongate_2dbrowser5usage18render__comparison();
    });
    const clear = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(controls, "compare-clear", "Clear comparison choices", () => {
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonBaseline", _p);
      const _p$2 = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonCandidate", _p$2);
      _M0FP36vectie18moongate_2dbrowser5usage18render__comparison();
    });
    const label = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "label", "", "");
    const checkbox = _M0FP36vectie18moongate_2dbrowser5usage7control(label, "compare-differences", "checkbox");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(checkbox, "change", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonDifferencesOnly", _M0FP36vectie18moongate_2dbrowser9dashboard3get(checkbox, "checked"));
      _M0FP36vectie18moongate_2dbrowser5usage18render__comparison();
    });
    _M0FP36vectie18moongate_2dbrowser5usage8describe(label, "span", "Show only differences and unavailable fields");
    const status = _M0FP36vectie18moongate_2dbrowser5usage12status__node(section, "p", "compare-status");
    const context = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "pre", "", "compare-context");
    const wrap = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "div", "", "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(wrap, "className", "table-wrap");
    const table = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(wrap, "table", "", "compare-table");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(table, "caption", "Kept metadata; numeric deltas are candidate minus baseline, arithmetic only");
    const header = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(table, "thead", "", ""), "tr", "", "");
    let _bind_buf = ["Field", "Baseline", "Candidate", "Comparison", "Recorded delta"];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const title = _bind$2[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(header, "th", title, ""), "scope", "col");
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const body = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(table, "tbody", "", "");
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "section", _1: section }, { _0: "baseline", _1: left }, { _0: "candidate", _1: right }, { _0: "swap", _1: swap }, { _0: "clear", _1: clear }, { _0: "differences", _1: checkbox }, { _0: "status", _1: status }, { _0: "context", _1: context }, { _0: "body", _1: body }, { _0: "table", _1: table }], 10));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7request(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard4node(`request-${id}`);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13mount__subsetN6renderS1241() {
    _M0FP36vectie18moongate_2dbrowser5usage14render__subset();
    _M0FP36vectie18moongate_2dbrowser5usage12render__list();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13mount__subset() {
    const section = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "subsetHost"), "fieldset", "", "subset");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "legend", "Find observations and save a focused subset");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "p", "Search only the kept metadata and per-request notes below. Search hides rows, never changes your selection. A subset is a partial investigation, not complete usage or billing evidence. Notes are unverified and are not automatically redacted; inspect before sharing.");
    const wrapper = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "label", "Search kept metadata and request notes (literal text) ", "");
    const search = _M0FP36vectie18moongate_2dbrowser5usage7control(wrapper, "subset-search", "search");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(search, "input", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetSearch", _M0FP36vectie18moongate_2dbrowser9dashboard3get(search, "value"));
      _M0FP36vectie18moongate_2dbrowser5usage13mount__subsetN6renderS1241();
    });
    const reset = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "subset-show-all", "Show all kept observations", () => {
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetSearch", _p);
      _M0FP36vectie18moongate_2dbrowser5usage13mount__subsetN6renderS1241();
    });
    const select = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "subset-select-visible", "Add visible observations to subset", () => {
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage8filtered(), (entry) => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage6subset(), "add", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id")]);
      });
      _M0FP36vectie18moongate_2dbrowser5usage13mount__subsetN6renderS1241();
    });
    const clear = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "subset-clear", "Clear subset selection", () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage6subset(), "clear", []);
      _M0FP36vectie18moongate_2dbrowser5usage13mount__subsetN6renderS1241();
    });
    const label = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "label", "Include the entire investigation summary (may mention unselected requests) ", "");
    const checkbox = _M0FP36vectie18moongate_2dbrowser5usage7control(label, "subset-summary", "checkbox");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(checkbox, "change", () => {
      let _p;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(checkbox, "checked")) {
        const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage8overview();
        const _p$3 = "";
        _p = !(_p$2 === _p$3);
      } else {
        _p = false;
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetIncludeSummary", _p);
      _M0FP36vectie18moongate_2dbrowser5usage14render__subset();
    });
    const preview = _M0FP36vectie18moongate_2dbrowser5usage12status__node(section, "pre", "subset-preview");
    const save = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "subset-save", "Save subset review JSON", () => {
      _M0FP36vectie18moongate_2dbrowser5usage16download__review(true);
    });
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "section", _1: section }, { _0: "search", _1: search }, { _0: "reset", _1: reset }, { _0: "select", _1: select }, { _0: "clear", _1: clear }, { _0: "includeSummary", _1: checkbox }, { _0: "preview", _1: preview }, { _0: "save", _1: save }], 8));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12render__list() {
    const list = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "list");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(list, "innerHTML", "");
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage8filtered(), (entry) => {
      const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id");
      const details = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(list, "details", "", "");
      const summary = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(details, "summary", `${_M0FP36vectie18moongate_2dbrowser3dom4text(id)} · observed ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "observedAt")} · ${_M0FP36vectie18moongate_2dbrowser5usage6source(entry)}`, "");
      const lines = new _M0TPB5ArrayGsE([`Source: ${_M0FP36vectie18moongate_2dbrowser5usage6source(entry)}`, `Source page: ${_M0FP36vectie18moongate_2dbrowser5usage8page__of(entry)}`, _M0FP36vectie18moongate_2dbrowser9dashboard5field(entry, "query")], 3);
      _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "fields"), (pair) => {
        _M0MPC15array5Array4pushGUssEE(lines, `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0))}: ${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1))}`);
      });
      _M0FP36vectie18moongate_2dbrowser5usage8describe(details, "pre", _M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5usage12render__listN6recordS1253));
      _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(details, "", "Remove observation", () => {
        _M0FP36vectie18moongate_2dbrowser5usage6remove(id);
      });
      const choice = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(summary, "label", " Include in subset ", "");
      const checkbox = _M0FP36vectie18moongate_2dbrowser5usage7control(choice, "", "checkbox");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(checkbox, "checked", _M0FP36vectie18moongate_2dbrowser5usage8contains(_M0FP36vectie18moongate_2dbrowser5usage6subset(), id));
      _M0FP36vectie18moongate_2dbrowser5usage9attribute(checkbox, "aria-label", `Include request ${_M0FP36vectie18moongate_2dbrowser3dom4text(id)} in subset`);
      _M0FP36vectie18moongate_2dbrowser3dom2on(choice, "click", (e) => {
        if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(e, "stopPropagation")) {
          _M0FP36vectie18moongate_2dbrowser3dom4call(e, "stopPropagation", []);
          return;
        } else {
          return;
        }
      });
      _M0FP36vectie18moongate_2dbrowser3dom6listen(checkbox, "change", () => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage6subset(), _M0FP36vectie18moongate_2dbrowser9dashboard3has(checkbox, "checked") ? "add" : "delete", [id]);
        _M0FP36vectie18moongate_2dbrowser5usage14render__subset();
      });
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6remove(id) {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollection", _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"), id)));
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser5usage6subset()];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const items = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser3dom4call(items, "delete", [id]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationId"), id)) {
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationId", _p);
    }
    _M0FP36vectie18moongate_2dbrowser5usage12set__message("Observation removed from this tab’s collection. Retained gateway records are unchanged.");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12set__message(message) {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollectionMessage", message);
    _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18render__collection() {
    const host = _M0FP36vectie18moongate_2dbrowser5usage7request("investigation");
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(host, "open")) {
      return undefined;
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage2ui())) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollectionUI", _M0FP36vectie18moongate_2dbrowser5usage17mount__collection(host));
    }
    const panel = _M0FP36vectie18moongate_2dbrowser5usage2ui();
    const n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection());
    const empty = n === 0 && _M0FP36vectie18moongate_2dbrowser5usage8overview() === "";
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "keep", _M0FP36vectie18moongate_2dbrowser5usage4busy() || (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage8selected()) || _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("requestDetailObservedAt"))));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "download", n === 0);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "saveReview", n === 0);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "clear", empty && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5usage5notes(), "size"));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "openReview", _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage7pending()));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, "keep"), "hidden", _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage8selected()));
    let _bind_buf = ["download", "saveReview", "clear", "status"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, key), "hidden", empty);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$2 = ["openReview", "mergeScope", "mergePreview", "mergeReview", "cancelReview"];
    let _bind_len$2 = 5;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, key), "hidden", _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage7pending()));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "reviewStatus", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("requestReviewMessage")));
    _M0FP36vectie18moongate_2dbrowser5usage13render__merge();
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p = " of 100 selected observations. ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "status", `${_string_builder.val}${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom6global("requestCollectionMessage"))}`);
    _M0FP36vectie18moongate_2dbrowser5usage14render__subset();
    _M0FP36vectie18moongate_2dbrowser5usage12render__list();
    _M0FP36vectie18moongate_2dbrowser5usage18render__comparison();
    _M0FP36vectie18moongate_2dbrowser5usage19render__annotations();
    let _bind_buf$3 = [{ _0: "requestComparisonUI", _1: n < 2 }, { _0: "requestSubsetUI", _1: n === 0 }, { _0: "requestAnnotationUI", _1: empty }];
    let _bind_len$3 = 3;
    const _bind$5 = _bind_len$3;
    const _bind$6 = _bind_buf$3;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const _foreach_element = _bind$6[_];
        const _key = _foreach_element._0;
        const _hidden = _foreach_element._1;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global(_key), "section"), "hidden", _hidden);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17mount__collectionN6chooseS1302(event) {
    const target = _M0FP36vectie18moongate_2dbrowser9dashboard3get(event, "target");
    const file = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(target, "files"), "0");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(target, "value", "");
    return _M0FP36vectie18moongate_2dbrowser5usage13stage__review(file);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17mount__collection(host) {
    const section = _M0FP36vectie18moongate_2dbrowser5usage12make_2einner("section", "", "collection");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "h3", "Selected request observations");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "p", "Keep selected request metadata and notes. Save a review to resume after reload. Imported files and notes are unverified; inspect them before sharing.");
    const keep_button = _M0FP36vectie18moongate_2dbrowser5usage6buttonGbE(section, "collection-keep", "Keep selected metadata", _M0FP36vectie18moongate_2dbrowser5usage4keep);
    const download = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "collection-export", "Export selected collection CSV", _M0FP36vectie18moongate_2dbrowser5usage20download__collection);
    const clear = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "collection-clear", "Clear collection and notes", _M0FP36vectie18moongate_2dbrowser5usage17clear__collection);
    const review = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "fieldset", "", "");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(review, "legend", "Save, reopen or combine investigations");
    const save = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(review, "review-save", "Save review JSON", () => {
      _M0FP36vectie18moongate_2dbrowser5usage16download__review(false);
    });
    const label = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(review, "label", "Choose saved review JSON", "");
    const picker = _M0FP36vectie18moongate_2dbrowser5usage7control(label, "review-picker", "file");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(picker, "accept", ".json,application/json");
    const _p = "change";
    _M0FP36vectie18moongate_2dbrowser3dom4call(picker, "addEventListener", [_p, _M0FP36vectie18moongate_2dbrowser5usage17mount__collectionN6chooseS1302]);
    const open = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(review, "review-open", "Open saved review (replace collection)", _M0FP36vectie18moongate_2dbrowser5usage12open__review);
    const scope = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(review, "label", "I confirm these reviews use the same gateway/request-ID namespace. File contents and origin are unverified.", "");
    const confirm = _M0FP36vectie18moongate_2dbrowser5usage7control(scope, "review-merge-confirm", "checkbox");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(confirm, "change", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestReviewMergeConfirmed", _M0FP36vectie18moongate_2dbrowser9dashboard3get(confirm, "checked"));
      _M0FP36vectie18moongate_2dbrowser5usage13render__merge();
    });
    const preview = _M0FP36vectie18moongate_2dbrowser5usage12status__node(review, "pre", "review-merge-preview");
    const merge = _M0FP36vectie18moongate_2dbrowser5usage6buttonGbE(review, "review-merge", "Merge saved review into collection", _M0FP36vectie18moongate_2dbrowser5usage13merge__review);
    const cancel = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(review, "review-cancel", "Cancel file choice", _M0FP36vectie18moongate_2dbrowser5usage14cancel__review);
    const review_status = _M0FP36vectie18moongate_2dbrowser5usage12status__node(review, "p", "review-status");
    const status = _M0FP36vectie18moongate_2dbrowser5usage12status__node(section, "p", "collection-status");
    const subset_host = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "div", "", "");
    const list = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "div", "", "collection-list");
    _M0FP36vectie18moongate_2dbrowser5usage6append(host, section);
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "section", _1: section }, { _0: "subsetHost", _1: subset_host }, { _0: "keep", _1: keep_button }, { _0: "download", _1: download }, { _0: "clear", _1: clear }, { _0: "status", _1: status }, { _0: "list", _1: list }, { _0: "saveReview", _1: save }, { _0: "picker", _1: picker }, { _0: "openReview", _1: open }, { _0: "cancelReview", _1: cancel }, { _0: "reviewStatus", _1: review_status }, { _0: "mergeConfirm", _1: confirm }, { _0: "mergeScope", _1: scope }, { _0: "mergePreview", _1: preview }, { _0: "mergeReview", _1: merge }], 16));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14cancel__review() {
    _M0FP36vectie18moongate_2dbrowser5usage14reset__pending();
    _M0FP36vectie18moongate_2dbrowser5usage15review__message("File choice canceled. Your current collection and comparison are unchanged.");
    _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17clear__collection() {
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollection", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
    _M0FP36vectie18moongate_2dbrowser5usage13reset__subset();
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage5notes(), "clear", []);
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationSummary", _p);
    const _p$2 = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationId", _p$2);
    _M0FP36vectie18moongate_2dbrowser5usage12set__message("Collection and operator notes cleared from this tab. Retained gateway records are unchanged.");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4keep() {
    const observed = _M0FP36vectie18moongate_2dbrowser3dom6global("requestDetailObservedAt");
    if (_M0FP36vectie18moongate_2dbrowser5usage4busy() || (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage8snapshot()) || (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage8selected()) || !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(observed)))) {
      return false;
    }
    const fields = _M0FP36vectie18moongate_2dbrowser5usage5pairs(_M0FP36vectie18moongate_2dbrowser5usage4safe(_M0FP36vectie18moongate_2dbrowser5usage8selected()));
    const id = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8selected(), "requestId");
    const prev = _M0FP36vectie18moongate_2dbrowser9dashboard4find(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"), id));
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(prev)) {
      _M0FP36vectie18moongate_2dbrowser5usage12set__message(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(prev, "fields"), false) === _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(fields, false) ? "This request is already kept. Its original observation and query are unchanged." : "This request now has different metadata. The kept observation is unchanged; inspect it, then remove it explicitly before keeping the new observation.");
      return false;
    }
    const _tmp = { _0: "id", _1: id };
    const _tmp$2 = { _0: "fields", _1: fields };
    const _tmp$3 = { _0: "observedAt", _1: observed };
    const _tmp$4 = { _0: "page", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "page") };
    const _p = _M0FP36vectie18moongate_2dbrowser5usage11description(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "query"));
    const item = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "query", _1: _p }], 5));
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection()) >= 100 || _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage10collection(), "concat", [item]), false)) > 2097152) {
      _M0FP36vectie18moongate_2dbrowser5usage12set__message("Collection limit reached (100 requests or 2 MiB). Export and remove observations before keeping more.");
      return false;
    }
    _M0FP36vectie18moongate_2dbrowser5usage4push(_M0FP36vectie18moongate_2dbrowser5usage10collection(), item);
    _M0FP36vectie18moongate_2dbrowser5usage12set__message("Selected metadata kept. Page and filter changes will not replace it. Export before reloading or closing this tab.");
    return true;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13merge__review() {
    const plan = _M0FP36vectie18moongate_2dbrowser5usage11merge__plan();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(plan) || (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestReviewMergeConfirmed")) || _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "errors")) > 0)) {
      _M0FP36vectie18moongate_2dbrowser5usage13render__merge();
      return false;
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollection", _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "observations"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationSummary", _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "annotations"), "summary"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationNotes", _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "notes"));
    _M0FP36vectie18moongate_2dbrowser5usage14reset__pending();
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "added");
    const added = _p;
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "duplicates");
    const duplicates = _p$2;
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "notesAdded");
    const notes_added = _p$3;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "Review merged locally: ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, added);
    const _p$5 = " new observations, ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, duplicates);
    const _p$6 = " matching IDs kept once, ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, notes_added);
    const _p$7 = " new notes. Imported content is unverified. No request was fetched, replayed or added to gateway usage.";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0FP36vectie18moongate_2dbrowser5usage15review__message(_string_builder.val);
    _M0FP36vectie18moongate_2dbrowser5usage12set__message("Combined investigation kept in this tab. Save review JSON to keep it after reload; original files are unchanged.");
    return true;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12open__review() {
    const plan = _M0FP36vectie18moongate_2dbrowser5usage7pending();
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(plan)) {
      return undefined;
    }
    const annotations = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "annotations");
    const comparison = _M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "comparison");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationSummary", _M0FP36vectie18moongate_2dbrowser9dashboard3get(annotations, "summary"));
    const entries = _M0FP36vectie18moongate_2dbrowser5usage7js__map();
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser9dashboard3get(annotations, "notes"), (note) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(entries, "set", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "requestId"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(note, "text")]);
    });
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationNotes", entries);
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationId", _p);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollection", _M0FP36vectie18moongate_2dbrowser5usage3map(_M0FP36vectie18moongate_2dbrowser9dashboard3get(plan, "observations"), _M0FP36vectie18moongate_2dbrowser5usage8imported));
    _M0FP36vectie18moongate_2dbrowser5usage13reset__subset();
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonBaseline", _M0FP36vectie18moongate_2dbrowser9dashboard3get(comparison, "baselineId"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonCandidate", _M0FP36vectie18moongate_2dbrowser9dashboard3get(comparison, "candidateId"));
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonDifferencesOnly", _M0FP36vectie18moongate_2dbrowser9dashboard3get(comparison, "differencesOnly"));
    _M0FP36vectie18moongate_2dbrowser5usage14reset__pending();
    _M0FP36vectie18moongate_2dbrowser5usage15review__message("Review opened locally. Saved metadata and capture times are unverified; no request was fetched, replayed or added to gateway usage.");
    _M0FP36vectie18moongate_2dbrowser5usage12set__message("Opened saved observations. Inspect, compare or remove them, then Save review JSON again to keep your changes.");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13stage__reviewN7currentS1341(generation) {
    const _p = _M0FP36vectie18moongate_2dbrowser3dom6global("requestReviewGeneration");
    return generation === _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13stage__review(file) {
    const generation = _M0FP36vectie18moongate_2dbrowser5usage14reset__pending();
    _M0FP36vectie18moongate_2dbrowser5usage15review__message(_M0FP36vectie18moongate_2dbrowser9dashboard5truth(file) ? "Reading local review file… Your current collection is unchanged." : "No review selected. Your current collection is unchanged.");
    _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(file)) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const length = _M0FP36vectie18moongate_2dbrowser9dashboard3get(file, "size");
    if (!_M0FP36vectie18moongate_2dbrowser5usage5whole(length) || (_M0FP36vectie18moongate_2dbrowser5usage6number(length) < 1 || (_M0FP36vectie18moongate_2dbrowser5usage6number(length) > 3145728 + 0 || !_M0FP36vectie18moongate_2dbrowser9dashboard3has(file, "text")))) {
      _M0FP36vectie18moongate_2dbrowser5usage15review__message("Choose a MoonGate review JSON file no larger than 3 MiB.");
      _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    let read;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser3dom4call(file, "text", [])), undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          read = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      read = _M0FP36vectie18moongate_2dbrowser9dashboard6reject("Read failed");
    }
    const failed = (_discard_) => {
      if (_M0FP36vectie18moongate_2dbrowser5usage13stage__reviewN7currentS1341(generation)) {
        _M0FP36vectie18moongate_2dbrowser5usage15review__message("Could not read the local file. Choose it again; your current collection is unchanged.");
        _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
      }
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    };
    const loaded = (contents) => {
      if (!_M0FP36vectie18moongate_2dbrowser5usage13stage__reviewN7currentS1341(generation)) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      let parsed;
      let _try_err$2;
      _L$2: {
        _L$3: {
          const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => _M0FP36vectie18moongate_2dbrowser5usage13parse__review(contents), undefined);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            parsed = _ok._0;
          } else {
            const _err = _bind;
            _try_err$2 = _err._0;
            break _L$3;
          }
          break _L$2;
        }
        const _Error_ = _try_err$2;
        const _err = _Error_._0;
        _M0FP36vectie18moongate_2dbrowser5usage15review__message(_M0FP36vectie18moongate_2dbrowser9dashboard5field(_err, "message"));
        _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestReviewPending", parsed);
      const count = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(parsed, "observations"));
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, count);
      const _p = " observations ready. File contents and capture times are unverified. Open saved review replaces this tab’s collection, comparison choices and operator notes; cancel keeps them. Merge preview below combines observations without replacing this investigation.";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0FP36vectie18moongate_2dbrowser5usage15review__message(_string_builder.val);
      _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(read, "then", [loaded, failed]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage19render__annotations() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage2ui())) {
      return undefined;
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationUI"))) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationUI", _M0FP36vectie18moongate_2dbrowser5usage18mount__annotations());
    }
    const panel = _M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationUI");
    if (!_M0FP36vectie18moongate_2dbrowser5usage6exists(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser5usage8note__id())) {
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationId", _p);
    }
    const ids = _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser5usage3map(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id")), false);
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(panel, "optionIds");
    if (!(_p === ids)) {
      _M0FP36vectie18moongate_2dbrowser5usage7options(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, "selected"), false);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "optionIds", ids);
    }
    _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "summary", _M0FP36vectie18moongate_2dbrowser5usage8overview());
    _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "selected", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5usage8note__id()));
    _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "note", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5usage6lookup(_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser5usage8note__id())));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "note", !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8note__id()));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "download", _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection()) === 0);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18mount__annotationsN4areaS1363(section, kind, id, title, max) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "label", title, ""), "textarea", "", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(el, "rows", 4);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(el, "maxLength", max);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(el, "input", () => {
      _M0FP36vectie18moongate_2dbrowser5usage18change__annotation(kind, _M0FP36vectie18moongate_2dbrowser9dashboard3get(el, "value"));
    });
    return el;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18mount__annotations() {
    const section = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "section"), "fieldset", "", "annotations");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "legend", "Write investigation notes");
    _M0FP36vectie18moongate_2dbrowser5usage8describe(section, "p", "These are your unverified annotations, separate from recorded metadata. Notes are not automatically redacted. Do not enter credentials. Text stays in this tab until Save review JSON; inspect files before sharing.");
    const summary = _M0FP36vectie18moongate_2dbrowser5usage18mount__annotationsN4areaS1363(section, "summary", "investigation-summary", "Investigation summary (operator-authored)", 8000);
    const selected = _M0FP36vectie18moongate_2dbrowser5usage13child_2einner(_M0FP36vectie18moongate_2dbrowser5usage13child_2einner(section, "label", "Kept request to annotate", ""), "select", "", "note-id");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(selected, "change", () => {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationId", _M0FP36vectie18moongate_2dbrowser9dashboard3get(selected, "value"));
      _M0FP36vectie18moongate_2dbrowser5usage19render__annotations();
    });
    const note = _M0FP36vectie18moongate_2dbrowser5usage18mount__annotationsN4areaS1363(section, "note", "note-text", "Note for the selected request (operator-authored)", 4000);
    const download = _M0FP36vectie18moongate_2dbrowser5usage6buttonGuE(section, "investigation-export", "Export investigation report", _M0FP36vectie18moongate_2dbrowser5usage23download__investigation);
    const status = _M0FP36vectie18moongate_2dbrowser5usage12status__node(section, "p", "annotation-status");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(status, "textContent", "Save review JSON retains these notes for later editing. The report is a one-way readable export.");
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "section", _1: section }, { _0: "summary", _1: summary }, { _0: "selected", _1: selected }, { _0: "note", _1: note }, { _0: "download", _1: download }, { _0: "status", _1: status }], 6));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage18change__annotation(kind, value) {
    const is_summary = kind === "summary";
    const summary = is_summary ? _M0FP36vectie18moongate_2dbrowser3dom4text(value) : _M0FP36vectie18moongate_2dbrowser5usage8overview();
    const entries = _M0FP36vectie18moongate_2dbrowser5usage11copy__notes();
    if (!is_summary) {
      if (!_M0FP36vectie18moongate_2dbrowser5usage6exists(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser5usage8note__id())) {
        return undefined;
      }
      const _p = "";
      if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(value, _p)) {
        _M0FP36vectie18moongate_2dbrowser3dom4call(entries, "delete", [_M0FP36vectie18moongate_2dbrowser5usage8note__id()]);
      } else {
        _M0FP36vectie18moongate_2dbrowser3dom4call(entries, "set", [_M0FP36vectie18moongate_2dbrowser5usage8note__id(), value]);
      }
    }
    const panel = _M0FP36vectie18moongate_2dbrowser3dom6global("requestAnnotationUI");
    const limit = is_summary ? 8000 : 4000;
    if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(value) || (_M0FP36vectie18moongate_2dbrowser9dashboard4size(value) > limit || _M0FP36vectie18moongate_2dbrowser5usage5bytes(_M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser5usage14note__document(_M0FP36vectie18moongate_2dbrowser5usage10collection(), summary, entries), false)) > 131072)) {
      _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "status", "That edit was not kept: use at most 4000 characters per note, 8000 for the summary, and 128 KiB total. Previous text is retained.");
      if (is_summary) {
        _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "summary", _M0FP36vectie18moongate_2dbrowser5usage8overview());
      } else {
        _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "note", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser5usage6lookup(_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser5usage8note__id())));
      }
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationSummary", summary);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationNotes", entries);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(_M0FP36vectie18moongate_2dbrowser5usage2ui(), "clear", _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection()) === 0 && (summary === "" && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(entries, "size")));
    _M0FP36vectie18moongate_2dbrowser5usage13render__merge();
    _M0FP36vectie18moongate_2dbrowser5usage14render__subset();
    let _tmp;
    if (!is_summary) {
      const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser5usage6search(), undefined);
      _tmp = !((_p.end - _p.start | 0) === 0);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser5usage12render__list();
    }
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "status", "Text kept in this tab only. Save review JSON to keep it after reload. Operator annotations are unverified, not gateway facts.");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14render__subset() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage2ui())) {
      return undefined;
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetUI"))) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetUI", _M0FP36vectie18moongate_2dbrowser5usage13mount__subset());
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "from", [_M0FP36vectie18moongate_2dbrowser5usage6subset()]), (id) => {
      if (!_M0FP36vectie18moongate_2dbrowser5usage6exists(_M0FP36vectie18moongate_2dbrowser5usage10collection(), id)) {
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage6subset(), "delete", [id]);
        return;
      } else {
        return;
      }
    });
    const selected = _M0FP36vectie18moongate_2dbrowser9dashboard6filter(_M0FP36vectie18moongate_2dbrowser5usage10collection(), (entry) => _M0FP36vectie18moongate_2dbrowser5usage8contains(_M0FP36vectie18moongate_2dbrowser5usage6subset(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id")));
    const visible = _M0FP36vectie18moongate_2dbrowser5usage8filtered();
    const n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser5usage10collection());
    const count = _M0FP36vectie18moongate_2dbrowser9dashboard4size(selected);
    const hidden = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(selected, (entry) => !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(visible, "includes", [entry]))));
    if (_M0FP36vectie18moongate_2dbrowser5usage8overview() === "") {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetIncludeSummary", false);
    }
    const panel = _M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetUI");
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard3get(panel, "search"), "value");
    const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage6search();
    if (!(_p === _p$2)) {
      _M0FP36vectie18moongate_2dbrowser5usage10set__input(panel, "search", _M0FP36vectie18moongate_2dbrowser5usage6search());
    }
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "reset", _M0FP36vectie18moongate_2dbrowser5usage6search() === "");
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "select", !_M0FP36vectie18moongate_2dbrowser9dashboard4some(visible, (entry) => !_M0FP36vectie18moongate_2dbrowser5usage8contains(_M0FP36vectie18moongate_2dbrowser5usage6subset(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"))));
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "clear", count === 0);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "save", count === 0);
    const included = _M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSubsetIncludeSummary"));
    _M0FP36vectie18moongate_2dbrowser5usage7checked(panel, "includeSummary", included);
    _M0FP36vectie18moongate_2dbrowser5usage8disabled(panel, "includeSummary", _M0FP36vectie18moongate_2dbrowser5usage8overview() === "");
    const summary = included ? "included in full" : "omitted";
    const num_notes = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard6filter(selected, (entry) => _M0FP36vectie18moongate_2dbrowser5usage8contains(_M0FP36vectie18moongate_2dbrowser5usage5notes(), _M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"))));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4size(visible));
    const _p$3 = " of ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p$4 = " kept observations visible.";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    const _tmp = _string_builder.val;
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$5 = "Partial investigation export: ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, count);
    const _p$6 = " of ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, n);
    const _p$7 = " kept observations selected; ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, hidden);
    const _p$8 = " selected observations hidden by search.";
    _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
    const _tmp$2 = _string_builder$2.val;
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, num_notes);
    const _p$9 = " selected request notes included. Investigation summary ";
    _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, summary);
    const _p$10 = ".";
    _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
    const lines = new _M0TPB5ArrayGsE([_tmp, _tmp$2, _string_builder$3.val, "Only comparison IDs contained in the subset will be retained. Full-review JSON, collection CSV and investigation report still include the whole collection.", "Selected request IDs (collection order):"], 5);
    _M0FP36vectie18moongate_2dbrowser3dom4each(selected, (entry) => {
      _M0MPC15array5Array4pushGUssEE(lines, _M0FP36vectie18moongate_2dbrowser5usage17stringify_2einner(_M0FP36vectie18moongate_2dbrowser9dashboard3get(entry, "id"), false));
    });
    _M0FP36vectie18moongate_2dbrowser5usage7display(panel, "preview", _M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5usage14render__subsetN6recordS1383));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage20annotation__document(summary, entries) {
    return _M0FP36vectie18moongate_2dbrowser5usage14note__document(_M0FP36vectie18moongate_2dbrowser5usage10collection(), _M0FP36vectie18moongate_2dbrowser3dom6absent(summary) ? _M0FP36vectie18moongate_2dbrowser5usage8overview() : _M0FP36vectie18moongate_2dbrowser3dom4text(summary), _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(entries, _M0FP36vectie18moongate_2dbrowser5usage5notes()));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7billing(source) {
    const _bind = _M0FP36vectie18moongate_2dbrowser3dom4text(source);
    let _tmp;
    switch (_bind) {
      case "plan": {
        _tmp = "Subscription or plan";
        break;
      }
      case "metered": {
        _tmp = "Pay per use";
        break;
      }
      default: {
        _tmp = "Unknown";
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5label(_tmp);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7compact(v) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("compact", [v]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5first(data, keys, other) {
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
    return other;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage17estimate__summary(summary) {
    const total = _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["totalRequests", "requestCount", "requests", "count"], 4), 0));
    const count = _M0FP36vectie18moongate_2dbrowser9dashboard3get(summary, "estimatedRequests");
    const cost = _M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["totalCostUsd", "totalCost", "costUsd", "cost"], 4), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(cost) || total !== 0 && _M0FP36vectie18moongate_2dbrowser9dashboard4same(count, 0)) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard5label("Unavailable");
    }
    const coverage = !_M0FP36vectie18moongate_2dbrowser3dom6absent(count) && _M0FP36vectie18moongate_2dbrowser5usage6number(count) < total ? ` (${_M0FP36vectie18moongate_2dbrowser5usage6string(count)}/${_M0FP36vectie18moongate_2dbrowser5usage6string(total)})` : "";
    return `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("money", [cost]))}${coverage}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage3num(v) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("number", [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5stack(id, rows, keys) {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", "");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) === 0) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", "<div class=\"row-card\"><strong>No data yet</strong><small>Send an AI request through MoonGate to populate this panel.</small></div>");
      return undefined;
    }
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows);
    const _bind = _p < 8 ? _p : 8;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const row = _M0FP36vectie18moongate_2dbrowser9dashboard2at(rows, i);
        const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("firstString", [row, keys]));
        const items = new _M0TPB5ArrayGsE([], 0);
        if (id === "provider-usage") {
          const source = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "billingRequests"), _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "unknown", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "requestCount") }], 1)));
          _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "entries", [source]), (pair) => {
            const count = _M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 1);
            if (_M0FP36vectie18moongate_2dbrowser5usage3num(count) > 0) {
              _M0MPC15array5Array4pushGUssEE(items, `${_M0FP36vectie18moongate_2dbrowser5usage7billing(_M0FP36vectie18moongate_2dbrowser9dashboard2at(pair, 0))}: ${_M0FP36vectie18moongate_2dbrowser5usage7compact(count)}`);
              return;
            } else {
              return;
            }
          });
        }
        const charges = items.len === 0 ? "" : `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0MPC15array5Array4joinGsE(items, _M0FP36vectie18moongate_2dbrowser5usage5stackN6recordS1423))}</small>`;
        const n = _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser5usage5first(row, new _M0TPB5ArrayGsE(["requests", "requestCount", "totalRequests", "count"], 4), 0));
        const div = _M0FP36vectie18moongate_2dbrowser5usage6create("div");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(div, "className", "row-card");
        const title = id === "app-usage" && name === "openclaw" ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("Moon apps (shared)") : name;
        const noun = _M0FP36vectie18moongate_2dbrowser9dashboard4html(n === 1 ? "request" : "requests");
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "<div><strong>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(title));
        const _p$3 = "</strong><small>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5usage7compact(n));
        const _p$4 = " ";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, noun);
        const _p$5 = "</small>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, charges);
        const _p$6 = "</div>\n<strong>";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser5usage17estimate__summary(row)));
        const _p$7 = "</strong>";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(div, "innerHTML", _string_builder.val);
        _M0FP36vectie18moongate_2dbrowser5usage6append(panel, div);
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12stack__error(id, message) {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<div class=\"row-card\"><strong>Unavailable</strong><small>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser3dom4text(message)));
      const _p$2 = "</small></div>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", _string_builder.val);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage3now() {
    return _M0MPC16double6Double5floor(_M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", [])) / 1000);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6params(extra) {
    const app = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-app"), "value");
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-range"), "value");
    const _p = "604800";
    const range = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p));
    const data = _M0FP36vectie18moongate_2dbrowser5usage4copy(extra);
    const _p$2 = "";
    if (!(app === _p$2)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(data, "appType", app);
    }
    const _p$3 = "all";
    if (!(range === _p$3)) {
      const end = _M0FP36vectie18moongate_2dbrowser5usage3now();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(data, "endDate", end);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(data, "startDate", end - _M0FP36vectie18moongate_2dbrowser5usage6number(range));
    }
    return data;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6locale() {
    const api = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "MoonSuiteI18n");
    return _M0FP36vectie18moongate_2dbrowser9dashboard3has(api, "locale") ? _M0FP36vectie18moongate_2dbrowser3dom4call(api, "locale", []) : _M0FP36vectie18moongate_2dbrowser3dom6global("undefined");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12trend__label(value) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(value)) {
      return "-";
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5usage6string(value);
    const raw = _p;
    const d = _M0FP36vectie18moongate_2dbrowser5usage4date(raw);
    if (!_M0FP36vectie18moongate_2dbrowser5usage6finite(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "getTime", []))) {
      return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(raw, "slice", [0, 10]));
    }
    const _tmp = _M0FP36vectie18moongate_2dbrowser5usage6locale();
    const _p$2 = "numeric";
    const _tmp$2 = { _0: "month", _1: _p$2 };
    const _p$3 = "numeric";
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "toLocaleDateString", [_tmp, _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "day", _1: _p$3 }], 2))]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6trendsN6tokensS1456(row) {
    return _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser5usage5first(row, new _M0TPB5ArrayGsE(["totalTokens", "tokens"], 2), 0));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6trends(rows) {
    const panel = _M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-trends");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", "");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) === 0) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "textContent", _M0FP36vectie18moongate_2dbrowser9dashboard5label("No data yet"));
      return undefined;
    }
    const visible = _M0FP36vectie18moongate_2dbrowser3dom4call(rows, "slice", [-36]);
    const maximum = new _M0TPB8MutLocalGdE(1);
    _M0FP36vectie18moongate_2dbrowser3dom4each(visible, (row) => {
      maximum.val = _M0MPC16double6Double3max(maximum.val, _M0FP36vectie18moongate_2dbrowser5usage6trendsN6tokensS1456(row));
    });
    _M0FP36vectie18moongate_2dbrowser3dom4each(visible, (row) => {
      const n = _M0FP36vectie18moongate_2dbrowser5usage6trendsN6tokensS1456(row);
      let height;
      if (n > 0) {
        const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("Math");
        const _p = n / maximum.val * 118;
        const _p$2 = _M0MPC16double6Double7to__int(_M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "round", [_p])));
        height = _p$2 > 1 ? _p$2 : 1;
      } else {
        height = 0;
      }
      const value = _M0FP36vectie18moongate_2dbrowser5usage12trend__label(_M0FP36vectie18moongate_2dbrowser5usage5first(row, new _M0TPB5ArrayGsE(["date", "timestamp", "bucket"], 3), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()));
      const bar = _M0FP36vectie18moongate_2dbrowser5usage6create("div");
      const title = `${value}: ${_M0FP36vectie18moongate_2dbrowser5usage7compact(n)} ${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Tokens")}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(bar, "className", "trend-bar");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(bar, "title", title);
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(bar, "setAttribute")) {
        const _p = "aria-label";
        _M0FP36vectie18moongate_2dbrowser3dom4call(bar, "setAttribute", [_p, title]);
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<span style=\"height:";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
      const _p$2 = "px\"></span><small>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(value));
      const _p$3 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(bar, "innerHTML", _string_builder.val);
      _M0FP36vectie18moongate_2dbrowser5usage6append(panel, bar);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6update(id, value) {
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("text", [id, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6totals(summary, stats) {
    const n = _M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["totalRequests", "requests", "requestCount"], 3), _M0FP36vectie18moongate_2dbrowser5usage5first(stats, new _M0TPB5ArrayGsE(["total_requests", "totalRequests"], 2), 0));
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-total", _M0FP36vectie18moongate_2dbrowser5usage7compact(n));
    _M0FP36vectie18moongate_2dbrowser5usage6update("cost-total", _M0FP36vectie18moongate_2dbrowser5usage17estimate__summary(summary));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7metrics(summary) {
    const tokens = _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(summary, "totalInputTokens")) + _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(summary, "totalOutputTokens"));
    const n = _M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["realTotalTokens", "totalTokens"], 2), tokens);
    _M0FP36vectie18moongate_2dbrowser5usage6update("usage-filter-requests", _M0FP36vectie18moongate_2dbrowser5usage7compact(_M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["totalRequests", "requests"], 2), 0)));
    _M0FP36vectie18moongate_2dbrowser5usage6update("usage-filter-cost", _M0FP36vectie18moongate_2dbrowser5usage17estimate__summary(summary));
    _M0FP36vectie18moongate_2dbrowser5usage6update("usage-filter-tokens", _M0FP36vectie18moongate_2dbrowser5usage7compact(n));
    _M0FP36vectie18moongate_2dbrowser5usage6update("usage-filter-cache", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("percent", [_M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["cacheHitRate"], 1), 0)])));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13load__metricsN6renderS1478(_env, i, id, keys, names) {
    const probes = _env._1;
    const parameters = _env._0;
    const probe = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, i);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok")) {
      _M0FP36vectie18moongate_2dbrowser5usage12stack__error(id, _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "error"));
      return undefined;
    }
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("arrayFrom", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data"), keys]);
    if (i === 1) {
      _M0FP36vectie18moongate_2dbrowser5usage6trends(rows);
      return;
    } else {
      if (i === 4) {
        const apps = _M0FP36vectie18moongate_2dbrowser5usage3map(rows, (row) => _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), row, _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "summary")]));
        const visible = _M0FP36vectie18moongate_2dbrowser9dashboard3has(parameters, "appType") ? _M0FP36vectie18moongate_2dbrowser9dashboard6filter(apps, (row) => _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("firstString", [row, names]), _M0FP36vectie18moongate_2dbrowser9dashboard3get(parameters, "appType"))) : apps;
        _M0FP36vectie18moongate_2dbrowser5usage5stack(id, visible, names);
        return;
      } else {
        _M0FP36vectie18moongate_2dbrowser5usage5stack(id, rows, names);
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13load__metrics() {
    const generation = _M0FP36vectie18moongate_2dbrowser5usage9increment("usageLoadGeneration");
    const parameters = _M0FP36vectie18moongate_2dbrowser5usage6params(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    const jobs = _M0FP36vectie18moongate_2dbrowser9dashboard5array();
    let _bind_buf = ["usageSummary", "usageTrends", "providerStats", "modelStats", "usageByApp"];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const route = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser5usage4push(jobs, _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url(route, parameters)]));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "all", [jobs]), (probes) => {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom6global("usageLoadGeneration");
      if (generation !== _p) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: 0 }, { _0: "recentRequestCount", _1: 0 }, { _0: "stale", _1: true }], 3));
      }
      const warnings = _M0FP36vectie18moongate_2dbrowser9dashboard4some(probes, (p) => !_M0FP36vectie18moongate_2dbrowser9dashboard3has(p, "ok"));
      const result = _M0FP36vectie18moongate_2dbrowser9dashboard2at(probes, 0);
      const summary = _M0FP36vectie18moongate_2dbrowser9dashboard3has(result, "ok") ? _M0FP36vectie18moongate_2dbrowser9dashboard3get(result, "data") : _M0FP36vectie18moongate_2dbrowser3dom3obj();
      const empty = !warnings && _M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser5usage5first(summary, new _M0TPB5ArrayGsE(["totalRequests", "requests"], 2), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()), 0);
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-empty"))) {
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(_M0FP36vectie18moongate_2dbrowser9dashboard4node("usage-empty"), "hidden", !empty);
      }
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(result, "ok")) {
        _M0FP36vectie18moongate_2dbrowser5usage7metrics(summary);
      } else {
        let _bind_buf$2 = ["requests", "cost", "tokens", "cache"];
        let _bind_len$2 = 4;
        const _bind$3 = _bind_len$2;
        const _bind$4 = _bind_buf$2;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const key = _bind$4[_];
            _M0FP36vectie18moongate_2dbrowser5usage6update(`usage-filter-${key}`, "Unavailable");
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _env = { _0: parameters, _1: probes };
      _M0FP36vectie18moongate_2dbrowser5usage13load__metricsN6renderS1478(_env, 4, "app-usage", ["apps", "items", "data"], ["appType", "app", "name"]);
      _M0FP36vectie18moongate_2dbrowser5usage13load__metricsN6renderS1478(_env, 1, "usage-trends", ["data", "items", "trends"], []);
      _M0FP36vectie18moongate_2dbrowser5usage13load__metricsN6renderS1478(_env, 2, "provider-usage", ["providers", "items", "data"], ["providerName", "providerId", "name"]);
      _M0FP36vectie18moongate_2dbrowser5usage13load__metricsN6renderS1478(_env, 3, "filtered-model-usage", ["models", "items", "data"], ["model", "modelId", "name"]);
      const _p$2 = warnings ? 1 : 0;
      return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: _p$2 }], 1));
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6advice(row) {
    const refusal = _M0FP36vectie18moongate_2dbrowser5usage11first__text(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), new _M0TPB5ArrayGsE(["selectionError"], 1), _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "selectionError"));
    switch (refusal) {
      case "moongate_provider_paused": {
        return "Resume the provider or choose another in Connections.";
      }
      case "moongate_provider_selection_required": {
        return "Choose a default provider in Connections.";
      }
      case "moongate_fallback_restricted": {
        return "Review the backup queue in Connections or turn off backup to use the selected provider.";
      }
    }
    if (_M0MPC16string6String11has__suffix(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(refusal, _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "reason"))), _M0FP36vectie18moongate_2dbrowser5usage6adviceN6recordS1516)) {
      return "Check the saved estimate limits and available backups.";
    }
    const status = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode");
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(status, 429)) {
      return "Check quota and rate limits before retrying.";
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard4same(status, 401) || _M0FP36vectie18moongate_2dbrowser9dashboard4same(status, 403)) {
      return "Check the provider credentials and model access.";
    }
    let _tmp;
    const _p = "";
    if (!(refusal === _p)) {
      _tmp = true;
    } else {
      _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "stage") === "routing";
    }
    if (_tmp) {
      return "Check the selected provider and fallback queue.";
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser5usage11first__text(row, new _M0TPB5ArrayGsE(["outcome"], 1), _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), "outcome"));
    switch (_bind) {
      case "incomplete": {
        return "Check the output limit and model restrictions.";
      }
      case "missing_terminal": {
        return "Check the upstream stream and any partial output before retrying.";
      }
      default: {
        return "Check the upstream status before retrying.";
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4hide(id, hidden) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage7request(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "hidden", hidden);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5query() {
    return _M0FP36vectie18moongate_2dbrowser3dom6global("requestQuery");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14extra__filters(opened) {
    _M0FP36vectie18moongate_2dbrowser5usage4hide("extra", !opened);
    const q = _M0FP36vectie18moongate_2dbrowser5usage5query();
    const applied = _M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "appType") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "model") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "statusCode") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "relatedProviderId") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "relatedProvider") || (_M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "providerName") || _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "endDate")) - _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "startDate")) !== 604800)))));
    _M0FP36vectie18moongate_2dbrowser5usage4hide("query-summary", opened || (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(q) || !applied));
    const _tmp = _M0FP36vectie18moongate_2dbrowser5usage7request("more");
    const _p = "aria-expanded";
    const _p$2 = opened ? "true" : "false";
    _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "setAttribute", [_p, _p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14render__fields(fields) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind = fields.len;
    const _bind$2 = fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _name = _foreach_element._0;
        const _value = _foreach_element._1;
        const display = _value === "Unavailable" ? _M0FP36vectie18moongate_2dbrowser9dashboard4html(_value) : _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_value);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<div><span>";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_name));
        const _p$2 = "</span><strong>";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, display);
        const _p$3 = "</strong></div>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        const _p$4 = _string_builder.val;
        out.val = `${out.val}${_p$4}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6unsent(row) {
    const route = _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), row);
    let _tmp;
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard3has(route, "selectionError")) {
      _tmp = true;
    } else {
      let _tmp$2;
      let _tmp$3;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "providerId")) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "providerId");
        const _p$2 = "unknown";
        _tmp$3 = !(_p === _p$2);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _tmp$2 = true;
      } else {
        _tmp$2 = _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(route, "attempts")) > 0;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const message = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("localRouteErrors"), "get", [_M0FP36vectie18moongate_2dbrowser9dashboard3get(route, "selectionError")]);
    const _p = _M0FP36vectie18moongate_2dbrowser5usage11first__text(route, new _M0TPB5ArrayGsE(["selectedName", "selectedProvider"], 2), _M0FP36vectie18moongate_2dbrowser9dashboard5label("No provider selected"));
    const _tmp$2 = { _0: "name", _1: _p };
    const _p$2 = "No eligible provider";
    const _p$3 = _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(message, _p$2)));
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$3 }], 2));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6result(row) {
    const blocked = _M0FP36vectie18moongate_2dbrowser5usage6unsent(row);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(blocked)) {
      return `${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Not sent")} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5field(blocked, "reason")}`;
    }
    const outcome = _M0FP36vectie18moongate_2dbrowser5usage11first__text(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), new _M0TPB5ArrayGsE(["outcome"], 1), _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "outcome"));
    let _tmp;
    switch (outcome) {
      case "completed": {
        _tmp = "Completed";
        break;
      }
      case "tool_call": {
        _tmp = "Tool call returned";
        break;
      }
      case "incomplete": {
        _tmp = "Incomplete output";
        break;
      }
      case "upstream_error": {
        _tmp = "Upstream failed";
        break;
      }
      case "cancelled": {
        _tmp = "Cancelled by client";
        break;
      }
      case "missing_terminal": {
        _tmp = "Stream ended early";
        break;
      }
      default: {
        _tmp = _M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode")) >= 400 || _M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "errorMessage") ? "Failed" : "Outcome unknown";
      }
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard5label(_tmp);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8scenario(row) {
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "workload");
    let task;
    switch (_bind) {
      case "chat": {
        task = "Chat";
        break;
      }
      case "tools": {
        task = "With tools";
        break;
      }
      case "tool_result": {
        task = "Tool result sent";
        break;
      }
      default: {
        task = "Unknown";
      }
    }
    return `${_M0FP36vectie18moongate_2dbrowser9dashboard5label(task)} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "streaming") ? "Streaming" : "Non-streaming")}`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, key, value) {
    _M0MPC15array5Array4pushGUssEE(fields, { _0: key, _1: _M0FP36vectie18moongate_2dbrowser5usage14request__value(value) });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN6effortS1548(t, key) {
    return _M0FP36vectie18moongate_2dbrowser5usage11first__text(t, new _M0TPB5ArrayGsE([key], 1), _M0FP36vectie18moongate_2dbrowser9dashboard5label("Not specified"));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN2msS1549(t) {
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(t) ? "Unavailable" : `${_M0FP36vectie18moongate_2dbrowser5usage6string(t)} ms`;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage13route__fields(row) {
    const t = _M0FP36vectie18moongate_2dbrowser5usage5trace(row);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(t)) {
      return new _M0TPB5ArrayGUssEE([], 0);
    }
    const fields = new _M0TPB5ArrayGUssEE([{ _0: "Model outcome", _1: _M0FP36vectie18moongate_2dbrowser5usage6result(row) }], 1);
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "errorMessage") || (_M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode")) >= 400 || _M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "selectionError"))) {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5field(t, "outcome");
      const _p$2 = "cancelled";
      _tmp = !(_p === _p$2);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = _M0FP36vectie18moongate_2dbrowser5usage5stage(row);
      let name;
      switch (_bind) {
        case "routing": {
          name = "Routing";
          break;
        }
        case "stream": {
          name = "Stream";
          break;
        }
        case "response": {
          name = "Response";
          break;
        }
        case "upstream": {
          name = "Upstream";
          break;
        }
        default: {
          name = "";
        }
      }
      const _p = "";
      if (!(name === _p)) {
        _M0MPC15array5Array4pushGUssEE(fields, { _0: "Stage", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5label(name) });
      }
      _M0MPC15array5Array4pushGUssEE(fields, { _0: "Next step", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser5usage6advice(row)) });
    }
    _M0MPC15array5Array4pushGUssEE(fields, { _0: "Scenario", _1: _M0FP36vectie18moongate_2dbrowser5usage8scenario(_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workload", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "workload") }, { _0: "streaming", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "isStreaming") }], 2))) });
    _M0MPC15array5Array4pushGUssEE(fields, { _0: "Billing source", _1: _M0FP36vectie18moongate_2dbrowser5usage7billing(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "billing")) });
    const _bind = _M0FP36vectie18moongate_2dbrowser9dashboard5field(t, "access");
    let _tmp$2;
    switch (_bind) {
      case "api": {
        _tmp$2 = "API";
        break;
      }
      case "oauth": {
        _tmp$2 = "OAuth";
        break;
      }
      case "acp": {
        _tmp$2 = "ACP";
        break;
      }
      default: {
        _tmp$2 = "Unavailable";
      }
    }
    _M0MPC15array5Array4pushGUssEE(fields, { _0: "Access", _1: _tmp$2 });
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "reason")) {
      const reasons = new _M0TPB5ArrayGsE([], 0);
      let _bind_buf = ["initialReason", "reason"];
      let _bind_len = 2;
      const _bind$2 = _bind_len;
      const _bind$3 = _bind_buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const key = _bind$3[_];
          if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, key)) {
            const _bind$4 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(t, key);
            let _tmp$4;
            switch (_bind$4) {
              case "selected": {
                _tmp$4 = "Selected provider";
                break;
              }
              case "policy": {
                _tmp$4 = "Routing policy active";
                break;
              }
              case "queue": {
                _tmp$4 = "Fallback queue active";
                break;
              }
              case "failover": {
                _tmp$4 = "Switched provider";
                break;
              }
              default: {
                _tmp$4 = "Unknown";
              }
            }
            _M0MPC15array5Array4pushGUssEE(reasons, _M0FP36vectie18moongate_2dbrowser9dashboard5label(_tmp$4));
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGUssEE(fields, { _0: "Routing", _1: _M0MPC15array5Array4joinGsE(reasons, _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN6recordS1550) });
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "selectionError")) {
      _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Selection error", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectionError"));
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "blockedFallback")) {
      _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Blocked billing change", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "blockedFallback"));
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "selectedProvider") && !_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectedProvider"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providerId"))) {
      _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Selected provider", _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectedName"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "selectedProvider")));
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage8attempts(row), (a) => {
      let charge;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(a, "billing")) {
        const _p = _M0FP36vectie18moongate_2dbrowser5usage7billing(_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "billing"));
        charge = _p;
      } else {
        charge = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      const _p = _M0FP36vectie18moongate_2dbrowser5usage4join(new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "providerName"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "providerId")), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "access"), charge, _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "model"), _M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "status")], 5), " · ");
      _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Previous attempt", _p);
    });
    _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Default model", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "defaultModel"));
    let _tmp$3;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "explicitModel")) {
      _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "requestModel");
    } else {
      const _p = _M0FP36vectie18moongate_2dbrowser9dashboard5label("Default");
      _tmp$3 = _p;
    }
    _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Requested model", _tmp$3);
    _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Forwarded model", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "sentModel"));
    _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Reported model", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "reportedModel"));
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "format")) {
      _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN3addS1547(fields, "Protocol", _M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "format"));
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "requestedEffort") || _M0FP36vectie18moongate_2dbrowser9dashboard3has(t, "sentEffort")) {
      const a = _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN6effortS1548(t, "requestedEffort");
      const b = _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN6effortS1548(t, "sentEffort");
      if (a === b) {
        _M0MPC15array5Array4pushGUssEE(fields, { _0: "Reasoning effort", _1: a });
      } else {
        _M0MPC15array5Array4pushGUssEE(fields, { _0: "Routing override", _1: `${a} → ${b}` });
      }
    }
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "isStreaming")) {
      _M0MPC15array5Array4pushGUssEE(fields, { _0: "First event", _1: _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN2msS1549(_M0FP36vectie18moongate_2dbrowser9dashboard3get(t, "firstEventMs")) });
      _M0MPC15array5Array4pushGUssEE(fields, { _0: "First output", _1: _M0FP36vectie18moongate_2dbrowser5usage13route__fieldsN2msS1549(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "firstTokenMs")) });
    }
    return fields;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14detail__markup(detail, message) {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(detail)) {
      return _M0FP36vectie18moongate_2dbrowser5usage14render__fields(new _M0TPB5ArrayGUssEE([{ _0: "Status", _1: message }], 1));
    }
    const fields = _M0FP36vectie18moongate_2dbrowser5usage13basic__fields(detail);
    const route = _M0FP36vectie18moongate_2dbrowser5usage5trace(detail);
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(route)) {
      return _M0FP36vectie18moongate_2dbrowser5usage14render__fields(fields);
    }
    const refused = _M0FP36vectie18moongate_2dbrowser5usage6unsent(detail);
    const primary = new _M0TPB5ArrayGUssEE([], 0);
    const metadata = new _M0TPB5ArrayGUssEE([], 0);
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(refused)) {
      _M0MPC15array5Array4pushGUssEE(primary, { _0: "Selected provider", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5field(refused, "name") });
      _M0MPC15array5Array4pushGUssEE(primary, { _0: "Status", _1: _M0FP36vectie18moongate_2dbrowser5usage6result(detail) });
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(route, "blockedFallback")) {
        _M0MPC15array5Array4pushGUssEE(primary, { _0: "Blocked fallback", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5field(route, "blockedFallback") });
      }
      _M0MPC15array5Array4pushGUssEE(primary, { _0: "Next step", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser5usage6advice(detail)) });
      _M0MPC15array5Array4pushGUssEE(primary, { _0: "Requested model", _1: _M0FP36vectie18moongate_2dbrowser5usage11first__text(detail, new _M0TPB5ArrayGsE(["requestModel", "model"], 2), "") });
      const _bind = fields.len;
      const _bind$2 = fields.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const entry = _bind$2[_];
          if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["Request ID", "App", "HTTP status", "Created UTC"], 4), entry._0)) {
            _M0MPC15array5Array4pushGUssEE(metadata, entry);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _bind = _M0FP36vectie18moongate_2dbrowser5usage13route__fields(detail);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const entry = _bind$3[_];
          _M0MPC15array5Array4pushGUssEE(primary, entry);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = fields.len;
      const _bind$5 = fields.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const entry = _bind$5[_];
          _L: {
            _L$2: {
              const _bind$6 = entry._0;
              switch (_bind$6) {
                case "Provider": {
                  break _L$2;
                }
                case "HTTP status": {
                  break _L$2;
                }
                case "Duration ms": {
                  break _L$2;
                }
                case "Estimated cost USD": {
                  break _L$2;
                }
                case "Model": {
                  break;
                }
                case "Request model": {
                  break;
                }
                case "First token ms": {
                  break;
                }
                case "Latency ms": {
                  break;
                }
                case "Streaming": {
                  break;
                }
                default: {
                  _M0MPC15array5Array4pushGUssEE(metadata, entry);
                }
              }
              break _L;
            }
            _M0MPC15array5Array4pushGUssEE(primary, entry);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5usage14render__fields(primary));
    const _p = "<details><summary>";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Request metadata"));
    const _p$2 = "</summary><div class=\"detail-grid\">";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5usage14render__fields(metadata));
    const _p$3 = "</div></details>";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return _string_builder.val;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14render__detail(detail, message) {
    const title = _M0FP36vectie18moongate_2dbrowser3dom6absent(message) ? "No request selected" : _M0FP36vectie18moongate_2dbrowser3dom4text(message);
    _M0FP36vectie18moongate_2dbrowser5usage4hide("detail-panel", !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(detail) && title === "No request selected");
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("requestSelectedId");
    const _p = "No selection";
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-detail-id", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p)));
    const target = _M0FP36vectie18moongate_2dbrowser5usage7request("detail");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(target, "innerHTML", _M0FP36vectie18moongate_2dbrowser5usage14detail__markup(detail, title));
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage16clear__selection() {
    _M0FP36vectie18moongate_2dbrowser5usage9increment("requestDetailGeneration");
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSelectedId", _p);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSelectedDetail", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestDetailObservedAt", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestDetailLoading", false);
    _M0FP36vectie18moongate_2dbrowser5usage14render__detail(_M0FP36vectie18moongate_2dbrowser9dashboard3nil(), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4page() {
    const _p = _M0FP36vectie18moongate_2dbrowser3dom6global("requestPage");
    return _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606(id, disabled) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage7request(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(el, "disabled", disabled);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage8controls() {
    _M0FP36vectie18moongate_2dbrowser5usage18render__collection();
    const snap = _M0FP36vectie18moongate_2dbrowser5usage8snapshot();
    const single = _M0FP36vectie18moongate_2dbrowser5usage4page() === 0 && (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(snap) || _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "total")) <= 12);
    let _bind_buf = ["prev", "next"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser5usage4hide(id, single);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser5usage4hide("retry", _M0FP36vectie18moongate_2dbrowser9dashboard5truth(snap) && single);
    _M0FP36vectie18moongate_2dbrowser5usage4hide("page-summary", _M0FP36vectie18moongate_2dbrowser9dashboard5truth(snap) && (single && !_M0FP36vectie18moongate_2dbrowser9dashboard3has(snap, "total")));
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("prev", _M0FP36vectie18moongate_2dbrowser5usage7loading() || _M0FP36vectie18moongate_2dbrowser5usage4page() === 0);
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("next", _M0FP36vectie18moongate_2dbrowser5usage7loading() || (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(snap) || (_M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "page")) + 1) * 12 >= _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "total"))));
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("retry", _M0FP36vectie18moongate_2dbrowser5usage7loading());
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("latest", _M0FP36vectie18moongate_2dbrowser5usage7loading());
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("export-page", _M0FP36vectie18moongate_2dbrowser5usage7loading() || _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "rows")) === 0);
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("export-detail", _M0FP36vectie18moongate_2dbrowser5usage4busy() || !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8selected()));
    _M0FP36vectie18moongate_2dbrowser5usage8controlsN7disableS1606("detail-retry", _M0FP36vectie18moongate_2dbrowser5usage4busy() || !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser3dom6global("requestSelectedId")));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11local__time(seconds) {
    const _p = _M0FP36vectie18moongate_2dbrowser5usage6number(seconds) * 1000;
    const d = _M0FP36vectie18moongate_2dbrowser5usage4date(_p);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(seconds) || !_M0FP36vectie18moongate_2dbrowser5usage6finite(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "getTime", [])) ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("Unavailable") : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(d, "toLocaleString", [_M0FP36vectie18moongate_2dbrowser5usage6locale()]));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14query__summary(q) {
    const mode = _M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "relatedProviderId") ? "Exact provider ID" : _M0FP36vectie18moongate_2dbrowser9dashboard3has(q, "providerName") ? "Sent to" : "Related requests";
    const scope = _M0FP36vectie18moongate_2dbrowser9dashboard5field(q, "appType") === "openclaw" ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("Moon apps (shared)") : _M0FP36vectie18moongate_2dbrowser9dashboard5field(q, "appType");
    const interval = _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "startDate")) ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("All retained history") : `${_M0FP36vectie18moongate_2dbrowser5usage11local__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "startDate"))} – ${_M0FP36vectie18moongate_2dbrowser5usage11local__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(q, "endDate"))}`;
    const terms = new _M0TPB5ArrayGsE([], 0);
    let _bind_buf = [{ _0: "App", _1: scope }, { _0: mode, _1: _M0FP36vectie18moongate_2dbrowser5usage11first__text(q, new _M0TPB5ArrayGsE(["relatedProviderId", "providerName", "relatedProvider"], 3), "") }, { _0: "Model contains", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5field(q, "model") }, { _0: "HTTP status", _1: _M0FP36vectie18moongate_2dbrowser9dashboard5field(q, "statusCode") }, { _0: "Time range", _1: interval }];
    let _bind_len = 5;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _name = _foreach_element._0;
        const _value = _foreach_element._1;
        const _p = "";
        if (!(_value === _p)) {
          _M0MPC15array5Array4pushGUssEE(terms, `${_M0FP36vectie18moongate_2dbrowser9dashboard5label(_name)}: ${_value}`);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0MPC15array5Array4joinGsE(terms, _M0FP36vectie18moongate_2dbrowser5usage14query__summaryN6recordS1621);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage5input(id) {
    return _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5usage7request(id), "value");
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11read__query() {
    const status = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser5usage5input("status"), undefined);
    let _tmp;
    if (!((status.end - status.start | 0) === 0)) {
      let _tmp$2;
      if ((status.end - status.start | 0) !== 3) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        const _p = _M0MPC16string10StringView4iter(status);
        let _tmp$4;
        while (true) {
          const _p$2 = _M0MPB4Iter4nextGcE(_p);
          if (_p$2 === -1) {
            _tmp$4 = true;
            break;
          } else {
            const _p$3 = _p$2;
            const _p$4 = _p$3;
            if (_p$4 >= 48 && _p$4 <= 57) {
            } else {
              _tmp$4 = false;
              break;
            }
            continue;
          }
        }
        if (!_tmp$4) {
          _tmp$3 = true;
        } else {
          let _tmp$5;
          if (0 >= (status.end - status.start | 0)) {
            $panic();
          }
          if (status.str.charCodeAt(status.start) < 49) {
            _tmp$5 = true;
          } else {
            if (0 >= (status.end - status.start | 0)) {
              $panic();
            }
            _tmp$5 = status.str.charCodeAt(status.start) > 53;
          }
          _tmp$3 = _tmp$5;
        }
        _tmp$2 = _tmp$3;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      $panic("Enter an HTTP status from 100 to 599, or leave it blank.");
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5usage5input("range");
    const _p$2 = "604800";
    const range = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p, _p$2));
    if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["86400", "604800", "2592000", "all"], 4), range)) {
      $panic("Choose a time range.");
    }
    const end = _M0FP36vectie18moongate_2dbrowser5usage3now();
    const _bind = _M0FP36vectie18moongate_2dbrowser5usage5input("match");
    let provider;
    switch (_bind) {
      case "id": {
        provider = "relatedProviderId";
        break;
      }
      case "actual": {
        provider = "providerName";
        break;
      }
      default: {
        provider = "relatedProvider";
      }
    }
    const _p$3 = _M0FP36vectie18moongate_2dbrowser5usage5input("app");
    const _tmp$2 = { _0: "appType", _1: _p$3 };
    const _p$4 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser5usage5input("provider"), undefined));
    const _tmp$3 = { _0: provider, _1: _p$4 };
    const _p$5 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser5usage5input("model"), undefined));
    const _tmp$4 = { _0: "model", _1: _p$5 };
    const _p$6 = _M0MPC16string10StringView9to__owned(status);
    const q = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "statusCode", _1: _p$6 }], 4));
    const _p$7 = "all";
    if (!(range === _p$7)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(q, "startDate", end - _M0FP36vectie18moongate_2dbrowser5usage6number(range));
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGdE(q, "endDate", end);
    return q;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage4hint(row, visible, term) {
    const needle = _M0FP36vectie18moongate_2dbrowser5usage5lower(_M0FP36vectie18moongate_2dbrowser3dom4text(term));
    if (needle === "" || _M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5usage5lower(visible), new _M0TPC16string10StringView(needle, 0, needle.length))) {
      return "";
    }
    let _bind_buf = [{ _0: "Requested model", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "requestModel") }, { _0: "Reported model", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), "reportedModel") }, { _0: "Model", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "model") }];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _title = _foreach_element._0;
        const _name = _foreach_element._1;
        if (_M0MPC16string6String8contains(_M0FP36vectie18moongate_2dbrowser5usage5lower(_M0FP36vectie18moongate_2dbrowser3dom4text(_name)), new _M0TPC16string10StringView(needle, 0, needle.length))) {
          return `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard4html(_title)}: ${_M0FP36vectie18moongate_2dbrowser9dashboard7content(_name)}</small>`;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return "";
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11render__log(row) {
    const div = _M0FP36vectie18moongate_2dbrowser5usage6create("div");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(div, "className", "log-item");
    const refused = _M0FP36vectie18moongate_2dbrowser5usage6unsent(row);
    const model = _M0FP36vectie18moongate_2dbrowser5usage11first__text(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), new _M0TPB5ArrayGsE(["sentModel"], 1), _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "model")));
    const earlier = new _M0TPB5ArrayGsE([], 0);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser5usage8attempts(row), (a) => {
      let status;
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(a, "status")) {
        const _p = `HTTP ${_M0FP36vectie18moongate_2dbrowser5usage6string(_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "status"))}`;
        status = _p;
      } else {
        status = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      _M0MPC15array5Array4pushGUssEE(earlier, _M0FP36vectie18moongate_2dbrowser5usage4join(new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([_M0FP36vectie18moongate_2dbrowser9dashboard3get(a, "providerId"), status], 2), " "));
    });
    const outcome = _M0FP36vectie18moongate_2dbrowser9dashboard5field(_M0FP36vectie18moongate_2dbrowser5usage5trace(row), "outcome");
    let failed;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(refused)) {
      failed = true;
    } else {
      let _tmp;
      if (_M0FP36vectie18moongate_2dbrowser5usage6number(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode")) >= 400) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["missing_terminal", "incomplete", "upstream_error"], 3), outcome)) {
          _tmp$2 = true;
        } else {
          let _tmp$3;
          if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(row, "errorMessage")) {
            let _tmp$4;
            const _p = "cancelled";
            if (!(outcome === _p)) {
              const _p$2 = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "errorMessage");
              const _p$3 = "cancelled";
              _tmp$4 = !(_p$2 === _p$3);
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        }
        _tmp = _tmp$2;
      }
      failed = _tmp;
    }
    const app = _M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "appType") === "openclaw" ? _M0FP36vectie18moongate_2dbrowser9dashboard5label("Moon apps (shared)") : _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "appType"));
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3get(refused, "name");
    const _p = _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "providerName"));
    const provider = _M0FP36vectie18moongate_2dbrowser9dashboard7content(_M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_tmp, _p));
    let prior;
    if (earlier.len === 0) {
      prior = "";
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "<small class=\"route-issue\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Previous attempts"));
      const _p$3 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      const _p$4 = _M0MPC15array5Array4joinGsE(earlier, _M0FP36vectie18moongate_2dbrowser5usage11render__logN6recordS1657);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(_p$4));
      const _p$5 = "</small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      prior = _string_builder.val;
    }
    let issue;
    if (failed) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "<small class=\"route-issue\">";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(_M0FP36vectie18moongate_2dbrowser5usage6advice(row)));
      const _p$3 = " <button class=\"text-action\" data-review-scope=\"";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "appType")));
      const _p$4 = "\">";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Review connection"));
      const _p$5 = "</button></small>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      issue = _string_builder.val;
    } else {
      issue = "";
    }
    const state = _M0MPC15array5Array4joinGsE(new _M0TPB5ArrayGsE([_M0FP36vectie18moongate_2dbrowser5usage11local__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "createdAt")), app, `HTTP ${_M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser9dashboard3get(row, "statusCode"))}`, _M0FP36vectie18moongate_2dbrowser5usage6result(row)], 4), _M0FP36vectie18moongate_2dbrowser5usage11render__logN6recordS1658);
    let cost;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(refused)) {
      cost = "";
    } else {
      const duration = _M0FP36vectie18moongate_2dbrowser5usage14request__value(_M0FP36vectie18moongate_2dbrowser5usage5first(row, new _M0TPB5ArrayGsE(["durationMs", "latencyMs"], 2), _M0FP36vectie18moongate_2dbrowser9dashboard3nil()));
      cost = `<small>${_M0FP36vectie18moongate_2dbrowser9dashboard3esc(`${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Estimated cost USD")}: ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(_M0FP36vectie18moongate_2dbrowser5usage8estimate(row))} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5label("Duration ms")}: ${_M0FP36vectie18moongate_2dbrowser9dashboard5label(duration)}`)}</small>`;
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "<strong>";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, provider);
    const _p$3 = " · ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard7content(model));
    const _p$4 = "</strong>\n";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5usage4hint(row, model, _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage5query(), "model")));
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, prior);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, issue);
    const _p$5 = "\n<small>";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(state));
    const _p$6 = "</small>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, cost);
    const _p$7 = "\n<button type=\"button\" data-request-id=\"";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard3esc(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "requestId")));
    const _p$8 = "\">";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("Details"));
    const _p$9 = "</button>";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(div, "innerHTML", _string_builder.val);
    return div;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12render__logs(data) {
    const panel = _M0FP36vectie18moongate_2dbrowser5usage7request("log");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(panel)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", "");
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "data");
    const n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows);
    if (n === 0) {
      const message = _M0FP36vectie18moongate_2dbrowser9dashboard3has(data, "page") ? "Change filters, go back a page, or apply again to refresh the time interval." : "Send a message from your app or change the filters.";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<div class=\"log-item\"><strong>";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html("No retained requests on this page"));
      const _p$2 = "</strong><small>";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser9dashboard4html(message));
      const _p$3 = "</small></div>";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(panel, "innerHTML", _string_builder.val);
    }
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      _M0FP36vectie18moongate_2dbrowser5usage6append(panel, _M0FP36vectie18moongate_2dbrowser5usage11render__log(row));
    });
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "page");
    const current = _p;
    const start = n === 0 ? 0 : (Math.imul(current, 12) | 0) + 1 | 0;
    const end = n === 0 ? 0 : (Math.imul(current, 12) | 0) + n | 0;
    const total = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "total");
    const api = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "MoonSuiteI18n");
    const _tmp = { _0: "start", _1: start };
    const _tmp$2 = { _0: "end", _1: end };
    const _tmp$3 = { _0: "total", _1: total };
    const _p$2 = current + 1 | 0;
    const params = _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "page", _1: _p$2 }], 4));
    let translated;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(api, "message")) {
      const _p$3 = "requests.page";
      translated = _M0FP36vectie18moongate_2dbrowser3dom4call(api, "message", [_p$3, params]);
    } else {
      translated = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    let title;
    if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(translated)) {
      title = _M0FP36vectie18moongate_2dbrowser3dom4text(translated);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "Showing ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, start);
      const _p$4 = "–";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, end);
      const _p$5 = " of ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser5usage6string(total));
      const _p$6 = " retained requests · Page ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, current + 1 | 0);
      title = _string_builder.val;
    }
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-page-summary", `${title} · ${_M0FP36vectie18moongate_2dbrowser9dashboard5label("As of")} ${_M0FP36vectie18moongate_2dbrowser5usage11local__time(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage5query(), "endDate"))}`);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage10reset__log() {
    const log = _M0FP36vectie18moongate_2dbrowser5usage7request("log");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(log)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(log, "innerHTML", "");
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage7summary(warning, n) {
    const _p = warning ? 1 : 0;
    return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: _p }, { _0: "recentRequestCount", _1: n }], 2));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage11valid__page(data, index) {
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "data");
    const total = _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "total");
    return _M0FP36vectie18moongate_2dbrowser5usage4list(rows) && (_M0FP36vectie18moongate_2dbrowser5usage5whole(total) && (_M0FP36vectie18moongate_2dbrowser5usage6number(total) >= 0 && (_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "page"), index) && (_M0FP36vectie18moongate_2dbrowser9dashboard4same(_M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "pageSize"), 12) && (_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) <= 12 && ((_M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) === 0 || ((Math.imul(index, 12) | 0) + _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) | 0) + 0 <= _M0FP36vectie18moongate_2dbrowser5usage6number(total)) && !_M0FP36vectie18moongate_2dbrowser9dashboard4some(rows, (row) => {
      const _p = _M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser9dashboard5field(row, "requestId"), undefined);
      return (_p.end - _p.start | 0) === 0;
    })))))));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14load__requests() {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage5query())) {
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestQuery", _M0FP36vectie18moongate_2dbrowser5usage11read__query());
    }
    const generation = _M0FP36vectie18moongate_2dbrowser5usage9increment("requestLoadGeneration");
    const q = _M0FP36vectie18moongate_2dbrowser5usage4copy(_M0FP36vectie18moongate_2dbrowser5usage5query());
    const index = _M0FP36vectie18moongate_2dbrowser5usage4page();
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestListLoading", true);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestPageSnapshot", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser5usage16clear__selection();
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-query-summary", _M0FP36vectie18moongate_2dbrowser5usage14query__summary(q));
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-page-summary", "Loading retained requests…");
    _M0FP36vectie18moongate_2dbrowser5usage10reset__log();
    _M0FP36vectie18moongate_2dbrowser5usage6update("request-feedback", "Loading…");
    _M0FP36vectie18moongate_2dbrowser5usage4hide("feedback", false);
    _M0FP36vectie18moongate_2dbrowser5usage8controls();
    const payload = _M0FP36vectie18moongate_2dbrowser5usage4copy(q);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(payload, "page", index);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(payload, "pageSize", 12);
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [_M0FP36vectie18moongate_2dbrowser9dashboard3url("usageLogs", payload)]), (probe) => {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom6global("requestLoadGeneration");
      if (generation !== _p) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "warningCount", _1: 0 }, { _0: "stale", _1: true }], 2));
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestListLoading", false);
      const data = _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data");
      const valid = _M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok") && _M0FP36vectie18moongate_2dbrowser5usage11valid__page(data, index);
      let n;
      if (valid) {
        const rows = _M0FP36vectie18moongate_2dbrowser5usage3map(_M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "data"), _M0FP36vectie18moongate_2dbrowser5usage4copy);
        _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestPageSnapshot", _M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "query", _1: q }, { _0: "page", _1: index }, { _0: "total", _1: _M0FP36vectie18moongate_2dbrowser9dashboard3get(data, "total") }, { _0: "rows", _1: rows }], 4)));
        _M0FP36vectie18moongate_2dbrowser5usage12render__logs(data);
        _M0FP36vectie18moongate_2dbrowser5usage6update("request-feedback", "");
        _M0FP36vectie18moongate_2dbrowser5usage4hide("feedback", true);
        n = _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows);
      } else {
        _M0FP36vectie18moongate_2dbrowser5usage6update("request-page-summary", "Retained requests unavailable");
        _M0FP36vectie18moongate_2dbrowser5usage6update("request-feedback", "Could not load this page. Retry the page or change filters.");
        _M0FP36vectie18moongate_2dbrowser5usage10reset__log();
        n = 0;
      }
      _M0FP36vectie18moongate_2dbrowser5usage8controls();
      _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("mergeReadinessState", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recentRequestCount", _1: n }], 1))]);
      return _M0FP36vectie18moongate_2dbrowser5usage7summary(!valid, n);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser5usage3put(id, value) {
    const el = _M0FP36vectie18moongate_2dbrowser5usage7request(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(el, "value", value);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14apply__filters(reset) {
    if (reset) {
      let _bind_buf = ["app", "provider", "model", "status"];
      let _bind_len = 4;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          _M0FP36vectie18moongate_2dbrowser5usage3put(key, "");
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie18moongate_2dbrowser5usage3put("range", "604800");
      _M0FP36vectie18moongate_2dbrowser5usage3put("match", "related");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(_M0FP36vectie18moongate_2dbrowser5usage7request("more"), "setAttribute")) {
        _M0FP36vectie18moongate_2dbrowser5usage14extra__filters(false);
      }
    }
    let data;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser5usage11read__query, undefined);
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
      const _Error_ = _try_err;
      const _error = _Error_._0;
      _M0FP36vectie18moongate_2dbrowser5usage6update("request-feedback", _M0FP36vectie18moongate_2dbrowser9dashboard5field(_error, "message"));
      _M0FP36vectie18moongate_2dbrowser5usage4hide("feedback", false);
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestQuery", data);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestPage", 0);
    return _M0FP36vectie18moongate_2dbrowser5usage14load__requests();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage12change__page(delta) {
    if (_M0FP36vectie18moongate_2dbrowser5usage7loading() || (delta !== 1 && delta !== -1 || delta === -1 && _M0FP36vectie18moongate_2dbrowser5usage4page() === 0)) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    if (delta === 1 && (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8snapshot()) || (Math.imul(_M0FP36vectie18moongate_2dbrowser5usage4page() + 1 | 0, 12) | 0) + 0 >= _M0FP36vectie18moongate_2dbrowser5usage3num(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "total")))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const _p = _M0FP36vectie18moongate_2dbrowser5usage4page() + delta | 0;
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestPage", _p);
    return _M0FP36vectie18moongate_2dbrowser5usage14load__requests();
  }
  function _M0FP36vectie18moongate_2dbrowser5usage16ensure__requests() {
    if (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage5query())) {
      return _M0FP36vectie18moongate_2dbrowser5usage14load__requests();
    }
    return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser5usage7summary(!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8snapshot()) && !_M0FP36vectie18moongate_2dbrowser5usage7loading(), _M0FP36vectie18moongate_2dbrowser9dashboard4size(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "rows"))));
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9page__csv() {
    const snap = _M0FP36vectie18moongate_2dbrowser5usage8snapshot();
    const rows = _M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "rows");
    if (_M0FP36vectie18moongate_2dbrowser5usage7loading() || _M0FP36vectie18moongate_2dbrowser9dashboard4size(rows) === 0) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "page");
    const context = new _M0TPB5ArrayGsE(["Displayed page only", _M0MPC13int3Int18to__string_2einner(_p + 1 | 0, 10), _M0FP36vectie18moongate_2dbrowser5usage6string(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "total")), _M0FP36vectie18moongate_2dbrowser5usage11description(_M0FP36vectie18moongate_2dbrowser9dashboard3get(snap, "query"))], 4);
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _tmp = new _M0TPB5ArrayGsE(["Export scope", "Page", "Matching retained requests", "Applied query"], 4);
    const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage4safe(_M0FP36vectie18moongate_2dbrowser9dashboard2at(rows, 0));
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$2.len);
    const _p$4 = _p$2.len;
    const _p$5 = _p$2.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$6 = _tmp$2;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = _p$7._0;
        _p$3.buf[_p$6] = _p$8;
        _tmp$2 = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const headers = _M0IPC15array5ArrayPB3Add3addGUssEE(_tmp, _p$3);
    const _p$6 = _M0FP36vectie18moongate_2dbrowser5usage9csv__line(headers);
    out.val = `${out.val}${_p$6}`;
    _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
      const _p$7 = _M0FP36vectie18moongate_2dbrowser5usage4safe(row);
      const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$7.len);
      const _p$9 = _p$7.len;
      const _p$10 = _p$7.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$11 = _tmp$3;
        if (_p$11 < _p$9) {
          const _p$12 = _p$10[_p$11];
          const _p$13 = _p$12._1;
          _p$8.buf[_p$11] = _p$13;
          _tmp$3 = _p$11 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$11 = _M0FP36vectie18moongate_2dbrowser5usage9csv__line(_M0IPC15array5ArrayPB3Add3addGUssEE(context, _p$8));
      out.val = `${out.val}${_p$11}`;
    });
    const _p$7 = out.val;
    return _p$7;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage6report() {
    if (_M0FP36vectie18moongate_2dbrowser5usage4busy() || (!_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8selected()) || !_M0FP36vectie18moongate_2dbrowser9dashboard5truth(_M0FP36vectie18moongate_2dbrowser5usage8snapshot()))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    }
    const lines = new _M0TPB5ArrayGsE(["MoonGate selected retained request", "Estimated usage cost, not a billing statement.", "Zero cost/latency can mean unavailable in the source. Prompts, credentials and raw errors are excluded.", _M0FP36vectie18moongate_2dbrowser5usage11description(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "query")), ""], 5);
    const _bind = _M0FP36vectie18moongate_2dbrowser5usage4safe(_M0FP36vectie18moongate_2dbrowser5usage8selected());
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const _foreach_element = _bind$3[_];
        const _name = _foreach_element._0;
        const _value = _foreach_element._1;
        _M0MPC15array5Array4pushGUssEE(lines, `${_name}: ${_value}`);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p = `${_M0MPC15array5Array4joinGsE(lines, _M0FP36vectie18moongate_2dbrowser5usage6reportN6recordS1736)}\n`;
    return _p;
  }
  function _M0FP36vectie18moongate_2dbrowser5usage15export__request(kind) {
    if (kind === "page") {
      const contents = _M0FP36vectie18moongate_2dbrowser5usage9page__csv();
      if (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(contents)) {
        const _p = _M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "page");
        _M0FP36vectie18moongate_2dbrowser5usage8download(contents, "text/csv", `moongate-retained-page-${_M0MPC13int3Int18to__string_2einner(_p + 1 | 0, 10)}.csv`);
        return;
      } else {
        return;
      }
    } else {
      _M0FP36vectie18moongate_2dbrowser5usage8download(_M0FP36vectie18moongate_2dbrowser5usage6report(), "text/plain", "moongate-selected-request.txt");
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage9init__app() {
    const el = _M0FP36vectie18moongate_2dbrowser5usage7request("app");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(el)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(el, "innerHTML", _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("scopeOptions", [_M0FP36vectie18moongate_2dbrowser9dashboard6record(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "all", _1: true }], 1))]));
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14open__provider(scope, id) {
    _M0FP36vectie18moongate_2dbrowser5usage14extra__filters(true);
    _M0FP36vectie18moongate_2dbrowser5usage3put("app", scope);
    _M0FP36vectie18moongate_2dbrowser5usage3put("match", "id");
    _M0FP36vectie18moongate_2dbrowser5usage3put("provider", id);
    _M0FP36vectie18moongate_2dbrowser5usage3put("range", "all");
    _M0FP36vectie18moongate_2dbrowser5usage3put("model", "");
    _M0FP36vectie18moongate_2dbrowser5usage3put("status", "");
    _M0FP36vectie18moongate_2dbrowser9dashboard5watch(_M0FP36vectie18moongate_2dbrowser5usage14apply__filters(false));
    const _p = "requests";
    _M0FP36vectie18moongate_2dbrowser9dashboard6invoke("navigateToPage", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser5usage14select__detail(id) {
    if (_M0FP36vectie18moongate_2dbrowser5usage7loading() || (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser5usage8snapshot()) || !_M0FP36vectie18moongate_2dbrowser9dashboard4some(_M0FP36vectie18moongate_2dbrowser9dashboard3get(_M0FP36vectie18moongate_2dbrowser5usage8snapshot(), "rows"), (r) => _M0FP36vectie18moongate_2dbrowser9dashboard5field(r, "requestId") === id))) {
      return _M0FP36vectie18moongate_2dbrowser9dashboard7resolve(_M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    }
    const _p = _M0FP36vectie18moongate_2dbrowser3dom6global("requestLoadGeneration");
    const order = _p;
    const generation = _M0FP36vectie18moongate_2dbrowser5usage9increment("requestDetailGeneration");
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSelectedId", id);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSelectedDetail", _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestDetailLoading", true);
    const _tmp = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    const _p$2 = "Loading selected request…";
    _M0FP36vectie18moongate_2dbrowser5usage14render__detail(_tmp, _p$2);
    _M0FP36vectie18moongate_2dbrowser5usage8controls();
    const path = `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard8endpoint("requestDetail"))}/${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("encodeURIComponent", [id]))}`;
    return _M0FP36vectie18moongate_2dbrowser9dashboard5chain(_M0FP36vectie18moongate_2dbrowser9dashboard6invoke("safeGetJson", [path]), (probe) => {
      let _tmp$2;
      const _p$3 = _M0FP36vectie18moongate_2dbrowser3dom6global("requestDetailGeneration");
      if (generation !== _p$3) {
        _tmp$2 = true;
      } else {
        const _p$4 = _M0FP36vectie18moongate_2dbrowser3dom6global("requestLoadGeneration");
        _tmp$2 = order !== _p$4;
      }
      if (_tmp$2) {
        return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
      }
      _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestDetailLoading", false);
      const detail = _M0FP36vectie18moongate_2dbrowser9dashboard3get(probe, "data");
      if (_M0FP36vectie18moongate_2dbrowser9dashboard3has(probe, "ok") && (_M0FP36vectie18moongate_2dbrowser9dashboard5truth(detail) && _M0FP36vectie18moongate_2dbrowser9dashboard5field(detail, "requestId") === id)) {
        _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSelectedDetail", _M0FP36vectie18moongate_2dbrowser5usage4copy(detail));
        _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestDetailObservedAt", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser5usage4date(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), "now", [])), "toISOString", []));
        _M0FP36vectie18moongate_2dbrowser5usage14render__detail(_M0FP36vectie18moongate_2dbrowser5usage8selected(), _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
      } else {
        const _tmp$3 = _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
        const _p$4 = "Selected request unavailable. It may no longer be retained. Retry details or reload the page.";
        _M0FP36vectie18moongate_2dbrowser5usage14render__detail(_tmp$3, _p$4);
      }
      _M0FP36vectie18moongate_2dbrowser5usage8controls();
      return _M0FP36vectie18moongate_2dbrowser9dashboard3nil();
    });
  }
  (() => {
    let _bind_buf = ["usageLoadGeneration", "requestLoadGeneration", "requestDetailGeneration", "requestReviewGeneration"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const k = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(k, 0);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$2 = ["requestPageSnapshot", "requestSelectedDetail", "requestDetailObservedAt", "requestCollectionUI", "requestReviewPending", "requestSubsetUI", "requestAnnotationUI", "requestComparisonUI"];
    let _bind_len$2 = 8;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const k = _bind$4[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(k, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$3 = ["requestListLoading", "requestDetailLoading", "requestReviewMergeConfirmed", "requestSubsetIncludeSummary"];
    let _bind_len$3 = 4;
    const _bind$5 = _bind_len$3;
    const _bind$6 = _bind_buf$3;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const k = _bind$6[_];
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(k, false);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$4 = ["requestSubsetSearch", "requestAnnotationSummary", "requestAnnotationId", "requestComparisonBaseline", "requestComparisonCandidate"];
    let _bind_len$4 = 5;
    const _bind$7 = _bind_len$4;
    const _bind$8 = _bind_buf$4;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$7) {
        const k = _bind$8[_];
        const _p = "";
        _M0FP36vectie18moongate_2dbrowser9dashboard3set(k, _p);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestComparisonDifferencesOnly", true);
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollection", _M0FP36vectie18moongate_2dbrowser9dashboard5array());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestSubsetIds", _M0FP36vectie18moongate_2dbrowser5usage7js__set());
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestAnnotationNotes", _M0FP36vectie18moongate_2dbrowser5usage7js__map());
    const _p = "Choose Details, then Keep selected metadata. Collection stays in this tab until reload.";
    _M0FP36vectie18moongate_2dbrowser9dashboard3set("requestCollectionMessage", _p);
    _M0FP36vectie18moongate_2dbrowser5usage15review__message("Save a review to resume later. Choose a saved review, then explicitly open it to replace this tab’s collection or merge it into the current investigation.");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderStack", _M0FP36vectie18moongate_2dbrowser5usage5stack);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderStackError", _M0FP36vectie18moongate_2dbrowser5usage12stack__error);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "usageQueryParams", _M0FP36vectie18moongate_2dbrowser5usage6params);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "trendLabel", _M0FP36vectie18moongate_2dbrowser5usage12trend__label);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderTrends", _M0FP36vectie18moongate_2dbrowser5usage6trends);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "estimateSummary", _M0FP36vectie18moongate_2dbrowser5usage17estimate__summary);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "updateTotals", _M0FP36vectie18moongate_2dbrowser5usage6totals);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "updateUsageMetrics", _M0FP36vectie18moongate_2dbrowser5usage7metrics);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadUsageExplorer", _M0FP36vectie18moongate_2dbrowser5usage13load__metrics);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "initRequestAppSelect", _M0FP36vectie18moongate_2dbrowser5usage9init__app);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "readRequestQuery", _M0FP36vectie18moongate_2dbrowser5usage11read__query);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestTime", _M0FP36vectie18moongate_2dbrowser5usage13request__time);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "localRequestTime", _M0FP36vectie18moongate_2dbrowser5usage11local__time);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestQueryDescription", _M0FP36vectie18moongate_2dbrowser5usage11description);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestValue", _M0FP36vectie18moongate_2dbrowser5usage14request__value);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestMeasure", _M0FP36vectie18moongate_2dbrowser5usage7measure);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "unsentRoute", _M0FP36vectie18moongate_2dbrowser5usage6unsent);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestResult", _M0FP36vectie18moongate_2dbrowser5usage6result);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestScenario", _M0FP36vectie18moongate_2dbrowser5usage8scenario);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestAdvice", _M0FP36vectie18moongate_2dbrowser5usage6advice);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestEstimate", _M0FP36vectie18moongate_2dbrowser5usage8estimate);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "billingLabel", _M0FP36vectie18moongate_2dbrowser5usage7billing);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "previousAttempts", _M0FP36vectie18moongate_2dbrowser5usage8attempts);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestStage", (row) => {
      const _p$2 = _M0FP36vectie18moongate_2dbrowser5usage5stage(row);
      return _M0FP36vectie18moongate_2dbrowser9dashboard8fallback(_p$2, _M0FP36vectie18moongate_2dbrowser9dashboard3nil());
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestRouteFields", (row) => _M0FP36vectie18moongate_2dbrowser5usage5pairs(_M0FP36vectie18moongate_2dbrowser5usage13route__fields(row)));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestEvidence", (row) => _M0FP36vectie18moongate_2dbrowser5usage5pairs(_M0FP36vectie18moongate_2dbrowser5usage8evidence(row)));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestSafeFields", (row) => _M0FP36vectie18moongate_2dbrowser5usage5pairs(_M0FP36vectie18moongate_2dbrowser5usage4safe(row)));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestDetailMarkup", _M0FP36vectie18moongate_2dbrowser5usage14detail__markup);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestDetail", _M0FP36vectie18moongate_2dbrowser5usage14render__detail);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "updateRequestControls", _M0FP36vectie18moongate_2dbrowser5usage8controls);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "clearRequestSelection", _M0FP36vectie18moongate_2dbrowser5usage16clear__selection);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "modelMatchHint", _M0FP36vectie18moongate_2dbrowser5usage4hint);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderLogs", _M0FP36vectie18moongate_2dbrowser5usage12render__logs);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadRequestExplorer", _M0FP36vectie18moongate_2dbrowser5usage14load__requests);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "ensureRequestExplorer", _M0FP36vectie18moongate_2dbrowser5usage16ensure__requests);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setExtraFilters", _M0FP36vectie18moongate_2dbrowser5usage14extra__filters);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "openProviderRequests", _M0FP36vectie18moongate_2dbrowser5usage14open__provider);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "applyRequestFilters", _M0FP36vectie18moongate_2dbrowser5usage14apply__filters);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "changeRequestPage", _M0FP36vectie18moongate_2dbrowser5usage12change__page);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "selectRequestDetail", _M0FP36vectie18moongate_2dbrowser5usage14select__detail);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestCsvCell", (v) => _M0FP36vectie18moongate_2dbrowser5usage9csv__cell(_M0FP36vectie18moongate_2dbrowser5usage6string(v)));
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestPageCsv", _M0FP36vectie18moongate_2dbrowser5usage9page__csv);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestDetailReport", _M0FP36vectie18moongate_2dbrowser5usage6report);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadRequestExport", _M0FP36vectie18moongate_2dbrowser5usage15export__request);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestCollectionCsv", _M0FP36vectie18moongate_2dbrowser5usage15collection__csv);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "keepRequestObservation", _M0FP36vectie18moongate_2dbrowser5usage4keep);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "removeRequestObservation", _M0FP36vectie18moongate_2dbrowser5usage6remove);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "clearRequestCollection", _M0FP36vectie18moongate_2dbrowser5usage17clear__collection);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadRequestCollection", _M0FP36vectie18moongate_2dbrowser5usage20download__collection);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestObservationSource", _M0FP36vectie18moongate_2dbrowser5usage6source);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestReviewJson", _M0FP36vectie18moongate_2dbrowser5usage12review__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "serializeRequestReview", _M0FP36vectie18moongate_2dbrowser5usage9serialize);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadRequestReview", _M0FP36vectie18moongate_2dbrowser5usage16download__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "parseRequestReview", _M0FP36vectie18moongate_2dbrowser5usage13parse__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "stageRequestReview", _M0FP36vectie18moongate_2dbrowser5usage13stage__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "cancelRequestReview", _M0FP36vectie18moongate_2dbrowser5usage14cancel__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "openRequestReview", _M0FP36vectie18moongate_2dbrowser5usage12open__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestReviewMergePlan", _M0FP36vectie18moongate_2dbrowser5usage11merge__plan);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestReviewMerge", _M0FP36vectie18moongate_2dbrowser5usage13render__merge);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "mergeRequestReview", _M0FP36vectie18moongate_2dbrowser5usage13merge__review);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resetRequestSubset", _M0FP36vectie18moongate_2dbrowser5usage13reset__subset);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "filteredRequestObservations", _M0FP36vectie18moongate_2dbrowser5usage8filtered);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestSubsetJson", _M0FP36vectie18moongate_2dbrowser5usage12subset__json);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestSubset", _M0FP36vectie18moongate_2dbrowser5usage14render__subset);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestCollection", _M0FP36vectie18moongate_2dbrowser5usage18render__collection);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestCollectionList", _M0FP36vectie18moongate_2dbrowser5usage12render__list);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestAnnotationDocument", _M0FP36vectie18moongate_2dbrowser5usage20annotation__document);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "changeRequestAnnotation", _M0FP36vectie18moongate_2dbrowser5usage18change__annotation);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestInvestigationReport", _M0FP36vectie18moongate_2dbrowser5usage13investigation);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadRequestInvestigation", _M0FP36vectie18moongate_2dbrowser5usage23download__investigation);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestAnnotations", _M0FP36vectie18moongate_2dbrowser5usage19render__annotations);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestComparisonNumber", _M0FP36vectie18moongate_2dbrowser5usage18comparison__number);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "requestComparisonRows", _M0FP36vectie18moongate_2dbrowser5usage16comparison__rows);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWbEuE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderRequestComparison", _M0FP36vectie18moongate_2dbrowser5usage18render__comparison);
  })();
})();
