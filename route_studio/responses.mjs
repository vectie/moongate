// Generated from MoonBit in browser/responses. See browser/README.md.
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
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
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
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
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
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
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
function _M0TPB12MutArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC13ref3RefGiE(param0) {
  this.val = param0;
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
function _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid.prototype.$tag = 1;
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
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGsERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0TP36vectie18moongate_2dbrowser9responses6Walker(param0, param1, param2, param3, param4) {
  this.root = param0;
  this.rows = param1;
  this.examples = param2;
  this.warnings = param3;
  this.strict = param4;
}
function _M0TPB9ArrayViewGUUssEbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok.prototype.$tag = 1;
function _M0TP36vectie18moongate_2dbrowser9responses8Explorer(param0, param1, param2) {
  this.document = param0;
  this.before = param1;
  this.after = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS168GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS169GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS176GcE = 0;
var _M0MPB4Iter4nextN6constrS177GcE = 0;
var _M0MPB4Iter4IterN6constrS186GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS192GcE = 0;
var _M0FP36vectie18moongate_2dbrowser9responses5verbs = new _M0TPB5ArrayGsE(["get", "post", "put", "patch", "delete", "head", "options", "trace"], 8);
var _M0MPC16string10StringView4findN6constrS331 = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1179 = new _M0TPC16string10StringView("#/", 0, 2);
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1180 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1181 = new _M0TPC16string10StringView("~1", 0, 2);
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1182 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1183 = new _M0TPC16string10StringView("~0", 0, 2);
var _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1184 = new _M0TPC16string10StringView("~", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1461 = new _M0TPC16string10StringView("3.0.", 0, 4);
var _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1462 = new _M0TPC16string10StringView("3.1.", 0, 4);
var _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1463 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses13valid__statusN6recordS1175 = new _M0TPC16string10StringView("XX", 0, 2);
var _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN6recordS1236 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0MP36vectie18moongate_2dbrowser9responses6Walker4walkN6recordS1258 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0MP36vectie18moongate_2dbrowser9responses6Walker4walkN7warningS1259 = "Schema display stopped at 500 nodes.";
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP36vectie18moongate_2dbrowser9responses9canonicalN6recordS1081 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses9canonicalN6recordS1082 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN5tupleS1420 = { _0: "statuses", _1: "comparison-status" };
var _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN5tupleS1421 = { _0: "media", _1: "comparison-media" };
var _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN6recordS1422 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MP36vectie18moongate_2dbrowser9responses8Explorer13inspect__dataN6recordS1440 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MP36vectie18moongate_2dbrowser9responses8Explorer4readN6recordS1494 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1507 = { _0: "operation", _1: 1 };
var _M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1508 = { _0: "status", _1: 2 };
var _M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1509 = { _0: "media", _1: 3 };
(() => {
  const document = _M0FP36vectie18moongate_2dbrowser3dom6global("document");
  let _tmp;
  if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(document)) {
    const _p = "response-load";
    _tmp = !_M0FP36vectie18moongate_2dbrowser3dom6absent(_M0FP36vectie18moongate_2dbrowser3dom4call(document, "getElementById", [_p]));
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0FP36vectie18moongate_2dbrowser9responses7install(document);
    return;
  } else {
    return;
  }
})();
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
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
function _M0IP016_24default__implPB2Eq10not__equalGRP36vectie18moongate_2dbrowser9responses7RefreshE(x, y) {
  return !_M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB7Compare2ltGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2geGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) >= 0;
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
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS169GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS168GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS177GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS176GcE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS186GRPC16string10StringViewE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS192GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC15array10FixedArray5makeiGsE(length, value) {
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
      return _M0MPC16string10StringView4findN6constrS331;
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
function _M0MPC14char4Char20is__ascii__lowercase(self) {
  return self >= 97 && self <= 122;
}
function _M0MPC16string6String9to__upper(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__lowercase(c));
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
        if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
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
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGUssEE(len) {
  return new _M0TPB5ArrayGUssEE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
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
function _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUssEbE(self, key, value) {
  _M0MPB3Map15set__with__hashGUssEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUssEE(key));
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
function _M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
      if (_entry.hash === hash && _entry.key === key) {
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
function _M0MPC15array12MutArrayView4swapGsE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGsE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGsE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGsE(arr) {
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
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGsE(arr, j, j - 1 | 0);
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
function _M0FPB20fixed__choose__pivotN7sort__2S817GsE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (_M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0])) {
    _M0MPC15array12MutArrayView4swapGsE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S818GsE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S817GsE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S817GsE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S817GsE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotGsE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S818GsE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S818GsE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S818GsE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S818GsE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGsE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGsE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && _M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) ? child + 1 | 0 : child;
      if (_M0IP016_24default__implPB7Compare2geGsE(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0])) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGsE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGsE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGsE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGsE(arr, 0, i);
      _M0FPB17fixed__sift__downGsE(_M0MPC15array12MutArrayView5sliceGsE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGsE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGsE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (_M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + j | 0], pivot)) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGsE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGsE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGsE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGsE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGsE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGsE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGsE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGsE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGsE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGsE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGsE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGsE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGsE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGsE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGsE(self) {
  _M0FPB18fixed__quick__sortGsE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGsE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGsE(new _M0TPB12MutArrayViewGsE(self.buf, 0, _bind));
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGUssEE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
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
function _M0MPC13ref3Ref3RefGiE(x) {
  return new _M0TPC13ref3RefGiE(x);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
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
function _M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(_x_332, _x_333) {
  switch (_x_332) {
    case 0: {
      if (_x_333 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_333 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_333 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_333 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, id) {
  return _M0FP36vectie18moongate_2dbrowser3dom4call(self.document, "getElementById", [id]);
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, id) {
  return _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, id), "value"));
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, id, content) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, id), "textContent", content);
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, id, values) {
  const target = _M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, id);
  _M0FP36vectie18moongate_2dbrowser3dom4call(target, "replaceChildren", []);
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _label = _foreach_element._1;
      const _tmp$2 = self.document;
      const _p = "option";
      const item = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp$2, "createElement", [_p]);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(item, "value", _key);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(item, "textContent", _label);
      _M0FP36vectie18moongate_2dbrowser3dom4call(target, "appendChild", [item]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2;
  if (values.len === 0) {
    _tmp$2 = "";
  } else {
    if (0 >= values.len) {
      $panic();
    }
    _tmp$2 = values.buf[0]._0;
  }
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(target, "value", _tmp$2);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(target, "disabled", values.len === 0);
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, comparison, message) {
  const prefix = comparison ? "comparison-" : "response-";
  let _bind_buf = ["operation", "status", "media"];
  let _bind_len = 3;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, `${prefix}${key}`, new _M0TPB5ArrayGUssEE([], 0));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, `${prefix}detail`, "");
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, `${prefix}warning`, message);
}
function _M0FP36vectie18moongate_2dbrowser9responses9is__array(v) {
  return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Array"), "isArray", [v]);
}
function _M0FP36vectie18moongate_2dbrowser9responses6length(v) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(v, "length");
}
function _M0FP36vectie18moongate_2dbrowser9responses9operation(verb, path) {
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "method", verb);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "path", path);
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses5parse(s) {
  let _try_err;
  _L: {
    const _bind = _M0MP319moonbit_2dcommunity7rabbita2js5Value18from__json__string(s);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_tmp);
  }
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Expected valid JSON."));
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer9selection(self) {
  const raw = _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "comparison-operation");
  let data;
  if (raw === "") {
    data = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  } else {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses5parse(raw);
    let pair;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      pair = _ok._0;
    } else {
      return _bind;
    }
    if (_M0FP36vectie18moongate_2dbrowser9responses9is__array(pair) && _M0FP36vectie18moongate_2dbrowser9responses6length(pair) === 2) {
      data = _M0FP36vectie18moongate_2dbrowser9responses9operation(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(pair, 0), _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGsE(pair, 1));
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Choose an operation."));
    }
  }
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(data, "status", _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "comparison-status"));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(data, "media", _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "comparison-media"));
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(data);
}
function _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(items) {
  const _p = _M0MPC15array10FixedArray5makeiGsE(items.len, (i) => {
    if (i < 0 || i >= items.len) {
      $panic();
    }
    return items.buf[i];
  });
  return _p;
}
function _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(items) {
  const _p = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(items.len, (i) => {
    if (i < 0 || i >= items.len) {
      $panic();
    }
    return items.buf[i];
  });
  return _p;
}
function _M0FP36vectie18moongate_2dbrowser9responses3nil() {
  const null_value = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
  return null_value;
}
function _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(data, pretty) {
  return pretty ? _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [data, _M0FP36vectie18moongate_2dbrowser9responses3nil(), 2])) : _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("JSON"), "stringify", [data]));
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer10operations(self, items, compare) {
  const values = new _M0TPB5ArrayGUssEE([], 0);
  _M0FP36vectie18moongate_2dbrowser3dom4each(items, (item) => {
    const verb = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "method"));
    const path = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "path"));
    const label = `${_M0MPC16string6String9to__upper(verb)} ${path}`;
    if (compare) {
      _M0MPC15array5Array4pushGUssEE(values, { _0: _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(_M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(new _M0TPB5ArrayGsE([verb, path], 2)), false), _1: label });
      return;
    } else {
      const name = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(item, "operation"), "operationId"));
      _M0MPC15array5Array4pushGUssEE(values, { _0: _M0MPC13int3Int18to__string_2einner(values.len, 10), _1: name === "" ? label : `${label} · ${name}` });
      return;
    }
  });
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, compare ? "comparison-operation" : "response-operation", values);
}
function _M0FP36vectie18moongate_2dbrowser9responses6record(v) {
  return !_M0FP36vectie18moongate_2dbrowser3dom6absent(v) && (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__object(v) && !_M0FP36vectie18moongate_2dbrowser9responses9is__array(v));
}
function _M0FP36vectie18moongate_2dbrowser9responses7strings(v) {
  const result = new _M0TPB5ArrayGsE([], 0);
  if (_M0FP36vectie18moongate_2dbrowser9responses9is__array(v)) {
    _M0FP36vectie18moongate_2dbrowser3dom4each(v, (item) => {
      _M0MPC15array5Array4pushGUssEE(result, _M0FP36vectie18moongate_2dbrowser3dom4text(item));
    });
  }
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses4keys(v) {
  return _M0FP36vectie18moongate_2dbrowser9responses6record(v) ? _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "keys", [v])) : new _M0TPB5ArrayGsE([], 0);
}
function _M0FP36vectie18moongate_2dbrowser9responses6quoted(s) {
  return _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(s, false);
}
function _M0FP36vectie18moongate_2dbrowser9responses9canonical(value, budget, depth) {
  budget.val = budget.val + 1 | 0;
  if (budget.val <= 10000 && depth <= 24) {
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(value)) {
      return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Numeric enum comparison is unsupported because JSON parsing can lose numeric precision, including nested values."));
    }
    const parts = new _M0TPB5ArrayGsE([], 0);
    if (_M0FP36vectie18moongate_2dbrowser9responses9is__array(value)) {
      const _bind = _M0FP36vectie18moongate_2dbrowser9responses6length(value);
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _bind) {
          const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses9canonical(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(value, i), budget, depth + 1 | 0);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          _M0MPC15array5Array4pushGUssEE(parts, _tmp$2);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(`[${_M0MPC15array5Array4joinGsE(parts, _M0FP36vectie18moongate_2dbrowser9responses9canonicalN6recordS1081)}]`);
    }
    if (_M0FP36vectie18moongate_2dbrowser9responses6record(value)) {
      const fields = _M0FP36vectie18moongate_2dbrowser9responses4keys(value);
      _M0MPC15array5Array4sortGsE(fields);
      const _bind = fields.len;
      const _bind$2 = fields.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const key = _bind$2[_];
          const _tmp$2 = _M0FP36vectie18moongate_2dbrowser9responses6quoted(key);
          const _bind$3 = _M0FP36vectie18moongate_2dbrowser9responses9canonical(_M0FP36vectie18moongate_2dbrowser3dom4prop(value, key), budget, depth + 1 | 0);
          let _tmp$3;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          _M0MPC15array5Array4pushGUssEE(parts, `${_tmp$2}:${_tmp$3}`);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(`{${_M0MPC15array5Array4joinGsE(parts, _M0FP36vectie18moongate_2dbrowser9responses9canonicalN6recordS1082)}}`);
    }
    return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(value, false));
  } else {
    return new _M0DTPC16result6ResultGsRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Enum comparison stopped at 10,000 values or 24 nesting levels."));
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses14sorted__unique(items) {
  const _bind = [];
  const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const result = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = items.len;
  const _bind$3 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const item = _bind$3[_];
      if (!_M0MPB3Map8containsGsbE(seen, item)) {
        _M0MPB3Map3setGsbE(seen, item, true);
        _M0MPC15array5Array4pushGUssEE(result, item);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4sortGsE(result);
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses5truth(v) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie18moongate_2dbrowser3dom6global("Boolean"), [v]);
}
function _M0FP36vectie18moongate_2dbrowser9responses12declarations(row) {
  const kind = _M0FP36vectie18moongate_2dbrowser3dom3own(row, "declaredType") ? _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "declaredType") : _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "type");
  const description = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(description, "declared", _M0FP36vectie18moongate_2dbrowser9responses9is__array(kind) ? _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(_M0FP36vectie18moongate_2dbrowser9responses14sorted__unique(_M0FP36vectie18moongate_2dbrowser9responses7strings(kind))) : kind);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(description, "nullable", _M0FP36vectie18moongate_2dbrowser9responses5truth(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "nullable")));
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "required", _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "required"));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "type", description);
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(row, "enum")) {
    const choices = _M0FP36vectie18moongate_2dbrowser3dom4prop(row, "enum");
    const entries = new _M0TPB5ArrayGsE([], 0);
    const budget = _M0MPC13ref3Ref3RefGiE(0);
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses6length(choices);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses9canonical(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(choices, i), budget, 0);
        let _tmp$2;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp$2 = _ok._0;
        } else {
          return _bind$2;
        }
        _M0MPC15array5Array4pushGUssEE(entries, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const values = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses14sorted__unique(entries);
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const item = _bind$4[_];
        const _bind$5 = _M0FP36vectie18moongate_2dbrowser9responses5parse(item);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(values, _tmp$3);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "enum", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(values));
  } else {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "enum", _M0FP36vectie18moongate_2dbrowser9responses3nil());
  }
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
}
function _M0FP36vectie18moongate_2dbrowser9responses11differencesN3addS1123(_env, kind, a, b) {
  const changes = _env._1;
  const path = _env._0;
  const entry = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(entry, "path", path);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(entry, "kind", kind);
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(a)) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "before", a);
  }
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(b)) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "after", b);
  }
  _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(changes, entry);
}
function _M0FP36vectie18moongate_2dbrowser9responses11differences(left, right) {
  const paths = new _M0TPB5ArrayGsE([], 0);
  const _bind = [];
  const before = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const after = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$2, 0, 0), undefined);
  let _bind_buf = [{ _0: left, _1: before }, { _0: right, _1: after }];
  let _bind_len = 2;
  const _bind$3 = _bind_len;
  const _bind$4 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _side = _foreach_element._0;
      const _entries = _foreach_element._1;
      const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(_side, "rows");
      const _bind$5 = _M0FP36vectie18moongate_2dbrowser9responses6length(rows);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$5) {
          const row = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(rows, i);
          const path = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "breadcrumb"));
          if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita2js5ValueE(before, path)) {
            _M0MPC15array5Array4pushGUssEE(paths, path);
          }
          const _bind$6 = _M0FP36vectie18moongate_2dbrowser9responses12declarations(row);
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_entries, path, _tmp$3);
          _tmp$2 = i + 1 | 0;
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
  const changes = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  const _bind$5 = paths.len;
  const _bind$6 = paths.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const path = _bind$6[_];
      const _env = { _0: path, _1: changes };
      if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita2js5ValueE(before, path)) {
        _M0FP36vectie18moongate_2dbrowser9responses11differencesN3addS1123(_env, "added-field", _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"), _M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(after, path));
      } else {
        if (!_M0MPB3Map8containsGsRP319moonbit_2dcommunity7rabbita2js5ValueE(after, path)) {
          _M0FP36vectie18moongate_2dbrowser9responses11differencesN3addS1123(_env, "removed-field", _M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(before, path), _M0FP36vectie18moongate_2dbrowser3dom6global("undefined"));
        } else {
          let _bind_buf$2 = ["required", "type", "enum"];
          let _bind_len$2 = 3;
          const _bind$7 = _bind_len$2;
          const _bind$8 = _bind_buf$2;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$7) {
              const key = _bind$8[_$2];
              const a = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(before, path), key);
              const b = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(after, path), key);
              const _p = _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(a, false);
              const _p$2 = _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(b, false);
              if (!(_p === _p$2)) {
                _M0FP36vectie18moongate_2dbrowser9responses11differencesN3addS1123(_env, `${key}-changed`, a, b);
              }
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(changes);
}
function _M0FP36vectie18moongate_2dbrowser9responses3get(data, key) {
  return _M0FP36vectie18moongate_2dbrowser3dom6absent(data) ? _M0FP36vectie18moongate_2dbrowser3dom6global("undefined") : _M0FP36vectie18moongate_2dbrowser3dom4prop(data, key);
}
function _M0FP36vectie18moongate_2dbrowser9responses9responses(model, index) {
  const operations = _M0FP36vectie18moongate_2dbrowser9responses3get(model, "operations");
  if (_M0FP36vectie18moongate_2dbrowser9responses9is__array(operations) && (index >= 0 && index < _M0FP36vectie18moongate_2dbrowser9responses6length(operations))) {
    const op = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(operations, index);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses3get(_M0FP36vectie18moongate_2dbrowser3dom4prop(op, "operation"), "responses"));
  } else {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Choose an operation."));
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses13valid__status(key) {
  if (key === "default") {
    return true;
  }
  if (key.length !== 3 || ((0 >>> 0 < key.length ? key.charCodeAt(0) : $oob()) < 49 || (0 >>> 0 < key.length ? key.charCodeAt(0) : $oob()) > 53)) {
    return false;
  }
  return _M0MPC16string6String11has__suffix(key, _M0FP36vectie18moongate_2dbrowser9responses13valid__statusN6recordS1175) || (1 >>> 0 < key.length ? key.charCodeAt(1) : $oob()) >= 48 && ((1 >>> 0 < key.length ? key.charCodeAt(1) : $oob()) <= 57 && ((2 >>> 0 < key.length ? key.charCodeAt(2) : $oob()) >= 48 && (2 >>> 0 < key.length ? key.charCodeAt(2) : $oob()) <= 57));
}
function _M0FP36vectie18moongate_2dbrowser9responses7choices(model, index) {
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses9responses(model, index);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  const _p = _M0FP36vectie18moongate_2dbrowser9responses4keys(_tmp);
  const _p$2 = new _M0TPB5ArrayGsE([], 0);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp$2;
  let _tmp$3 = 0;
  while (true) {
    const _p$5 = _tmp$3;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      if (_M0FP36vectie18moongate_2dbrowser9responses13valid__status(_p$6)) {
        _M0MPC15array5Array4pushGUssEE(_p$2, _p$6);
      }
      _tmp$3 = _p$5 + 1 | 0;
      continue;
    } else {
      _tmp$2 = _p$2;
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGsERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_tmp$2);
}
function _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(root, input, ancestors, strict) {
  let value = input;
  const refs = _M0MPC15array5Array4copyGsE(ancestors);
  while (true) {
    if (_M0FP36vectie18moongate_2dbrowser9responses6record(value) && _M0FP36vectie18moongate_2dbrowser3dom3own(value, "$ref")) {
      if (strict && _M0FP36vectie18moongate_2dbrowser9responses4keys(value).len !== 1) {
        return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Reference siblings are unsupported for comparison."));
      }
      const pointer = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(value, "$ref"));
      if (_M0MPC16string6String11has__prefix(pointer, _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1179)) {
        if (_M0MPC15array5Array8containsGsE(refs, pointer)) {
          return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid(`Recursive reference: ${pointer}`));
        }
        if (refs.len >= 16) {
          return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Reference depth exceeds 16."));
        }
        _M0MPC15array5Array4pushGUssEE(refs, pointer);
        value = root;
        const _it = _M0MPC16string10StringView5split(_M0MPC16string6String21clamped__view_2einner(pointer, 2, undefined), _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1180);
        while (true) {
          const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _part = _Some;
            const token = _M0MPC16string10StringView9to__owned(_part);
            const _bind$2 = token.length;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < _bind$2) {
                let _tmp$2;
                if ((i >>> 0 < token.length ? token.charCodeAt(i) : $oob()) === 126) {
                  let _tmp$3;
                  if ((i + 1 | 0) === token.length) {
                    _tmp$3 = true;
                  } else {
                    let _tmp$4;
                    const _tmp$5 = i + 1 | 0;
                    if ((_tmp$5 >>> 0 < token.length ? token.charCodeAt(_tmp$5) : $oob()) !== 48) {
                      const _tmp$6 = i + 1 | 0;
                      _tmp$4 = (_tmp$6 >>> 0 < token.length ? token.charCodeAt(_tmp$6) : $oob()) !== 49;
                    } else {
                      _tmp$4 = false;
                    }
                    _tmp$3 = _tmp$4;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid(`Invalid pointer escape: ${pointer}`));
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const key = _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(token, _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1181, _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1182), _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1183, _M0FP36vectie18moongate_2dbrowser9responses14resolve__localN6recordS1184);
            if (_M0FP36vectie18moongate_2dbrowser9responses6record(value) && _M0FP36vectie18moongate_2dbrowser3dom3own(value, key)) {
              value = _M0FP36vectie18moongate_2dbrowser3dom4prop(value, key);
            } else {
              return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid(`Unresolved local reference: ${pointer}`));
            }
            continue;
          }
        }
        if (_M0FP36vectie18moongate_2dbrowser9responses6record(value)) {
        } else {
          return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid(`Reference is not an object: ${pointer}`));
        }
      } else {
        return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Only local #/ JSON Pointer references are supported."));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGURP319moonbit_2dcommunity7rabbita2js5ValueRPB5ArrayGsEERP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok({ _0: value, _1: refs });
}
function _M0FP36vectie18moongate_2dbrowser9responses8resolved(value, refs) {
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "value", value);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "refs", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(refs));
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses6detail(model, index, status, strict) {
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses7choices(model, index);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  if (_M0MPC15array5Array8containsGsE(_tmp, status)) {
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses9responses(model, index);
    let _tmp$2;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp$2 = _ok._0;
    } else {
      return _bind$2;
    }
    const raw = _M0FP36vectie18moongate_2dbrowser3dom4prop(_tmp$2, status);
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(_M0FP36vectie18moongate_2dbrowser3dom4prop(model, "root"), raw, new _M0TPB5ArrayGsE([], 0), strict);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _response = _bind$4._0;
    const _refs = _bind$4._1;
    if (_M0FP36vectie18moongate_2dbrowser9responses6record(_response)) {
      const data = _M0FP36vectie18moongate_2dbrowser9responses8resolved(_response, _refs);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(data, "media", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(_M0FP36vectie18moongate_2dbrowser9responses4keys(_M0FP36vectie18moongate_2dbrowser3dom4prop(_response, "content"))));
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(data);
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Response is not an object."));
    }
  } else {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Choose a declared response status."));
  }
}
function _M0MP36vectie18moongate_2dbrowser9responses6Walker7example(self, name, value) {
  const entry = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(entry, "name", name);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "value", value);
  _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.examples, entry);
}
function _M0MP36vectie18moongate_2dbrowser9responses6Walker14read__examples(self, content) {
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(content, "example")) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker7example(self, "Media example", _M0FP36vectie18moongate_2dbrowser3dom4prop(content, "example"));
  }
  const examples = _M0FP36vectie18moongate_2dbrowser3dom4prop(content, "examples");
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses4keys(examples);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const name = _bind$3[_];
      _L: {
        let _bind$4;
        let _try_err;
        _L$2: {
          _L$3: {
            const _bind$5 = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(self.root, _M0FP36vectie18moongate_2dbrowser3dom4prop(examples, name), new _M0TPB5ArrayGsE([], 0), false);
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$4 = _ok._0;
            } else {
              const _err = _bind$5;
              _try_err = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          const _Invalid = _try_err;
          const _message = _Invalid._0;
          _M0MPC15array5Array4pushGUssEE(self.warnings, `${name}: ${_message}`);
          break _L;
        }
        const _example = _bind$4._0;
        if (!_M0FP36vectie18moongate_2dbrowser9responses6record(_example)) {
          _M0MPC15array5Array4pushGUssEE(self.warnings, `${name}: Example is not an object`);
        } else {
          if (_M0FP36vectie18moongate_2dbrowser3dom3own(_example, "value")) {
            _M0MP36vectie18moongate_2dbrowser9responses6Walker7example(self, name, _M0FP36vectie18moongate_2dbrowser3dom4prop(_example, "value"));
          } else {
            _M0MPC15array5Array4pushGUssEE(self.warnings, `${name}: example value unavailable; externalValue is not fetched.`);
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, message) {
  const self = _env._1;
  const path = _env._0;
  _M0MPC15array5Array4pushGUssEE(self.warnings, `${path}: ${message}`);
}
function _M0MP36vectie18moongate_2dbrowser9responses6Walker5check(self, row, schema, path) {
  const _env = { _0: path, _1: self };
  const known = new _M0TPB5ArrayGsE(["type", "properties", "required", "items", "enum", "nullable", "description", "title", "example", "examples", "default"], 11);
  const _p = _M0FP36vectie18moongate_2dbrowser9responses4keys(schema);
  const _p$2 = new _M0TPB5ArrayGsE([], 0);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let other;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      if (!_M0MPC15array5Array8containsGsE(known, _p$6)) {
        _M0MPC15array5Array4pushGUssEE(_p$2, _p$6);
      }
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      other = _p$2;
      break;
    }
  }
  if (!(other.len === 0)) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, `unsupported comparison declarations: ${_M0MPC15array5Array4joinGsE(other, _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN6recordS1236)}.`);
  }
  const types = new _M0TPB5ArrayGsE(["null", "boolean", "object", "array", "number", "integer", "string"], 7);
  const kind = _M0FP36vectie18moongate_2dbrowser3dom4prop(schema, "type");
  let valid_type;
  if (_M0MPC15array5Array8containsGsE(types, _M0FP36vectie18moongate_2dbrowser3dom4text(kind))) {
    valid_type = true;
  } else {
    let _tmp$2;
    if (_M0FP36vectie18moongate_2dbrowser9responses9is__array(kind)) {
      let _tmp$3;
      if (_M0FP36vectie18moongate_2dbrowser9responses6length(kind) > 0) {
        const _p$5 = _M0FP36vectie18moongate_2dbrowser9responses7strings(kind);
        let _tmp$4;
        let _p$6;
        _L: {
          _L$2: {
            const _p$7 = _p$5.len;
            const _p$8 = _p$5.buf;
            let _tmp$5 = 0;
            while (true) {
              const _p$9 = _tmp$5;
              if (_p$9 < _p$7) {
                const _p$10 = _p$8[_p$9];
                if (!_M0MPC15array5Array8containsGsE(types, _p$10)) {
                  _p$6 = false;
                  break _L$2;
                }
                _tmp$5 = _p$9 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$4 = true;
            break _L;
          }
          _tmp$4 = _p$6;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    valid_type = _tmp$2;
  }
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(schema, "type") && !valid_type) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, "invalid type declaration.");
  }
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(schema, "nullable") && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_M0FP36vectie18moongate_2dbrowser3dom4prop(schema, "nullable"))) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, "invalid nullable declaration.");
  }
  const choices = _M0FP36vectie18moongate_2dbrowser3dom4prop(schema, "enum");
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(schema, "enum") && (!_M0FP36vectie18moongate_2dbrowser9responses9is__array(choices) || _M0FP36vectie18moongate_2dbrowser9responses6length(choices) === 0)) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, "invalid enum declaration.");
  }
  const properties = _M0FP36vectie18moongate_2dbrowser3dom4prop(schema, "properties");
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(schema, "properties") && !_M0FP36vectie18moongate_2dbrowser9responses6record(properties)) {
    _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, "invalid properties declaration.");
  }
  const required = _M0FP36vectie18moongate_2dbrowser3dom4prop(schema, "required");
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(schema, "required")) {
    const valid = (key) => _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(key) && (_M0FP36vectie18moongate_2dbrowser9responses6record(properties) && _M0FP36vectie18moongate_2dbrowser3dom3own(properties, _M0FP36vectie18moongate_2dbrowser3dom4text(key)));
    if (!_M0FP36vectie18moongate_2dbrowser9responses9is__array(required) || !_M0FP36vectie18moongate_2dbrowser9responses5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(required, "every", [valid]))) {
      _M0MP36vectie18moongate_2dbrowser9responses6Walker5checkN4warnS1235(_env, "required entries without property schemas or invalid required declaration.");
    }
  }
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "declaredType", _M0FP36vectie18moongate_2dbrowser3dom3own(schema, "type") ? kind : _M0FP36vectie18moongate_2dbrowser9responses3nil());
}
function _M0MP36vectie18moongate_2dbrowser9responses6Walker4walk(self, raw, path, required, refs, depth) {
  let _tmp = raw;
  let _tmp$2 = path;
  let _tmp$3 = required;
  let _tmp$4 = refs;
  let _tmp$5 = depth;
  while (true) {
    const raw$2 = _tmp;
    const path$2 = _tmp$2;
    const required$2 = _tmp$3;
    const refs$2 = _tmp$4;
    const depth$2 = _tmp$5;
    if (self.rows.len >= 500) {
      if (!_M0MPC15array5Array8containsGsE(self.warnings, _M0MP36vectie18moongate_2dbrowser9responses6Walker4walkN7warningS1259)) {
        _M0MPC15array5Array4pushGUssEE(self.warnings, _M0MP36vectie18moongate_2dbrowser9responses6Walker4walkN7warningS1259);
      }
      return undefined;
    }
    if (depth$2 > 24) {
      _M0MPC15array5Array4pushGUssEE(self.warnings, `${path$2}: schema nesting stopped at 24.`);
      return undefined;
    }
    const row = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(row, "breadcrumb", path$2);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(row, "required", required$2);
    _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.rows, row);
    let _bind;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(self.root, raw$2, refs$2, self.strict);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _bind = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Invalid = _try_err;
      const _message = _Invalid._0;
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(row, "warning", _message);
      return undefined;
    }
    const _schema = _bind._0;
    const _next = _bind._1;
    if (_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(_schema)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(row, "type", _M0FP36vectie18moongate_2dbrowser9responses5truth(_schema) ? "Any value (boolean schema)" : "No values (boolean schema)");
      return undefined;
    }
    if (!_M0FP36vectie18moongate_2dbrowser9responses6record(_schema)) {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(row, "warning", "Schema is not an object or boolean.");
      return undefined;
    }
    const props = _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, "properties");
    const kind = _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, "type");
    const inferred = _M0FP36vectie18moongate_2dbrowser9responses6record(props) ? "object (inferred)" : _M0FP36vectie18moongate_2dbrowser3dom3own(_schema, "items") ? "array (inferred)" : "(unspecified)";
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "type", _M0FP36vectie18moongate_2dbrowser3dom6absent(kind) ? inferred : kind);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(row, "refs", _M0MPC15array10FixedArray5makeiGsE(_next.len - refs$2.len | 0, (i) => {
      const _bind$2 = i + refs$2.len | 0;
      if (_bind$2 < 0 || _bind$2 >= _next.len) {
        $panic();
      }
      return _next.buf[_bind$2];
    }));
    if (self.strict) {
      _M0MP36vectie18moongate_2dbrowser9responses6Walker5check(self, row, _schema, path$2);
    }
    let _bind_buf = ["description", "enum", "example", "examples", "default", "nullable", "format"];
    let _bind_len = 7;
    const _bind$2 = _bind_len;
    const _bind$3 = _bind_buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const key = _bind$3[_];
        if (_M0FP36vectie18moongate_2dbrowser3dom3own(_schema, key)) {
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, key));
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const special = new _M0TPB5ArrayGsE(["allOf", "oneOf", "anyOf", "not", "if", "then", "else", "additionalProperties", "$dynamicRef"], 9);
    const _p = new _M0TPB5ArrayGsE([], 0);
    const _p$2 = special.len;
    const _p$3 = special.buf;
    let fields;
    let _tmp$7 = 0;
    while (true) {
      const _p$4 = _tmp$7;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        if (_M0FP36vectie18moongate_2dbrowser3dom3own(_schema, _p$5)) {
          _M0MPC15array5Array4pushGUssEE(_p, _p$5);
        }
        _tmp$7 = _p$4 + 1 | 0;
        continue;
      } else {
        fields = _p;
        break;
      }
    }
    if (!(fields.len === 0)) {
      const unsupported = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      const _bind$4 = fields.len;
      const _bind$5 = fields.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const key = _bind$5[_];
          _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(unsupported, key, _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, key));
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(row, "unsupported", unsupported);
      _M0MPC15array5Array4pushGUssEE(self.warnings, `${path$2}: ${_M0MPC15array5Array4joinGsE(fields, _M0MP36vectie18moongate_2dbrowser9responses6Walker4walkN6recordS1258)} shown as raw declarations; not expanded or validated.`);
    }
    const required$3 = _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, "required");
    const _bind$4 = _M0FP36vectie18moongate_2dbrowser9responses4keys(props);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$5) {
        const key = _bind$6[_];
        const mandatory = _M0FP36vectie18moongate_2dbrowser9responses9is__array(required$3) && _M0FP36vectie18moongate_2dbrowser9responses5truth(_M0FP36vectie18moongate_2dbrowser3dom4call(required$3, "includes", [key]));
        _M0MP36vectie18moongate_2dbrowser9responses6Walker4walk(self, _M0FP36vectie18moongate_2dbrowser3dom4prop(props, key), `${path$2} / ${_M0FP36vectie18moongate_2dbrowser9responses6quoted(key)}`, mandatory, _next, depth$2 + 1 | 0);
        if (self.rows.len >= 500 && _M0MPC15array5Array8containsGsE(self.warnings, "Schema display stopped at 500 nodes.")) {
          break;
        }
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie18moongate_2dbrowser3dom3own(_schema, "items")) {
      _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(_schema, "items");
      _tmp$2 = `${path$2} / [items]`;
      _tmp$3 = false;
      _tmp$4 = _next;
      _tmp$5 = depth$2 + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses23inspect__response__data(model, index, status, media, strict) {
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses6detail(model, index, status, strict);
  let response;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    response = _ok._0;
  } else {
    return _bind;
  }
  const data = _M0FP36vectie18moongate_2dbrowser3dom4prop(response, "value");
  const desc = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "description");
  const _bind$2 = _M0FP36vectie18moongate_2dbrowser3dom4prop(model, "root");
  const _bind$3 = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  const _bind$4 = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  const _bind$5 = new _M0TPB5ArrayGsE([], 0);
  const walker = new _M0TP36vectie18moongate_2dbrowser9responses6Walker(_bind$2, _bind$3, _bind$4, _bind$5, strict);
  const formats = _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "media"));
  if (formats.len === 0) {
    _M0MPC15array5Array4pushGUssEE(_bind$5, "No response content is declared.");
  } else {
    if (_M0MPC15array5Array8containsGsE(formats, media)) {
      const content = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "content"), media);
      if (_M0FP36vectie18moongate_2dbrowser9responses6record(content)) {
        if (!strict) {
          _M0MP36vectie18moongate_2dbrowser9responses6Walker14read__examples(walker, content);
        }
        if (_M0FP36vectie18moongate_2dbrowser3dom3own(content, "schema")) {
          _M0MP36vectie18moongate_2dbrowser9responses6Walker4walk(walker, _M0FP36vectie18moongate_2dbrowser3dom4prop(content, "schema"), "response", false, new _M0TPB5ArrayGsE([], 0), 0);
        } else {
          _M0MPC15array5Array4pushGUssEE(_bind$5, "No schema is declared for this media type.");
        }
      } else {
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Media entry is not an object."));
      }
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Choose a declared media type."));
    }
  }
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "description", _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(desc) ? _M0FP36vectie18moongate_2dbrowser3dom4text(desc) : "(No response description)");
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "rows", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "warnings", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(_bind$5));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "examples", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$4));
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
}
function _M0FP36vectie18moongate_2dbrowser9responses5state(name) {
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "state", name);
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses6issues(messages) {
  const result = _M0FP36vectie18moongate_2dbrowser9responses5state("indeterminate");
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "issues", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(messages));
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses15selected__model(model, selection) {
  const verb = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(selection, "method"));
  const path = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(selection, "path"));
  const root = _M0FP36vectie18moongate_2dbrowser9responses3get(model, "root");
  const paths = _M0FP36vectie18moongate_2dbrowser9responses3get(root, "paths");
  if (!_M0MPC15array5Array8containsGsE(_M0FP36vectie18moongate_2dbrowser9responses5verbs, verb) || !_M0FP36vectie18moongate_2dbrowser3dom3own(paths, path)) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses3nil());
  }
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(root, _M0FP36vectie18moongate_2dbrowser3dom4prop(paths, path), new _M0TPB5ArrayGsE([], 0), true);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _item = _bind$2._0;
  if (_M0FP36vectie18moongate_2dbrowser9responses6record(_item)) {
    if (!_M0FP36vectie18moongate_2dbrowser3dom3own(_item, verb)) {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses3nil());
    }
    const data = _M0FP36vectie18moongate_2dbrowser3dom4prop(_item, verb);
    if (_M0FP36vectie18moongate_2dbrowser9responses6record(data) && !_M0FP36vectie18moongate_2dbrowser3dom3own(data, "$ref")) {
      const entry = _M0FP36vectie18moongate_2dbrowser9responses9operation(verb, path);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "operation", data);
      const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "root", root);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "operations", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([entry], 1)));
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Operation is invalid or uses an unsupported reference."));
    }
  } else {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Path item is not an object."));
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses13inspect__side(model, selection) {
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses15selected__model(model, selection);
  let side;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    side = _ok._0;
  } else {
    return _bind;
  }
  if (_M0FP36vectie18moongate_2dbrowser3dom6absent(side)) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses5state("missing-operation"));
  }
  const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses9responses(side, 0);
  let declarations;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    declarations = _ok._0;
  } else {
    return _bind$2;
  }
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(declarations) && !_M0FP36vectie18moongate_2dbrowser9responses6record(declarations)) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Responses declaration is not an object."));
  }
  const status = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(selection, "status"));
  const _bind$3 = _M0FP36vectie18moongate_2dbrowser9responses7choices(side, 0);
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  if (!_M0MPC15array5Array8containsGsE(_tmp, status)) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses5state("missing-status"));
  }
  const _bind$4 = _M0FP36vectie18moongate_2dbrowser9responses6detail(side, 0, status, true);
  let response;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    response = _ok._0;
  } else {
    return _bind$4;
  }
  const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(response, "value");
  if (_M0FP36vectie18moongate_2dbrowser3dom3own(value, "content") && !_M0FP36vectie18moongate_2dbrowser9responses6record(_M0FP36vectie18moongate_2dbrowser3dom4prop(value, "content"))) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Response content is not an object."));
  }
  const media = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(selection, "media"));
  if (!_M0MPC15array5Array8containsGsE(_M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "media")), media)) {
    const result = _M0FP36vectie18moongate_2dbrowser9responses5state("missing-media");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "declaredMedia", _M0FP36vectie18moongate_2dbrowser3dom4prop(response, "media"));
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
  }
  const _bind$5 = _M0FP36vectie18moongate_2dbrowser9responses23inspect__response__data(side, 0, status, media, true);
  let data;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    data = _ok._0;
  } else {
    return _bind$5;
  }
  const problems = _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "warnings"));
  const rows = _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "rows");
  _M0FP36vectie18moongate_2dbrowser3dom4each(rows, (row) => {
    if (_M0FP36vectie18moongate_2dbrowser3dom3own(row, "warning")) {
      _M0MPC15array5Array4pushGUssEE(problems, `${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "breadcrumb"))}: ${_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(row, "warning"))}`);
      return;
    } else {
      return;
    }
  });
  if (!(problems.len === 0)) {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0FP36vectie18moongate_2dbrowser9responses6issues(problems));
  }
  const result = _M0FP36vectie18moongate_2dbrowser9responses5state("inspected");
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "rows", rows);
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
}
function _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, outcome, summary, changes) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "changes", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(changes));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "outcome", outcome);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "summary", summary);
  return result;
}
function _M0FP36vectie18moongate_2dbrowser9responses10comparison(left, right, selection) {
  let a;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP36vectie18moongate_2dbrowser9responses13inspect__side(left, selection);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        a = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Invalid = _try_err;
    const _s = _Invalid._0;
    a = _M0FP36vectie18moongate_2dbrowser9responses6issues(new _M0TPB5ArrayGsE([_s], 1));
  }
  let b;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP36vectie18moongate_2dbrowser9responses13inspect__side(right, selection);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        b = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    const _Invalid = _try_err$2;
    const _s = _Invalid._0;
    b = _M0FP36vectie18moongate_2dbrowser9responses6issues(new _M0TPB5ArrayGsE([_s], 1));
  }
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "selection", _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("Object"), "assign", [_M0FP36vectie18moongate_2dbrowser3dom3obj(), selection]));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGAsE(result, "scope", "Declared fields, required, type/nullable and enum only. No compatibility verdict.");
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "left", a);
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "right", b);
  const states = new _M0TPB5ArrayGsE([_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(a, "state")), _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(b, "state"))], 2);
  if (_M0MPC15array5Array8containsGsE(states, "indeterminate")) {
    return _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, "indeterminate", "Comparison indeterminate. No added/removed or unchanged conclusion is available.", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0));
  }
  let _tmp;
  let _p;
  _L$3: {
    _L$4: {
      const _p$2 = states.len;
      const _p$3 = states.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (!(_p$5 === "inspected")) {
            _p = false;
            break _L$4;
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = true;
      break _L$3;
    }
    _tmp = _p;
  }
  if (!_tmp) {
    return _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, "missing-selection", "The exact operation, status or media type is missing on one or both sides. No field comparison was made.", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0));
  }
  let changes;
  let _try_err$3;
  _L$4: {
    _L$5: {
      const _bind = _M0FP36vectie18moongate_2dbrowser9responses11differences(a, b);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        changes = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$5;
      }
      break _L$4;
    }
    const _Invalid = _try_err$3;
    const _s = _Invalid._0;
    return _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, "indeterminate", `${_s} Comparison indeterminate.`, new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0));
  }
  return changes.len === 0 ? _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, "no-differences-in-inspected-declarations", "No differences in inspected field, required, type/nullable and enum declarations. Other contract behavior is not compared.", new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0)) : _M0FP36vectie18moongate_2dbrowser9responses10comparisonN6finishS1354(result, "differences", "Declared response field differences found.", changes);
}
function _M0FP36vectie18moongate_2dbrowser9responses19comparison__options(left, right, selection) {
  const operations = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  const _bind = [];
  const seen = _M0MPB3Map3MapGUssEbE(new _M0TPB9ArrayViewGUUssEbEE(_bind, 0, 0), undefined);
  const statuses = new _M0TPB5ArrayGsE([], 0);
  const media = new _M0TPB5ArrayGsE([], 0);
  let _bind_buf = [left, right];
  let _bind_len = 2;
  const _bind$2 = _bind_len;
  const _bind$3 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const model = _bind$3[_];
      _L: {
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(model)) {
          break _L;
        }
        _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4prop(model, "operations"), (op) => {
          const verb = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(op, "method"));
          const path = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(op, "path"));
          if (!_M0MPB3Map8containsGUssEbE(seen, { _0: verb, _1: path })) {
            _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(operations, _M0FP36vectie18moongate_2dbrowser9responses9operation(verb, path));
            _M0MPB3Map3setGUssEbE(seen, { _0: verb, _1: path }, true);
            return;
          } else {
            return;
          }
        });
        let side;
        let _try_err;
        _L$2: {
          _L$3: {
            const _bind$4 = _M0FP36vectie18moongate_2dbrowser9responses15selected__model(model, selection);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              side = _ok._0;
            } else {
              const _err = _bind$4;
              _try_err = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          break _L;
        }
        if (_M0FP36vectie18moongate_2dbrowser3dom6absent(side)) {
          break _L;
        }
        let selected;
        let _try_err$2;
        _L$3: {
          _L$4: {
            const _bind$4 = _M0FP36vectie18moongate_2dbrowser9responses7choices(side, 0);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              selected = _ok._0;
            } else {
              const _err = _bind$4;
              _try_err$2 = _err._0;
              break _L$4;
            }
            break _L$3;
          }
          break _L;
        }
        const _bind$4 = selected.len;
        const _bind$5 = selected.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const status = _bind$5[_$2];
            if (!_M0MPC15array5Array8containsGsE(statuses, status)) {
              _M0MPC15array5Array4pushGUssEE(statuses, status);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let response;
        let _try_err$3;
        _L$4: {
          _L$5: {
            const _bind$6 = _M0FP36vectie18moongate_2dbrowser9responses6detail(side, 0, _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(selection, "status")), true);
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              response = _ok._0;
            } else {
              const _err = _bind$6;
              _try_err$3 = _err._0;
              break _L$5;
            }
            break _L$4;
          }
          break _L;
        }
        const _bind$6 = _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(response, "media"));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$7) {
            const mime = _bind$8[_$2];
            if (!_M0MPC15array5Array8containsGsE(media, mime)) {
              _M0MPC15array5Array4pushGUssEE(media, mime);
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "operations", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(operations));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "statuses", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(statuses));
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "media", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(media));
  return result;
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compare(self, level) {
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "comparison-detail", "");
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "comparison-warning", "");
  if (_M0FP36vectie18moongate_2dbrowser3dom6absent(self.before) || _M0FP36vectie18moongate_2dbrowser3dom6absent(self.after)) {
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, true, "Load both specifications to compare.");
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(undefined);
  }
  if (_M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 0)) {
    const data = _M0FP36vectie18moongate_2dbrowser9responses19comparison__options(self.before, self.after, _M0FP36vectie18moongate_2dbrowser9responses3nil());
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer10operations(self, _M0FP36vectie18moongate_2dbrowser3dom4prop(data, "operations"), true);
  }
  let _bind_buf = [_M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN5tupleS1420, _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN5tupleS1421];
  let _bind_len = 2;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _id = _foreach_element._1;
      _L: {
        if (_M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 3) || _M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 2) && _key === "statuses") {
          break _L;
        }
        const _tmp$2 = self.before;
        const _tmp$3 = self.after;
        const _bind$3 = _M0MP36vectie18moongate_2dbrowser9responses8Explorer9selection(self);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const data = _M0FP36vectie18moongate_2dbrowser9responses19comparison__options(_tmp$2, _tmp$3, _tmp$4);
        const _p = _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, _key));
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGUssEE(_p.len);
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$5 = 0;
        while (true) {
          const _p$5 = _tmp$5;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = { _0: _p$6, _1: _p$6 };
            _p$2.buf[_p$5] = _p$7;
            _tmp$5 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, _id, _p$2);
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "comparison-operation") === "") {
    const warnings = _M0IPC15array5ArrayPB3Add3addGsE(_M0IPC15array5ArrayPB3Add3addGsE(new _M0TPB5ArrayGsE(["No selectable operations. Comparison unavailable."], 1), _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.before, "warnings"))), _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.after, "warnings")));
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "comparison-warning", _M0MPC15array5Array4joinGsE(warnings, _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compareN6recordS1422));
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(undefined);
  }
  const _tmp$2 = self.before;
  const _tmp$3 = self.after;
  const _bind$3 = _M0MP36vectie18moongate_2dbrowser9responses8Explorer9selection(self);
  let _tmp$4;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$4 = _ok._0;
  } else {
    return _bind$3;
  }
  const data = _M0FP36vectie18moongate_2dbrowser9responses10comparison(_tmp$2, _tmp$3, _tmp$4);
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "comparison-detail", _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(data, true));
  return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "comparison-warning", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "summary"))));
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer13inspect__data(self, level) {
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-detail", "");
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", "");
  if (_M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 0) || _M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 1)) {
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, "response-status", new _M0TPB5ArrayGUssEE([], 0));
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGRP36vectie18moongate_2dbrowser9responses7RefreshE(level, 3)) {
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, "response-media", new _M0TPB5ArrayGUssEE([], 0));
  }
  if (_M0FP36vectie18moongate_2dbrowser3dom6absent(self.before) || _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "response-operation") === "") {
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(undefined);
  }
  const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6global("Number");
  const _p = _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "response-operation");
  const index = _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueiE(_tmp, [_p]);
  if (_M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 0) || _M0IP36vectie18moongate_2dbrowser9responses7RefreshPB2Eq5equal(level, 1)) {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses7choices(self.before, index);
    let _p$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _p$2 = _ok._0;
    } else {
      return _bind;
    }
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGUssEE(_p$2.len);
    const _p$4 = _p$2.len;
    const _p$5 = _p$2.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$6 = _tmp$2;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = { _0: _p$7, _1: _p$7 };
        _p$3.buf[_p$6] = _p$8;
        _tmp$2 = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, "response-status", _p$3);
  }
  const status = _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "response-status");
  if (status === "") {
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", "No declared responses for this operation.");
    return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(undefined);
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGRP36vectie18moongate_2dbrowser9responses7RefreshE(level, 3)) {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses6detail(self.before, index, status, false);
    let data;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      data = _ok._0;
    } else {
      return _bind;
    }
    const _p$2 = _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "media"));
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGUssEE(_p$2.len);
    const _p$4 = _p$2.len;
    const _p$5 = _p$2.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$6 = _tmp$2;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = { _0: _p$7, _1: _p$7 };
        _p$3.buf[_p$6] = _p$8;
        _tmp$2 = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7options(self, "response-media", _p$3);
  }
  const _bind = _M0FP36vectie18moongate_2dbrowser9responses23inspect__response__data(self.before, index, status, _M0MP36vectie18moongate_2dbrowser9responses8Explorer5value(self, "response-media"), false);
  let data;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    data = _ok._0;
  } else {
    return _bind;
  }
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-detail", _M0FP36vectie18moongate_2dbrowser9responses17stringify_2einner(data, true));
  const warnings = _M0IPC15array5ArrayPB3Add3addGsE(_M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.before, "warnings")), _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(data, "warnings")));
  return new _M0DTPC16result6ResultGuRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(_M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", _M0MPC15array5Array4joinGsE(warnings, _M0MP36vectie18moongate_2dbrowser9responses8Explorer13inspect__dataN6recordS1440)));
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer7refresh(self, compare, level) {
  if (compare) {
    let _try_err;
    _L: {
      const _bind = _M0MP36vectie18moongate_2dbrowser9responses8Explorer7compare(self, level);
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
    const _s = _Invalid._0;
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, true, `Comparison unavailable: ${_s}`);
    return;
  } else {
    let _try_err;
    _L: {
      const _bind = _M0MP36vectie18moongate_2dbrowser9responses8Explorer13inspect__data(self, level);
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
    const _s = _Invalid._0;
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-detail", "");
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", _s);
    return;
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses4load(raw) {
  const args = [];
  const encoder = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("TextEncoder"), args);
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(raw) && (_M0FP36vectie18moongate_2dbrowser9responses6length(raw) <= 4194304 && _M0FP36vectie18moongate_2dbrowser9responses6length(_M0FP36vectie18moongate_2dbrowser3dom4call(encoder, "encode", [raw])) <= 4194304)) {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses5parse(_M0FP36vectie18moongate_2dbrowser3dom4text(raw));
    let root;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      root = _ok._0;
    } else {
      return _bind;
    }
    const paths = _M0FP36vectie18moongate_2dbrowser9responses3get(root, "paths");
    const version = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser9responses3get(root, "openapi"));
    if (_M0FP36vectie18moongate_2dbrowser9responses6record(root) && ((_M0MPC16string6String11has__prefix(version, _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1461) || _M0MPC16string6String11has__prefix(version, _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1462)) && _M0FP36vectie18moongate_2dbrowser9responses6record(paths))) {
      const operations = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
      const warnings = new _M0TPB5ArrayGsE([], 0);
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses4keys(paths);
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const path = _bind$4[_];
          _L: {
            if (!_M0MPC16string6String11has__prefix(path, _M0FP36vectie18moongate_2dbrowser9responses4loadN6recordS1463)) {
              break _L;
            }
            let _bind$5;
            let _try_err;
            _L$2: {
              _L$3: {
                const _bind$6 = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(root, _M0FP36vectie18moongate_2dbrowser3dom4prop(paths, path), new _M0TPB5ArrayGsE([], 0), false);
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _bind$5 = _ok._0;
                } else {
                  const _err = _bind$6;
                  _try_err = _err._0;
                  break _L$3;
                }
                break _L$2;
              }
              const _Invalid = _try_err;
              const _message = _Invalid._0;
              _M0MPC15array5Array4pushGUssEE(warnings, `${path}: ${_message}`);
              break _L;
            }
            const _item = _bind$5._0;
            if (!_M0FP36vectie18moongate_2dbrowser9responses6record(_item)) {
              _M0MPC15array5Array4pushGUssEE(warnings, `${path}: path item is not an object`);
              break _L;
            }
            const _bind$6 = _M0FP36vectie18moongate_2dbrowser9responses5verbs.len;
            const _bind$7 = _M0FP36vectie18moongate_2dbrowser9responses5verbs.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$6) {
                const verb = _bind$7[_$2];
                _L$3: {
                  if (!_M0FP36vectie18moongate_2dbrowser3dom3own(_item, verb)) {
                    break _L$3;
                  }
                  const value = _M0FP36vectie18moongate_2dbrowser3dom4prop(_item, verb);
                  if (!_M0FP36vectie18moongate_2dbrowser9responses6record(value)) {
                    _M0MPC15array5Array4pushGUssEE(warnings, `${verb} ${path}: operation is not an object`);
                    break _L$3;
                  }
                  const entry = _M0FP36vectie18moongate_2dbrowser9responses9operation(verb, path);
                  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(entry, "operation", value);
                  _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(operations, entry);
                  if (operations.len > 2000) {
                    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("At most 2,000 operations are supported."));
                  }
                  break _L$3;
                }
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const result = _M0FP36vectie18moongate_2dbrowser3dom3obj();
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "root", root);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "operations", _M0FP36vectie18moongate_2dbrowser9responses5arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(operations));
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(result, "warnings", _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(warnings));
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE2Ok(result);
    } else {
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Expected OpenAPI 3.0.x or 3.1.x JSON with paths."));
    }
  } else {
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie18moongate_2dbrowser9responses9SpecErrorE3Err(new _M0DTPC15error5Error61vectie_2fmoongate_2dbrowser_2fresponses_2eSpecError_2eInvalid("Use JSON up to 4 MiB."));
  }
}
function _M0MP36vectie18moongate_2dbrowser9responses8Explorer4read(self, compare) {
  _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, true, "Load both specifications to compare.");
  if (compare) {
    self.after = _M0FP36vectie18moongate_2dbrowser9responses3nil();
    let _tmp;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP36vectie18moongate_2dbrowser9responses4load(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, "comparison-input"), "value"));
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Invalid = _try_err;
      const _s = _Invalid._0;
      _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, true, `Comparison unavailable: ${_s}`);
      return undefined;
    }
    self.after = _tmp;
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7refresh(self, true, 0);
    return;
  } else {
    self.before = _M0FP36vectie18moongate_2dbrowser9responses3nil();
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(self, false, "");
    let _tmp;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FP36vectie18moongate_2dbrowser9responses4load(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(self, "response-input"), "value"));
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const _Invalid = _try_err;
      const _s = _Invalid._0;
      _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", _s);
      return undefined;
    }
    self.before = _tmp;
    const items = _M0FP36vectie18moongate_2dbrowser3dom4prop(self.before, "operations");
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer10operations(self, items, false);
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7refresh(self, true, 0);
    _M0MP36vectie18moongate_2dbrowser9responses8Explorer7refresh(self, false, 0);
    if (_M0FP36vectie18moongate_2dbrowser9responses6length(items) === 0) {
      const warnings = _M0IPC15array5ArrayPB3Add3addGsE(new _M0TPB5ArrayGsE(["No operations found."], 1), _M0FP36vectie18moongate_2dbrowser9responses7strings(_M0FP36vectie18moongate_2dbrowser3dom4prop(self.before, "warnings")));
      _M0MP36vectie18moongate_2dbrowser9responses8Explorer5write(self, "response-warning", _M0MPC15array5Array4joinGsE(warnings, _M0MP36vectie18moongate_2dbrowser9responses8Explorer4readN6recordS1494));
      return;
    } else {
      return;
    }
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses7install(document) {
  const ui = new _M0TP36vectie18moongate_2dbrowser9responses8Explorer(document, _M0FP36vectie18moongate_2dbrowser9responses3nil(), _M0FP36vectie18moongate_2dbrowser9responses3nil());
  let _bind_buf = [false, true];
  let _bind_len = 2;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const compare = _bind$2[_];
      const prefix = compare ? "comparison-" : "response-";
      _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(ui, `${prefix}load`), "click", () => {
        _M0MP36vectie18moongate_2dbrowser9responses8Explorer4read(ui, compare);
      });
      _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(ui, `${prefix}input`), "input", () => {
        if (compare) {
          ui.after = _M0FP36vectie18moongate_2dbrowser9responses3nil();
          _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(ui, true, "After input changed. Load it again to compare.");
          return;
        } else {
          ui.before = _M0FP36vectie18moongate_2dbrowser9responses3nil();
          _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(ui, true, "Before input changed. Load it again to compare.");
          _M0MP36vectie18moongate_2dbrowser9responses8Explorer5reset(ui, false, "Input changed. Load the specification again.");
          return;
        }
      });
      let _bind_buf$2 = [_M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1507, _M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1508, _M0FP36vectie18moongate_2dbrowser9responses7installN5tupleS1509];
      let _bind_len$2 = 3;
      const _bind$3 = _bind_len$2;
      const _bind$4 = _bind_buf$2;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$3) {
          const _foreach_element = _bind$4[_$2];
          const _key = _foreach_element._0;
          const _level = _foreach_element._1;
          _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0MP36vectie18moongate_2dbrowser9responses8Explorer4node(ui, `${prefix}${_key}`), "change", () => {
            _M0MP36vectie18moongate_2dbrowser9responses8Explorer7refresh(ui, compare, _level);
          });
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP36vectie18moongate_2dbrowser9responses7resolve(root, input, ancestors, strict) {
  let _bind;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$2 = _M0FP36vectie18moongate_2dbrowser9responses14resolve__local(root, input, _M0FP36vectie18moongate_2dbrowser9responses7strings(ancestors), _M0FP36vectie18moongate_2dbrowser9responses5truth(strict));
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _bind = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Invalid = _try_err;
    const _s = _Invalid._0;
    _bind = $panic(_s);
  }
  const _value = _bind._0;
  const _refs = _bind._1;
  return _M0FP36vectie18moongate_2dbrowser9responses8resolved(_value, _refs);
}
function _M0FP36vectie18moongate_2dbrowser9responses19load__specification(raw) {
  let _try_err;
  _L: {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses4load(raw);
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
  const _s = _Invalid._0;
  return $panic(_s);
}
function _M0FP36vectie18moongate_2dbrowser9responses17response__choices(model, index) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP36vectie18moongate_2dbrowser9responses7choices(model, index);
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
    const _Invalid = _try_err;
    const _s = _Invalid._0;
    result = $panic(_s);
  }
  return _M0FP36vectie18moongate_2dbrowser9responses5arrayGsE(result);
}
function _M0FP36vectie18moongate_2dbrowser9responses16response__detail(model, index, status, strict) {
  let _try_err;
  _L: {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses6detail(model, index, status, _M0FP36vectie18moongate_2dbrowser9responses5truth(strict));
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
  const _s = _Invalid._0;
  return $panic(_s);
}
function _M0FP36vectie18moongate_2dbrowser9responses17inspect__response(model, index, status, media, strict) {
  let _try_err;
  _L: {
    const _bind = _M0FP36vectie18moongate_2dbrowser9responses23inspect__response__data(model, index, status, media, _M0FP36vectie18moongate_2dbrowser9responses5truth(strict));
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
  const _s = _Invalid._0;
  return $panic(_s);
}
function _M0FP36vectie18moongate_2dbrowser9responses19comparison__choices(left, right, selection) {
  return _M0FP36vectie18moongate_2dbrowser9responses19comparison__options(left, right, selection);
}
function _M0FP36vectie18moongate_2dbrowser9responses18compare__responses(left, right, selection) {
  return _M0FP36vectie18moongate_2dbrowser9responses10comparison(left, right, selection);
}
function _M0FP36vectie18moongate_2dbrowser9responses17install__explorer(document) {
  _M0FP36vectie18moongate_2dbrowser9responses7install(document);
}
export { _M0FP36vectie18moongate_2dbrowser9responses7resolve as resolve, _M0FP36vectie18moongate_2dbrowser9responses19load__specification as loadSpecification, _M0FP36vectie18moongate_2dbrowser9responses17response__choices as responseChoices, _M0FP36vectie18moongate_2dbrowser9responses16response__detail as responseDetail, _M0FP36vectie18moongate_2dbrowser9responses17inspect__response as inspectResponse, _M0FP36vectie18moongate_2dbrowser9responses19comparison__choices as comparisonChoices, _M0FP36vectie18moongate_2dbrowser9responses18compare__responses as compareResponses, _M0FP36vectie18moongate_2dbrowser9responses17install__explorer as installExplorer }
