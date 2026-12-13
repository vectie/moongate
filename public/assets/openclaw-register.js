// Generated from MoonBit in browser/register. See browser/README.md.
(() => {
  function _M0TPB5ArrayGUsssEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB13StringBuilder(param0) {
    this.val = param0;
  }
  class $PanicError extends Error {}
  function $panic(message) {
    throw new $PanicError(message);
  }
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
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
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS286 = { _0: "基础信息", _1: "填写姓名、邮箱与机构", _2: "先填写姓名、邮箱与机构" };
  var _M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS287 = { _0: "赛道与材料", _1: "选赛道并补齐作品资料", _2: "基础信息已完成，继续选择赛道并补齐材料" };
  var _M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS288 = { _0: "确认提交", _1: "同意协议并完成报名", _2: "资料已经就绪，确认协议后即可提交" };
  var _M0FP36vectie18moongate_2dbrowser8register5steps = new _M0TPB5ArrayGUsssEE([_M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS286, _M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS287, _M0FP36vectie18moongate_2dbrowser8register5stepsN5tupleS288], 3);
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0MPC16string6String4trimN6recordS206 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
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
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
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
      chars = _M0MPC16string6String4trimN6recordS206;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self;
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(self, key) {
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
  function _M0FP36vectie18moongate_2dbrowser3dom6by__id(id) {
    return _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "getElementById", [id]);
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
  function _M0FP36vectie18moongate_2dbrowser8register12track__title(id) {
    switch (id) {
      case "academic": {
        return "🎓 学术龙虾 · 做科研的最强搭档";
      }
      case "productivity": {
        return "⚡ 生产力龙虾 · 一人成军的效率引擎";
      }
      case "life": {
        return "🏠 生活龙虾 · 把日子过好";
      }
      default: {
        return "";
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser8register13current__step(value) {
    let _bind_buf = ["fullName", "email", "organization"];
    let _bind_len = 3;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const _p = _M0MPC16string6String4trim(value(key), undefined);
        if ((_p.end - _p.start | 0) === 0) {
          return 1;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _bind_buf$2 = ["track", "projectTitle", "projectDescription", "pdfUrl", "videoUrl", "posterUrl"];
    let _bind_len$2 = 6;
    const _bind$3 = _bind_len$2;
    const _bind$4 = _bind_buf$2;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const key = _bind$4[_];
        const _p = _M0MPC16string6String4trim(value(key), undefined);
        if ((_p.end - _p.start | 0) === 0) {
          return 2;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 3;
  }
  function _M0FP36vectie18moongate_2dbrowser8register16render__progress(form) {
    const data = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("FormData"), [form]);
    const current = _M0FP36vectie18moongate_2dbrowser8register13current__step((name) => _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4call(data, "get", [name])));
    const _tmp = _M0FP36vectie18moongate_2dbrowser3dom6by__id("progress-copy");
    const _bind = current - 1 | 0;
    if (_bind < 0 || _bind >= _M0FP36vectie18moongate_2dbrowser8register5steps.len) {
      $panic();
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_tmp, "textContent", _M0FP36vectie18moongate_2dbrowser8register5steps.buf[_bind]._2);
    const desktop = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const mobile = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _bind$2 = _M0FP36vectie18moongate_2dbrowser8register5steps.len;
    const _bind$3 = _M0FP36vectie18moongate_2dbrowser8register5steps.buf;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$2) {
        const _foreach_element = _bind$3[i];
        const _name = _foreach_element._0;
        const _detail = _foreach_element._1;
        const index = i + 1 | 0;
        const done = current > index;
        const state = done ? "is-done" : current === index ? "is-current" : "";
        const mark = done ? "✓" : _M0MPC13int3Int18to__string_2einner(index, 10);
        let summary;
        if (done) {
          summary = "已完成";
        } else {
          if (index === current) {
            summary = "当前步骤";
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "步骤 ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
            summary = _string_builder.val;
          }
        }
        const rail = done ? "is-done" : "";
        let link;
        if (index < _M0FP36vectie18moongate_2dbrowser8register5steps.len) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<div class=\"step-line ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, rail);
          const _p$2 = "\"></div>";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          link = _string_builder.val;
        } else {
          link = "";
        }
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<div class=\"step\">\n  <div class=\"step-rail\">\n    <div class=\"step-node ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, state);
        const _p$2 = "\">";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, mark);
        const _p$3 = "</div>";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, link);
        const _p$4 = "\n  </div>\n  <div class=\"step-copy\"><small>";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, summary);
        const _p$5 = "</small><strong>";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _name);
        const _p$6 = "</strong><p>";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _detail);
        const _p$7 = "</p></div>\n</div>";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        const _p$8 = _string_builder.val;
        desktop.val = `${desktop.val}${_p$8}`;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$9 = "<div class=\"progress-chip ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, state);
        const _p$10 = "\">";
        _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, mark);
        const _p$11 = ". ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _name);
        const _p$12 = "</div>";
        _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
        const _p$13 = _string_builder$2.val;
        mobile.val = `${mobile.val}${_p$13}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_M0FP36vectie18moongate_2dbrowser3dom6by__id("progress-panel"), "innerHTML", desktop.val);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_M0FP36vectie18moongate_2dbrowser3dom6by__id("progress-mobile"), "innerHTML", mobile.val);
  }
  function _M0FP36vectie18moongate_2dbrowser8register10valid__url(value, required) {
    const raw = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(value, undefined));
    if (raw === "") {
      return !required;
    }
    let url;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(() => _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moongate_2dbrowser3dom6global("URL"), [raw]), undefined);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          url = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return false;
    }
    const _bind = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(url, "protocol"));
    switch (_bind) {
      case "http:": {
        return true;
      }
      case "https:": {
        return true;
      }
      default: {
        return false;
      }
    }
  }
  function _M0FP36vectie18moongate_2dbrowser8register14error__message(message) {
    const node = _M0FP36vectie18moongate_2dbrowser3dom6by__id("form-error");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(node, "hidden", message === "");
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(node, "textContent", message);
  }
  function _M0FP36vectie18moongate_2dbrowser8register8validate(form, track) {
    let invalid = false;
    let _bind_buf = ["pdfUrl", "videoUrl", "posterUrl", "repoUrl"];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const key = _bind$2[_];
        const input = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(form, "elements"), key);
        const _tmp$2 = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(input, "value"));
        const _p = "repoUrl";
        const ok = _M0FP36vectie18moongate_2dbrowser8register10valid__url(_tmp$2, !(key === _p));
        const _p$2 = ".field";
        const field = _M0FP36vectie18moongate_2dbrowser3dom4call(input, "closest", [_p$2]);
        if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(field)) {
          _M0FP36vectie18moongate_2dbrowser3dom6toggle(field, "is-invalid", !ok);
        }
        if (!ok) {
          invalid = true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const agreed = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGbE(_M0FP36vectie18moongate_2dbrowser3dom6by__id("agree"), "checked");
    let message;
    const _p = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(track, "value"));
    if (_p === "") {
      message = "请选择一个参赛赛道。";
    } else {
      message = invalid ? "请确保所有链接都可以正常访问后再提交。" : !agreed ? "请先勾选同意参赛协议。" : "";
    }
    _M0FP36vectie18moongate_2dbrowser8register14error__message(message);
    return message === "" && _M0FP36vectie18moongate_2dbrowser3dom4call(form, "reportValidity", []);
  }
  function _M0FP36vectie18moongate_2dbrowser8register11scroll__top() {
    const options = _M0FP36vectie18moongate_2dbrowser3dom3obj();
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(options, "top", 0);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(options, "behavior", "smooth");
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "scrollTo", [options]);
  }
  function _M0FP36vectie18moongate_2dbrowser8register13show__success(track) {
    const page = _M0FP36vectie18moongate_2dbrowser3dom5query(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), ".page-main");
    const template = _M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6by__id("success-template"), "content");
    const success = _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(template, "firstElementChild"), "cloneNode", [true]);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(_M0FP36vectie18moongate_2dbrowser3dom5query(success, "#success-track"), "textContent", _M0FP36vectie18moongate_2dbrowser8register12track__title(_M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(track, "value"))));
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0FP36vectie18moongate_2dbrowser3dom5query(success, "#restart-button"), "click", () => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(success, "remove", []);
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(page, "hidden", false);
      _M0FP36vectie18moongate_2dbrowser8register11scroll__top();
    });
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(page, "hidden", true);
    _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom6global("document"), "body"), "appendChild", [success]);
    _M0FP36vectie18moongate_2dbrowser8register11scroll__top();
  }
  function _M0FP36vectie18moongate_2dbrowser8register14install__termsN4edgeS359(rect, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(rect, key);
  }
  function _M0FP36vectie18moongate_2dbrowser8register14install__terms() {
    const dialog = _M0FP36vectie18moongate_2dbrowser3dom6by__id("terms-dialog");
    const backdrop = _M0FP36vectie18moongate_2dbrowser3dom6by__id("terms-backdrop");
    const close = () => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(backdrop, "hidden", true);
      _M0FP36vectie18moongate_2dbrowser3dom4call(dialog, "close", []);
    };
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0FP36vectie18moongate_2dbrowser3dom6by__id("open-terms"), "click", () => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(backdrop, "hidden", false);
      _M0FP36vectie18moongate_2dbrowser3dom4call(dialog, "showModal", []);
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(_M0FP36vectie18moongate_2dbrowser3dom6by__id("close-terms"), "click", close);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(backdrop, "click", close);
    _M0FP36vectie18moongate_2dbrowser3dom6listen(dialog, "close", () => {
      _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(backdrop, "hidden", true);
    });
    _M0FP36vectie18moongate_2dbrowser3dom2on(dialog, "click", (event) => {
      const rect = _M0FP36vectie18moongate_2dbrowser3dom4call(dialog, "getBoundingClientRect", []);
      const x = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(event, "clientX");
      const y = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGdE(event, "clientY");
      if (x < _M0FP36vectie18moongate_2dbrowser8register14install__termsN4edgeS359(rect, "left") || (x > _M0FP36vectie18moongate_2dbrowser8register14install__termsN4edgeS359(rect, "right") || (y < _M0FP36vectie18moongate_2dbrowser8register14install__termsN4edgeS359(rect, "top") || y > _M0FP36vectie18moongate_2dbrowser8register14install__termsN4edgeS359(rect, "bottom")))) {
        close();
        return;
      } else {
        return;
      }
    });
  }
  function _M0FP36vectie18moongate_2dbrowser8register7_2amainN4busyS369(submit, working) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(submit, "disabled", working);
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(submit, "textContent", working ? "提交中…" : "提交参赛作品");
  }
  (() => {
    const form = _M0FP36vectie18moongate_2dbrowser3dom6by__id("register-form");
    const grid = _M0FP36vectie18moongate_2dbrowser3dom6by__id("track-grid");
    const track = _M0FP36vectie18moongate_2dbrowser3dom6by__id("track-input");
    const submit = _M0FP36vectie18moongate_2dbrowser3dom6by__id("submit-button");
    _M0FP36vectie18moongate_2dbrowser3dom2on(grid, "click", (event) => {
      const _tmp = _M0FP36vectie18moongate_2dbrowser3dom4prop(event, "target");
      const _p = ".track-card";
      const card = _M0FP36vectie18moongate_2dbrowser3dom4call(_tmp, "closest", [_p]);
      if (!_M0FP36vectie18moongate_2dbrowser3dom6absent(card)) {
        const id = _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(card, "dataset"), "track"));
        _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGsE(track, "value", id);
        const _p$2 = ".track-card";
        _M0FP36vectie18moongate_2dbrowser3dom4each(_M0FP36vectie18moongate_2dbrowser3dom4call(grid, "querySelectorAll", [_p$2]), (el) => {
          _M0FP36vectie18moongate_2dbrowser3dom6toggle(el, "is-selected", _M0FP36vectie18moongate_2dbrowser3dom4text(_M0FP36vectie18moongate_2dbrowser3dom4prop(_M0FP36vectie18moongate_2dbrowser3dom4prop(el, "dataset"), "track")) === id);
        });
        _M0FP36vectie18moongate_2dbrowser8register16render__progress(form);
        return;
      } else {
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser3dom6listen(form, "input", () => {
      _M0FP36vectie18moongate_2dbrowser8register14error__message("");
      _M0FP36vectie18moongate_2dbrowser8register16render__progress(form);
    });
    _M0FP36vectie18moongate_2dbrowser3dom2on(form, "submit", (event) => {
      _M0FP36vectie18moongate_2dbrowser3dom4call(event, "preventDefault", []);
      _M0FP36vectie18moongate_2dbrowser8register7_2amainN4busyS369(submit, true);
      if (_M0FP36vectie18moongate_2dbrowser8register8validate(form, track)) {
        const ready = () => {
          _M0FP36vectie18moongate_2dbrowser8register13show__success(track);
          _M0FP36vectie18moongate_2dbrowser8register7_2amainN4busyS369(submit, false);
        };
        _M0FP36vectie18moongate_2dbrowser3dom4call(_M0FP36vectie18moongate_2dbrowser3dom6global("window"), "setTimeout", [ready, 450]);
        return;
      } else {
        _M0FP36vectie18moongate_2dbrowser8register7_2amainN4busyS369(submit, false);
        return;
      }
    });
    _M0FP36vectie18moongate_2dbrowser8register14install__terms();
    _M0FP36vectie18moongate_2dbrowser8register16render__progress(form);
  })();
})();
