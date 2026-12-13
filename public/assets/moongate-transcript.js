// Generated from MoonBit in browser/transcript. See browser/README.md.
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
  function _M0TP36vectie18moongate_2dbrowser10transcript6Reader(param0, param1, param2, param3) {
    this.snapshot = param0;
    this.cursor = param1;
    this.generation = param2;
    this.source = param3;
  }
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP36vectie18moongate_2dbrowser11usage__file7Preview(param0, param1, param2) {
    this.generation = param0;
    this.snapshot = param1;
    this.source = param2;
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
  function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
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
  function _M0TPB5ArrayGiE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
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
  function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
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
  function _M0DTPC14json4Json4Null() {}
  _M0DTPC14json4Json4Null.prototype.$tag = 0;
  function _M0DTPC14json4Json4True() {}
  _M0DTPC14json4Json4True.prototype.$tag = 1;
  function _M0DTPC14json4Json5False() {}
  _M0DTPC14json4Json5False.prototype.$tag = 2;
  function _M0DTPC14json4Json6Number(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json4Json6Number.prototype.$tag = 3;
  function _M0DTPC14json4Json6String(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6String.prototype.$tag = 4;
  function _M0DTPC14json4Json5Array(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json5Array.prototype.$tag = 5;
  function _M0DTPC14json4Json6Object(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6Object.prototype.$tag = 6;
  function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC14json10WriteFrame5Array(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
  function _M0DTPC14json10WriteFrame6Object(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
  var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
  var _M0MPB4Iter4nextN6constrS165GUsRPC14json4JsonEE = 0;
  var _M0MPB4Iter4nextN6constrS166GUsRPC14json4JsonEE = 0;
  var _M0MPB4Iter4IterN6constrS175GUsRPC14json4JsonEE = 0;
  var _M0FP36vectie18moongate_2dbrowser11usage__file7filters = new _M0TPB5ArrayGsE(["app", "provider", "model", "start", "end"], 5);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FP36vectie18moongate_2dbrowser10transcript6reader = new _M0TP36vectie18moongate_2dbrowser10transcript6Reader(_M0FP36vectie18moongate_2dbrowser10transcript3nil(), 0, 0, "Pasted transcript");
  var _M0MPC16string10StringView4findN6constrS332 = 0;
  var _M0MPC16string6String4trimN6recordS504 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FP36vectie18moongate_2dbrowser10transcript19install__navigationN5tupleS1140 = { _0: "transcript-previous", _1: "Previous match", _2: -1 };
  var _M0FP36vectie18moongate_2dbrowser10transcript19install__navigationN5tupleS1141 = { _0: "transcript-next", _1: "Next match", _2: 1 };
  var _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1166 = new _M0TPC16string10StringView("\r", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1167 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1168 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1169 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP36vectie18moongate_2dbrowser11usage__file5state = new _M0TP36vectie18moongate_2dbrowser11usage__file7Preview(0, _M0FP36vectie18moongate_2dbrowser11usage__file3nil(), "Pasted usage");
  var _M0FP36vectie18moongate_2dbrowser11usage__file7displayN6recordS946 = new _M0TPC16string10StringView(" · ", 0, 3);
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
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
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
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
  function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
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
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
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
  function _M0MPC14byte4Byte7to__hexN14to__hex__digitS131(i) {
    if (i < 10) {
      const _p = (i + 48 | 0) & 255;
      return _p;
    } else {
      const _p = (i + 97 | 0) & 255;
      const _p$2 = (_p - 10 | 0) & 255;
      return _p$2;
    }
  }
  function _M0MPC14byte4Byte7to__hex(b) {
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS131((b / 16 | 0) & 255));
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS131((b % 16 | 0) & 255));
    const _p = _self;
    return _p.val;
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
  function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
  }
  function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
    const _func = self.f;
    const result = _func();
    const _bind = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS166GUsRPC14json4JsonEE;
    } else {
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS165GUsRPC14json4JsonEE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS175GUsRPC14json4JsonEE;
    }
    return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
  }
  function _M0MPC15array10FixedArray5makeiGiE(length, value) {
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
  function _M0MPC16string6String19exact__view_2einner(self, start, end) {
    const len = self.length;
    let end$2;
    if (end === undefined) {
      end$2 = len;
    } else {
      const _Some = end;
      const _end = _Some;
      end$2 = _end;
    }
    if (start >= 0 && (start <= end$2 && end$2 <= len)) {
      if (start < len) {
        const _p = self.charCodeAt(start);
        if (!(_p >= 56320 && _p <= 57343)) {
        } else {
          $panic();
        }
      }
      if (end$2 < len) {
        const _p = self.charCodeAt(end$2);
        if (!(_p >= 56320 && _p <= 57343)) {
        } else {
          $panic();
        }
      }
      return new _M0TPC16string10StringView(self, start, end$2);
    } else {
      return $panic();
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
        return _M0MPC16string10StringView4findN6constrS332;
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
  function _M0MPC16string6String6repeat(self, n) {
    if (n < 0) {
      return $panic("negative repeat count");
    } else {
      if (n === 0) {
        return "";
      } else {
        if (n === 1) {
          return self;
        } else {
          const len = self.length;
          const total = Math.imul(len, n) | 0;
          if (len === 0 || (total / n | 0) === len) {
            const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
            const str = self;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < n) {
                buf.val = `${buf.val}${str}`;
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return buf.val;
          } else {
            return $panic("repeat result too large");
          }
        }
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
  function _M0MPC15array5Array8capacityGiE(self) {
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
  function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGsE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGsE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGiE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGiE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGsE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGiE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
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
      chars = _M0MPC16string6String4trimN6recordS504;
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
  function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
    return new _M0TPB5ArrayGiE(new Array(len), len);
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
  function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
  function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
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
  function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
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
  function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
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
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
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
  function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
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
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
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
  function _M0MPB3Map4growGsRPC14json4JsonE(self) {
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
        _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
        _tmp = next_in_chain;
        continue;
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
  function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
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
            _M0MPB3Map4growGsRPC14json4JsonE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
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
  function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsbE(self, key, value) {
    _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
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
  function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind = curr_entry.val;
          if (_bind === undefined) {
            break _L;
          } else {
            const _Some = _bind;
            const _x = _Some;
            const _key = _x.key;
            const _value = _x.value;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return { _0: _key, _1: _value };
          }
        } else {
          break _L;
        }
      }
      return undefined;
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
  function _M0IPC16double6DoublePB4Show10to__string(self) {
    return String(self);
  }
  function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
    const len = self.len;
    if (len === 0) {
      return undefined;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return v;
    }
  }
  function _M0MPC15array5Array8containsGiE(self, value) {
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
  function _M0MPC14json4Json4JsonGdE(value) {
    return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
  }
  function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
    if (self !== self) {
      const _p = "NaN";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self > $i64_reinterpret_f64(9218868437227405311n)) {
        const _p = "Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        if (self < $i64_reinterpret_f64(18442240474082181119n)) {
          const _p = "-Infinity";
          return new _M0DTPC14json4Json6String(_p);
        } else {
          const _p = undefined;
          return new _M0DTPC14json4Json6Number(self, _p);
        }
      }
    }
  }
  function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        const _p = str.charCodeAt(i);
        if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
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
  function _M0FPC14json12need__escape(str, escape_slash) {
    return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
  }
  function _M0FPC14json13write__escape(buf, code) {
    switch (code) {
      case 34: {
        const _p = "\\\"";
        buf.val = `${buf.val}${_p}`;
        return;
      }
      case 92: {
        const _p$2 = "\\\\";
        buf.val = `${buf.val}${_p$2}`;
        return;
      }
      case 47: {
        const _p$3 = "\\/";
        buf.val = `${buf.val}${_p$3}`;
        return;
      }
      case 10: {
        const _p$4 = "\\n";
        buf.val = `${buf.val}${_p$4}`;
        return;
      }
      case 13: {
        const _p$5 = "\\r";
        buf.val = `${buf.val}${_p$5}`;
        return;
      }
      case 8: {
        const _p$6 = "\\b";
        buf.val = `${buf.val}${_p$6}`;
        return;
      }
      case 9: {
        const _p$7 = "\\t";
        buf.val = `${buf.val}${_p$7}`;
        return;
      }
      case 12: {
        const _p$8 = "\\f";
        buf.val = `${buf.val}${_p$8}`;
        return;
      }
      default: {
        const _p$9 = "\\u00";
        buf.val = `${buf.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
        return;
      }
    }
  }
  function _M0FPC14json14write__escaped(buf, str, escape_slash) {
    if (!_M0FPC14json12need__escape(str, escape_slash)) {
      buf.val = `${buf.val}${str}`;
      return undefined;
    }
    const _bind = str.length;
    let _tmp = 0;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp;
      const run_start = _tmp$2;
      if (i < _bind) {
        const code = str.charCodeAt(i);
        if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
          _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
          _M0FPC14json13write__escape(buf, code);
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          _tmp = i + 1 | 0;
          continue;
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
        return;
      }
    }
  }
  function _M0FPC14json13write__indent(buf, cache, level, indent) {
    while (true) {
      if (cache.len <= level) {
        if (cache.len >= 1) {
          const _bind = cache.len - 1 | 0;
          const _last = cache.buf[_bind];
          _M0MPC15array5Array4pushGsE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
        } else {
          _M0MPC15array5Array4pushGsE(cache, "\n");
        }
        continue;
      } else {
        break;
      }
    }
    if (level < 0 || level >= cache.len) {
      $panic();
    }
    const _p = cache.buf[level];
    buf.val = `${buf.val}${_p}`;
  }
  function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
    const indent_cache = new _M0TPB5ArrayGsE([], 0);
    const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
    let depth = 0;
    let _tmp = self;
    _L: while (true) {
      const x = _tmp;
      if (x === undefined) {
        if (stack.len === 0) {
          break;
        } else {
          const _bind = stack.len - 1 | 0;
          const _x = stack.buf[_bind];
          if (_x.$tag === 0) {
            const _Array = _x;
            const _arr = _Array._0;
            const _i = _Array._1;
            if (_i < _arr.len) {
              if (_i < 0 || _i >= _arr.len) {
                $panic();
              }
              const element = _arr.buf[_i];
              _Array._1 = _i + 1 | 0;
              if (_i > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
                if (indent > 0) {
                  _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
                }
              }
              _tmp = element;
              continue;
            } else {
              depth = depth - 1 | 0;
              _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
              _tmp = undefined;
              continue;
            }
          } else {
            const _Object = _x;
            const _iterator = _Object._0;
            const _first = _Object._1;
            const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
            if (_bind$2 === undefined) {
              depth = depth - 1 | 0;
              _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
              if (indent > 0 && !_first) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
              _tmp = undefined;
              continue;
            } else {
              const _Some = _bind$2;
              const _x$2 = _Some;
              const _k = _x$2._0;
              const _v = _x$2._1;
              let v2 = _v;
              if (replacer === undefined) {
              } else {
                const _Some$2 = replacer;
                const _replacer = _Some$2;
                const _func = _replacer.f;
                const _bind$3 = _func(_k, _v);
                if (_bind$3 === undefined) {
                  _tmp = undefined;
                  continue;
                } else {
                  const _Some$3 = _bind$3;
                  const _v$2 = _Some$3;
                  v2 = _v$2;
                }
              }
              if (!_first) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              }
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
              _M0FPC14json14write__escaped(buf, _k, escape_slash);
              const _p = "\":";
              buf.val = `${buf.val}${_p}`;
              if (indent > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
              }
              _Object._1 = false;
              _tmp = v2;
              continue;
            }
          }
        }
      } else {
        const _Some = x;
        const _value = _Some;
        switch (_value.$tag) {
          case 6: {
            const _Object = _value;
            const _members = _Object._0;
            if (_members.size === 0) {
              const _p = "{}";
              buf.val = `${buf.val}${_p}`;
            } else {
              depth = depth + 1 | 0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
              _M0MPC15array5Array4pushGsE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
            }
            break;
          }
          case 5: {
            const _Array = _value;
            const _arr = _Array._0;
            if (_arr.len === 0) {
              const _p = "[]";
              buf.val = `${buf.val}${_p}`;
            } else {
              depth = depth + 1 | 0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0MPC15array5Array4pushGsE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
            }
            break;
          }
          case 4: {
            const _String = _value;
            const _s = _String._0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _s, escape_slash);
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            break;
          }
          case 3: {
            const _Number = _value;
            const _n = _Number._0;
            const _repr = _Number._1;
            if (_repr === undefined) {
              if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
                _tmp = _M0MPC14json4Json4JsonGdE(_n);
                continue _L;
              } else {
                _M0MPB13StringBuilder13write__objectGdE(buf, _n);
              }
            } else {
              const _Some$2 = _repr;
              const _r = _Some$2;
              buf.val = `${buf.val}${_r}`;
            }
            break;
          }
          case 1: {
            const _p = "true";
            buf.val = `${buf.val}${_p}`;
            break;
          }
          case 2: {
            const _p$2 = "false";
            buf.val = `${buf.val}${_p$2}`;
            break;
          }
          default: {
            const _p$3 = "null";
            buf.val = `${buf.val}${_p$3}`;
          }
        }
        _tmp = undefined;
        continue;
      }
    }
    return buf.val;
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
  function _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser3dom2on(target, event, f) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "addEventListener", [event, f]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file3nil() {
    const v = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return v;
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file6string(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file5truth(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file7element(key) {
    const _p = `usage-file-${key}`;
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "$", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file5input(key) {
    return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser11usage__file7element(key), "value"));
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file3set(key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser11usage__file7element(key), "value", value);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file6update(key, value) {
    const _p = `usage-file-${key}`;
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "text", [_p, value]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file13set__snapshot(value) {
    _M0FP36vectie18moongate_2dbrowser11usage__file5state.snapshot = value;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "usageFileSnapshot", value);
    let _bind_buf = ["json", "report"];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        const button = _M0FP36vectie18moongate_2dbrowser11usage__file7element(id);
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(button)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(button, "disabled", _M0FP36vectie18moongate_2dbrowser3dom6absent(value));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate(message) {
    _M0FP36vectie18moongate_2dbrowser11usage__file5state.generation = _M0FP36vectie18moongate_2dbrowser11usage__file5state.generation + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser11usage__file13set__snapshot(_M0FP36vectie18moongate_2dbrowser11usage__file3nil());
    _M0FP36vectie18moongate_2dbrowser11usage__file6update("status", message);
    _M0FP36vectie18moongate_2dbrowser11usage__file6update("summary", "");
    const rows = _M0FP36vectie18moongate_2dbrowser11usage__file7element("rows");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(rows)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(rows, "replaceChildren", []);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file7displayN3addS945(container, tag, content) {
    const item = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createElement", [tag]);
    if (tag === "div") {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "className", "row-card");
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "textContent", content);
    _M0FP36vectie18moongate_2dbrowser3dom4call(container, "appendChild", [item]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file7display(result) {
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(result)) {
      _tmp = true;
    } else {
      let _tmp$2;
      const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "schema"));
      const _p$2 = "moongate.usage-file.v1";
      if (!(_p === _p$2)) {
        _tmp$2 = true;
      } else {
        _tmp$2 = !_M0FP36vectie18moongate_2dbrowser11usage__file5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "data")])) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "report"));
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Unreadable usage preview response.");
      return undefined;
    }
    const data = _M0FP36vectie18moongate_2dbrowser3dom4prop(result, "data");
    const n = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(data, "length");
    const count = _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "importedRows"));
    const coverage = _M0FP36vectie18moongate_2dbrowser11usage__file5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "sourceCoverageUnknown")) ? `${count} available rows; original source coverage is unknown` : `${count} available of ${_M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "sourceTotal"))} source rows`;
    const warning = _M0FP36vectie18moongate_2dbrowser11usage__file5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "partial")) ? " PARTIAL SOURCE: totals cover available rows only." : "";
    const _tmp$2 = _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "sourceName"));
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = ": ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p$2 = " filtered rows from ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, coverage);
    const _p$3 = ".";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, warning);
    const _p$4 = " Temporary preview; live usage is unchanged.";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0FP36vectie18moongate_2dbrowser11usage__file6update("status", `${_tmp$2}${_string_builder.val}`);
    _M0FP36vectie18moongate_2dbrowser11usage__file6update("summary", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(result, "report")));
    const container = _M0FP36vectie18moongate_2dbrowser11usage__file7element("rows");
    const _bind = n < 100 ? n : 100;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < _bind) {
        const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, i);
        const date = _M0FP36vectie18moongate_2dbrowser11usage__file5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "date")) ? _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "date")) : "Undated";
        const cost = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "totalCostUsd");
        const amount = _M0FP36vectie18moongate_2dbrowser3dom6absent(cost) ? "Unknown cost" : `USD ${_M0FP36vectie18moongate_2dbrowser11usage__file6string(cost)} estimated`;
        const line = new _M0TPB5ArrayGsE([date, _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "appType")), _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "providerId")), _M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "model")), `${_M0FP36vectie18moongate_2dbrowser11usage__file6string(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "totalTokens"))} tokens`, amount], 6);
        _M0FP36vectie18moongate_2dbrowser11usage__file7displayN3addS945(container, "div", _M0MPC15array5Array4joinGsE(line, _M0FP36vectie18moongate_2dbrowser11usage__file7displayN6recordS946));
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (n > 100) {
      _M0FP36vectie18moongate_2dbrowser11usage__file7displayN3addS945(container, "p", "First 100 rows displayed. Totals and downloads include all filtered rows.");
    }
    _M0FP36vectie18moongate_2dbrowser11usage__file13set__snapshot(result);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file7receive(promise, action) {
    const generation = _M0FP36vectie18moongate_2dbrowser11usage__file5state.generation;
    const _p = (data) => {
      if (generation === _M0FP36vectie18moongate_2dbrowser11usage__file5state.generation) {
        action(data);
        return;
      } else {
        return;
      }
    };
    const result = _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [_p]);
    const _p$2 = (err) => {
      if (generation !== _M0FP36vectie18moongate_2dbrowser11usage__file5state.generation) {
        return undefined;
      }
      const message = _M0FP36vectie18moongate_2dbrowser3dom6absent(err) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(err, "message"));
      _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate(message === "" ? _M0FP36vectie18moongate_2dbrowser11usage__file6string(err) : message);
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(result, "catch", [_p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file9oversized() {
    _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Usage file exceeds the 4 MiB limit.");
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", []);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file17open__usage__file() {
    _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Reading usage rows…");
    const content = _M0FP36vectie18moongate_2dbrowser11usage__file5input("content");
    const args = [];
    const encoder = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("TextEncoder"), args);
    const bytes = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(_M0FP36vectie18moongate_2dbrowser3dom4call(encoder, "encode", [content]), "length");
    if (bytes > 4194304) {
      return _M0FP36vectie18moongate_2dbrowser11usage__file9oversized();
    }
    const body = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "content", content);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "sourceName", _M0FP36vectie18moongate_2dbrowser11usage__file5state.source);
    const _bind = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        const field = id === "start" || id === "end" ? `${id}Day` : id;
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, field, _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser11usage__file5input(id), undefined)));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie18moongate_2dbrowser11usage__file7receive(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "postJson", [_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), "usagePreview"), body]), _M0FP36vectie18moongate_2dbrowser11usage__file7display);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file10load__file(file) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(file)) {
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", []);
    }
    _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Reading file…");
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser11usage__file3set("content", _p);
    const size = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(file, "size");
    if (size > 4194304) {
      return _M0FP36vectie18moongate_2dbrowser11usage__file9oversized();
    }
    return _M0FP36vectie18moongate_2dbrowser11usage__file7receive(_M0FP36vectie18moongate_2dbrowser3dom4call(file, "text", []), (raw) => {
      _M0FP36vectie18moongate_2dbrowser11usage__file3set("content", raw);
      _M0FP36vectie18moongate_2dbrowser11usage__file5state.source = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(file, "name"));
      _M0FP36vectie18moongate_2dbrowser11usage__file6update("status", `${_M0FP36vectie18moongate_2dbrowser11usage__file5state.source} ready. Choose Open / apply filters.`);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file13export__usage(kind) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser11usage__file5state.snapshot)) {
      return _M0FP36vectie18moongate_2dbrowser11usage__file3nil();
    }
    if (kind === "json") {
      const _p = `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [_M0FP36vectie18moongate_2dbrowser11usage__file5state.snapshot, _M0FP36vectie18moongate_2dbrowser11usage__file3nil(), 2]))}\n`;
      return _p;
    } else {
      return _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser11usage__file5state.snapshot, "report");
    }
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file8download(kind) {
    const content = _M0FP36vectie18moongate_2dbrowser11usage__file13export__usage(kind);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(content)) {
      return undefined;
    }
    const parts = [content];
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(options, "type", kind === "json" ? "application/json;charset=utf-8" : "text/plain;charset=utf-8");
    const blob = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Blob"), [parts, options]);
    const url = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "createObjectURL", [blob]);
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
    const _p = "a";
    const link = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "createElement", [_p]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(link, "href", url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(link, "download", `moongate-usage-filtered.${kind === "json" ? "json" : "txt"}`);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "click", []);
    const revoke = () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "revokeObjectURL", [url]);
    };
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setTimeout", [revoke, 1000]);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file5reset() {
    const _bind = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        const _p = "";
        _M0FP36vectie18moongate_2dbrowser11usage__file3set(id, _p);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file6sample() {
    _M0FP36vectie18moongate_2dbrowser11usage__file5reset();
    _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Sample ready. Choose Open / apply filters. Try filtering app to codex.");
    _M0FP36vectie18moongate_2dbrowser11usage__file5state.source = "Sample usage (partial export)";
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser11usage__file3set("picker", _p);
    const _p$2 = "demo-1";
    const _tmp = { _0: "requestId", _1: new _M0DTPC14json4Json6String(_p$2) };
    const _p$3 = "codex";
    const _tmp$2 = { _0: "appType", _1: new _M0DTPC14json4Json6String(_p$3) };
    const _p$4 = "local-fixture";
    const _tmp$3 = { _0: "providerId", _1: new _M0DTPC14json4Json6String(_p$4) };
    const _p$5 = "moon-small";
    const _tmp$4 = { _0: "model", _1: new _M0DTPC14json4Json6String(_p$5) };
    const _p$6 = "2026-10-06";
    const _tmp$5 = { _0: "date", _1: new _M0DTPC14json4Json6String(_p$6) };
    const _p$7 = undefined;
    const _tmp$6 = { _0: "inputTokens", _1: new _M0DTPC14json4Json6Number(1200, _p$7) };
    const _p$8 = undefined;
    const _tmp$7 = { _0: "outputTokens", _1: new _M0DTPC14json4Json6Number(300, _p$8) };
    const _p$9 = "0.0045";
    const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "totalCostUsd", _1: new _M0DTPC14json4Json6String(_p$9) }];
    const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 8), undefined);
    const _tmp$8 = new _M0DTPC14json4Json6Object(_p$10);
    const _p$11 = "demo-2";
    const _tmp$9 = { _0: "request_id", _1: new _M0DTPC14json4Json6String(_p$11) };
    const _p$12 = "codex";
    const _tmp$10 = { _0: "app_type", _1: new _M0DTPC14json4Json6String(_p$12) };
    const _p$13 = "local-fixture";
    const _tmp$11 = { _0: "provider_id", _1: new _M0DTPC14json4Json6String(_p$13) };
    const _p$14 = "moon-small";
    const _tmp$12 = { _0: "model", _1: new _M0DTPC14json4Json6String(_p$14) };
    const _p$15 = "2026-10-07";
    const _tmp$13 = { _0: "date", _1: new _M0DTPC14json4Json6String(_p$15) };
    const _p$16 = undefined;
    const _tmp$14 = { _0: "input_tokens", _1: new _M0DTPC14json4Json6Number(200, _p$16) };
    const _p$17 = undefined;
    const _tmp$15 = { _0: "output_tokens", _1: new _M0DTPC14json4Json6Number(50, _p$17) };
    const _p$18 = "0";
    const _bind$2 = [_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "total_cost_usd", _1: new _M0DTPC14json4Json6String(_p$18) }];
    const _p$19 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 8), undefined);
    const _tmp$16 = new _M0DTPC14json4Json6Object(_p$19);
    const _p$20 = "demo-3";
    const _tmp$17 = { _0: "requestId", _1: new _M0DTPC14json4Json6String(_p$20) };
    const _p$21 = "claude";
    const _tmp$18 = { _0: "appType", _1: new _M0DTPC14json4Json6String(_p$21) };
    const _p$22 = "other-fixture";
    const _tmp$19 = { _0: "providerId", _1: new _M0DTPC14json4Json6String(_p$22) };
    const _p$23 = "moon-large";
    const _tmp$20 = { _0: "model", _1: new _M0DTPC14json4Json6String(_p$23) };
    const _p$24 = "2026-10-07";
    const _tmp$21 = { _0: "date", _1: new _M0DTPC14json4Json6String(_p$24) };
    const _p$25 = undefined;
    const _tmp$22 = { _0: "inputTokens", _1: new _M0DTPC14json4Json6Number(800, _p$25) };
    const _p$26 = undefined;
    const _bind$3 = [_tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "outputTokens", _1: new _M0DTPC14json4Json6Number(400, _p$26) }];
    const _p$27 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 7), undefined);
    const _p$28 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$8, _tmp$16, new _M0DTPC14json4Json6Object(_p$27)], 3);
    const _tmp$23 = { _0: "data", _1: new _M0DTPC14json4Json5Array(_p$28) };
    const _p$29 = undefined;
    const _tmp$24 = { _0: "total", _1: new _M0DTPC14json4Json6Number(12, _p$29) };
    const _p$30 = undefined;
    const _tmp$25 = { _0: "page", _1: new _M0DTPC14json4Json6Number(0, _p$30) };
    const _p$31 = undefined;
    const _bind$4 = [_tmp$23, _tmp$24, _tmp$25, { _0: "pageSize", _1: new _M0DTPC14json4Json6Number(3, _p$31) }];
    const _p$32 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 4), undefined);
    const sample = new _M0DTPC14json4Json6Object(_p$32);
    const _p$33 = _M0MPC14json4Json17stringify_2einner(sample, false, 2, undefined);
    _M0FP36vectie18moongate_2dbrowser11usage__file3set("content", _p$33);
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file4bind(key, event, callback) {
    const target = _M0FP36vectie18moongate_2dbrowser11usage__file7element(key);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(target)) {
      _M0FP36vectie18moongate_2dbrowser3dom6listen(target, event, callback);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser11usage__file7install() {
    const form = _M0FP36vectie18moongate_2dbrowser11usage__file7element("form");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(form)) {
      return undefined;
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "usageFileSnapshot", _M0FP36vectie18moongate_2dbrowser11usage__file5state.snapshot);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "openUsageFile", _M0FP36vectie18moongate_2dbrowser11usage__file17open__usage__file);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadUsageFile", _M0FP36vectie18moongate_2dbrowser11usage__file10load__file);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "usageFileExport", _M0FP36vectie18moongate_2dbrowser11usage__file13export__usage);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadUsageFile", _M0FP36vectie18moongate_2dbrowser11usage__file8download);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resetUsageFileFilters", _M0FP36vectie18moongate_2dbrowser11usage__file5reset);
    _M0FP36vectie18moongate_2dbrowser3dom2on(form, "submit", (event) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
      _M0FP36vectie18moongate_2dbrowser11usage__file17open__usage__file();
    });
    const picker = _M0FP36vectie18moongate_2dbrowser11usage__file7element("picker");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(picker)) {
      _M0FP36vectie18moongate_2dbrowser3dom2on(picker, "change", (event) => {
        const files = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(event, "target"), "files");
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(files)) {
          _M0FP36vectie18moongate_2dbrowser11usage__file10load__file(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(files, 0));
          return;
        } else {
          return;
        }
      });
    }
    _M0FP36vectie18moongate_2dbrowser11usage__file4bind("content", "input", () => {
      _M0FP36vectie18moongate_2dbrowser11usage__file5state.source = "Pasted usage";
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser11usage__file3set("picker", _p);
      _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Changed. Choose Open / apply filters to refresh.");
    });
    const _bind = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.len;
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser11usage__file7filters.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser11usage__file4bind(key, "input", () => {
          _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("Changed. Choose Open / apply filters to refresh.");
        });
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf = ["json", "report"];
    let _bind_len = 2;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        _M0FP36vectie18moongate_2dbrowser11usage__file4bind(key, "click", () => {
          _M0FP36vectie18moongate_2dbrowser11usage__file8download(key);
        });
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser11usage__file4bind("reset", "click", () => {
      _M0FP36vectie18moongate_2dbrowser11usage__file5reset();
      _M0FP36vectie18moongate_2dbrowser11usage__file17open__usage__file();
    });
    _M0FP36vectie18moongate_2dbrowser11usage__file4bind("clear", "click", () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(form, "reset", []);
      _M0FP36vectie18moongate_2dbrowser11usage__file5reset();
      _M0FP36vectie18moongate_2dbrowser11usage__file5state.source = "Pasted usage";
      _M0FP36vectie18moongate_2dbrowser11usage__file10invalidate("No usage file open.");
    });
    _M0FP36vectie18moongate_2dbrowser11usage__file4bind("sample", "click", _M0FP36vectie18moongate_2dbrowser11usage__file6sample);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript7element(id) {
    const _p = `transcript-${id}`;
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "$", [_p]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript5input(id) {
    const node = _M0FP36vectie18moongate_2dbrowser10transcript7element(id);
    return _M0FP36vectie18moongate_2dbrowser3dom6absent(node) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "value"));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript3set(id, key, value) {
    const node = _M0FP36vectie18moongate_2dbrowser10transcript7element(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(node, key, value);
      return;
    } else {
      return;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6update(id, message) {
    const _p = `transcript-${id}`;
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "text", [_p, message]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6create(tag) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createElement", [tag]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6append(target, child) {
    _M0FP36vectie18moongate_2dbrowser3dom4call(target, "appendChild", [child]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6option(target, id, label) {
    const item = _M0FP36vectie18moongate_2dbrowser10transcript6create("option");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "value", id);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(item, "textContent", label);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(target, item);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6length(items) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript3nil() {
    const null_value = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
    return null_value;
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript7pattern(query, repeat_matches) {
    let safe = query;
    let _bind_buf = ["\\", ".", "*", "+", "?", "^", "$", "{", "}", "(", ")", "|", "[", "]"];
    let _bind_len = 14;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const token = _bind$2[_];
        const _tmp$2 = safe;
        const _tmp$3 = new _M0TPC16string10StringView(token, 0, token.length);
        const _bind$3 = `\\${token}`;
        safe = _M0MPC16string6String12replace__all(_tmp$2, _tmp$3, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("RegExp"), [safe, repeat_matches ? "giu" : "iu"]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript7matches(messages, query, role) {
    const result = new _M0TPB5ArrayGiE([], 0);
    const filter = query === "" ? _M0FP36vectie18moongate_2dbrowser10transcript3nil() : _M0FP36vectie18moongate_2dbrowser10transcript7pattern(query, false);
    const _bind = _M0FP36vectie18moongate_2dbrowser10transcript6length(messages);
    let _tmp = 0;
    while (true) {
      const index = _tmp;
      if (index < _bind) {
        const message = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(messages, index);
        if ((role === "" || role === _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "role"))) && (query === "" || _M0FP36vectie18moongate_2dbrowser3dom4call(filter, "test", [_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "content")]))) {
          _M0MPC15array5Array4pushGiE(result, index);
        }
        _tmp = index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return result;
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript11query__text() {
    return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_M0FP36vectie18moongate_2dbrowser10transcript5input("query"), undefined));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript9hit__list() {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot)) {
      return new _M0TPB5ArrayGiE([], 0);
    }
    return _M0FP36vectie18moongate_2dbrowser10transcript7matches(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot, "messages"), _M0FP36vectie18moongate_2dbrowser10transcript11query__text(), _M0FP36vectie18moongate_2dbrowser10transcript5input("role"));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript16context__indices(total, hits, active, radius) {
    if (hits.len === 0 || radius !== 2 && radius !== 5) {
      return hits;
    }
    const _p = active - radius | 0;
    const start = _p > 0 ? _p : 0;
    const _p$2 = (active + radius | 0) + 1 | 0;
    const end = _p$2 < total ? _p$2 : total;
    const _p$3 = end - start | 0;
    if (_p$3 <= 0) {
      return new _M0TPB5ArrayGiE([], 0);
    } else {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGiE(_p$3);
      let _tmp = 0;
      while (true) {
        const _p$5 = _tmp;
        if (_p$5 < _p$3) {
          const _p$6 = start + _p$5 | 0;
          _p$4.buf[_p$5] = _p$6;
          _tmp = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$4;
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript9highlightN5plainS1073(_env, end) {
    const content = _env._2;
    const start = _env._1;
    const target = _env._0;
    const _p = start.val;
    const chunk = _M0FP36vectie18moongate_2dbrowser3dom4call(content, "slice", [_p, end]);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(target, _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "createTextNode", [chunk]));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript9highlight(target, content, search) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(search)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, "textContent", content);
      return undefined;
    }
    const start = new _M0TPB8MutLocalGiE(0);
    const _env = { _0: target, _1: start, _2: content };
    while (true) {
      const found = _M0FP36vectie18moongate_2dbrowser3dom4call(search, "exec", [content]);
      if (_M0FP36vectie18moongate_2dbrowser3dom6absent(found)) {
        break;
      }
      const offset = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(found, "index");
      _M0FP36vectie18moongate_2dbrowser10transcript9highlightN5plainS1073(_env, offset);
      const mark = _M0FP36vectie18moongate_2dbrowser10transcript6create("mark");
      const matched = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(found, 0);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(mark, "textContent", matched);
      _M0FP36vectie18moongate_2dbrowser10transcript6append(target, mark);
      start.val = offset + _M0FP36vectie18moongate_2dbrowser10transcript6length(matched) | 0;
      continue;
    }
    _M0FP36vectie18moongate_2dbrowser10transcript9highlightN5plainS1073(_env, _M0FP36vectie18moongate_2dbrowser10transcript6length(content));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript9timestamp(message) {
    const stamp = _M0FP36vectie18moongate_2dbrowser3dom4prop(message, "ts");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(stamp)) {
      return "";
    }
    const date = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Date"), [stamp]);
    const n = _M0FP36vectie18moongate_2dbrowser3dom4call(date, "valueOf", []);
    return n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(date, "toISOString", [])) : "";
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript15render__message(container, message, index, active, nearby, search) {
    const article = _M0FP36vectie18moongate_2dbrowser10transcript6create("article");
    const cls = active ? " transcript-active-match" : nearby ? " transcript-context-message" : "";
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(article, "className", `transcript-message${cls}`);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom4prop(article, "dataset"), "sourceIndex", _M0MPC13int3Int18to__string_2einner(index, 10));
    if (active) {
      const _p = "aria-current";
      const _p$2 = "true";
      _M0FP36vectie18moongate_2dbrowser3dom4call(article, "setAttribute", [_p, _p$2]);
    }
    const header = _M0FP36vectie18moongate_2dbrowser10transcript6create("strong");
    const date = _M0FP36vectie18moongate_2dbrowser10transcript9timestamp(message);
    const suffix = nearby ? "Nearby context (outside filter)" : active ? "Current match" : "Match";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "#";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index + 1 | 0);
    const _p$2 = " · ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    const label = `${_string_builder.val}${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "role"))}${date === "" ? "" : ` · ${date}`} · ${suffix}`;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(header, "textContent", label);
    const pre = _M0FP36vectie18moongate_2dbrowser10transcript6create("pre");
    _M0FP36vectie18moongate_2dbrowser10transcript9highlight(pre, _M0FP36vectie18moongate_2dbrowser3dom4prop(message, "content"), search);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(article, header);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(article, pre);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(container, article);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript12render__hits(hits) {
    const container = _M0FP36vectie18moongate_2dbrowser10transcript7element("messages");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(container) || _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot)) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser10transcript3set("reader-controls", "hidden", false);
    _M0FP36vectie18moongate_2dbrowser3dom4call(container, "replaceChildren", []);
    const messages = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot, "messages");
    const count = hits.len;
    const _p = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor;
    const _p$2 = count - 1 | 0;
    const _p$3 = _p < _p$2 ? _p : _p$2;
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor = _p$3 > 0 ? _p$3 : 0;
    const _bind = _M0FP36vectie18moongate_2dbrowser10transcript5input("context");
    let radius;
    switch (_bind) {
      case "2": {
        radius = 2;
        break;
      }
      case "5": {
        radius = 5;
        break;
      }
      default: {
        radius = 0;
      }
    }
    let active;
    if (count === 0) {
      active = -1;
    } else {
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor;
      if (_bind$2 < 0 || _bind$2 >= hits.len) {
        $panic();
      }
      active = hits.buf[_bind$2];
    }
    const indices = _M0FP36vectie18moongate_2dbrowser10transcript16context__indices(_M0FP36vectie18moongate_2dbrowser10transcript6length(messages), hits, active, radius);
    const query = _M0FP36vectie18moongate_2dbrowser10transcript11query__text();
    const search = query === "" ? _M0FP36vectie18moongate_2dbrowser10transcript3nil() : _M0FP36vectie18moongate_2dbrowser10transcript7pattern(query, true);
    const _bind$2 = indices.len;
    const _bind$3 = indices.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const index = _bind$3[_];
        _M0FP36vectie18moongate_2dbrowser10transcript15render__message(container, _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(messages, index), index, index === active, radius !== 0 && !_M0MPC15array5Array8containsGiE(hits, index), search);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const context = radius === 0 ? "" : " with nearby context";
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, count);
    const _p$4 = " of ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP36vectie18moongate_2dbrowser10transcript6length(messages));
    const _p$5 = " messages match. ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, indices.len);
    const _p$6 = " shown";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, context);
    const _p$7 = ". Downloads include only matching messages, in source order; nearby context outside the filter is excluded.";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0FP36vectie18moongate_2dbrowser10transcript6update("count", _string_builder.val);
    let _tmp$2;
    if (count === 0) {
      _tmp$2 = "No matches. Change the text or speaker filter.";
    } else {
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "Match ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor + 1 | 0);
      const _p$9 = " of ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, count);
      const _p$10 = " · source message ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, active + 1 | 0);
      _tmp$2 = _string_builder$2.val;
    }
    _M0FP36vectie18moongate_2dbrowser10transcript6update("navigation-status", _tmp$2);
    const _p$8 = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor === 0;
    _M0FP36vectie18moongate_2dbrowser10transcript3set("previous", "disabled", _p$8);
    const _p$9 = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor >= (count - 1 | 0);
    _M0FP36vectie18moongate_2dbrowser10transcript3set("next", "disabled", _p$9);
    let _bind_buf = ["json", "markdown"];
    let _bind_len = 2;
    const _bind$4 = _bind_len;
    const _bind$5 = _bind_buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const id = _bind$5[_];
        const _p$10 = count === 0;
        _M0FP36vectie18moongate_2dbrowser10transcript3set(id, "disabled", _p$10);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript8navigate(step) {
    const hits = _M0FP36vectie18moongate_2dbrowser10transcript9hit__list();
    if (hits.len === 0) {
      return undefined;
    }
    const _p = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor + step | 0;
    const _p$2 = hits.len - 1 | 0;
    const _p$3 = _p < _p$2 ? _p : _p$2;
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor = _p$3 > 0 ? _p$3 : 0;
    _M0FP36vectie18moongate_2dbrowser10transcript12render__hits(hits);
    const _bind = _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor;
    if (_bind < 0 || _bind >= hits.len) {
      $panic();
    }
    const id = _M0MPC13int3Int18to__string_2einner(hits.buf[_bind], 10);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser10transcript7element("messages"), "children"), (node) => {
      if (_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "dataset"), "sourceIndex")) === id && !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4prop(node, "scrollIntoView"))) {
        const params = _M0FP36vectie18moongate_2dbrowser3dom3obj();
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(params, "block", "nearest");
        _M0FP36vectie18moongate_2dbrowser3dom4call(node, "scrollIntoView", [params]);
        return;
      } else {
        return;
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6render() {
    _M0FP36vectie18moongate_2dbrowser10transcript12render__hits(_M0FP36vectie18moongate_2dbrowser10transcript9hit__list());
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript19install__navigation() {
    const count = _M0FP36vectie18moongate_2dbrowser10transcript7element("count");
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(count) || !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser10transcript7element("navigation"))) {
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser10transcript6update("json", "Download matching JSON");
    _M0FP36vectie18moongate_2dbrowser10transcript6update("markdown", "Download matching Markdown");
    const bar = _M0FP36vectie18moongate_2dbrowser10transcript6create("div");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(bar, "id", "transcript-navigation");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(bar, "className", "inline-actions transcript-navigation");
    const label = _M0FP36vectie18moongate_2dbrowser10transcript6create("label");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(label, "textContent", "Reading view ");
    const view = _M0FP36vectie18moongate_2dbrowser10transcript6create("select");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(view, "id", "transcript-context");
    _M0FP36vectie18moongate_2dbrowser10transcript6option(view, "0", "Matching messages");
    _M0FP36vectie18moongate_2dbrowser10transcript6option(view, "2", "Match with 2 nearby messages");
    _M0FP36vectie18moongate_2dbrowser10transcript6option(view, "5", "Match with 5 nearby messages");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(view, "value", "0");
    _M0FP36vectie18moongate_2dbrowser3dom6listen(view, "change", _M0FP36vectie18moongate_2dbrowser10transcript6render);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(label, view);
    _M0FP36vectie18moongate_2dbrowser10transcript6append(bar, label);
    let _bind_buf = [_M0FP36vectie18moongate_2dbrowser10transcript19install__navigationN5tupleS1140, _M0FP36vectie18moongate_2dbrowser10transcript19install__navigationN5tupleS1141];
    let _bind_len = 2;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _id = _foreach_element._0;
        const _title = _foreach_element._1;
        const _step = _foreach_element._2;
        const button = _M0FP36vectie18moongate_2dbrowser10transcript6create("button");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(button, "id", _id);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(button, "type", "button");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(button, "className", "button-secondary");
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(button, "textContent", _title);
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(button, "disabled", true);
        _M0FP36vectie18moongate_2dbrowser3dom6listen(button, "click", () => {
          _M0FP36vectie18moongate_2dbrowser10transcript8navigate(_step);
        });
        _M0FP36vectie18moongate_2dbrowser10transcript6append(bar, button);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const status = _M0FP36vectie18moongate_2dbrowser10transcript6create("span");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(status, "id", "transcript-navigation-status");
    const _p = "aria-live";
    const _p$2 = "polite";
    _M0FP36vectie18moongate_2dbrowser3dom4call(status, "setAttribute", [_p, _p$2]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(status, "textContent", "Open a transcript to navigate matches.");
    _M0FP36vectie18moongate_2dbrowser10transcript6append(bar, status);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(count, "parentNode"), "insertBefore", [bar, count]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript13reset__search() {
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor = 0;
    _M0FP36vectie18moongate_2dbrowser10transcript6render();
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript13set__snapshot(data) {
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot = data;
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "transcriptSnapshot", data);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript3str(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie18moongate_2dbrowser3dom6global("String"), [v]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript5valid(data) {
    let _tmp;
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      _tmp = true;
    } else {
      const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "schema"));
      const _p$2 = "moongate.transcript.v1";
      _tmp = !(_p === _p$2);
    }
    if (_tmp) {
      return false;
    }
    const messages = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "messages");
    if (!_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [messages])) {
      return false;
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser10transcript6length(messages);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind) {
        const message = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(messages, i);
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(message) || (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "role")) || !_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "content")))) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript12single__line(s) {
    return _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(s, _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1166, _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1167), _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1168, _M0FP36vectie18moongate_2dbrowser10transcript12single__lineN6recordS1169);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript14matching__rows(messages, hits) {
    return _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(hits.len, (i) => {
      if (i < 0 || i >= hits.len) {
        $panic();
      }
      return _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(messages, hits.buf[i]);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript12export__data(data, format, query, role) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(data)) {
      return _M0FP36vectie18moongate_2dbrowser10transcript3nil();
    }
    const messages = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "messages");
    const rows = _M0FP36vectie18moongate_2dbrowser10transcript14matching__rows(messages, _M0FP36vectie18moongate_2dbrowser10transcript7matches(messages, query, role));
    if (rows.length === 0) {
      return _M0FP36vectie18moongate_2dbrowser10transcript3nil();
    }
    const source = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "sourceName"));
    const kind = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "format"));
    const output = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    if (format === "json") {
      const body = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "schema", "moongate.transcript.v1");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "sourceName", source);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "format", kind);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(body, "messageCount", rows.length);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(body, "sourceMessageCount", _M0FP36vectie18moongate_2dbrowser10transcript6length(messages));
      const filter = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(filter, "text", query);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(filter, "role", role);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(body, "filter", filter);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "messages", rows);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "mime", "application/json;charset=utf-8");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "extension", "json");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "content", `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [body, _M0FP36vectie18moongate_2dbrowser10transcript3nil(), 2]))}\n`);
    } else {
      const content = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "# Conversation transcript\n\nSource: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP36vectie18moongate_2dbrowser10transcript12single__line(source));
      const _p$2 = "\nFormat: ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, kind);
      const _p$3 = "\nMessages: ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, rows.length);
      const _p$4 = " of ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP36vectie18moongate_2dbrowser10transcript6length(messages));
      const _p$5 = "\n";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      const _p$6 = _string_builder.val;
      content.val = `${content.val}${_p$6}`;
      const _bind = rows.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const message = rows[_];
          const date = _M0FP36vectie18moongate_2dbrowser10transcript9timestamp(message);
          let when;
          if (date === "") {
            when = "";
          } else {
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$7 = " (";
            _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, date);
            const _p$8 = ")";
            _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
            when = _string_builder$2.val;
          }
          const speaker = _M0FP36vectie18moongate_2dbrowser10transcript12single__line(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "role")));
          const body = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "content"));
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$7 = "\n## ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, speaker);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, when);
          const _p$8 = "\n\n";
          _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, body);
          const _p$9 = "\n";
          _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
          const _p$10 = _string_builder$2.val;
          content.val = `${content.val}${_p$10}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "mime", "text/markdown;charset=utf-8");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "extension", "md");
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(output, "content", content.val);
    }
    return output;
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript10invalidate(message) {
    _M0FP36vectie18moongate_2dbrowser10transcript3set("reader-controls", "hidden", true);
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.generation = _M0FP36vectie18moongate_2dbrowser10transcript6reader.generation + 1 | 0;
    _M0FP36vectie18moongate_2dbrowser10transcript13set__snapshot(_M0FP36vectie18moongate_2dbrowser10transcript3nil());
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.cursor = 0;
    let _bind_buf = ["previous", "next", "json", "markdown"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const id = _bind$2[_];
        _M0FP36vectie18moongate_2dbrowser10transcript3set(id, "disabled", true);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie18moongate_2dbrowser10transcript6update("navigation-status", "Open a transcript to navigate matches.");
    const container = _M0FP36vectie18moongate_2dbrowser10transcript7element("messages");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(container)) {
      _M0FP36vectie18moongate_2dbrowser3dom4call(container, "replaceChildren", []);
    }
    _M0FP36vectie18moongate_2dbrowser10transcript6update("count", "");
    _M0FP36vectie18moongate_2dbrowser10transcript6update("status", message);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript15source__changed() {
    _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("Source changed; open the transcript again.");
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6acceptN5fieldS1206(data, key) {
    return _M0FP36vectie18moongate_2dbrowser10transcript3str(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, key));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6accept(data) {
    if (!_M0FP36vectie18moongate_2dbrowser10transcript5valid(data)) {
      _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("The gateway returned an unreadable transcript.");
      return undefined;
    }
    _M0FP36vectie18moongate_2dbrowser10transcript13set__snapshot(data);
    const role = _M0FP36vectie18moongate_2dbrowser10transcript7element("role");
    _M0FP36vectie18moongate_2dbrowser3dom4call(role, "replaceChildren", []);
    _M0FP36vectie18moongate_2dbrowser10transcript6option(role, "", "All speakers");
    const _bind = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "messages"), (message) => {
      const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(message, "role"));
      let _tmp;
      const _p = "";
      if (!(name === _p)) {
        _tmp = !_M0MPB3Map8containsGsbE(seen, name);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        _M0FP36vectie18moongate_2dbrowser10transcript6option(role, name, name);
        _M0MPB3Map3setGsbE(seen, name, true);
        return;
      } else {
        return;
      }
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(role, "value", "");
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("query", "value", _p);
    _M0FP36vectie18moongate_2dbrowser10transcript3set("paste", "open", false);
    _M0FP36vectie18moongate_2dbrowser10transcript6update("status", `${_M0FP36vectie18moongate_2dbrowser10transcript6acceptN5fieldS1206(data, "sourceName")} · ${_M0FP36vectie18moongate_2dbrowser10transcript6acceptN5fieldS1206(data, "format")} · ${_M0FP36vectie18moongate_2dbrowser10transcript6acceptN5fieldS1206(data, "messageCount")} readable messages. ${_M0FP36vectie18moongate_2dbrowser10transcript6acceptN5fieldS1206(data, "skippedRecords")} metadata or unsupported records omitted. Text and tool summaries only; original files are unchanged.`);
    _M0FP36vectie18moongate_2dbrowser10transcript6render();
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript7receive(promise, action) {
    const generation = _M0FP36vectie18moongate_2dbrowser10transcript6reader.generation;
    const _p = (value) => {
      if (generation === _M0FP36vectie18moongate_2dbrowser10transcript6reader.generation) {
        action(value);
        return;
      } else {
        return;
      }
    };
    const applied = _M0FP36vectie18moongate_2dbrowser3dom4call(promise, "then", [_p]);
    const _p$2 = (error) => {
      if (generation !== _M0FP36vectie18moongate_2dbrowser10transcript6reader.generation) {
        return undefined;
      }
      const detail = _M0FP36vectie18moongate_2dbrowser3dom6absent(error) ? "" : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(error, "message"));
      _M0FP36vectie18moongate_2dbrowser10transcript10invalidate(detail === "" ? _M0FP36vectie18moongate_2dbrowser10transcript3str(error) : detail);
    };
    return _M0FP36vectie18moongate_2dbrowser3dom4call(applied, "catch", [_p$2]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript12reject__size() {
    _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("Transcript exceeds the 4 MiB limit.");
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", []);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript16open__transcript() {
    _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("Opening transcript…");
    const content = _M0FP36vectie18moongate_2dbrowser10transcript5input("content");
    const format = _M0FP36vectie18moongate_2dbrowser10transcript5input("format");
    const args = [];
    const encoder = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("TextEncoder"), args);
    if (_M0FP36vectie18moongate_2dbrowser10transcript6length(_M0FP36vectie18moongate_2dbrowser3dom4call(encoder, "encode", [content])) > 4194304) {
      return _M0FP36vectie18moongate_2dbrowser10transcript12reject__size();
    }
    const body = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "content", content);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "format", format === "" ? "auto" : format);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(body, "sourceName", _M0FP36vectie18moongate_2dbrowser10transcript6reader.source);
    const path = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("endpoints"), "transcriptPreview");
    return _M0FP36vectie18moongate_2dbrowser10transcript7receive(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "postJson", [path, body]), _M0FP36vectie18moongate_2dbrowser10transcript6accept);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript10load__file(file) {
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(file)) {
      return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Promise"), "resolve", []);
    }
    _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("Reading selected file…");
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("content", "value", _p);
    const size = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(file, "size");
    if (size > 4194304 + 0) {
      return _M0FP36vectie18moongate_2dbrowser10transcript12reject__size();
    }
    return _M0FP36vectie18moongate_2dbrowser10transcript7receive(_M0FP36vectie18moongate_2dbrowser3dom4call(file, "text", []), (content) => {
      _M0FP36vectie18moongate_2dbrowser10transcript3set("content", "value", content);
      _M0FP36vectie18moongate_2dbrowser10transcript6reader.source = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(file, "name"));
      _M0FP36vectie18moongate_2dbrowser10transcript6update("status", `${_M0FP36vectie18moongate_2dbrowser10transcript6reader.source} is ready. Choose Open transcript to parse it.`);
    });
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript18export__transcript(format) {
    return _M0FP36vectie18moongate_2dbrowser10transcript12export__data(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot, format, _M0FP36vectie18moongate_2dbrowser10transcript11query__text(), _M0FP36vectie18moongate_2dbrowser10transcript5input("role"));
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript8download(format) {
    const output = _M0FP36vectie18moongate_2dbrowser10transcript18export__transcript(format);
    if (_M0FP36vectie18moongate_2dbrowser3dom6absent(output)) {
      return undefined;
    }
    const content = [_M0FP36vectie18moongate_2dbrowser3dom4prop(output, "content")];
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "type", _M0FP36vectie18moongate_2dbrowser3dom4prop(output, "mime"));
    const blob = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("Blob"), [content, options]);
    const url = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "createObjectURL", [blob]);
    const link = _M0FP36vectie18moongate_2dbrowser10transcript6create("a");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(link, "href", url);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(link, "download", `moongate-transcript.${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(output, "extension"))}`);
    _M0FP36vectie18moongate_2dbrowser3dom4call(link, "click", []);
    const revoke = () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), "revokeObjectURL", [url]);
    };
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "setTimeout", [revoke, 1000]);
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript6sample() {
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.source = "Sample conversation";
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("file", "value", _p);
    const _p$2 = "auto";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("format", "value", _p$2);
    const _p$3 = "user";
    const _tmp = { _0: "role", _1: new _M0DTPC14json4Json6String(_p$3) };
    const _p$4 = "How can I preserve this conversation?";
    const _bind = [_tmp, { _0: "content", _1: new _M0DTPC14json4Json6String(_p$4) }];
    const _p$5 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
    const _tmp$2 = new _M0DTPC14json4Json6Object(_p$5);
    const _p$6 = "assistant";
    const _tmp$3 = { _0: "role", _1: new _M0DTPC14json4Json6String(_p$6) };
    const _p$7 = "Download it as JSON to reopen later, or Markdown to keep with your project notes.";
    const _bind$2 = [_tmp$3, { _0: "content", _1: new _M0DTPC14json4Json6String(_p$7) }];
    const _p$8 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 2), undefined);
    const _tmp$4 = new _M0DTPC14json4Json6Object(_p$8);
    const _p$9 = "user";
    const _tmp$5 = { _0: "role", _1: new _M0DTPC14json4Json6String(_p$9) };
    const _p$10 = "Find the message about Markdown.";
    const _bind$3 = [_tmp$5, { _0: "content", _1: new _M0DTPC14json4Json6String(_p$10) }];
    const _p$11 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
    const _p$12 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$2, _tmp$4, new _M0DTPC14json4Json6Object(_p$11)], 3);
    const data = new _M0DTPC14json4Json5Array(_p$12);
    const _p$13 = _M0MPC14json4Json17stringify_2einner(data, false, 2, undefined);
    _M0FP36vectie18moongate_2dbrowser10transcript3set("content", "value", _p$13);
    _M0FP36vectie18moongate_2dbrowser10transcript16open__transcript();
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript5clear() {
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser10transcript7element("form"), "reset", []);
    const _p = "";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("query", "value", _p);
    const _p$2 = "";
    _M0FP36vectie18moongate_2dbrowser10transcript3set("role", "value", _p$2);
    _M0FP36vectie18moongate_2dbrowser10transcript6reader.source = "Pasted transcript";
    _M0FP36vectie18moongate_2dbrowser10transcript10invalidate("No transcript open.");
  }
  function _M0FP36vectie18moongate_2dbrowser10transcript4bind(id, event, action) {
    const node = _M0FP36vectie18moongate_2dbrowser10transcript7element(id);
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(node)) {
      _M0FP36vectie18moongate_2dbrowser3dom6listen(node, event, action);
      return;
    } else {
      return;
    }
  }
  (() => {
    _M0FP36vectie18moongate_2dbrowser11usage__file7install();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "openTranscript", _M0FP36vectie18moongate_2dbrowser10transcript16open__transcript);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "loadTranscriptFile", _M0FP36vectie18moongate_2dbrowser10transcript10load__file);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "transcriptExport", _M0FP36vectie18moongate_2dbrowser10transcript18export__transcript);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "downloadTranscript", _M0FP36vectie18moongate_2dbrowser10transcript8download);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "navigateTranscriptMatch", _M0FP36vectie18moongate_2dbrowser10transcript8navigate);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "renderTranscript", _M0FP36vectie18moongate_2dbrowser10transcript6render);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "resetTranscriptSearch", _M0FP36vectie18moongate_2dbrowser10transcript13reset__search);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "installTranscriptNavigation", _M0FP36vectie18moongate_2dbrowser10transcript19install__navigation);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "transcriptMatchingIndices", () => {
      const hits = _M0FP36vectie18moongate_2dbrowser10transcript9hit__list();
      return _M0MPC15array10FixedArray5makeiGiE(hits.len, (i) => {
        if (i < 0 || i >= hits.len) {
          $panic();
        }
        return hits.buf[i];
      });
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWRP319moonbit_2dcommunity7rabbita2js5ValueERP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, "transcriptVisibleMessages", () => _M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot) ? $make_array_len_and_init(0, _M0FP36vectie18moongate_2dbrowser10transcript3nil()) : _M0FP36vectie18moongate_2dbrowser10transcript14matching__rows(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser10transcript6reader.snapshot, "messages"), _M0FP36vectie18moongate_2dbrowser10transcript9hit__list()));
    _M0FP36vectie18moongate_2dbrowser10transcript13set__snapshot(_M0FP36vectie18moongate_2dbrowser10transcript3nil());
    const form = _M0FP36vectie18moongate_2dbrowser10transcript7element("form");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(form)) {
      _M0FP36vectie18moongate_2dbrowser3dom2on(form, "submit", (event) => {
        _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
        _M0FP36vectie18moongate_2dbrowser10transcript16open__transcript();
      });
    }
    const file = _M0FP36vectie18moongate_2dbrowser10transcript7element("file");
    if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(file)) {
      _M0FP36vectie18moongate_2dbrowser3dom2on(file, "change", (event) => {
        const files = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(event, "target"), "files");
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(files)) {
          _M0FP36vectie18moongate_2dbrowser10transcript10load__file(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(files, 0));
          return;
        } else {
          return;
        }
      });
    }
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("content", "input", () => {
      _M0FP36vectie18moongate_2dbrowser10transcript6reader.source = "Pasted transcript";
      const _p = "";
      _M0FP36vectie18moongate_2dbrowser10transcript3set("file", "value", _p);
      _M0FP36vectie18moongate_2dbrowser10transcript15source__changed();
    });
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("format", "change", _M0FP36vectie18moongate_2dbrowser10transcript15source__changed);
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("query", "input", _M0FP36vectie18moongate_2dbrowser10transcript13reset__search);
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("role", "change", _M0FP36vectie18moongate_2dbrowser10transcript13reset__search);
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("json", "click", () => {
      _M0FP36vectie18moongate_2dbrowser10transcript8download("json");
    });
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("markdown", "click", () => {
      _M0FP36vectie18moongate_2dbrowser10transcript8download("markdown");
    });
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("clear", "click", _M0FP36vectie18moongate_2dbrowser10transcript5clear);
    _M0FP36vectie18moongate_2dbrowser10transcript4bind("sample", "click", _M0FP36vectie18moongate_2dbrowser10transcript6sample);
    _M0FP36vectie18moongate_2dbrowser10transcript19install__navigation();
  })();
})();
