var S0 = { exports: {} }, un = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fm;
function ah() {
  if (Fm) return un;
  Fm = 1;
  var N = Symbol.for("react.transitional.element"), Ol = Symbol.for("react.fragment");
  function ul(r, gl, W) {
    var Z = null;
    if (W !== void 0 && (Z = "" + W), gl.key !== void 0 && (Z = "" + gl.key), "key" in gl) {
      W = {};
      for (var Gl in gl)
        Gl !== "key" && (W[Gl] = gl[Gl]);
    } else W = gl;
    return gl = W.ref, {
      $$typeof: N,
      type: r,
      key: Z,
      ref: gl !== void 0 ? gl : null,
      props: W
    };
  }
  return un.Fragment = Ol, un.jsx = ul, un.jsxs = ul, un;
}
var Im;
function eh() {
  return Im || (Im = 1, S0.exports = ah()), S0.exports;
}
var ga = eh();
typeof globalThis.process > "u" && (globalThis.process = { env: { NODE_ENV: "production" } });
var T0 = { exports: {} }, an = {}, E0 = { exports: {} }, z0 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var km;
function nh() {
  return km || (km = 1, (function(N) {
    function Ol(_, q) {
      var B = _.length;
      _.push(q);
      l: for (; 0 < B; ) {
        var yl = B - 1 >>> 1, al = _[yl];
        if (0 < gl(al, q))
          _[yl] = q, _[B] = al, B = yl;
        else break l;
      }
    }
    function ul(_) {
      return _.length === 0 ? null : _[0];
    }
    function r(_) {
      if (_.length === 0) return null;
      var q = _[0], B = _.pop();
      if (B !== q) {
        _[0] = B;
        l: for (var yl = 0, al = _.length, Rt = al >>> 1; yl < Rt; ) {
          var kt = 2 * (yl + 1) - 1, Ju = _[kt], o = kt + 1, z = _[o];
          if (0 > gl(Ju, B))
            o < al && 0 > gl(z, Ju) ? (_[yl] = z, _[o] = B, yl = o) : (_[yl] = Ju, _[kt] = B, yl = kt);
          else if (o < al && 0 > gl(z, B))
            _[yl] = z, _[o] = B, yl = o;
          else break l;
        }
      }
      return q;
    }
    function gl(_, q) {
      var B = _.sortIndex - q.sortIndex;
      return B !== 0 ? B : _.id - q.id;
    }
    if (N.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var W = performance;
      N.unstable_now = function() {
        return W.now();
      };
    } else {
      var Z = Date, Gl = Z.now();
      N.unstable_now = function() {
        return Z.now() - Gl;
      };
    }
    var ol = [], rl = [], C = 1, S = null, H = 3, Al = !1, Xl = !1, Ql = !1, nl = !1, $l = typeof setTimeout == "function" ? setTimeout : null, Q = typeof clearTimeout == "function" ? clearTimeout : null, Tl = typeof setImmediate < "u" ? setImmediate : null;
    function wl(_) {
      for (var q = ul(rl); q !== null; ) {
        if (q.callback === null) r(rl);
        else if (q.startTime <= _)
          r(rl), q.sortIndex = q.expirationTime, Ol(ol, q);
        else break;
        q = ul(rl);
      }
    }
    function Xt(_) {
      if (Ql = !1, wl(_), !Xl)
        if (ul(ol) !== null)
          Xl = !0, ft || (ft = !0, ct());
        else {
          var q = ul(rl);
          q !== null && Cl(Xt, q.startTime - _);
        }
    }
    var ft = !1, p = -1, P = 5, Qt = -1;
    function Tt() {
      return nl ? !0 : !(N.unstable_now() - Qt < P);
    }
    function Et() {
      if (nl = !1, ft) {
        var _ = N.unstable_now();
        Qt = _;
        var q = !0;
        try {
          l: {
            Xl = !1, Ql && (Ql = !1, Q(p), p = -1), Al = !0;
            var B = H;
            try {
              t: {
                for (wl(_), S = ul(ol); S !== null && !(S.expirationTime > _ && Tt()); ) {
                  var yl = S.callback;
                  if (typeof yl == "function") {
                    S.callback = null, H = S.priorityLevel;
                    var al = yl(
                      S.expirationTime <= _
                    );
                    if (_ = N.unstable_now(), typeof al == "function") {
                      S.callback = al, wl(_), q = !0;
                      break t;
                    }
                    S === ul(ol) && r(ol), wl(_);
                  } else r(ol);
                  S = ul(ol);
                }
                if (S !== null) q = !0;
                else {
                  var Rt = ul(rl);
                  Rt !== null && Cl(
                    Xt,
                    Rt.startTime - _
                  ), q = !1;
                }
              }
              break l;
            } finally {
              S = null, H = B, Al = !1;
            }
            q = void 0;
          }
        } finally {
          q ? ct() : ft = !1;
        }
      }
    }
    var ct;
    if (typeof Tl == "function")
      ct = function() {
        Tl(Et);
      };
    else if (typeof MessageChannel < "u") {
      var hu = new MessageChannel(), Ku = hu.port2;
      hu.port1.onmessage = Et, ct = function() {
        Ku.postMessage(null);
      };
    } else
      ct = function() {
        $l(Et, 0);
      };
    function Cl(_, q) {
      p = $l(function() {
        _(N.unstable_now());
      }, q);
    }
    N.unstable_IdlePriority = 5, N.unstable_ImmediatePriority = 1, N.unstable_LowPriority = 4, N.unstable_NormalPriority = 3, N.unstable_Profiling = null, N.unstable_UserBlockingPriority = 2, N.unstable_cancelCallback = function(_) {
      _.callback = null;
    }, N.unstable_forceFrameRate = function(_) {
      0 > _ || 125 < _ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < _ ? Math.floor(1e3 / _) : 5;
    }, N.unstable_getCurrentPriorityLevel = function() {
      return H;
    }, N.unstable_next = function(_) {
      switch (H) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = H;
      }
      var B = H;
      H = q;
      try {
        return _();
      } finally {
        H = B;
      }
    }, N.unstable_requestPaint = function() {
      nl = !0;
    }, N.unstable_runWithPriority = function(_, q) {
      switch (_) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          _ = 3;
      }
      var B = H;
      H = _;
      try {
        return q();
      } finally {
        H = B;
      }
    }, N.unstable_scheduleCallback = function(_, q, B) {
      var yl = N.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? yl + B : yl) : B = yl, _) {
        case 1:
          var al = -1;
          break;
        case 2:
          al = 250;
          break;
        case 5:
          al = 1073741823;
          break;
        case 4:
          al = 1e4;
          break;
        default:
          al = 5e3;
      }
      return al = B + al, _ = {
        id: C++,
        callback: q,
        priorityLevel: _,
        startTime: B,
        expirationTime: al,
        sortIndex: -1
      }, B > yl ? (_.sortIndex = B, Ol(rl, _), ul(ol) === null && _ === ul(rl) && (Ql ? (Q(p), p = -1) : Ql = !0, Cl(Xt, B - yl))) : (_.sortIndex = al, Ol(ol, _), Xl || Al || (Xl = !0, ft || (ft = !0, ct()))), _;
    }, N.unstable_shouldYield = Tt, N.unstable_wrapCallback = function(_) {
      var q = H;
      return function() {
        var B = H;
        H = q;
        try {
          return _.apply(this, arguments);
        } finally {
          H = B;
        }
      };
    };
  })(z0)), z0;
}
var Pm;
function fh() {
  return Pm || (Pm = 1, E0.exports = nh()), E0.exports;
}
var b0 = { exports: {} }, X = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l1;
function ch() {
  if (l1) return X;
  l1 = 1;
  var N = Symbol.for("react.transitional.element"), Ol = Symbol.for("react.portal"), ul = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), gl = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), Z = Symbol.for("react.context"), Gl = Symbol.for("react.forward_ref"), ol = Symbol.for("react.suspense"), rl = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), H = Symbol.for("react.view_transition"), Al = Symbol.iterator;
  function Xl(o) {
    return o === null || typeof o != "object" ? null : (o = Al && o[Al] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var Ql = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, nl = Object.assign, $l = {};
  function Q(o, z, U) {
    this.props = o, this.context = z, this.refs = $l, this.updater = U || Ql;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, Q.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function Tl() {
  }
  Tl.prototype = Q.prototype;
  function wl(o, z, U) {
    this.props = o, this.context = z, this.refs = $l, this.updater = U || Ql;
  }
  var Xt = wl.prototype = new Tl();
  Xt.constructor = wl, nl(Xt, Q.prototype), Xt.isPureReactComponent = !0;
  var ft = Array.isArray;
  function p() {
  }
  var P = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function Tt(o, z, U) {
    var R = U.ref;
    return {
      $$typeof: N,
      type: o,
      key: z,
      ref: R !== void 0 ? R : null,
      props: U
    };
  }
  function Et(o, z) {
    return Tt(o.type, z, o.props);
  }
  function ct(o) {
    return typeof o == "object" && o !== null && o.$$typeof === N;
  }
  function hu(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(U) {
      return z[U];
    });
  }
  var Ku = /\/+/g;
  function Cl(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? hu("" + o.key) : z.toString(36);
  }
  function _(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(p, p) : (o.status = "pending", o.then(
          function(z) {
            o.status === "pending" && (o.status = "fulfilled", o.value = z);
          },
          function(z) {
            o.status === "pending" && (o.status = "rejected", o.reason = z);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function q(o, z, U, R, F) {
    var I = typeof o;
    (I === "undefined" || I === "boolean") && (o = null);
    var ll = !1;
    if (o === null) ll = !0;
    else
      switch (I) {
        case "bigint":
        case "string":
        case "number":
          ll = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case N:
            case Ol:
              ll = !0;
              break;
            case C:
              return ll = o._init, q(
                ll(o._payload),
                z,
                U,
                R,
                F
              );
          }
      }
    if (ll)
      return F = F(o), ll = R === "" ? "." + Cl(o, 0) : R, ft(F) ? (U = "", ll != null && (U = ll.replace(Ku, "$&/") + "/"), q(F, z, U, "", function(Pt) {
        return Pt;
      })) : F != null && (ct(F) && (F = Et(
        F,
        U + (F.key == null || o && o.key === F.key ? "" : ("" + F.key).replace(
          Ku,
          "$&/"
        ) + "/") + ll
      )), z.push(F)), 1;
    ll = 0;
    var D = R === "" ? "." : R + ":";
    if (ft(o))
      for (var G = 0; G < o.length; G++)
        R = o[G], I = D + Cl(R, G), ll += q(
          R,
          z,
          U,
          I,
          F
        );
    else if (G = Xl(o), typeof G == "function")
      for (o = G.call(o), G = 0; !(R = o.next()).done; )
        R = R.value, I = D + Cl(R, G++), ll += q(
          R,
          z,
          U,
          I,
          F
        );
    else if (I === "object") {
      if (typeof o.then == "function")
        return q(
          _(o),
          z,
          U,
          R,
          F
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ll;
  }
  function B(o, z, U) {
    if (o == null) return o;
    var R = [], F = 0;
    return q(o, R, "", "", function(I) {
      return z.call(U, I, F++);
    }), R;
  }
  function yl(o) {
    if (o._status === -1) {
      var z = o._result, U = z();
      U.then(
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = R, U.status === void 0 && (U.status = "fulfilled", U.value = R));
        },
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = R, U.status === void 0 && (U.status = "rejected", U.reason = R));
        }
      ), o._status === -1 && (o._status = 0, o._result = U);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var al = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  };
  function Rt(o) {
    var z = P.T, U = {};
    U.types = z !== null ? z.types : null, P.T = U;
    try {
      var R = o(), F = P.S;
      F !== null && F(U, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(p, al);
    } catch (I) {
      al(I);
    } finally {
      z !== null && U.types !== null && (z.types = U.types), P.T = z;
    }
  }
  function kt(o) {
    var z = P.T;
    if (z !== null) {
      var U = z.types;
      U === null ? z.types = [o] : U.indexOf(o) === -1 && U.push(o);
    } else Rt(kt.bind(null, o));
  }
  var Ju = {
    map: B,
    forEach: function(o, z, U) {
      B(
        o,
        function() {
          z.apply(this, arguments);
        },
        U
      );
    },
    count: function(o) {
      var z = 0;
      return B(o, function() {
        z++;
      }), z;
    },
    toArray: function(o) {
      return B(o, function(z) {
        return z;
      }) || [];
    },
    only: function(o) {
      if (!ct(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return X.Activity = S, X.Children = Ju, X.Component = Q, X.Fragment = ul, X.Profiler = gl, X.PureComponent = wl, X.StrictMode = r, X.Suspense = ol, X.ViewTransition = H, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return P.H.useMemoCache(o);
    }
  }, X.addTransitionType = kt, X.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(o, z, U) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var R = nl({}, o.props), F = o.key;
    if (z != null)
      for (I in z.key !== void 0 && (F = "" + z.key), z)
        !Qt.call(z, I) || I === "key" || I === "__self" || I === "__source" || I === "ref" && z.ref === void 0 || (R[I] = z[I]);
    var I = arguments.length - 2;
    if (I === 1) R.children = U;
    else if (1 < I) {
      for (var ll = Array(I), D = 0; D < I; D++)
        ll[D] = arguments[D + 2];
      R.children = ll;
    }
    return Tt(o.type, F, R);
  }, X.createContext = function(o) {
    return o = {
      $$typeof: Z,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: W,
      _context: o
    }, o;
  }, X.createElement = function(o, z, U) {
    var R, F = {}, I = null;
    if (z != null)
      for (R in z.key !== void 0 && (I = "" + z.key), z)
        Qt.call(z, R) && R !== "key" && R !== "__self" && R !== "__source" && (F[R] = z[R]);
    var ll = arguments.length - 2;
    if (ll === 1) F.children = U;
    else if (1 < ll) {
      for (var D = Array(ll), G = 0; G < ll; G++)
        D[G] = arguments[G + 2];
      F.children = D;
    }
    if (o && o.defaultProps)
      for (R in ll = o.defaultProps, ll)
        F[R] === void 0 && (F[R] = ll[R]);
    return Tt(o, I, F);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(o) {
    return { $$typeof: Gl, render: o };
  }, X.isValidElement = ct, X.lazy = function(o) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: o },
      _init: yl
    };
  }, X.memo = function(o, z) {
    return {
      $$typeof: rl,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, X.startTransition = Rt, X.unstable_useCacheRefresh = function() {
    return P.H.useCacheRefresh();
  }, X.use = function(o) {
    return P.H.use(o);
  }, X.useActionState = function(o, z, U) {
    return P.H.useActionState(o, z, U);
  }, X.useCallback = function(o, z) {
    return P.H.useCallback(o, z);
  }, X.useContext = function(o) {
    return P.H.useContext(o);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(o, z) {
    return P.H.useDeferredValue(o, z);
  }, X.useEffect = function(o, z) {
    return P.H.useEffect(o, z);
  }, X.useEffectEvent = function(o) {
    return P.H.useEffectEvent(o);
  }, X.useId = function() {
    return P.H.useId();
  }, X.useImperativeHandle = function(o, z, U) {
    return P.H.useImperativeHandle(o, z, U);
  }, X.useInsertionEffect = function(o, z) {
    return P.H.useInsertionEffect(o, z);
  }, X.useLayoutEffect = function(o, z) {
    return P.H.useLayoutEffect(o, z);
  }, X.useMemo = function(o, z) {
    return P.H.useMemo(o, z);
  }, X.useOptimistic = function(o, z) {
    return P.H.useOptimistic(o, z);
  }, X.useReducer = function(o, z, U) {
    return P.H.useReducer(o, z, U);
  }, X.useRef = function(o) {
    return P.H.useRef(o);
  }, X.useState = function(o) {
    return P.H.useState(o);
  }, X.useSyncExternalStore = function(o, z, U) {
    return P.H.useSyncExternalStore(
      o,
      z,
      U
    );
  }, X.useTransition = function() {
    return P.H.useTransition();
  }, X.version = "19.3.1", X;
}
var t1;
function O0() {
  return t1 || (t1 = 1, b0.exports = ch()), b0.exports;
}
var _0 = { exports: {} }, Jl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var u1;
function ih() {
  if (u1) return Jl;
  u1 = 1;
  var N = O0();
  function Ol(C) {
    var S = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var H = 2; H < arguments.length; H++)
        S += "&args[]=" + encodeURIComponent(arguments[H]);
    }
    return "Minified React error #" + C + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function ul() {
  }
  var r = {
    d: {
      f: ul,
      r: function() {
        throw Error(Ol(522));
      },
      D: ul,
      C: ul,
      L: ul,
      m: ul,
      X: ul,
      S: ul,
      M: ul
    },
    p: 0,
    findDOMNode: null
  }, gl = Symbol.for("react.portal"), W = Symbol.for("react.recoverable"), Z = Symbol.for("react.optimistic_key");
  function Gl(C, S, H) {
    var Al = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: gl,
      key: Al == null ? null : Al === Z ? Z : "" + Al,
      children: C,
      containerInfo: S,
      implementation: H
    };
  }
  var ol = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function rl(C, S) {
    if (C === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Jl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Jl.browser = function(C) {
    return { $$typeof: W, _reason: C };
  }, Jl.createPortal = function(C, S) {
    var H = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(Ol(299));
    return Gl(C, S, null, H);
  }, Jl.flushSync = function(C) {
    var S = ol.T, H = r.p;
    try {
      if (ol.T = null, r.p = 2, C) return C();
    } finally {
      ol.T = S, r.p = H, r.d.f();
    }
  }, Jl.preconnect = function(C, S) {
    typeof C == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(C, S));
  }, Jl.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, Jl.preinit = function(C, S) {
    if (typeof C == "string" && S && typeof S.as == "string") {
      var H = S.as, Al = rl(H, S.crossOrigin), Xl = typeof S.integrity == "string" ? S.integrity : void 0, Ql = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      H === "style" ? r.d.S(
        C,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: Al,
          integrity: Xl,
          fetchPriority: Ql
        }
      ) : H === "script" && r.d.X(C, {
        crossOrigin: Al,
        integrity: Xl,
        fetchPriority: Ql,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Jl.preinitModule = function(C, S) {
    if (typeof C == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var H = rl(
            S.as,
            S.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: H,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(C);
  }, Jl.preload = function(C, S) {
    if (typeof C == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var H = S.as, Al = rl(H, S.crossOrigin);
      r.d.L(C, H, {
        crossOrigin: Al,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, Jl.preloadModule = function(C, S) {
    if (typeof C == "string")
      if (S) {
        var H = rl(S.as, S.crossOrigin);
        r.d.m(C, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: H,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, Jl.requestFormReset = function(C) {
    r.d.r(C);
  }, Jl.unstable_batchedUpdates = function(C, S) {
    return C(S);
  }, Jl.useFormState = function(C, S, H) {
    return ol.H.useFormState(C, S, H);
  }, Jl.useFormStatus = function() {
    return ol.H.useHostTransitionStatus();
  }, Jl.version = "19.3.1", Jl;
}
var a1;
function vh() {
  if (a1) return _0.exports;
  a1 = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (Ol) {
        console.error(Ol);
      }
  }
  return N(), _0.exports = ih(), _0.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var e1;
function oh() {
  if (e1) return an;
  e1 = 1;
  var N = fh(), Ol = O0(), ul = vh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function gl(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function W(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Z(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Gl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ol(l) {
    if (W(l) !== l)
      throw Error(r(188));
  }
  function rl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = W(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var u = l, a = t; ; ) {
      var e = u.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (a = e.return, a !== null) {
          u = a;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === u) return ol(e), l;
          if (n === a) return ol(e), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var f = !1, c = e.child; c; ) {
          if (c === u) {
            f = !0, u = e, a = n;
            break;
          }
          if (c === a) {
            f = !0, a = e, u = n;
            break;
          }
          c = c.sibling;
        }
        if (!f) {
          for (c = n.child; c; ) {
            if (c === u) {
              f = !0, u = n, a = e;
              break;
            }
            if (c === a) {
              f = !0, a = n, u = e;
              break;
            }
            c = c.sibling;
          }
          if (!f) throw Error(r(189));
        }
      }
      if (u.alternate !== a) throw Error(r(190));
    }
    if (u.tag !== 3) throw Error(r(188));
    return u.stateNode.current === u ? l : t;
  }
  function C(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = C(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function S(l, t, u, a, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(
        l.child,
        t,
        u,
        a,
        e,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function H(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Al(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Xl(l) {
    var t = [null, null], u = H(l);
    return u === null || Ql(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ql(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Ql(
        l,
        t,
        u.child,
        a
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function nl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var $l = null, Q = null;
  function Tl(l, t, u) {
    return l === u ? !0 : l === t ? ($l = l, !0) : !1;
  }
  function wl(l, t, u) {
    return l === u ? (Q = l, !1) : l === t ? (Q !== null && ($l = l), !0) : !1;
  }
  function Xt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ft(l, t, u) {
    for (var a = 0, e = l; e; e = u(e)) a++;
    e = 0;
    for (var n = t; n; n = u(n)) e++;
    for (; 0 < a - e; ) l = u(l), a--;
    for (; 0 < e - a; ) t = u(t), e--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var p = Object.assign, P = Symbol.for("react.element"), Qt = Symbol.for("react.transitional.element"), Tt = Symbol.for("react.portal"), Et = Symbol.for("react.fragment"), ct = Symbol.for("react.strict_mode"), hu = Symbol.for("react.profiler"), Ku = Symbol.for("react.consumer"), Cl = Symbol.for("react.context"), _ = Symbol.for("react.forward_ref"), q = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), yl = Symbol.for("react.memo"), al = Symbol.for("react.lazy"), Rt = Symbol.for("react.activity"), kt = Symbol.for("react.legacy_hidden"), Ju = Symbol.for("react.memo_cache_sentinel"), o = Symbol.for("react.view_transition"), z = Symbol.for("react.recoverable"), U = Symbol.iterator;
  function R(l) {
    return l === null || typeof l != "object" ? null : (l = U && l[U] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var F = Symbol.for("react.client.reference");
  function I(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === F ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Et:
        return "Fragment";
      case hu:
        return "Profiler";
      case ct:
        return "StrictMode";
      case q:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case Cl:
          return l.displayName || "Context";
        case Ku:
          return (l._context.displayName || "Context") + ".Consumer";
        case _:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case yl:
          return t = l.displayName || null, t !== null ? t : I(l.type) || "Memo";
        case al:
          t = l._payload, l = l._init;
          try {
            return I(l(t));
          } catch {
          }
      }
    return null;
  }
  var ll = Array.isArray, D = Ol.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = ul.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Pt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xf = [], ra = -1;
  function jt(l) {
    return { current: l };
  }
  function jl(l) {
    0 > ra || (l.current = Xf[ra], Xf[ra] = null, ra--);
  }
  function dl(l, t) {
    ra++, Xf[ra] = l.current, l.current = t;
  }
  var xt = jt(null), ie = jt(null), gu = jt(null), nn = jt(null);
  function fn(l, t) {
    switch (dl(gu, t), dl(ie, l), dl(xt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? nm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = nm(t), l = fm(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    jl(xt), dl(xt, l);
  }
  function Sa() {
    jl(xt), jl(ie), jl(gu);
  }
  function Qf(l) {
    var t = l.memoizedState;
    t !== null && (ne._currentValue = t.memoizedState, dl(nn, l)), t = xt.current;
    var u = fm(t, l.type);
    t !== u && (dl(ie, l), dl(xt, u));
  }
  function cn(l) {
    ie.current === l && (jl(xt), jl(ie)), nn.current === l && (jl(nn), ne._currentValue = Pt);
  }
  var jf, A0;
  function ru(l) {
    if (jf === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        jf = t && t[1] || "", A0 = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + jf + l + A0;
  }
  var xf = !1;
  function Zf(l, t) {
    if (!l || xf) return "";
    xf = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (b) {
                  var y = b;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (b) {
                  y = b;
                }
                E = !1;
                try {
                  var h = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (h !== void 0 ? Object.defineProperty(l.prototype, "props", h) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (b) {
                y = b;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (b) {
            if (b && y && typeof b.stack == "string")
              return [b.stack, y.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), f = n[0], c = n[1];
      if (f && c) {
        var i = f.split(`
`), d = c.split(`
`);
        for (e = a = 0; a < i.length && !i[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < d.length && !d[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === i.length || e === d.length)
          for (a = i.length - 1, e = d.length - 1; 1 <= a && 0 <= e && i[a] !== d[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (i[a] !== d[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || i[a] !== d[e]) {
                  var g = `
` + i[a].replace(" at new ", " at ");
                  return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                }
              while (1 <= a && 0 <= e);
            break;
          }
      }
    } finally {
      xf = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? ru(u) : "";
  }
  function c1(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return ru(l.type);
      case 16:
        return ru("Lazy");
      case 13:
        return l.child !== t && t !== null ? ru("Suspense Fallback") : ru("Suspense");
      case 19:
        return ru("SuspenseList");
      case 0:
      case 15:
        return Zf(l.type, !1);
      case 11:
        return Zf(l.type.render, !1);
      case 1:
        return Zf(l.type, !0);
      case 31:
        return ru("Activity");
      case 30:
        return ru("ViewTransition");
      default:
        return "";
    }
  }
  function N0(l) {
    try {
      var t = "", u = null;
      do
        t += c1(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Vf = Object.prototype.hasOwnProperty, pf = N.unstable_scheduleCallback, Lf = N.unstable_cancelCallback, i1 = N.unstable_shouldYield, v1 = N.unstable_requestPaint, it = N.unstable_now, o1 = N.unstable_getCurrentPriorityLevel, D0 = N.unstable_ImmediatePriority, M0 = N.unstable_UserBlockingPriority, vn = N.unstable_NormalPriority, y1 = N.unstable_LowPriority, U0 = N.unstable_IdlePriority, m1 = N.log, d1 = N.unstable_setDisableYieldValue, ve = null, vt = null;
  function Su(l) {
    if (typeof m1 == "function" && d1(l), vt && typeof vt.setStrictMode == "function")
      try {
        vt.setStrictMode(ve, l);
      } catch {
      }
  }
  var ot = Math.clz32 ? Math.clz32 : g1, s1 = Math.log, h1 = Math.LN2;
  function g1(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (s1(l) / h1 | 0) | 0;
  }
  var on = 256, yn = 262144, mn = 4194304;
  function wu(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function dn(l, t, u) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? e = wu(a) : (f &= c, f !== 0 ? e = wu(f) : u || (u = c & ~l, u !== 0 && (e = wu(u))))) : (c = a & ~n, c !== 0 ? e = wu(c) : f !== 0 ? e = wu(f) : u || (u = a & ~l, u !== 0 && (e = wu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function oe(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function R0(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - ot(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function r1(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function C0() {
    var l = mn;
    return mn <<= 1, (mn & 62914560) === 0 && (mn = 4194304), l;
  }
  function Kf(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function ye(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function S1(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var c = l.entanglements, i = l.expirationTimes, d = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var g = 31 - ot(u), E = 1 << g;
      c[g] = 0, i[g] = -1;
      var y = d[g];
      if (y !== null)
        for (d[g] = null, g = 0; g < y.length; g++) {
          var h = y[g];
          h !== null && (h.lane &= -536870913);
        }
      u &= ~E;
    }
    a !== 0 && H0(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function H0(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - ot(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function Y0(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - ot(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function q0(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : Jf(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function Jf(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function wf(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function B0() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : pm(l.type));
  }
  function G0(l, t) {
    var u = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = u;
    }
  }
  var lu = Math.random().toString(36).slice(2), xl = "__reactFiber$" + lu, lt = "__reactProps$" + lu, Ta = "__reactContainer$" + lu, X0 = "__reactEvents$" + lu, T1 = "__reactListeners$" + lu, E1 = "__reactHandles$" + lu, Q0 = "__reactResources$" + lu, me = "__reactMarker$" + lu, sn = "__reactLoad$" + lu;
  function hn(l) {
    delete l[xl], delete l[lt], delete l[T1], delete l[E1];
  }
  function Wu(l) {
    var t;
    if (t = l[xl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[Ta] || u[xl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = _m(l); l !== null; ) {
            if (u = l[xl]) return u;
            l = _m(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[xl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function de(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function za(l) {
    var t = l[Q0];
    return t || (t = l[Q0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Hl(l) {
    l[me] = !0;
  }
  function j0(l) {
    l[sn] = void 0;
  }
  var x0 = /* @__PURE__ */ new Set(), Z0 = {};
  function $u(l, t) {
    ba(l, t), ba(l + "Capture", t);
  }
  function ba(l, t) {
    for (Z0[l] = t, l = 0; l < t.length; l++)
      x0.add(t[l]);
  }
  var z1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), V0 = {}, p0 = {};
  function b1(l) {
    return Vf.call(p0, l) ? !0 : Vf.call(V0, l) ? !1 : z1.test(l) ? p0[l] = !0 : (V0[l] = !0, !1);
  }
  var k = !1;
  function L0() {
    var l = k;
    return k = !1, l;
  }
  function gn(l, t, u) {
    if (b1(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function rn(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function tu(l, t, u, a) {
    if (a === null) l.removeAttribute(u);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, a);
    }
  }
  function yt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function K0(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function _1(l, t, u) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var e = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(f) {
          u = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Wf(l) {
    if (!l._valueTracker) {
      var t = K0(l) ? "checked" : "value";
      l._valueTracker = _1(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function J0(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = K0(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var O1 = /[\n"\\]/g;
  function zt(l) {
    return l.replace(
      O1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $f(l, t, u, a, e, n, f, c) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + yt(t)) : l.value !== "" + yt(t) && (l.value = "" + yt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? Ff(l, yt(l.value)) : Ff(l, yt(t)) : u != null ? Ff(l, yt(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + yt(c) : l.removeAttribute("name");
  }
  function w0(l, t, u, a, e, n, f, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wf(l);
        return;
      }
      u = u != null ? "" + yt(u) : "", t = t != null ? "" + yt(t) : u, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), Wf(l);
  }
  function Ff(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function _a(l, t, u, a) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < u.length; e++)
        t["$" + u[e]] = !0;
      for (u = 0; u < l.length; u++)
        e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + yt(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function W0(l, t, u) {
    if (t != null && (t = "" + yt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + yt(u) : "";
  }
  function $0(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(r(92));
        if (ll(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = yt(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Wf(l);
  }
  function Oa(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var A1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function F0(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || A1.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function I0(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", k = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (F0(l, e, a), k = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && F0(l, n, t[n]);
  }
  function If(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var N1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), D1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sn(l) {
    return D1.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Zt() {
  }
  var kf = null;
  function Pf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Aa = null, Na = null;
  function k0(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var u = l[lt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if ($f(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + zt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[lt] || null;
                if (!e) throw Error(r(90));
                $f(
                  a,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              a = u[t], a.form === l.form && J0(a);
          }
          break l;
        case "textarea":
          W0(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && _a(l, !!u.multiple, t, !1);
      }
    }
  }
  var lc = !1;
  function P0(l, t, u) {
    if (lc) return l(t, u);
    lc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (lc = !1, (Aa !== null || Na !== null) && (Tf(), Aa && (t = Aa, l = Na, Na = Aa = null, k0(t), l)))
        for (t = 0; t < l.length; t++) k0(l[t]);
    }
  }
  function se(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[lt] || null;
    if (a === null) return null;
    u = a[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        r(231, t, typeof u)
      );
    return u;
  }
  var uu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tc = !1;
  if (uu)
    try {
      var he = {};
      Object.defineProperty(he, "passive", {
        get: function() {
          tc = !0;
        }
      }), window.addEventListener("test", he, he), window.removeEventListener("test", he, he);
    } catch {
      tc = !1;
    }
  var Tu = null, uc = null, Tn = null;
  function lv() {
    if (Tn) return Tn;
    var l, t = uc, u = t.length, a, e = "value" in Tu ? Tu.value : Tu.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var f = u - l;
    for (a = 1; a <= f && t[u - a] === e[n - a]; a++) ;
    return Tn = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function En(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function zn() {
    return !0;
  }
  function tv() {
    return !1;
  }
  function Fl(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (u = l[c], this[c] = u ? u(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? zn : tv, this.isPropagationStopped = tv, this;
    }
    return p(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = zn);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = zn);
      },
      persist: function() {
      },
      isPersistent: zn
    }), t;
  }
  var Eu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, bn = Fl(Eu), ge = p({}, Eu, { view: 0, detail: 0 }), M1 = Fl(ge), ac, ec, re, _n = p({}, ge, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: fc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== re && (re && l.type === "mousemove" ? (ac = l.screenX - re.screenX, ec = l.screenY - re.screenY) : ec = ac = 0, re = l), ac);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ec;
    }
  }), uv = Fl(_n), U1 = p({}, _n, { dataTransfer: 0 }), R1 = Fl(U1), C1 = p({}, ge, { relatedTarget: 0 }), nc = Fl(C1), H1 = p({}, Eu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Y1 = Fl(H1), q1 = p({}, Eu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), B1 = Fl(q1), G1 = p({}, Eu, { data: 0 }), av = Fl(G1), X1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Q1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, j1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function x1(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = j1[l]) ? !!t[l] : !1;
  }
  function fc() {
    return x1;
  }
  var Z1 = p({}, ge, {
    key: function(l) {
      if (l.key) {
        var t = X1[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = En(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Q1[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: fc,
    charCode: function(l) {
      return l.type === "keypress" ? En(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? En(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), V1 = Fl(Z1), p1 = p({}, _n, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), ev = Fl(p1), L1 = p({}, Eu, { submitter: 0 }), K1 = Fl(L1), J1 = p({}, ge, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: fc
  }), w1 = Fl(J1), W1 = p({}, Eu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $1 = Fl(W1), F1 = p({}, _n, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), I1 = Fl(F1), k1 = p({}, Eu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), P1 = Fl(k1), ld = [9, 13, 27, 32], cc = uu && "CompositionEvent" in window, Se = null;
  uu && "documentMode" in document && (Se = document.documentMode);
  var td = uu && "TextEvent" in window && !Se, nv = uu && (!cc || Se && 8 < Se && 11 >= Se), fv = " ", cv = !1;
  function iv(l, t) {
    switch (l) {
      case "keyup":
        return ld.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vv(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Da = !1;
  function ud(l, t) {
    switch (l) {
      case "compositionend":
        return vv(t);
      case "keypress":
        return t.which !== 32 ? null : (cv = !0, fv);
      case "textInput":
        return l = t.data, l === fv && cv ? null : l;
      default:
        return null;
    }
  }
  function ad(l, t) {
    if (Da)
      return l === "compositionend" || !cc && iv(l, t) ? (l = lv(), Tn = uc = Tu = null, Da = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return nv && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ed = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ov(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!ed[l.type] : t === "textarea";
  }
  function yv(l, t, u, a) {
    Aa ? Na ? Na.push(a) : Na = [a] : Aa = a, t = Af(t, "onChange"), 0 < t.length && (u = new bn(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var Te = null, Ee = null;
  function nd(l) {
    Py(l, 0);
  }
  function On(l) {
    var t = de(l);
    if (J0(t)) return l;
  }
  function mv(l, t) {
    if (l === "change") return t;
  }
  var dv = !1;
  if (uu) {
    var ic;
    if (uu) {
      var vc = "oninput" in document;
      if (!vc) {
        var sv = document.createElement("div");
        sv.setAttribute("oninput", "return;"), vc = typeof sv.oninput == "function";
      }
      ic = vc;
    } else ic = !1;
    dv = ic && (!document.documentMode || 9 < document.documentMode);
  }
  function hv() {
    Te && (Te.detachEvent("onpropertychange", gv), Ee = Te = null);
  }
  function gv(l) {
    if (l.propertyName === "value" && On(Ee)) {
      var t = [];
      yv(
        t,
        Ee,
        l,
        Pf(l)
      ), P0(nd, t);
    }
  }
  function fd(l, t, u) {
    l === "focusin" ? (hv(), Te = t, Ee = u, Te.attachEvent("onpropertychange", gv)) : l === "focusout" && hv();
  }
  function cd(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(Ee);
  }
  function id(l, t) {
    if (l === "click") return On(t);
  }
  function vd(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function od(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var mt = typeof Object.is == "function" ? Object.is : od;
  function ze(l, t) {
    if (mt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!Vf.call(t, e) || !mt(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function oc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function rv(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Sv(l, t) {
    var u = rv(l);
    l = 0;
    for (var a; u; ) {
      if (u.nodeType === 3) {
        if (a = l + u.textContent.length, l <= t && a >= t)
          return { node: u, offset: t - l };
        l = a;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = rv(u);
    }
  }
  function Tv(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tv(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ev(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = oc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = oc(l.document);
    }
    return t;
  }
  function yc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var yd = uu && "documentMode" in document && 11 >= document.documentMode, Ma = null, mc = null, be = null, dc = !1;
  function zv(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    dc || Ma == null || Ma !== oc(a) || (a = Ma, "selectionStart" in a && yc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), be && ze(be, a) || (be = a, a = Af(mc, "onSelect"), 0 < a.length && (t = new bn(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: a }), t.target = Ma)));
  }
  function Fu(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ua = {
    animationend: Fu("Animation", "AnimationEnd"),
    animationiteration: Fu("Animation", "AnimationIteration"),
    animationstart: Fu("Animation", "AnimationStart"),
    transitionrun: Fu("Transition", "TransitionRun"),
    transitionstart: Fu("Transition", "TransitionStart"),
    transitioncancel: Fu("Transition", "TransitionCancel"),
    transitionend: Fu("Transition", "TransitionEnd")
  }, sc = {}, bv = {};
  uu && (bv = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function Iu(l) {
    if (sc[l]) return sc[l];
    if (!Ua[l]) return l;
    var t = Ua[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in bv)
        return sc[l] = t[u];
    return l;
  }
  var _v = Iu("animationend"), Ov = Iu("animationiteration"), Av = Iu("animationstart"), md = Iu("transitionrun"), dd = Iu("transitionstart"), sd = Iu("transitioncancel"), Nv = Iu("transitionend"), Dv = /* @__PURE__ */ new Map(), hc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hc.push("scrollEnd");
  function Ct(l, t) {
    Dv.set(l, t), $u(t, [l]);
  }
  var hd = 0;
  function au(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Bt.identifierPrefix;
    var u = hd++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function Mv(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = $a;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = l[u[a]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function eu(l, t) {
    return l = Mv(l), t = Mv(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var An = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, bt = [], Ra = 0, gc = 0;
  function Nn() {
    for (var l = Ra, t = gc = Ra = 0; t < l; ) {
      var u = bt[t];
      bt[t++] = null;
      var a = bt[t];
      bt[t++] = null;
      var e = bt[t];
      bt[t++] = null;
      var n = bt[t];
      if (bt[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && Uv(u, e, n);
    }
  }
  function Dn(l, t, u, a) {
    bt[Ra++] = l, bt[Ra++] = t, bt[Ra++] = u, bt[Ra++] = a, gc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function rc(l, t, u, a) {
    return Dn(l, t, u, a), Mn(l);
  }
  function ku(l, t) {
    return Dn(l, null, null, t), Mn(l);
  }
  function Uv(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - ot(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Mn(l) {
    if (50 < Le)
      throw Le = 0, Sf = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ca = {};
  function gd(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function tt(l, t, u, a) {
    return new gd(l, t, u, a);
  }
  function Sc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function nu(l, t) {
    var u = l.alternate;
    return u === null ? (u = tt(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function Rv(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Un(l, t, u, a, e, n) {
    var f = 0;
    if (a = l, typeof a == "function") Sc(a) && (f = 1);
    else if (typeof a == "string")
      f = Ls(
        l,
        u,
        xt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = tt(31, u, t, e), l.elementType = Rt, l.lanes = n, l;
        case Et:
          return Pu(u.children, e, n, t);
        case ct:
          f = 8, e |= 24;
          break;
        case hu:
          return l = tt(12, u, t, e | 2), l.elementType = hu, l.lanes = n, l;
        case q:
          return l = tt(13, u, t, e), l.elementType = q, l.lanes = n, l;
        case B:
          return l = tt(19, u, t, e), l.elementType = B, l.lanes = n, l;
        case kt:
        case o:
          return l = e | 32, l = tt(30, u, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Cl:
                f = 10;
                break l;
              case Ku:
                f = 9;
                break l;
              case _:
                f = 11;
                break l;
              case yl:
                f = 14;
                break l;
              case al:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = tt(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function Pu(l, t, u, a) {
    return l = tt(7, l, a, t), l.lanes = u, l;
  }
  function Tc(l, t, u) {
    return l = tt(6, l, null, t), l.lanes = u, l;
  }
  function Cv(l) {
    var t = tt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ec(l, t, u) {
    return t = tt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Hv = /* @__PURE__ */ new WeakMap();
  function _t(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Hv.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: N0(t)
      }, Hv.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: N0(t)
    };
  }
  var Ha = [], Ya = 0, Rn = null, _e = 0, Ot = [], At = 0, zu = null, Vt = 1, pt = "";
  function fu(l, t) {
    Ha[Ya++] = _e, Ha[Ya++] = Rn, Rn = l, _e = t;
  }
  function Yv(l, t, u) {
    Ot[At++] = Vt, Ot[At++] = pt, Ot[At++] = zu, zu = l;
    var a = Vt;
    l = pt;
    var e = 32 - ot(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - ot(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Vt = 1 << 32 - ot(t) + e | u << e | a, pt = n + l;
    } else
      Vt = 1 << n | u << e | a, pt = l;
  }
  function Cn(l) {
    l.return !== null && (fu(l, 1), Yv(l, 1, 0));
  }
  function zc(l) {
    for (; l === Rn; )
      Rn = Ha[--Ya], Ha[Ya] = null, _e = Ha[--Ya], Ha[Ya] = null;
    for (; l === zu; )
      zu = Ot[--At], Ot[At] = null, pt = Ot[--At], Ot[At] = null, Vt = Ot[--At], Ot[At] = null;
  }
  function qv(l, t) {
    Ot[At++] = Vt, Ot[At++] = pt, Ot[At++] = zu, Vt = t.id, pt = t.overflow, zu = l;
  }
  var Yl = null, sl = null, V = !1, bu = null, Nt = !1, bc = Error(r(519));
  function _u(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Oe(_t(t, l)), bc;
  }
  function Bv(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[xl] = l, t[lt] = a, u) {
      case "dialog":
        K("cancel", t), K("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        K("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < Je.length; u++)
          K(Je[u], t);
        break;
      case "source":
        K("error", t);
        break;
      case "img":
      case "image":
      case "link":
        K("error", t), K("load", t);
        break;
      case "details":
        K("toggle", t);
        break;
      case "input":
        K("invalid", t), w0(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        K("invalid", t);
        break;
      case "textarea":
        K("invalid", t), $0(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || am(t.textContent, u) ? (a.popover != null && (K("beforetoggle", t), K("toggle", t)), a.onScroll != null && K("scroll", t), a.onScrollEnd != null && K("scrollend", t), a.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || _u(l, !0);
  }
  function Hn(l) {
    for (Yl = l.return; Yl; )
      switch (Yl.tag) {
        case 5:
        case 31:
        case 13:
          Nt = !1;
          return;
        case 27:
        case 3:
          Nt = !0;
          return;
        default:
          Yl = Yl.return;
      }
  }
  function qa(l) {
    if (l !== Yl) return !1;
    if (!V) return Hn(l), V = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || ki(l.type, l.memoizedProps)), u = !u), u && sl && _u(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      sl = bm(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      sl = bm(l);
    } else
      t === 27 ? (t = sl, ju(l.type) ? (l = c0, c0 = null, sl = l) : sl = t) : sl = Yl ? Mt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function la() {
    sl = Yl = null, V = !1;
  }
  function _c() {
    var l = bu;
    return l !== null && (et === null ? et = l : et.push.apply(
      et,
      l
    ), bu = null), l;
  }
  function Oe(l) {
    bu === null ? bu = [l] : bu.push(l);
  }
  var Oc = jt(null), ta = null, cu = null;
  function Ou(l, t, u) {
    dl(Oc, t._currentValue), t._currentValue = u;
  }
  function iu(l) {
    l._currentValue = Oc.current, jl(Oc);
  }
  function Yn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Ac(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = e;
          for (var i = 0; i < t.length; i++)
            if (c.context === t[i]) {
              n.lanes |= u, c = n.alternate, c !== null && (c.lanes |= u), Yn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = c.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(r(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Yn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), Yn(
          e.return,
          u,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function ua(l, t, u, a) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var c = e.type;
          mt(e.pendingProps.value, f.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (e === nn.current) {
        if (f = e.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(ne) : l = [ne]);
      }
      e = e.return;
    }
    return l !== null && Ac(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!mt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function aa(l) {
    ta = l, cu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Zl(l) {
    return Gv(ta, l);
  }
  function Bn(l, t) {
    return ta === null && aa(l), Gv(l, t);
  }
  function Gv(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, cu === null) {
      if (l === null) throw Error(r(308));
      cu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else cu = cu.next = t;
    return u;
  }
  var rd = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, Sd = N.unstable_scheduleCallback, Td = N.unstable_NormalPriority, Nl = {
    $$typeof: Cl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Nc() {
    return {
      controller: new rd(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ae(l) {
    l.refCount--, l.refCount === 0 && Sd(Td, function() {
      l.controller.abort();
    });
  }
  function Xv(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Ne = null;
  function Ed(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var De = null, Dc = 0, ea = 0, Ba = null;
  function zd(l, t) {
    if (De === null) {
      var u = De = [];
      Dc = 0, ea = pi(), Ba = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Dc++, t.then(Qv, Qv), t;
  }
  function Qv() {
    if (--Dc === 0 && (Ne = null, De !== null)) {
      Ba !== null && (Ba.status = "fulfilled");
      var l = De;
      De = null, ea = 0, Ba = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function bd(l, t) {
    var u = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        u.push(e);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var e = 0; e < u.length; e++) (0, u[e])(t);
      },
      function(e) {
        for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
          (0, u[e])(void 0);
      }
    ), a;
  }
  var jv = D.S;
  D.S = function(l, t) {
    if (Hy = it(), typeof t == "object" && t !== null && typeof t.then == "function" && zd(l, t), Ne !== null)
      for (var u = Pa; u !== null; )
        Xv(u, Ne), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = Pa; a !== null; )
        Xv(a, u), a = a.next;
      if (ea !== 0) {
        a = Ne, a === null && (a = Ne = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    jv !== null && jv(l, t);
  };
  var na = jt(null);
  function Mc() {
    var l = na.current;
    return l !== null ? l : ml.pooledCache;
  }
  function Gn(l, t) {
    t === null ? dl(na, na.current) : dl(na, t.pool);
  }
  function xv() {
    var l = Mc();
    return l === null ? null : { parent: Nl._currentValue, pool: l };
  }
  var Ga = Error(r(460)), Uc = Error(r(474)), Xn = Error(r(542)), Qn = { then: function() {
  } };
  function Zv(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Vv(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Zt, Zt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Lv(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Zt, Zt);
        else {
          if (l = ml, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Lv(l), l;
        }
        throw ca = t, Ga;
    }
  }
  function fa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ca = u, Ga) : u;
    }
  }
  var ca = null;
  function pv() {
    if (ca === null) throw Error(r(459));
    var l = ca;
    return ca = null, l;
  }
  function Lv(l) {
    if (l === Ga || l === Xn)
      throw Error(r(483));
  }
  var Xa = null, Me = 0;
  function jn(l) {
    var t = Me;
    return Me += 1, Xa === null && (Xa = []), Vv(Xa, l, t);
  }
  function Au(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function xn(l, t) {
    throw t.$$typeof === P ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Kv(l) {
    function t(m, v) {
      if (l) {
        var s = m.deletions;
        s === null ? (m.deletions = [v], m.flags |= 16) : s.push(v);
      }
    }
    function u(m, v) {
      if (!l) return null;
      for (; v !== null; )
        t(m, v), v = v.sibling;
      return null;
    }
    function a(m) {
      for (var v = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? v.set(m.index, m) : v.set(m.key, m), m = m.sibling;
      return v;
    }
    function e(m, v) {
      return m = nu(m, v), m.index = 0, m.sibling = null, m;
    }
    function n(m, v, s) {
      return m.index = s, l ? (s = m.alternate, s !== null ? (s = s.index, s < v ? (m.flags |= 2, v) : s) : (m.flags |= 134217730, v)) : (m.flags |= 1048576, v);
    }
    function f(m) {
      return l && m.alternate === null && (m.flags |= 134217730), m;
    }
    function c(m, v, s, T) {
      return v === null || v.tag !== 6 ? (v = Tc(s, m.mode, T), v.return = m, v) : (v = e(v, s), v.return = m, v);
    }
    function i(m, v, s, T) {
      var O = s.type;
      return O === Et ? (m = g(
        m,
        v,
        s.props.children,
        T,
        s.key
      ), Au(m, s), m) : v !== null && (v.elementType === O || typeof O == "object" && O !== null && O.$$typeof === al && fa(O) === v.type) ? (v = e(v, s.props), Au(v, s), v.return = m, v) : (v = Un(
        s.type,
        s.key,
        s.props,
        null,
        m.mode,
        T
      ), Au(v, s), v.return = m, v);
    }
    function d(m, v, s, T) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== s.containerInfo || v.stateNode.implementation !== s.implementation ? (v = Ec(s, m.mode, T), v.return = m, v) : (v = e(v, s.children || []), v.return = m, v);
    }
    function g(m, v, s, T, O) {
      return v === null || v.tag !== 7 ? (v = Pu(
        s,
        m.mode,
        T,
        O
      ), v.return = m, v) : (v = e(v, s), v.return = m, v);
    }
    function E(m, v, s) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Tc(
          "" + v,
          m.mode,
          s
        ), v.return = m, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Qt:
            return s = Un(
              v.type,
              v.key,
              v.props,
              null,
              m.mode,
              s
            ), Au(s, v), s.return = m, s;
          case Tt:
            return v = Ec(
              v,
              m.mode,
              s
            ), v.return = m, v;
          case al:
            return v = fa(v), E(m, v, s);
        }
        if (ll(v) || R(v))
          return v = Pu(
            v,
            m.mode,
            s,
            null
          ), v.return = m, v;
        if (typeof v.then == "function")
          return E(m, jn(v), s);
        if (v.$$typeof === Cl)
          return E(
            m,
            Bn(m, v),
            s
          );
        xn(m, v);
      }
      return null;
    }
    function y(m, v, s, T) {
      var O = v !== null ? v.key : null;
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return O !== null ? null : c(m, v, "" + s, T);
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Qt:
            return s.key === O ? i(m, v, s, T) : null;
          case Tt:
            return s.key === O ? d(m, v, s, T) : null;
          case al:
            return s = fa(s), y(m, v, s, T);
        }
        if (ll(s) || R(s))
          return O !== null ? null : g(m, v, s, T, null);
        if (typeof s.then == "function")
          return y(
            m,
            v,
            jn(s),
            T
          );
        if (s.$$typeof === Cl)
          return y(
            m,
            v,
            Bn(m, s),
            T
          );
        xn(m, s);
      }
      return null;
    }
    function h(m, v, s, T, O) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return m = m.get(s) || null, c(v, m, "" + T, O);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Qt:
            return m = m.get(
              T.key === null ? s : T.key
            ) || null, i(v, m, T, O);
          case Tt:
            return m = m.get(
              T.key === null ? s : T.key
            ) || null, d(v, m, T, O);
          case al:
            return T = fa(T), h(
              m,
              v,
              s,
              T,
              O
            );
        }
        if (ll(T) || R(T))
          return m = m.get(s) || null, g(v, m, T, O, null);
        if (typeof T.then == "function")
          return h(
            m,
            v,
            s,
            jn(T),
            O
          );
        if (T.$$typeof === Cl)
          return h(
            m,
            v,
            s,
            Bn(v, T),
            O
          );
        xn(v, T);
      }
      return null;
    }
    function b(m, v, s, T) {
      for (var O = null, w = null, M = v, Y = v = 0, Ul = null; M !== null && Y < s.length; Y++) {
        M.index > Y ? (Ul = M, M = null) : Ul = M.sibling;
        var $ = y(
          m,
          M,
          s[Y],
          T
        );
        if ($ === null) {
          M === null && (M = Ul);
          break;
        }
        l && M && $.alternate === null && t(m, M), v = n($, v, Y), w === null ? O = $ : w.sibling = $, w = $, M = Ul;
      }
      if (Y === s.length)
        return u(m, M), V && fu(m, Y), O;
      if (M === null) {
        for (; Y < s.length; Y++)
          M = E(m, s[Y], T), M !== null && (v = n(
            M,
            v,
            Y
          ), w === null ? O = M : w.sibling = M, w = M);
        return V && fu(m, Y), O;
      }
      for (M = a(M); Y < s.length; Y++)
        Ul = h(
          M,
          m,
          Y,
          s[Y],
          T
        ), Ul !== null && (l && ($ = Ul.alternate, $ !== null && M.delete($.key === null ? Y : $.key)), v = n(
          Ul,
          v,
          Y
        ), w === null ? O = Ul : w.sibling = Ul, w = Ul);
      return l && M.forEach(function(Lu) {
        return t(m, Lu);
      }), V && fu(m, Y), O;
    }
    function A(m, v, s, T) {
      if (s == null) throw Error(r(151));
      for (var O = null, w = null, M = v, Y = v = 0, Ul = null, $ = s.next(); M !== null && !$.done; Y++, $ = s.next()) {
        M.index > Y ? (Ul = M, M = null) : Ul = M.sibling;
        var Lu = y(m, M, $.value, T);
        if (Lu === null) {
          M === null && (M = Ul);
          break;
        }
        l && M && Lu.alternate === null && t(m, M), v = n(Lu, v, Y), w === null ? O = Lu : w.sibling = Lu, w = Lu, M = Ul;
      }
      if ($.done)
        return u(m, M), V && fu(m, Y), O;
      if (M === null) {
        for (; !$.done; Y++, $ = s.next())
          $ = E(m, $.value, T), $ !== null && (v = n($, v, Y), w === null ? O = $ : w.sibling = $, w = $);
        return V && fu(m, Y), O;
      }
      for (M = a(M); !$.done; Y++, $ = s.next())
        $ = h(M, m, Y, $.value, T), $ !== null && (l && (Ul = $.alternate, Ul !== null && M.delete(
          Ul.key === null ? Y : Ul.key
        )), v = n($, v, Y), w === null ? O = $ : w.sibling = $, w = $);
      return l && M.forEach(function(uh) {
        return t(m, uh);
      }), V && fu(m, Y), O;
    }
    function x(m, v, s, T) {
      if (typeof s == "object" && s !== null && s.type === Et && s.key === null && s.props.ref === void 0 && (s = s.props.children), typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Qt:
            l: {
              for (var O = s.key; v !== null; ) {
                if (v.key === O) {
                  if (O = s.type, O === Et) {
                    if (v.tag === 7) {
                      u(
                        m,
                        v.sibling
                      ), T = e(
                        v,
                        s.props.children
                      ), Au(T, s), T.return = m, m = T;
                      break l;
                    }
                  } else if (v.elementType === O || typeof O == "object" && O !== null && O.$$typeof === al && fa(O) === v.type) {
                    u(
                      m,
                      v.sibling
                    ), T = e(v, s.props), Au(T, s), T.return = m, m = T;
                    break l;
                  }
                  u(m, v);
                  break;
                } else t(m, v);
                v = v.sibling;
              }
              s.type === Et ? (T = Pu(
                s.props.children,
                m.mode,
                T,
                s.key
              ), Au(T, s), T.return = m, m = T) : (T = Un(
                s.type,
                s.key,
                s.props,
                null,
                m.mode,
                T
              ), Au(T, s), T.return = m, m = T);
            }
            return f(m);
          case Tt:
            l: {
              for (O = s.key; v !== null; ) {
                if (v.key === O)
                  if (v.tag === 4 && v.stateNode.containerInfo === s.containerInfo && v.stateNode.implementation === s.implementation) {
                    u(
                      m,
                      v.sibling
                    ), T = e(v, s.children || []), T.return = m, m = T;
                    break l;
                  } else {
                    u(m, v);
                    break;
                  }
                else t(m, v);
                v = v.sibling;
              }
              T = Ec(s, m.mode, T), T.return = m, m = T;
            }
            return f(m);
          case al:
            return s = fa(s), x(
              m,
              v,
              s,
              T
            );
        }
        if (ll(s))
          return b(
            m,
            v,
            s,
            T
          );
        if (R(s)) {
          if (O = R(s), typeof O != "function") throw Error(r(150));
          return s = O.call(s), A(
            m,
            v,
            s,
            T
          );
        }
        if (typeof s.then == "function")
          return x(
            m,
            v,
            jn(s),
            T
          );
        if (s.$$typeof === Cl)
          return x(
            m,
            v,
            Bn(m, s),
            T
          );
        xn(m, s);
      }
      return typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint" ? (s = "" + s, v !== null && v.tag === 6 ? (u(m, v.sibling), T = e(v, s), T.return = m, m = T) : (u(m, v), T = Tc(s, m.mode, T), T.return = m, m = T), f(m)) : u(m, v);
    }
    return function(m, v, s, T) {
      try {
        Me = 0;
        var O = x(
          m,
          v,
          s,
          T
        );
        return Xa = null, O;
      } catch (M) {
        if (M === Ga || M === Xn) throw M;
        var w = tt(29, M, null, m.mode);
        return w.lanes = T, w.return = m, w;
      } finally {
      }
    };
  }
  var ia = Kv(!0), Jv = Kv(!1), Nu = !1;
  function Rc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Cc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Du(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Mu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (tl & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Mn(l), Uv(l, null, u), t;
    }
    return Dn(l, a, t, u), Mn(l);
  }
  function Ue(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Y0(l, u);
    }
  }
  function Hc(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      u = {
        baseState: a.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var Yc = !1;
  function Re() {
    if (Yc) {
      var l = Ba;
      if (l !== null) throw l;
    }
  }
  function Ce(l, t, u, a) {
    Yc = !1;
    var e = l.updateQueue;
    Nu = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, c = e.shared.pending;
    if (c !== null) {
      e.shared.pending = null;
      var i = c, d = i.next;
      i.next = null, f === null ? n = d : f.next = d, f = i;
      var g = l.alternate;
      g !== null && (g = g.updateQueue, c = g.lastBaseUpdate, c !== f && (c === null ? g.firstBaseUpdate = d : c.next = d, g.lastBaseUpdate = i));
    }
    if (n !== null) {
      var E = e.baseState;
      f = 0, g = d = i = null, c = n;
      do {
        var y = c.lane & -536870913, h = y !== c.lane;
        if (h ? (J & y) === y : (a & y) === y) {
          y !== 0 && y === ea && (Yc = !0), g !== null && (g = g.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var b = l, A = c;
            y = t;
            var x = u;
            switch (A.tag) {
              case 1:
                if (b = A.payload, typeof b == "function") {
                  E = b.call(x, E, y);
                  break l;
                }
                E = b;
                break l;
              case 3:
                b.flags = b.flags & -65537 | 128;
              case 0:
                if (b = A.payload, y = typeof b == "function" ? b.call(x, E, y) : b, y == null) break l;
                E = p({}, E, y);
                break l;
              case 2:
                Nu = !0;
            }
          }
          y = c.callback, y !== null && (l.flags |= 64, h && (l.flags |= 8192), h = e.callbacks, h === null ? e.callbacks = [y] : h.push(y));
        } else
          h = {
            lane: y,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, g === null ? (d = g = h, i = E) : g = g.next = h, f |= y;
        if (c = c.next, c === null) {
          if (c = e.shared.pending, c === null)
            break;
          h = c, c = h.next, h.next = null, e.lastBaseUpdate = h, e.shared.pending = null;
        }
      } while (!0);
      g === null && (i = E), e.baseState = i, e.firstBaseUpdate = d, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), Bu |= f, l.lanes = f, l.memoizedState = E;
    }
  }
  function wv(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function Wv(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        wv(u[l], t);
  }
  var Uu = jt(null), Zn = jt(0);
  function $v(l, t) {
    l = du, dl(Zn, l), dl(Uu, t), du = l | t.baseLanes;
  }
  function qc() {
    dl(Zn, du), dl(Uu, Uu.current);
  }
  function Bc() {
    du = Zn.current, jl(Uu), jl(Zn);
  }
  var Vl = jt(null), Wl = null;
  function Ru(l) {
    var t = l.alternate;
    dl(pl, pl.current & 1), dl(Vl, l), Wl === null && (t === null || Uu.current !== null || t.memoizedState !== null) && (Wl = l);
  }
  function Gc(l) {
    dl(pl, pl.current), dl(Vl, l), Wl === null && (Wl = l);
  }
  function Fv(l) {
    l.tag === 22 ? (dl(pl, pl.current), dl(Vl, l), Wl === null && (Wl = l)) : Cu();
  }
  function Cu() {
    dl(pl, pl.current), dl(Vl, Vl.current);
  }
  function dt(l) {
    jl(Vl), Wl === l && (Wl = null), jl(pl);
  }
  var pl = jt(0);
  function He(l, t) {
    dl(Vl, Vl.current), dl(pl, t);
  }
  function Xc(l) {
    jl(pl), jl(Vl), Wl === l && (Wl = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || n0(u) || f0(u)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var vu = 0, j = null, vl = null, Dl = null, pn = !1, Qa = !1, va = !1, Ln = 0, Ye = 0, ja = null, _d = 0;
  function zl() {
    throw Error(r(321));
  }
  function Qc(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!mt(l[u], t[u])) return !1;
    return !0;
  }
  function jc(l, t, u, a, e, n) {
    return vu = n, j = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = l === null || l.memoizedState === null ? qo : Bo, va = !1, n = u(a, e), va = !1, Qa && (n = kv(
      t,
      u,
      a,
      e
    )), Iv(l), n;
  }
  function Iv(l) {
    D.H = In;
    var t = vl !== null && vl.next !== null;
    if (vu = 0, Dl = vl = j = null, pn = !1, Ye = 0, ja = null, t) throw Error(r(300));
    l === null || Ml || (l = l.dependencies, l !== null && qn(l) && (Ml = !0));
  }
  function kv(l, t, u, a) {
    j = l;
    var e = 0;
    do {
      if (Qa && (ja = null), Ye = 0, Qa = !1, 25 <= e) throw Error(r(301));
      if (e += 1, Dl = vl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      D.H = Cd, n = t(u, a);
    } while (Qa);
    return n;
  }
  function Od() {
    var l = D.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qe(t) : t, l = l.useState()[0], (vl !== null ? vl.memoizedState : null) !== l && (j.flags |= 1024), t;
  }
  function xc() {
    var l = Ln !== 0;
    return Ln = 0, l;
  }
  function Zc(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Vc(l) {
    if (pn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      pn = !1;
    }
    vu = 0, Dl = vl = j = null, Qa = !1, Ye = Ln = 0, ja = null;
  }
  function Il() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Dl === null ? j.memoizedState = Dl = l : Dl = Dl.next = l, Dl;
  }
  function _l() {
    if (vl === null) {
      var l = j.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = vl.next;
    var t = Dl === null ? j.memoizedState : Dl.next;
    if (t !== null)
      Dl = t, vl = l;
    else {
      if (l === null)
        throw j.alternate === null ? Error(r(467)) : Error(r(310));
      vl = l, l = {
        memoizedState: vl.memoizedState,
        baseState: vl.baseState,
        baseQueue: vl.baseQueue,
        queue: vl.queue,
        next: null
      }, Dl === null ? j.memoizedState = Dl = l : Dl = Dl.next = l;
    }
    return Dl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qe(l) {
    var t = Ye;
    return Ye += 1, ja === null && (ja = []), l = Vv(ja, l, t), t = j, (Dl === null ? t.memoizedState : Dl.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? qo : Bo), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qe(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Cl) return Zl(l);
    }
    throw Error(r(438, String(l)));
  }
  function pc(l) {
    var t = null, u = j.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = j.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Kn(), j.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = Ju;
    return t.index++, u;
  }
  function ou(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function wn(l) {
    var t = _l();
    return Lc(t, vl, l);
  }
  function Lc(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var c = f = null, i = null, d = t, g = !1;
      do {
        var E = d.lane & -536870913;
        if (E !== d.lane ? (J & E) === E : (vu & E) === E) {
          var y = d.revertLane;
          if (y === 0)
            i !== null && (i = i.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }), E === ea && (g = !0);
          else if ((vu & y) === y) {
            d = d.next, y === ea && (g = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: d.revertLane,
              gesture: null,
              action: d.action,
              hasEagerState: d.hasEagerState,
              eagerState: d.eagerState,
              next: null
            }, i === null ? (c = i = E, f = n) : i = i.next = E, j.lanes |= y, Bu |= y;
          E = d.action, va && u(n, E), n = d.hasEagerState ? d.eagerState : u(n, E);
        } else
          y = {
            lane: E,
            revertLane: d.revertLane,
            gesture: d.gesture,
            action: d.action,
            hasEagerState: d.hasEagerState,
            eagerState: d.eagerState,
            next: null
          }, i === null ? (c = i = y, f = n) : i = i.next = y, j.lanes |= E, Bu |= E;
        d = d.next;
      } while (d !== null && d !== t);
      if (i === null ? f = n : i.next = c, !mt(n, l.memoizedState) && (Ml = !0, g && (u = Ba, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = i, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Kc(l) {
    var t = _l(), u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      mt(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function Pv(l, t, u) {
    var a = j, e = _l(), n = V;
    if (n) {
      if (u === void 0) throw Error(r(407));
      u = u();
    } else u = t();
    var f = !mt(
      (vl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Ml = !0), e = e.queue, Wc(uo.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Dl !== null && (Dl.memoizedState.tag & 1) !== 0, xa(
      l ? 9 : 8,
      { destroy: void 0 },
      to.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, ml === null) throw Error(r(349));
      n || (vu & 127) !== 0 || lo(a, t, u);
    }
    return u;
  }
  function lo(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = j.updateQueue, t === null ? (t = Kn(), j.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function to(l, t, u, a) {
    t.value = u, t.getSnapshot = a, ao(t) && eo(l);
  }
  function uo(l, t, u) {
    return u(function() {
      ao(t) && eo(l);
    });
  }
  function ao(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !mt(l, u);
    } catch {
      return !0;
    }
  }
  function eo(l) {
    var t = ku(l, 2);
    t !== null && nt(t, l, 2);
  }
  function Jc(l) {
    var t = Il();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), va) {
        Su(!0);
        try {
          u();
        } finally {
          Su(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ou,
      lastRenderedState: l
    }, t;
  }
  function no(l, t, u, a) {
    return l.baseState = u, Lc(
      l,
      vl,
      typeof a == "function" ? a : ou
    );
  }
  function Ad(l, t, u, a, e) {
    if (Fn(l)) throw Error(r(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      D.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, fo(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function fo(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = D.T, f = {};
      f.types = n !== null ? n.types : null, D.T = f;
      try {
        var c = u(e, a), i = D.S;
        i !== null && i(f, c), co(l, t, c);
      } catch (d) {
        wc(l, t, d);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), D.T = n;
      }
    } else
      try {
        n = u(e, a), co(l, t, n);
      } catch (d) {
        wc(l, t, d);
      }
  }
  function co(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        io(l, t, a);
      },
      function(a) {
        return wc(l, t, a);
      }
    ) : io(l, t, u);
  }
  function io(l, t, u) {
    t.status = "fulfilled", t.value = u, vo(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, fo(l, u)));
  }
  function wc(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, vo(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function vo(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function oo(l, t) {
    return t;
  }
  function yo(l, t) {
    if (V) {
      var u = ml.formState;
      if (u !== null) {
        l: {
          var a = j;
          if (V) {
            if (sl) {
              t: {
                for (var e = sl, n = Nt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = Mt(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                sl = Mt(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            _u(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = Il(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: oo,
      lastRenderedState: t
    }, u.queue = a, u = Co.bind(
      null,
      j,
      a
    ), a.dispatch = u, a = Jc(!1), n = Pc.bind(
      null,
      j,
      !1,
      a.queue
    ), a = Il(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Ad.bind(
      null,
      j,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function mo(l) {
    var t = _l();
    return so(t, vl, l);
  }
  function so(l, t, u) {
    if (t = Lc(
      l,
      t,
      oo
    )[0], l = wn(ou)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = qe(t);
      } catch (f) {
        throw f === Ga ? Xn : f;
      }
    else a = t;
    t = _l();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (j.flags |= 2048, xa(
      9,
      { destroy: void 0 },
      Nd.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function Nd(l, t) {
    l.action = t;
  }
  function ho(l) {
    var t = _l(), u = vl;
    if (u !== null)
      return so(t, u, l);
    _l(), t = t.memoizedState, u = _l();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function xa(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = j.updateQueue, t === null && (t = Kn(), j.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function go() {
    return _l().memoizedState;
  }
  function Wn(l, t, u, a) {
    var e = Il();
    j.flags |= l, e.memoizedState = xa(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function $n(l, t, u, a) {
    var e = _l();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    vl !== null && a !== null && Qc(a, vl.memoizedState.deps) ? e.memoizedState = xa(t, n, u, a) : (j.flags |= l, e.memoizedState = xa(
      1 | t,
      n,
      u,
      a
    ));
  }
  function ro(l, t) {
    Wn(8390656, 8, l, t);
  }
  function Wc(l, t) {
    $n(2048, 8, l, t);
  }
  function Dd(l) {
    j.flags |= 4;
    var t = j.updateQueue;
    if (t === null)
      t = Kn(), j.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function So(l) {
    var t = _l().memoizedState;
    return Dd({ ref: t, nextImpl: l }), function() {
      if ((tl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function To(l, t) {
    return $n(4, 2, l, t);
  }
  function Eo(l, t) {
    return $n(4, 4, l, t);
  }
  function zo(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function bo(l, t, u) {
    u = u != null ? u.concat([l]) : null, $n(4, 4, zo.bind(null, t, l), u);
  }
  function $c() {
  }
  function _o(l, t) {
    var u = _l();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && Qc(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function Oo(l, t) {
    var u = _l();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && Qc(t, a[1]))
      return a[0];
    if (a = l(), va) {
      Su(!0);
      try {
        l();
      } finally {
        Su(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function Fc(l, t, u) {
    return u === void 0 || (vu & 1073741824) !== 0 && (J & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = qy(), j.lanes |= l, Bu |= l, u);
  }
  function Ao(l, t, u, a) {
    return mt(u, t) ? u : Uu.current !== null ? (l = Fc(l, u, a), mt(l, t) || (Ml = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (J & 261930) === 0 ? (Ml = !0, l.memoizedState = u) : (l = qy(), j.lanes |= l, Bu |= l, t);
  }
  function No(l, t, u, a, e) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var f = D.T, c = {};
    c.types = f !== null ? f.types : null, D.T = c, Pc(l, !1, t, u);
    try {
      var i = e(), d = D.S;
      if (d !== null && d(c, i), i !== null && typeof i == "object" && typeof i.then == "function") {
        var g = bd(
          i,
          a
        );
        Be(
          l,
          t,
          g,
          rt(l)
        );
      } else
        Be(
          l,
          t,
          a,
          rt(l)
        );
    } catch (E) {
      Be(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        rt()
      );
    } finally {
      G.p = n, f !== null && c.types !== null && (f.types = c.types), D.T = f;
    }
  }
  function Md() {
  }
  function Ic(l, t, u, a) {
    if (l.tag !== 5) throw Error(r(476));
    var e = Do(l).queue;
    No(
      l,
      e,
      t,
      Pt,
      u === null ? Md : function() {
        return Mo(l), u(a);
      }
    );
  }
  function Do(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Pt,
      baseState: Pt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ou,
        lastRenderedState: Pt
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ou,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Mo(l) {
    var t = Do(l);
    t.next === null && (t = l.alternate.memoizedState), Be(
      l,
      t.next.queue,
      {},
      rt()
    );
  }
  function kc() {
    return Zl(ne);
  }
  function Uo() {
    return _l().memoizedState;
  }
  function Ro() {
    return _l().memoizedState;
  }
  function Ud(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = rt();
          l = Du(u);
          var a = Mu(t, l, u);
          a !== null && (nt(a, t, u), Ue(a, t, u)), t = { cache: Nc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rd(l, t, u) {
    var a = rt();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fn(l) ? Ho(t, u) : (u = rc(l, t, u, a), u !== null && (nt(u, l, a), Yo(u, t, a)));
  }
  function Co(l, t, u) {
    var a = rt();
    Be(l, t, u, a);
  }
  function Be(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Fn(l)) Ho(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, c = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = c, mt(c, f))
            return Dn(l, t, e, 0), ml === null && Nn(), !1;
        } catch {
        } finally {
        }
      if (u = rc(l, t, e, a), u !== null)
        return nt(u, l, a), Yo(u, t, a), !0;
    }
    return !1;
  }
  function Pc(l, t, u, a) {
    if (a = {
      lane: 2,
      revertLane: pi(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Fn(l)) {
      if (t) throw Error(r(479));
    } else
      t = rc(
        l,
        u,
        a,
        2
      ), t !== null && nt(t, l, 2);
  }
  function Fn(l) {
    var t = l.alternate;
    return l === j || t !== null && t === j;
  }
  function Ho(l, t) {
    Qa = pn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Yo(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Y0(l, u);
    }
  }
  var In = {
    readContext: Zl,
    use: Jn,
    useCallback: zl,
    useContext: zl,
    useEffect: zl,
    useImperativeHandle: zl,
    useLayoutEffect: zl,
    useInsertionEffect: zl,
    useMemo: zl,
    useReducer: zl,
    useRef: zl,
    useState: zl,
    useDebugValue: zl,
    useDeferredValue: zl,
    useTransition: zl,
    useSyncExternalStore: zl,
    useId: zl,
    useHostTransitionStatus: zl,
    useFormState: zl,
    useActionState: zl,
    useOptimistic: zl,
    useMemoCache: zl,
    useCacheRefresh: zl,
    useEffectEvent: zl
  }, qo = {
    readContext: Zl,
    use: Jn,
    useCallback: function(l, t) {
      return Il().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Zl,
    useEffect: ro,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, Wn(
        4194308,
        4,
        zo.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return Wn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Wn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = Il();
      t = t === void 0 ? null : t;
      var a = l();
      if (va) {
        Su(!0);
        try {
          l();
        } finally {
          Su(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = Il();
      if (u !== void 0) {
        var e = u(t);
        if (va) {
          Su(!0);
          try {
            u(t);
          } finally {
            Su(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = Rd.bind(
        null,
        j,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Il();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Jc(l);
      var t = l.queue, u = Co.bind(null, j, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var u = Il();
      return Fc(u, l, t);
    },
    useTransition: function() {
      var l = Jc(!1);
      return l = No.bind(
        null,
        j,
        l.queue,
        !0,
        !1
      ), Il().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = j, e = Il();
      if (V) {
        if (u === void 0)
          throw Error(r(407));
        u = u();
      } else {
        if (u = t(), ml === null)
          throw Error(r(349));
        (J & 127) !== 0 || lo(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, ro(uo.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        to.bind(
          null,
          a,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Il(), t = ml.identifierPrefix;
      if (V) {
        var u = pt, a = Vt;
        u = (a & ~(1 << 32 - ot(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = Ln++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = _d++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: kc,
    useFormState: yo,
    useActionState: yo,
    useOptimistic: function(l) {
      var t = Il();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = Pc.bind(
        null,
        j,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: pc,
    useCacheRefresh: function() {
      return Il().memoizedState = Ud.bind(
        null,
        j
      );
    },
    useEffectEvent: function(l) {
      var t = Il(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((tl & 2) !== 0)
          throw Error(r(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Bo = {
    readContext: Zl,
    use: Jn,
    useCallback: _o,
    useContext: Zl,
    useEffect: Wc,
    useImperativeHandle: bo,
    useInsertionEffect: To,
    useLayoutEffect: Eo,
    useMemo: Oo,
    useReducer: wn,
    useRef: go,
    useState: function() {
      return wn(ou);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var u = _l();
      return Ao(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wn(ou)[0], t = _l().memoizedState;
      return [
        typeof l == "boolean" ? l : qe(l),
        t
      ];
    },
    useSyncExternalStore: Pv,
    useId: Uo,
    useHostTransitionStatus: kc,
    useFormState: mo,
    useActionState: mo,
    useOptimistic: function(l, t) {
      var u = _l();
      return no(u, vl, l, t);
    },
    useMemoCache: pc,
    useCacheRefresh: Ro,
    useEffectEvent: So
  }, Cd = {
    readContext: Zl,
    use: Jn,
    useCallback: _o,
    useContext: Zl,
    useEffect: Wc,
    useImperativeHandle: bo,
    useInsertionEffect: To,
    useLayoutEffect: Eo,
    useMemo: Oo,
    useReducer: Kc,
    useRef: go,
    useState: function() {
      return Kc(ou);
    },
    useDebugValue: $c,
    useDeferredValue: function(l, t) {
      var u = _l();
      return vl === null ? Fc(u, l, t) : Ao(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Kc(ou)[0], t = _l().memoizedState;
      return [
        typeof l == "boolean" ? l : qe(l),
        t
      ];
    },
    useSyncExternalStore: Pv,
    useId: Uo,
    useHostTransitionStatus: kc,
    useFormState: ho,
    useActionState: ho,
    useOptimistic: function(l, t) {
      var u = _l();
      return vl !== null ? no(u, vl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: pc,
    useCacheRefresh: Ro,
    useEffectEvent: So
  };
  function li(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : p({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ti = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = rt(), e = Du(a);
      e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (nt(t, l, a), Ue(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = rt(), e = Du(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (nt(t, l, a), Ue(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = rt(), a = Du(u);
      a.tag = 2, t != null && (a.callback = t), t = Mu(l, a, u), t !== null && (nt(t, l, u), Ue(t, l, u));
    }
  };
  function Go(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !ze(u, a) || !ze(e, n) : !0;
  }
  function Xo(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && ti.enqueueReplaceState(t, t.state, null);
  }
  function oa(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = p({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function Qo(l) {
    An(l);
  }
  function jo(l) {
    console.error(l);
  }
  function xo(l) {
    An(l);
  }
  function kn(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Zo(l, t, u) {
    try {
      var a = l.onCaughtError;
      a(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function ui(l, t, u) {
    return u = Du(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      kn(l, t);
    }, u;
  }
  function Vo(l) {
    return l = Du(l), l.tag = 3, l;
  }
  function po(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        Zo(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      Zo(t, u, a), typeof e != "function" && (Gu === null ? Gu = /* @__PURE__ */ new Set([this]) : Gu.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Hd(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && ua(
        t,
        u,
        e,
        !0
      ), u = Vl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Wl === null ? Ef() : u.alternate === null && bl === 0 && (bl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), xi(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Qn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), xi(l, a, e)), !1;
        }
        throw Error(r(435, u.tag));
      }
      return xi(l, a, e), Ef(), !1;
    }
    if (V)
      return t = Vl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== bc && (l = Error(r(422), { cause: a }), Oe(_t(l, u)))) : (a !== bc && (t = Error(r(423), {
        cause: a
      }), Oe(
        _t(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = _t(a, u), e = ui(
        l.stateNode,
        a,
        e
      ), Hc(l, e), bl !== 4 && (bl = 2)), !1;
    var n = Error(r(520), { cause: a });
    if (n = _t(n, u), pe === null ? pe = [n] : pe.push(n), bl !== 4 && (bl = 2), t === null) return !0;
    a = _t(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = ui(u.stateNode, a, l), Hc(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Gu === null || !Gu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = Vo(e), po(
              e,
              l,
              u,
              a
            ), Hc(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var ai = Error(r(461)), Ml = !1;
  function Rl(l, t, u, a) {
    t.child = l === null ? Jv(t, null, u, a) : ia(
      t,
      l.child,
      u,
      a
    );
  }
  function Lo(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var c in a)
        c !== "ref" && (f[c] = a[c]);
    } else f = a;
    return aa(t), a = jc(
      l,
      t,
      u,
      f,
      n,
      e
    ), c = xc(), l !== null && !Ml ? (Zc(l, t, e), yu(l, t, e)) : (V && c && Cn(t), t.flags |= 1, Rl(l, t, a, e), t.child);
  }
  function Ko(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Sc(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Jo(
        l,
        t,
        n,
        a,
        e
      )) : (l = Un(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yi(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : ze, u(f, a) && l.ref === t.ref)
        return yu(l, t, e);
    }
    return t.flags |= 1, l = nu(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Jo(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (ze(n, a) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = a = n, yi(l, e))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, yu(l, t, e);
    }
    return ei(
      l,
      t,
      u,
      a,
      e
    );
  }
  function wo(l, t, u, a) {
    var e = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (a = t.child = l.child, e = 0; a !== null; )
            e = e | a.lanes | a.childLanes, a = a.sibling;
          a = e & ~n;
        } else a = 0, t.child = null;
        return Wo(
          l,
          t,
          n,
          u,
          a
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? $v(t, n) : qc(), Fv(t);
      else
        return a = t.lanes = 536870912, Wo(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), $v(t, n), Cu(), t.memoizedState = null) : (l !== null && Gn(t, null), qc(), Cu());
    return Rl(l, t, e, u), t.child;
  }
  function Ge(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Wo(l, t, u, a, e) {
    var n = Mc();
    return n = n === null ? null : { parent: Nl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), qc(), Fv(t), l !== null && ua(l, t, a, !0), t.childLanes = e, null;
  }
  function Pn(l, t) {
    return t = lf(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function $o(l, t, u) {
    return ia(t, l.child, null, u), l = Pn(t, t.pendingProps), l.flags |= 2, dt(t), t.memoizedState = null, l;
  }
  function Yd(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (V) {
        if (a.mode === "hidden")
          return l = Pn(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ge(null, l);
        if (Gc(t), (l = sl) ? (l = zm(
          l,
          Nt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Vt, overflow: pt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Cv(l), u.return = t, t.child = u, Yl = t, sl = null)) : l = null, l === null) throw _u(t);
        return t.lanes = 536870912, null;
      }
      return Pn(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Gc(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = $o(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Ml || ua(l, t, u, !1), e = (u & l.childLanes) !== 0, Ml || e) {
        if (Uu.current === null) {
          if (a = ml, a !== null && (f = q0(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, ku(l, f), nt(a, l, f), ai;
          Ef();
        }
        t = $o(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, sl = Mt(f.nextSibling), Yl = t, V = !0, bu = null, Nt = !1, l !== null && qv(t, l), t = Pn(t, a), t.flags |= 134221824;
      return t;
    }
    return l = nu(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Za(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(r(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function ei(l, t, u, a, e) {
    return aa(t), u = jc(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = xc(), l !== null && !Ml ? (Zc(l, t, e), yu(l, t, e)) : (V && a && Cn(t), t.flags |= 1, Rl(l, t, u, e), t.child);
  }
  function Fo(l, t, u, a, e, n) {
    return aa(t), t.updateQueue = null, u = kv(
      t,
      a,
      u,
      e
    ), Iv(l), a = xc(), l !== null && !Ml ? (Zc(l, t, n), yu(l, t, n)) : (V && a && Cn(t), t.flags |= 1, Rl(l, t, u, n), t.child);
  }
  function Io(l, t, u, a, e) {
    if (aa(t), t.stateNode === null) {
      var n = Ca, f = u.contextType;
      typeof f == "object" && f !== null && (n = Zl(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ti, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Rc(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Zl(f) : Ca, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (li(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && ti.enqueueReplaceState(n, n.state, null), Ce(t, a, n, e), Re(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, i = oa(u, c);
      n.props = i;
      var d = n.context, g = u.contextType;
      f = Ca, typeof g == "object" && g !== null && (f = Zl(g));
      var E = u.getDerivedStateFromProps;
      g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || d !== f) && Xo(
        t,
        n,
        a,
        f
      ), Nu = !1;
      var y = t.memoizedState;
      n.state = y, Ce(t, a, n, e), Re(), d = t.memoizedState, c || y !== d || Nu ? (typeof E == "function" && (li(
        t,
        u,
        E,
        a
      ), d = t.memoizedState), (i = Nu || Go(
        t,
        u,
        i,
        a,
        y,
        d,
        f
      )) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = d), n.props = a, n.state = d, n.context = f, a = i) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Cc(l, t), f = t.memoizedProps, g = oa(u, f), n.props = g, E = t.pendingProps, y = n.context, d = u.contextType, i = Ca, typeof d == "object" && d !== null && (i = Zl(d)), c = u.getDerivedStateFromProps, (d = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || y !== i) && Xo(
        t,
        n,
        a,
        i
      ), Nu = !1, y = t.memoizedState, n.state = y, Ce(t, a, n, e), Re();
      var h = t.memoizedState;
      f !== E || y !== h || Nu || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof c == "function" && (li(
        t,
        u,
        c,
        a
      ), h = t.memoizedState), (g = Nu || Go(
        t,
        u,
        g,
        a,
        y,
        h,
        i
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (d || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, h, i), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        h,
        i
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = i, a = g) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Za(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ia(
      t,
      l.child,
      null,
      e
    ), t.child = ia(
      t,
      null,
      u,
      e
    )) : Rl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = yu(
      l,
      t,
      e
    ), l;
  }
  function ko(l, t, u, a) {
    return la(), t.flags |= 256, Rl(l, t, u, a), t.child;
  }
  var ni = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function fi(l) {
    return { baseLanes: l, cachePool: xv() };
  }
  function ci(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= gt), l;
  }
  function Po(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (pl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (V) {
        if (e ? Ru(t) : Cu(), (l = sl) ? (l = zm(
          l,
          Nt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: zu !== null ? { id: Vt, overflow: pt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Cv(l), u.return = t, t.child = u, Yl = t, sl = null)) : l = null, l === null) throw _u(t);
        return f0(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (Cu(), e = t.mode, n = lf(
        { mode: "hidden", children: n },
        e
      ), a = Pu(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = fi(u), a.childLanes = ci(
        l,
        f,
        u
      ), t.memoizedState = ni, Ge(null, a)) : (Ru(t), ii(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var i = c.dehydrated;
      if (i !== null)
        return qd(
          l,
          t,
          n,
          f,
          a,
          i,
          c,
          u
        );
    }
    return e ? (Cu(), e = a.fallback, n = t.mode, c = l.child, i = c.sibling, a = nu(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, i !== null ? e = nu(i, e) : (e = Pu(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, Ge(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = fi(u) : (n = e.cachePool, n !== null ? (c = Nl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = xv(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = ci(
      l,
      f,
      u
    ), t.memoizedState = ni, Ge(l.child, a)) : (Ru(t), u = l.child, l = u.sibling, u = nu(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function ii(l, t) {
    return t = lf(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function lf(l, t) {
    return l = tt(22, l, null, t), l.lanes = 0, l;
  }
  function tf(l, t, u) {
    return ia(t, l.child, null, u), l = ii(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function qd(l, t, u, a, e, n, f, c) {
    if (u)
      return t.flags & 256 ? (Ru(t), t.flags &= -257, tf(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Cu(), t.child = l.child, t.flags |= 128, null) : (Cu(), n = e.fallback, f = t.mode, e = lf(
        { mode: "visible", children: e.children },
        f
      ), n = Pu(
        n,
        f,
        c,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, ia(t, l.child, null, c), e = t.child, e.memoizedState = fi(c), e.childLanes = ci(
        l,
        a,
        c
      ), t.memoizedState = ni, Ge(null, e));
    if (Ru(t), f0(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var i = a.dgst;
      return a = i, a !== "" && (e = Error(r(419)), e.stack = "", e.digest = a, Oe({ value: e, source: null, stack: null })), tf(
        l,
        t,
        c
      );
    }
    if (Ml || ua(l, t, c, !1), a = (c & l.childLanes) !== 0, Ml || a) {
      if (Uu.current !== null)
        return tf(
          l,
          t,
          c
        );
      if (a = ml, a !== null && (e = q0(
        a,
        c
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, ku(l, e), nt(a, l, e), ai;
      return n0(n) || Ef(), tf(
        l,
        t,
        c
      );
    }
    return n0(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, sl = Mt(n.nextSibling), Yl = t, V = !0, bu = null, Nt = !1, l !== null && qv(t, l), t = ii(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function ly(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Yn(l.return, t, u);
  }
  function ty(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Vn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function uf(l, t, u, a, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n);
  }
  function vi(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function oi(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = pl.current;
    if (t.flags & 128)
      return He(t, f), null;
    var c = (f & 2) !== 0;
    if (c ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, He(t, f), e === "backwards" && l !== null ? (vi(l), Rl(l, t, a, u), vi(l)) : Rl(l, t, a, u), a = V ? _e : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ly(l, u, t);
        else if (l.tag === 19)
          ly(l, u, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (e) {
      case "backwards":
        u = ty(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, vi(t)), uf(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Vn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = u, u = e, e = l;
        }
        uf(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        uf(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        u = ty(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), uf(
          t,
          !1,
          e,
          u,
          n,
          a
        );
    }
    return t.child;
  }
  function uy(l, t, u) {
    var a = t.pendingProps;
    return Ou(t, t.type, a.value), Rl(l, t, a.children, u), t.child;
  }
  function yu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Bu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (ua(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, u = nu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = nu(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function yi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function Bd(l, t, u) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), Ou(t, Nl, l.memoizedState.cache), la();
        break;
      case 27:
      case 5:
        Qf(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ou(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ru(t), t.flags |= 128, null;
          a = ua(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? Po(l, t, u) : (Ru(t), l = yu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        Ru(t);
        break;
      case 19:
        if (t.flags & 128)
          return oi(
            l,
            t,
            u
          );
        if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (ua(
          l,
          t,
          u,
          !1
        ), a = (u & t.childLanes) !== 0), e) {
          if (a)
            return oi(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), He(t, pl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, wo(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Ou(t, Nl, l.memoizedState.cache);
    }
    return yu(l, t, u);
  }
  function ay(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!yi(l, u) && (t.flags & 128) === 0)
          return Ml = !1, Bd(
            l,
            t,
            u
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, V && (t.flags & 1048576) !== 0 && Yv(t, _e, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = fa(t.elementType), t.type = l, typeof l == "function")
            Sc(l) ? (a = oa(l, a), t.tag = 1, t = Io(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = ei(
              null,
              t,
              l,
              a,
              u
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === _) {
                t.tag = 11, t = Lo(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === yl) {
                t.tag = 14, t = Ko(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Cl) {
                t.tag = 10, t.type = l, t = uy(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = I(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ei(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return a = t.type, e = oa(
          a,
          t.pendingProps
        ), Io(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, Cc(l, t), Ce(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, Ou(t, Nl, a), a !== n.cache && Ac(
            t,
            [Nl],
            u,
            !0
          ), Re(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = ko(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = _t(
                Error(r(424)),
                t
              ), Oe(e), t = ko(
                l,
                t,
                a,
                u
              );
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (sl = Mt(l.firstChild), Yl = t, V = !0, bu = null, Nt = !0, u = Jv(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
            }
          else {
            if (la(), a === e) {
              t = yu(
                l,
                t,
                u
              );
              break l;
            }
            Rl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Za(l, t), l === null ? (u = Mm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : V || (t.stateNode = cm(
          t.type,
          t.pendingProps,
          gu.current,
          t
        )) : t.memoizedState = Mm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Qf(t), l === null && V && (a = t.stateNode = Om(
          t.type,
          t.pendingProps,
          gu.current
        ), Yl = t, Nt = !0, e = sl, ju(t.type) ? (c0 = e, sl = Mt(a.firstChild)) : sl = e), Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Za(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && V && ((e = a = sl) && (a = Us(
          a,
          t.type,
          t.pendingProps,
          Nt
        ), a !== null ? (t.stateNode = a, Yl = t, sl = Mt(a.firstChild), Nt = !1, e = !0) : e = !1), e || _u(t)), Qf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, ki(e, n) ? a = null : f !== null && ki(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = jc(
          l,
          t,
          Od,
          null,
          null,
          u
        ), ne._currentValue = e), Za(l, t), Rl(l, t, a, u), t.child;
      case 6:
        return l === null && V && ((l = u = sl) && (u = Rs(
          u,
          t.pendingProps,
          Nt
        ), u !== null ? (t.stateNode = u, Yl = t, sl = null, l = !0) : l = !1), l || _u(t)), null;
      case 13:
        return Po(l, t, u);
      case 4:
        return fn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ia(
          t,
          null,
          a,
          u
        ) : Rl(l, t, a, u), t.child;
      case 11:
        return Lo(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Za(l, t), Rl(l, t, a, u), t.child;
      case 8:
        return Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return uy(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, aa(t), e = Zl(e), a = a(e), t.flags |= 1, Rl(l, t, a, u), t.child;
      case 14:
        return Ko(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return Jo(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return oi(l, t, u);
      case 31:
        return Yd(l, t, u);
      case 22:
        return wo(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return aa(t), a = Zl(Nl), l === null ? (e = Mc(), e === null && (e = ml, n = Nc(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, Rc(t), Ou(t, Nl, e)) : ((l.lanes & u) !== 0 && (Cc(l, t), Ce(t, null, null, u), Re()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Ou(t, Nl, a)) : (a = n.cache, Ou(t, Nl, a), a !== e.cache && Ac(
          t,
          [Nl],
          u,
          !0
        ))), Rl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : V && Cn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Za(l, t), Rl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function mu(l) {
    l.flags |= 4;
  }
  function mi(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Hm(t, a) : Hm(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qy()) l.flags |= 8192;
        else
          throw ca = Qn, Uc;
    } else l.flags &= -16777217;
  }
  function ey(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Ym(t))
      if (Qy()) l.flags |= 8192;
      else
        throw ca = Qn, Uc;
  }
  function af(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? C0() : 536870912, l.lanes |= t, Ja |= t);
  }
  function Xe(l, t) {
    if (!V)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, a = null; u !== null; )
            u.alternate !== null && (a = u), u = u.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function hl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function Gd(l, t, u) {
    var a = t.pendingProps;
    switch (zc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return hl(t), null;
      case 1:
        return hl(t), null;
      case 3:
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), iu(Nl), Sa(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (qa(t) ? mu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _c())), hl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (mu(t), n !== null ? (hl(t), ey(t, n)) : (hl(t), mi(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (mu(t), hl(t), ey(t, n)) : (hl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && mu(t), hl(t), mi(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (cn(t), u = gu.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return hl(t), t.subtreeFlags &= -33554433, null;
          }
          l = xt.current, qa(t) ? Bv(t) : (l = Om(e, a, u), t.stateNode = l, mu(t));
        }
        return hl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return hl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = xt.current, qa(t))
            Bv(t);
          else {
            var f = We(
              gu.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                }
            }
            n[xl] = t, n[lt] = a;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Kl(n, e, a), e) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && mu(t);
          }
        }
        return hl(t), t.subtreeFlags &= -33554433, mi(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && mu(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = gu.current, qa(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = Yl, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[xl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || am(l.nodeValue, u)), l || _u(t, !0);
          } else
            l = We(l).createTextNode(
              a
            ), l[xl] = t, t.stateNode = l;
        }
        return hl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = qa(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[xl] = t;
            } else
              la(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            hl(t), l = !1;
          } else
            u = _c(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return hl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = qa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
              e[xl] = t;
            } else
              la(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            hl(t), e = !1;
          } else
            e = _c(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (dt(t), t) : (dt(t), null);
        }
        return dt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), af(t, t.updateQueue), hl(t), null);
      case 4:
        return Sa(), l === null && wi(t.stateNode.containerInfo), t.flags |= 67108864, hl(t), null;
      case 10:
        return iu(t.type), hl(t), null;
      case 19:
        if (Xc(t), a = t.memoizedState, a === null) return hl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) Xe(a, !1);
          else {
            if (bl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, Xe(a, !1), l = n.updateQueue, t.updateQueue = l, af(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    Rv(u, l), u = u.sibling;
                  return He(
                    t,
                    pl.current & 1 | 2
                  ), V && fu(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && it() > gf && (t.flags |= 128, e = !0, Xe(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, af(t, l), Xe(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !V)
                return hl(t), null;
            } else
              2 * it() - a.renderingStartTime > gf && u !== 536870912 && (t.flags |= 128, e = !0, Xe(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = it(), l.sibling = null, n = pl.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || V ? He(t, n) : (u = n, dl(Vl, t), dl(pl, u), Wl === null && (Wl = t)), V && fu(t, a.treeForkCount), l;
        }
        return hl(t), null;
      case 22:
      case 23:
        return dt(t), Bc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (hl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : hl(t), u = t.updateQueue, u !== null && af(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && jl(na), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), iu(Nl), hl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, hl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Xd(l, t) {
    switch (zc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return iu(Nl), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return cn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (dt(t), t.alternate === null)
            throw Error(r(340));
          la();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (dt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          la();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return iu(t.type), null;
      case 22:
      case 23:
        return dt(t), Bc(), l !== null && jl(na), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return iu(Nl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ny(l, t) {
    switch (zc(t), t.tag) {
      case 3:
        iu(Nl), Sa();
        break;
      case 26:
      case 27:
      case 5:
        cn(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && dt(t);
        break;
      case 13:
        dt(t);
        break;
      case 19:
        Xc(t);
        break;
      case 10:
        iu(t.type);
        break;
      case 22:
      case 23:
        dt(t), Bc(), l !== null && jl(na);
        break;
      case 24:
        iu(Nl);
    }
  }
  function Qe(l, t) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var e = a.next;
        u = e;
        do {
          if ((u.tag & l) === l) {
            a = void 0;
            var n = u.create, f = u.inst;
            a = n(), f.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (c) {
      cl(t, t.return, c);
    }
  }
  function Hu(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var f = a.inst, c = f.destroy;
            if (c !== void 0) {
              f.destroy = void 0, e = t;
              var i = u, d = c;
              try {
                d();
              } catch (g) {
                cl(
                  e,
                  i,
                  g
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (g) {
      cl(t, t.return, g);
    }
  }
  function fy(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        Wv(t, u);
      } catch (a) {
        cl(l, l.return, a);
      }
    }
  }
  function cy(l, t, u) {
    u.props = oa(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      cl(l, t, a);
    }
  }
  function Lt(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = au(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = sm(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new St(l);
              S(
                l.child,
                !1,
                Ds,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (c) {
      cl(l, t, c);
    }
  }
  function Ll(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          cl(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          cl(l, t, e);
        }
      else u.current = null;
  }
  function ef(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        Em(
          l.stateNode,
          t[u]
        );
  }
  function iy(l) {
    for (var t = l.return; t !== null && (si(t) && Em(l.stateNode, t.stateNode), !di(t)); )
      t = t.return;
  }
  function je(l) {
    for (var t = l.return; t !== null && (si(t) && Ms(l.stateNode, t.stateNode), !di(t)); )
      t = t.return;
  }
  function di(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function si(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function hi(l) {
    var t = l.type, u = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && a.focus();
          break l;
        case "img":
          u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
      }
    } catch (e) {
      cl(l, l.return, e);
    }
  }
  function gi(l, t, u) {
    try {
      var a = l.stateNode;
      vs(a, l.type, u, t), a[lt] = t;
    } catch (e) {
      cl(l, l.return, e);
    }
  }
  function vy(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && ju(l.type) || l.tag === 4;
  }
  function ri(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || vy(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && ju(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Si(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Zt)), ef(l, a), k = !0;
    else if (e !== 4 && (e === 27 && (ef(l, a), a = null, ju(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Si(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        Si(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function nf(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), ef(l, a), k = !0;
    else if (e !== 4 && (e === 27 && (ef(l, a), a = null, ju(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (nf(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        nf(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function oy(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Kl(t, a, u), t[xl] = l, t[lt] = u;
    } catch (n) {
      cl(l, l.return, n);
    }
  }
  var ff = !1, st = null;
  function yy(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ff = !0);
  }
  var Kt = null;
  function my() {
    var l = Kt;
    return Kt = null, l;
  }
  var ut = 0;
  function Va(l, t, u, a, e) {
    return ut = 0, dy(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function dy(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var c = t0(f);
          a.push(c), c.view && (n = !0);
        } else
          n || t0(f).view && (n = !0);
        ff = !0, mm(
          f,
          ut === 0 ? t : t + "_" + ut,
          u
        ), ut++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || dy(
        l.child,
        t,
        u,
        a,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Jt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? dm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Jt(
        l.child,
        t
      )), l = l.sibling;
  }
  function cf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (cf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var u = t.name;
          t = eu(t.default, t.share), t !== "none" && (Va(
            l,
            u,
            t,
            null,
            !1
          ) || Jt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Ti(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = au(a, u), n = eu(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? Va(l, e, n, null, !1) ? (cf(l), u.paired || t || Fa(l, a.onEnter)) : Jt(l.child, !1) : cf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ti(l, t), l = l.sibling;
    else cf(l);
  }
  function Ei(l) {
    if (st !== null && st.size !== 0) {
      var t = st;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = eu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (Va(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, Fa(l, u.onShare)) : Jt(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Ei(l);
          }
          l = l.sibling;
        }
    }
  }
  function zi(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = au(t, l.stateNode), a = st !== null ? st.get(u) : void 0, e = eu(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (Va(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, st.delete(u), Fa(l, t.onShare)) : Fa(l, t.onExit) : Jt(l.child, !1)), st !== null && Ei(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zi(l), l = l.sibling;
    else
      st !== null && Ei(l);
  }
  function sy(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = au(t, l.stateNode);
        t = eu(t.default, t.update), l.flags &= -5, t !== "none" && Va(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && sy(l);
      l = l.sibling;
    }
  }
  function bi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Jt(l.child, !1));
          }
          bi(l);
        }
        l = l.sibling;
      }
  }
  function vf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Jt(l.child, !1), bi(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        vf(l), l = l.sibling;
    else bi(l);
  }
  function hy(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Jt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && hy(l), l = l.sibling;
  }
  function _i(l, t, u, a, e, n, f) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (n !== null && ut < n.length) {
          var d = n[ut], g = t0(i);
          (d.view || g.view) && (c = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (g.clip) E = !0;
            else {
              E = d.rect;
              var y = g.rect;
              E = E.y !== y.y || E.x !== y.x || E.height !== y.height || E.width !== y.width;
            }
          E && (l.flags |= 4), g.abs ? g = !d.abs : (d = d.rect, g = g.rect, g = d.height !== g.height || d.width !== g.width), g && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && mm(
          i,
          ut === 0 ? u : u + "_" + ut,
          e
        ), c && (l.flags & 4) !== 0 || (Kt === null && (Kt = []), Kt.push(
          i,
          ut === 0 ? a : a + "_" + ut,
          t.memoizedProps
        )), ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : _i(
        l,
        t.child,
        u,
        a,
        e,
        n,
        f
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function gy(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = au(u, a), n = eu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ut = 0, e = _i(
          a,
          c,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && Fa(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && gy(l);
      l = l.sibling;
    }
  }
  var ql = !1, el = !1, wt = !1, Oi = !1, ry = typeof WeakSet == "function" ? WeakSet : Set, Bl = null, Wt = !1, xe = !1, of = !1, Ai = !1;
  function Qd(l, t, u) {
    if (l = l.containerInfo, Fi = fe, l = Ev(l), yc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, i = -1, d = -1, g = 0, E = 0, y = l, h = null;
            t: for (; ; ) {
              for (var b; y !== a || n !== 0 && y.nodeType !== 3 || (i = c + n), y !== f || e !== 0 && y.nodeType !== 3 || (d = c + e), y.nodeType === 3 && (c += y.nodeValue.length), (b = y.firstChild) !== null; )
                h = y, y = b;
              for (; ; ) {
                if (y === l) break t;
                if (h === a && ++g === n && (i = c), h === f && ++E === e && (d = c), (b = y.nextSibling) !== null) break;
                y = h, h = y.parentNode;
              }
              y = b;
            }
            a = i === -1 || d === -1 ? null : { start: i, end: d };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ii = { focusedElem: l, selectionRange: a }, fe = !1, u = (u & 335544064) === u, Bl = t, t = u ? 9270 : 1024; Bl !== null; ) {
      if (l = Bl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && zi(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && yy(l), yf(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && zi(a), yf(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && yy(l), yf(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Bl = a) : (u && sy(l), yf(u));
      }
    }
    st = null;
  }
  function yf(l) {
    for (; Bl !== null; ) {
      var t = Bl, u = l, a = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && a !== null) {
            u = void 0, e = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var f = oa(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (c) {
              cl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              e0(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  e0(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          u && a !== null && (u = au(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = eu(e.default, e.update), e !== "none" && Va(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Bl = a;
        break;
      }
      Bl = t.return;
    }
  }
  function Sy(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        $t(l, u), a & 4 && Qe(5, u);
        break;
      case 1:
        if ($t(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              cl(u, u.return, f);
            }
          else {
            var e = oa(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              cl(
                u,
                u.return,
                f
              );
            }
          }
        a & 64 && fy(u), a & 512 && Lt(u, u.return);
        break;
      case 3:
        if ($t(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            Wv(l, t);
          } catch (f) {
            cl(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && oy(u);
      case 26:
      case 5:
        $t(l, u), t === null && a & 4 && hi(u), a & 512 && Lt(u, u.return);
        break;
      case 12:
        $t(l, u);
        break;
      case 31:
        $t(l, u), a & 4 && by(l, u);
        break;
      case 13:
        $t(l, u), a & 4 && _y(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = Fd.bind(
          null,
          u
        ), Cs(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || ql, !a) {
          var n = t !== null && t.memoizedState !== null || el;
          t = ql, e = el, ql = a, (el = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), qt(
            l,
            u,
            a
          )) : $t(l, u), ql = t, el = e;
        }
        break;
      case 30:
        $t(l, u), a & 512 && Lt(u, u.return);
        break;
      case 7:
        a & 512 && Lt(u, u.return);
      default:
        $t(l, u);
    }
  }
  function Ni(l, t) {
    for (l = l.child; l !== null; )
      Ty(l, t), l = l.sibling;
  }
  function Ty(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (i) {
          cl(l, l.return, i);
        }
        Di(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, k = !0;
        } catch (i) {
          cl(l, l.return, i);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? ym(c, !0) : ym(l.stateNode, !1);
        } catch (i) {
          cl(l, l.return, i);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Ni(l, t);
        break;
      default:
        Ni(l, t);
    }
  }
  function Di(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, a = t;
          switch (u.tag) {
            case 4:
              Ty(u, a);
              break l;
            case 22:
              u.memoizedState === null && Di(u, a);
              break l;
            default:
              Di(u, a);
          }
        }
        l = l.sibling;
      }
  }
  function Ey(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Ey(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Sl = null, at = !1;
  function Ht(l, t, u) {
    for (u = u.child; u !== null; )
      zy(l, t, u), u = u.sibling;
  }
  function zy(l, t, u) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(ve, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        el || Ll(u, t), Ht(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !el && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        el || Ll(u, t), je(u);
        var a = Sl, e = at;
        ju(u.type) && (Sl = u.stateNode, at = !1), Ht(
          l,
          t,
          u
        ), Am(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Sl = a, at = e;
        break;
      case 5:
        el || Ll(u, t), je(u);
      case 6:
        if (u.tag === 6 && je(u), a = Sl, e = at, Sl = null, Ht(
          l,
          t,
          u
        ), Sl = a, at = e, Sl !== null)
          if (at)
            try {
              (Sl.nodeType === 9 ? Sl.body : Sl.nodeName === "HTML" ? Sl.ownerDocument.body : Sl).removeChild(u.stateNode), k = !0;
            } catch (n) {
              cl(
                u,
                t,
                n
              );
            }
          else
            try {
              Sl.removeChild(u.stateNode), k = !0;
            } catch (n) {
              cl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Sl !== null && (at ? (l = Sl, om(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ce(l)) : om(Sl, u.stateNode));
        break;
      case 4:
        a = Sl, e = at, Sl = u.stateNode.containerInfo, at = !0, Ht(
          l,
          t,
          u
        ), Sl = a, at = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Hu(2, u, t), el || Hu(4, u, t), Ht(
          l,
          t,
          u
        );
        break;
      case 1:
        el || (Ll(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && cy(
          u,
          t,
          a
        )), Ht(
          l,
          t,
          u
        );
        break;
      case 21:
        Ht(
          l,
          t,
          u
        );
        break;
      case 22:
        el = (a = el) || u.memoizedState !== null, Ht(
          l,
          t,
          u
        ), el = a;
        break;
      case 30:
        Ll(u, t), Ht(
          l,
          t,
          u
        );
        break;
      case 7:
        el || Ll(u, t), Ht(
          l,
          t,
          u
        );
        break;
      default:
        Ht(
          l,
          t,
          u
        );
    }
  }
  function by(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ce(l);
      } catch (u) {
        cl(t, t.return, u);
      }
    }
  }
  function _y(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ce(l);
      } catch (u) {
        cl(t, t.return, u);
      }
  }
  function jd(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new ry()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new ry()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function mf(l, t) {
    var u = jd(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = Id.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function kl(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], f = l, c = t, i = c;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (ju(i.type)) {
                Sl = i.stateNode, at = !1;
                break l;
              }
              break;
            case 5:
              Sl = i.stateNode, at = !1;
              break l;
            case 3:
            case 4:
              Sl = i.stateNode.containerInfo, at = !0;
              break l;
          }
          i = i.return;
        }
        if (Sl === null) throw Error(r(160));
        zy(f, c, n), Sl = null, at = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Oy(t, l, u), t = t.sibling;
  }
  var Yt = null;
  function Oy(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var f = a[n];
            f.ref.impl = f.nextImpl;
          }
        kl(t, l, u), Pl(l), e & 4 && (Hu(3, l, l.return), Qe(3, l), Hu(5, l, l.return));
        break;
      case 1:
        kl(t, l, u), Pl(l), e & 512 && (el || a === null || Ll(a, a.return)), e & 64 && ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Yt, kl(t, l, u), Pl(l), e & 512 && (el || a === null || Ll(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (ql)
                  l.stateNode = cm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = e.getElementsByTagName("title")[0], (!a || a[me] || a[xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Kl(a, t, u), a[xl] = l, Hl(a), t = a;
                        break l;
                      case "link":
                        if (n = Cm(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Kl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Cm(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Kl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[xl] = l, Hl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                ql || y0(n, l.type, l.stateNode);
            else
              l.stateNode = Rm(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || el || t.parentNode.removeChild(t)) : e.count--, u === null ? ql || y0(n, l.type, l.stateNode) : Rm(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && gi(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        kl(t, l, u), Pl(l), e & 512 && (el || a === null || Ll(a, a.return)), a !== null && e & 4 && gi(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = wt, wt = !1, kl(t, l, u), wt = n, Pl(l), e & 512 && (el || a === null || Ll(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), k = !0;
          } catch (g) {
            cl(l, l.return, g);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, gi(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Oi = !0);
        break;
      case 6:
        if (kl(t, l, u), Pl(l), e & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, k = !0;
          } catch (g) {
            cl(l, l.return, g);
          }
        }
        break;
      case 3:
        if (k = !1, Df = null, n = Yt, Yt = $e(t.containerInfo), kl(t, l, u), Yt = n, Pl(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ce(t.containerInfo);
          } catch (g) {
            cl(l, l.return, g);
          }
        Oi && (Oi = !1, Ay(l)), k = !1;
        break;
      case 4:
        e = wt, wt = ql, a = L0(), n = Yt, Yt = $e(
          l.stateNode.containerInfo
        ), kl(t, l, u), Pl(l), Yt = n, k && xe && (of = !0), k = a, wt = e;
        break;
      case 12:
        kl(t, l, u), Pl(l);
        break;
      case 31:
        kl(t, l, u), Pl(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 13:
        kl(t, l, u), Pl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (hf = it()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var c = ql, i = el, d = wt;
        ql = c || n, wt = d || n, el = i || f, kl(t, l, u), el = i, wt = d, ql = c, Pl(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || ql || el || (t = f || el, u = ql, a = el, ql = n || ql, el = t, Yu(l, 2), ql = u, el = a), !n && wt || Ni(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, mf(l, u))));
        break;
      case 19:
        kl(t, l, u), Pl(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mf(l, t)));
        break;
      case 30:
        e & 512 && (el || a === null || Ll(a, a.return)), e = L0(), n = xe, f = (u & 335544064) === u, c = l.memoizedProps, xe = f && eu(
          c.default,
          c.update
        ) !== "none", kl(t, l, u), Pl(l), f && a !== null && k && (l.flags |= 4), xe = n, k = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (el || a === null || Ll(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        kl(t, l, u), Pl(l);
    }
  }
  function Pl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (vy(a)) {
            u = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var e = l.return; e !== null; ) {
          if (si(e)) {
            var n = e.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (di(e)) break;
          e = e.return;
        }
        var f = a;
        if (u == null) throw Error(r(160));
        switch (u.tag) {
          case 27:
            var c = u.stateNode, i = ri(l);
            nf(
              l,
              i,
              c,
              f
            );
            break;
          case 5:
            var d = u.stateNode;
            u.flags & 32 && (Oa(d, ""), u.flags &= -33);
            var g = ri(l);
            nf(
              l,
              g,
              d,
              f
            );
            break;
          case 3:
          case 4:
            var E = u.stateNode.containerInfo, y = ri(l);
            Si(
              l,
              y,
              E,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (h) {
        cl(l, l.return, h);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Ay(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Ay(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fe = !0, t.reset(), fe = !1), l = l.sibling;
      }
  }
  function pa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ny(t, l), t = t.sibling;
    else gy(t);
  }
  function Ny(l, t) {
    var u = l.alternate;
    if (u === null) Ti(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Ai = Wt = !1, my(), pa(t, l), !Wt && !of) {
            if (l = Kt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                dm(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ai = !0;
          }
          Kt = null;
          break;
        case 5:
          pa(t, l);
          break;
        case 4:
          a = Wt, Wt = !1, pa(t, l), Wt && (of = !0), Wt = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? Ti(l, !1) : pa(t, l));
          break;
        case 30:
          a = Wt, e = my(), Wt = !1, pa(t, l), Wt && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = au(n, f), f = au(u.memoizedProps, f);
          var c = eu(n.default, n.update);
          c === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, ut = 0, t = _i(
            l,
            u,
            t,
            f,
            c,
            n,
            !0
          ), ut !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Fa(
            l,
            l.memoizedProps.onUpdate
          ), Kt = e) : e !== null && (e.push.apply(e, Kt), Kt = e), Wt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          pa(t, l);
      }
  }
  function $t(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sy(l, t.alternate, t), t = t.sibling;
  }
  function Yu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Hu(4, u, u.return), Yu(
            u,
            a
          );
          break;
        case 1:
          Ll(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && cy(
            u,
            u.return,
            e
          ), Yu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Am(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Ll(u, u.return), u.tag !== 5 && u.tag !== 27 || je(u), Yu(
            u,
            a
          );
          break;
        case 6:
          je(u);
          break;
        case 26:
          Ll(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || el || e.parentNode.removeChild(e), Yu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && Yu(
            u,
            a
          );
          break;
        case 30:
          Ll(u, u.return), Yu(
            u,
            a
          );
          break;
        case 7:
          Ll(u, u.return);
        default:
          Yu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function qt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, c = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            e,
            n,
            u
          ), Qe(4, n);
          break;
        case 1:
          if (qt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (g) {
              cl(a, a.return, g);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var i = a.stateNode;
            try {
              var d = e.shared.hiddenCallbacks;
              if (d !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < d.length; e++)
                  wv(d[e], i);
            } catch (g) {
              cl(a, a.return, g);
            }
          }
          c && f & 64 && fy(n), Lt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && oy(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || iy(n), qt(
            e,
            n,
            u
          ), c && a === null && f & 4 && hi(n), Lt(n, n.return);
          break;
        case 6:
          iy(n);
          break;
        case 26:
          i = n.stateNode, n.memoizedState !== null || i === null || ql || y0(
            $e(i.ownerDocument),
            n.type,
            i
          ), qt(
            e,
            n,
            u
          ), c && a === null && f & 4 && hi(n), Lt(n, n.return);
          break;
        case 12:
          qt(
            e,
            n,
            u
          );
          break;
        case 31:
          qt(
            e,
            n,
            u
          ), c && f & 4 && by(e, n);
          break;
        case 13:
          qt(
            e,
            n,
            u
          ), c && f & 4 && _y(e, n);
          break;
        case 22:
          n.memoizedState === null && qt(
            e,
            n,
            u
          ), Lt(n, n.return);
          break;
        case 30:
          qt(
            e,
            n,
            u
          ), Lt(n, n.return);
          break;
        case 7:
          Lt(n, n.return);
        default:
          qt(
            e,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Mi(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Ae(u));
  }
  function Ui(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ae(l));
  }
  function Dt(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Dy(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && hy(t);
  }
  function Dy(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && vf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Qe(9, t);
        break;
      case 1:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        Dt(
          l,
          t,
          u,
          a
        ), e && Ai && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ae(n)));
        break;
      case 12:
        if (n & 2048) {
          Dt(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, c = f.id, i = f.onPostCommit;
            typeof i == "function" && i(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (d) {
            cl(t, t.return, d);
          }
        } else
          Dt(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, c = t.alternate, t.memoizedState !== null ? (e && c !== null && c.memoizedState === null && vf(c), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : Ze(
          l,
          t
        )) : (e && c !== null && c.memoizedState !== null && vf(t), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : (f._visibility |= 2, La(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Mi(c, t);
        break;
      case 24:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Ui(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && (Jt(n.child, !0), Jt(t.child, !0))), Dt(
          l,
          t,
          u,
          a
        );
        break;
      default:
        Dt(
          l,
          t,
          u,
          a
        );
    }
  }
  function La(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, c = u, i = a, d = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          La(
            n,
            f,
            c,
            i,
            e
          ), Qe(8, f);
          break;
        case 23:
          break;
        case 22:
          var g = f.stateNode;
          f.memoizedState !== null ? g._visibility & 2 ? La(
            n,
            f,
            c,
            i,
            e
          ) : Ze(
            n,
            f
          ) : (g._visibility |= 2, La(
            n,
            f,
            c,
            i,
            e
          )), e && d & 2048 && Mi(
            f.alternate,
            f
          );
          break;
        case 24:
          La(
            n,
            f,
            c,
            i,
            e
          ), e && d & 2048 && Ui(f.alternate, f);
          break;
        default:
          La(
            n,
            f,
            c,
            i,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Ze(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, a = t, e = a.flags;
        switch (a.tag) {
          case 22:
            Ze(u, a), e & 2048 && Mi(
              a.alternate,
              a
            );
            break;
          case 24:
            Ze(u, a), e & 2048 && Ui(a.alternate, a);
            break;
          default:
            Ze(u, a);
        }
        t = t.sibling;
      }
  }
  var ya = 8192;
  function ma(l, t, u) {
    if (l.subtreeFlags & ya)
      for (l = l.child; l !== null; )
        My(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function My(l, t, u) {
    switch (l.tag) {
      case 26:
        ma(
          l,
          t,
          u
        ), l.flags & ya && (l.memoizedState !== null ? Ks(
          u,
          Yt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Bm(u, l)));
        break;
      case 5:
        ma(
          l,
          t,
          u
        ), l.flags & ya && (l = l.stateNode, (t & 335544128) === t && Bm(u, l));
        break;
      case 3:
      case 4:
        var a = Yt;
        Yt = $e(l.stateNode.containerInfo), ma(
          l,
          t,
          u
        ), Yt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ya, ya = 16777216, ma(
          l,
          t,
          u
        ), ya = a) : ma(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & ya) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, st === null && (st = /* @__PURE__ */ new Map()), st.set(a, e);
        }
        ma(
          l,
          t,
          u
        );
        break;
      default:
        ma(
          l,
          t,
          u
        );
    }
  }
  function Uy(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Ve(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Bl = a, Cy(
            a,
            l
          );
        }
      Uy(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Ry(l), l = l.sibling;
  }
  function Ry(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ve(l), l.flags & 2048 && Hu(9, l, l.return);
        break;
      case 3:
        Ve(l);
        break;
      case 12:
        Ve(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, df(l)) : Ve(l);
        break;
      default:
        Ve(l);
    }
  }
  function df(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Bl = a, Cy(
            a,
            l
          );
        }
      Uy(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, t, t.return), df(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, df(t));
          break;
        default:
          df(t);
      }
      l = l.sibling;
    }
  }
  function Cy(l, t) {
    for (; Bl !== null; ) {
      var u = Bl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Hu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var a = u.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ae(u.memoizedState.cache);
      }
      if (a = u.child, a !== null) a.return = u, Bl = a;
      else
        l: for (u = l; Bl !== null; ) {
          a = Bl;
          var e = a.sibling, n = a.return;
          if (Ey(a), a === u) {
            Bl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Bl = e;
            break l;
          }
          Bl = n;
        }
    }
  }
  var xd = {
    getCacheForType: function(l) {
      var t = Zl(Nl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Zl(Nl).controller.signal;
    }
  }, Zd = typeof WeakMap == "function" ? WeakMap : Map, tl = 0, ml = null, L = null, J = 0, fl = 0, ht = null, qu = !1, Ka = !1, Ri = !1, du = 0, bl = 0, Bu = 0, da = 0, sf = 0, gt = 0, Ja = 0, pe = null, et = null, Ci = !1, hf = 0, Hy = 0, gf = 1 / 0, rf = null, Gu = null, El = 0, Bt = null, sa = null, Ft = 0, Hi = 0, Yi = null, Yy = null, wa = null, Wa = null, $a = null, Le = 0, Sf = null;
  function rt() {
    return (tl & 2) !== 0 && J !== 0 ? J & -J : D.T !== null ? pi() : B0();
  }
  function qy() {
    if (gt === 0)
      if ((J & 536870912) === 0 || V) {
        var l = yn;
        yn <<= 1, (yn & 3932160) === 0 && (yn = 262144), gt = l;
      } else gt = 536870912;
    return l = Vl.current, l !== null && (l.flags |= 32), gt;
  }
  function Fa(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = sm(
        au(l.memoizedProps, u)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function nt(l, t, u) {
    (l === ml && (fl === 2 || fl === 9) || l.cancelPendingCommit !== null) && (Ia(l, 0), Xu(
      l,
      J,
      gt,
      !1
    )), ye(l, u), ((tl & 2) === 0 || l !== ml) && (l === ml && ((tl & 2) === 0 && (da |= u), bl === 4 && Xu(
      l,
      J,
      gt,
      !1
    )), It(l));
  }
  function By(l, t, u) {
    if ((tl & 6) !== 0) throw Error(r(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || oe(l, t), e = a ? Ld(l, t) : Bi(l, t, !0), n = a;
    do {
      if (e === 0) {
        Ka && !a && Xu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !Vd(u)) {
          e = Bi(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var c = l;
              e = pe;
              var i = c.current.memoizedState.isDehydrated;
              if (i && (Ia(c, f).flags |= 256), f = Bi(
                c,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Ri && !i) {
                  c.errorRecoveryDisabledLanes |= n, da |= n, e = 4;
                  break l;
                }
                n = et, et = e, n !== null && (et === null ? et = n : et.push.apply(
                  et,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          Ia(l, 0), Xu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xu(
                a,
                t,
                gt,
                !qu
              );
              break l;
            case 2:
              et = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (e = hf + 300 - it(), 10 < e)) {
            if (Xu(
              a,
              t,
              gt,
              !qu
            ), dn(a, 0, !0) !== 0) break l;
            Ft = t, a.timeoutHandle = l0(
              Gy.bind(
                null,
                a,
                u,
                et,
                rf,
                Ci,
                t,
                gt,
                da,
                Ja,
                qu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          Gy(
            a,
            u,
            et,
            rf,
            Ci,
            t,
            gt,
            da,
            Ja,
            qu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    It(l);
  }
  function Gy(l, t, u, a, e, n, f, c, i, d, g, E, y, h) {
    l.timeoutHandle = -1;
    var b = t.subtreeFlags, A = (n & 335544064) === n;
    if (E = null, (A || b & 8192 || (b & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Zt
    }, st = null, My(
      t,
      n,
      E
    ), A && (b = E, A = l.containerInfo, A = (A.nodeType === 9 ? A : A.ownerDocument).__reactViewTransition, A != null && (b.count++, b.waitingForViewTransition = !0, b = ke.bind(b), A.finished.then(b, b))), b = (n & 62914560) === n ? hf - it() : (n & 4194048) === n ? Hy - it() : 0, b = Js(
      E,
      b
    ), b !== null)) {
      Ft = n, l.cancelPendingCommit = b(
        Ly.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          f,
          c,
          i,
          d,
          g,
          E,
          null,
          y,
          h
        )
      ), Xu(l, n, f, !d);
      return;
    }
    Ly(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      c,
      i,
      d,
      g,
      E
    );
  }
  function Vd(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!mt(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Xu(l, t, u, a) {
    t = R0(l, t), t &= ~sf, t &= ~da, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - ot(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && H0(l, u, t);
  }
  function Tf() {
    return (tl & 6) === 0 ? (Ke(0), !1) : !0;
  }
  function qi() {
    if (L !== null) {
      if (fl === 0)
        var l = L.return;
      else
        l = L, cu = ta = null, Vc(l), Xa = null, Me = 0, l = L;
      for (; l !== null; )
        ny(l.alternate, l), l = l.return;
      L = null;
    }
  }
  function Ia(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, ms(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), Ft = 0, qi(), ml = l, L = u = nu(l.current, null), J = t, fl = 0, ht = null, qu = !1, Ka = oe(l, t), Ri = !1, Ja = gt = sf = da = Bu = bl = 0, et = pe = null, Ci = !1, du = R0(l, t), Nn(), u;
  }
  function Xy(l, t) {
    j = null, D.H = In, t === Ga || t === Xn ? (t = pv(), fl = 3) : t === Uc ? (t = pv(), fl = 4) : fl = t === ai ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ht = t, L === null && (bl = 1, kn(
      l,
      _t(t, l.current)
    ));
  }
  function Qy() {
    var l = Vl.current;
    return l === null ? !0 : (J & 4194048) === J ? Wl === null : (J & 62914560) === J || (J & 536870912) !== 0 ? l === Wl : !1;
  }
  function jy() {
    var l = D.H;
    return D.H = In, l === null ? In : l;
  }
  function xy() {
    var l = D.A;
    return D.A = xd, l;
  }
  function Ef() {
    bl = 4, qu || (J & 4194048) !== J && Vl.current !== null || (Ka = !0), (Bu & 134217727) === 0 && (da & 134217727) === 0 || ml === null || Xu(
      ml,
      J,
      gt,
      !1
    );
  }
  function Bi(l, t, u) {
    var a = tl;
    tl |= 2;
    var e = jy(), n = xy();
    (ml !== l || J !== t) && (rf = null, Ia(l, t)), t = !1;
    var f = bl;
    l: do
      try {
        if (fl !== 0 && L !== null) {
          var c = L, i = ht;
          switch (fl) {
            case 8:
              qi(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Vl.current === null && (t = !0);
              var d = fl;
              if (fl = 0, ht = null, ka(l, c, i, d), u && Ka) {
                f = 0;
                break l;
              }
              break;
            default:
              d = fl, fl = 0, ht = null, ka(l, c, i, d);
          }
        }
        pd(), f = bl;
        break;
      } catch (g) {
        Xy(l, g);
      }
    while (!0);
    return t && l.shellSuspendCounter++, cu = ta = null, tl = a, D.H = e, D.A = n, L === null && (ml = null, J = 0, Nn()), f;
  }
  function pd() {
    for (; L !== null; ) Zy(L);
  }
  function Ld(l, t) {
    var u = tl;
    tl |= 2;
    var a = jy(), e = xy();
    ml !== l || J !== t ? (rf = null, gf = it() + 500, Ia(l, t)) : Ka = oe(
      l,
      t
    );
    l: do
      try {
        if (fl !== 0 && L !== null) {
          t = L;
          var n = ht;
          t: switch (fl) {
            case 1:
              fl = 0, ht = null, ka(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Zv(n)) {
                fl = 0, ht = null, Vy(t);
                break;
              }
              t = function() {
                fl !== 2 && fl !== 9 || ml !== l || (fl = 7), It(l);
              }, n.then(t, t);
              break l;
            case 3:
              fl = 7;
              break l;
            case 4:
              fl = 5;
              break l;
            case 7:
              Zv(n) ? (fl = 0, ht = null, Vy(t)) : (fl = 0, ht = null, ka(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (L.tag) {
                case 26:
                  f = L.memoizedState;
                case 5:
                case 27:
                  var c = L;
                  if (f ? Ym(f) : c.stateNode.complete) {
                    fl = 0, ht = null;
                    var i = c.sibling;
                    if (i !== null) L = i;
                    else {
                      var d = c.return;
                      d !== null ? (L = d, zf(d)) : L = null;
                    }
                    break t;
                  }
              }
              fl = 0, ht = null, ka(l, t, n, 5);
              break;
            case 6:
              fl = 0, ht = null, ka(l, t, n, 6);
              break;
            case 8:
              qi(), bl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        Kd();
        break;
      } catch (g) {
        Xy(l, g);
      }
    while (!0);
    return cu = ta = null, D.H = a, D.A = e, tl = u, L !== null ? 0 : (ml = null, J = 0, Nn(), bl);
  }
  function Kd() {
    for (; L !== null && !i1(); )
      Zy(L);
  }
  function Zy(l) {
    var t = ay(l.alternate, l, du);
    l.memoizedProps = l.pendingProps, t === null ? zf(l) : L = t;
  }
  function Vy(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Fo(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          J
        );
        break;
      case 11:
        t = Fo(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          J
        );
        break;
      case 5:
        Vc(t);
        var a = t;
        a === Yl && (V ? (Hn(a), a.tag === 5 && a.stateNode != null && (sl = a.stateNode)) : (Hn(a), V = !0));
      default:
        ny(u, t), t = L = Rv(t, du), t = ay(u, t, du);
    }
    l.memoizedProps = l.pendingProps, t === null ? zf(l) : L = t;
  }
  function ka(l, t, u, a) {
    cu = ta = null, Vc(t), Xa = null, Me = 0;
    var e = t.return;
    try {
      if (Hd(
        l,
        e,
        t,
        u,
        J
      )) {
        bl = 1, kn(
          l,
          _t(u, l.current)
        ), L = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw L = e, n;
      bl = 1, kn(
        l,
        _t(u, l.current)
      ), L = null;
      return;
    }
    t.flags & 32768 ? (V || a === 1 ? l = !0 : Ka || (J & 536870912) !== 0 ? l = !1 : (qu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Vl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), py(t, l)) : zf(t);
  }
  function zf(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        py(
          t,
          qu
        );
        return;
      }
      l = t.return;
      var u = Gd(
        t.alternate,
        t,
        du
      );
      if (u !== null) {
        L = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        L = t;
        return;
      }
      L = t = l;
    } while (t !== null);
    bl === 0 && (bl = 5);
  }
  function py(l, t) {
    do {
      var u = Xd(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, L = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        L = l;
        return;
      }
      L = l = u;
    } while (l !== null);
    bl = 6, L = null;
  }
  function Ly(l, t, u, a, e, n, f, c, i, d, g, E) {
    l.cancelPendingCommit = null;
    do
      bf();
    while (El !== 0);
    if ((tl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === ml && (L = ml = null, J = 0), sa = t, Bt = l, Ft = u, Yi = e, Yy = a, Jd(
        l,
        t,
        u,
        f,
        c,
        i,
        E
      );
    }
  }
  function Jd(l, t, u, a, e, n, f) {
    var c = t.lanes | t.childLanes;
    if (Hi = c, c |= gc, S1(
      l,
      u,
      c,
      a,
      e,
      n
    ), Wa = null, (u & 335544064) === u ? ($a = Ed(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, kd(vn, function() {
      return ji(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ff = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = D.T, D.T = null, e = G.p, G.p = 2, n = tl, tl |= 4;
      try {
        Qd(l, t, u);
      } finally {
        tl = n, G.p = e, D.T = a;
      }
    }
    El = 1, ff ? wa = Ss(
      f,
      l.containerInfo,
      $a,
      Gi,
      Xi,
      Wd,
      Qi,
      ji,
      wd
    ) : (Gi(), Xi(), Qi());
  }
  function wd(l) {
    if (El !== 0) {
      var t = Bt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Wd() {
    El === 3 && (El = 0, Ny(sa, Bt), El = 4);
  }
  function Gi() {
    if (El === 1) {
      El = 0;
      var l = Bt, t = sa, u = Ft, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = D.T, D.T = null;
        var e = G.p;
        G.p = 2;
        var n = tl;
        tl |= 4;
        try {
          xe = of = !1, Oy(t, l, u), u = Ii;
          var f = Ev(l.containerInfo), c = u.focusedElem, i = u.selectionRange;
          if (f !== c && c && c.ownerDocument && Tv(
            c.ownerDocument.documentElement,
            c
          )) {
            if (i !== null && yc(c)) {
              var d = i.start, g = i.end;
              if (g === void 0 && (g = d), "selectionStart" in c)
                c.selectionStart = d, c.selectionEnd = Math.min(
                  g,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, y = E && E.defaultView || window;
                if (y.getSelection) {
                  var h = y.getSelection(), b = c.textContent.length, A = Math.min(i.start, b), x = i.end === void 0 ? A : Math.min(i.end, b);
                  !h.extend && A > x && (f = x, x = A, A = f);
                  var m = Sv(
                    c,
                    A
                  ), v = Sv(
                    c,
                    x
                  );
                  if (m && v && (h.rangeCount !== 1 || h.anchorNode !== m.node || h.anchorOffset !== m.offset || h.focusNode !== v.node || h.focusOffset !== v.offset)) {
                    var s = E.createRange();
                    s.setStart(m.node, m.offset), h.removeAllRanges(), A > x ? (h.addRange(s), h.extend(v.node, v.offset)) : (s.setEnd(v.node, v.offset), h.addRange(s));
                  }
                }
              }
            }
            for (E = [], h = c; h = h.parentNode; )
              h.nodeType === 1 && E.push({
                element: h,
                left: h.scrollLeft,
                top: h.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < E.length; c++) {
              var T = E[c];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fe = !!Fi, Ii = Fi = null;
        } finally {
          tl = n, G.p = e, D.T = a;
        }
      }
      l.current = t, El = 2;
    }
  }
  function Xi() {
    if (El === 2) {
      El = 0;
      var l = Bt, t = sa, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = D.T, D.T = null;
        var a = G.p;
        G.p = 2;
        var e = tl;
        tl |= 4;
        try {
          Sy(l, t.alternate, t);
        } finally {
          tl = e, G.p = a, D.T = u;
        }
      }
      El = 3;
    }
  }
  function Qi() {
    if (El === 4 || El === 3) {
      El = 0;
      var l = wa;
      wa = null, v1();
      var t = Bt, u = sa, a = Ft, e = Yy, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? El = 5 : (El = 0, sa = Bt = null, Ky(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Gu = null), wf(a), u = u.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
        try {
          vt.onCommitFiberRoot(
            ve,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = D.T, n = G.p, G.p = 2, D.T = null;
        try {
          for (var f = t.onRecoverableError, c = 0; c < e.length; c++) {
            var i = e[c];
            f(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          D.T = u, G.p = n;
        }
      }
      if (e = Wa, f = $a, $a = null, e !== null && (Wa = null, f === null && (f = []), l !== null))
        for (i = 0; i < e.length; i++)
          u = (0, e[i])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (Ft & 3) !== 0 && bf(), It(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Sf ? Le++ : (Le = 0, Sf = t) : (Le = 0, Sf = null), Ke(0);
    }
  }
  function Ky(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ae(t)));
  }
  function bf() {
    return wa !== null && (wa.skipTransition(), wa = null), Gi(), Xi(), Qi(), ji();
  }
  function ji() {
    if (El !== 5) return !1;
    var l = Bt, t = Hi;
    Hi = 0;
    var u = wf(Ft), a = D.T, e = G.p;
    try {
      G.p = 32 > u ? 32 : u, D.T = null, u = Yi, Yi = null;
      var n = Bt, f = Ft;
      if (El = 0, sa = Bt = null, Ft = 0, (tl & 6) !== 0) throw Error(r(331));
      var c = tl;
      if (tl |= 4, Ry(n.current), Dy(
        n,
        n.current,
        f,
        u
      ), tl = c, Ke(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(ve, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = e, D.T = a, Ky(l, t);
    }
  }
  function Jy(l, t, u) {
    t = _t(u, t), t = ui(l.stateNode, t, 2), l = Mu(l, t, 2), l !== null && (ye(l, 2), It(l));
  }
  function cl(l, t, u) {
    if (l.tag === 3)
      Jy(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Jy(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Gu === null || !Gu.has(a))) {
            l = _t(u, l), u = Vo(2), a = Mu(t, u, 2), a !== null && (po(
              u,
              a,
              t,
              l
            ), ye(a, 2), It(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function xi(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Zd();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (Ri = !0, e.add(u), l = $d.bind(null, l, t, u), t.then(l, l));
  }
  function $d(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, ml === l && (J & u) === u && ((bl === 4 || bl === 3 && (J & 62914560) === J && 300 > it() - hf) && (tl & 2) === 0 ? Ia(l, 0) : sf |= u, Ja === J && (Ja = 0)), It(l);
  }
  function wy(l, t) {
    t === 0 && (t = C0()), l = ku(l, t), l !== null && (ye(l, t), It(l));
  }
  function Fd(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), wy(l, u);
  }
  function Id(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, e = l.memoizedState;
        e !== null && (u = e.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), wy(l, u);
  }
  function kd(l, t) {
    return pf(l, t);
  }
  var Pa = null, le = null, Zi = !1, _f = !1, Vi = !1, Qu = 0;
  function It(l) {
    l !== le && l.next === null && (le === null ? Pa = le = l : le = le.next = l), _f = !0, Zi || (Zi = !0, ls());
  }
  function Ke(l, t) {
    if (!Vi && _f) {
      Vi = !0;
      do
        for (var u = !1, a = Pa; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - ot(42 | l) + 1) - 1, n &= e & ~(f & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, Iy(a, n));
          } else
            n = J, n = dn(
              a,
              a === ml ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || oe(a, n) || (u = !0, Iy(a, n));
          a = a.next;
        }
      while (u);
      Vi = !1;
    }
  }
  function Pd() {
    Wy();
  }
  function Wy() {
    _f = Zi = !1;
    var l = 0;
    Qu !== 0 && ys() && (l = Qu);
    for (var t = it(), u = null, a = Pa; a !== null; ) {
      var e = a.next, n = $y(a, t);
      n === 0 ? (a.next = null, u === null ? Pa = e : u.next = e, e === null && (le = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (_f = !0)), a = e;
    }
    El !== 0 && El !== 5 || Ke(l), Qu !== 0 && (Qu = 0);
  }
  function $y(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - ot(n), c = 1 << f, i = e[f];
      i === -1 ? ((c & u) === 0 || (c & a) !== 0) && (e[f] = r1(c, t)) : i <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = ml, u = J, u = dn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (fl === 2 || fl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Lf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || oe(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && Lf(a), wf(u)) {
        case 2:
        case 8:
          u = M0;
          break;
        case 32:
          u = vn;
          break;
        case 268435456:
          u = U0;
          break;
        default:
          u = vn;
      }
      return a = Fy.bind(null, l), u = pf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && Lf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Fy(l, t) {
    if (El !== 0 && El !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (bf() && l.callbackNode !== u)
      return null;
    var a = J;
    return a = dn(
      l,
      l === ml ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (By(l, a, t), $y(l, it()), l.callbackNode != null && l.callbackNode === u ? Fy.bind(null, l) : null);
  }
  function Iy(l, t) {
    if (bf()) return null;
    By(l, t, !0);
  }
  function ls() {
    ds(function() {
      (tl & 6) !== 0 ? pf(
        D0,
        Pd
      ) : Wy();
    });
  }
  function pi() {
    if (Qu === 0) {
      var l = ea;
      l === 0 && (l = on, on <<= 1, (on & 261888) === 0 && (on = 256)), Qu = l;
    }
    return Qu;
  }
  function ky(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Sn(l);
  }
  function ts(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = ky(
        (e[lt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[lt] || null) ? ky(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var c = new bn(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Qu !== 0) {
                  var i = new FormData(e, f);
                  Ic(
                    u,
                    {
                      pending: !0,
                      data: i,
                      method: e.method,
                      action: n
                    },
                    null,
                    i
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), i = new FormData(e, f), Ic(
                  u,
                  {
                    pending: !0,
                    data: i,
                    method: e.method,
                    action: n
                  },
                  n,
                  i
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var Li = 0; Li < hc.length; Li++) {
    var Ki = hc[Li], us = Ki.toLowerCase(), as = Ki[0].toUpperCase() + Ki.slice(1);
    Ct(
      us,
      "on" + as
    );
  }
  Ct(_v, "onAnimationEnd"), Ct(Ov, "onAnimationIteration"), Ct(Av, "onAnimationStart"), Ct("dblclick", "onDoubleClick"), Ct("focusin", "onFocus"), Ct("focusout", "onBlur"), Ct(md, "onTransitionRun"), Ct(dd, "onTransitionStart"), Ct(sd, "onTransitionCancel"), Ct(Nv, "onTransitionEnd"), ba("onMouseEnter", ["mouseout", "mouseover"]), ba("onMouseLeave", ["mouseout", "mouseover"]), ba("onPointerEnter", ["pointerout", "pointerover"]), ba("onPointerLeave", ["pointerout", "pointerover"]), $u(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), $u(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), $u("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), $u(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), $u(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), $u(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Je = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), es = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Je)
  );
  function Py(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var c = a[f], i = c.instance, d = c.currentTarget;
            if (c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = d;
            try {
              n(e);
            } catch (g) {
              An(g);
            }
            e.currentTarget = null, n = i;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (c = a[f], i = c.instance, d = c.currentTarget, c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = d;
            try {
              n(e);
            } catch (g) {
              An(g);
            }
            e.currentTarget = null, n = i;
          }
      }
    }
  }
  function K(l, t) {
    var u = t[X0];
    u === void 0 && (u = t[X0] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (lm(t, l, 2, !1), u.add(a));
  }
  function Ji(l, t, u) {
    var a = 0;
    t && (a |= 4), lm(
      u,
      l,
      a,
      t
    );
  }
  var Of = "_reactListening" + Math.random().toString(36).slice(2);
  function wi(l) {
    if (!l[Of]) {
      l[Of] = !0, x0.forEach(function(u) {
        u !== "selectionchange" && (es.has(u) || Ji(u, !1, l), Ji(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Of] || (t[Of] = !0, Ji("selectionchange", !1, t));
    }
  }
  function lm(l, t, u, a) {
    switch (pm(t)) {
      case 2:
        var e = Fs;
        break;
      case 8:
        e = Is;
        break;
      default:
        e = d0;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !tc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, {
      passive: e
    }) : l.addEventListener(t, u, !1);
  }
  function Wi(l, t, u, a, e) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var c = a.stateNode.containerInfo;
          if (c === e) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var i = f.tag;
              if ((i === 3 || i === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; c !== null; ) {
            if (f = Wu(c), f === null) return;
            if (i = f.tag, i === 5 || i === 6 || i === 26 || i === 27) {
              a = n = f;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    P0(function() {
      var d = n, g = Pf(u), E = [];
      l: {
        var y = Dv.get(l);
        if (y !== void 0) {
          var h = bn, b = l;
          switch (l) {
            case "keypress":
              if (En(u) === 0) break l;
            case "keydown":
            case "keyup":
              h = V1;
              break;
            case "focusin":
              b = "focus", h = nc;
              break;
            case "focusout":
              b = "blur", h = nc;
              break;
            case "beforeblur":
            case "afterblur":
              h = nc;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = uv;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = R1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = w1;
              break;
            case _v:
            case Ov:
            case Av:
              h = Y1;
              break;
            case Nv:
              h = $1;
              break;
            case "scroll":
            case "scrollend":
              h = M1;
              break;
            case "wheel":
              h = I1;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = B1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = ev;
              break;
            case "submit":
              h = K1;
              break;
            case "toggle":
            case "beforetoggle":
              h = P1;
          }
          var A = (t & 4) !== 0, x = !A && (l === "scroll" || l === "scrollend"), m = A ? y !== null ? y + "Capture" : null : y;
          A = [];
          for (var v = d, s; v !== null; ) {
            var T = v;
            if (s = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || s === null || m === null || (T = se(v, m), T != null && A.push(
              we(v, T, s)
            )), x) break;
            v = v.return;
          }
          0 < A.length && (y = new h(
            y,
            b,
            null,
            u,
            g
          ), E.push({ event: y, listeners: A }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (h = l === "mouseover" || l === "pointerover", y = l === "mouseout" || l === "pointerout", h && u !== kf && (b = u.relatedTarget || u.fromElement) && (Wu(b) || b[Ta]))
            break l;
          (y || h) && (b = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, y ? (h = u.relatedTarget || u.toElement, y = d, h = h ? Wu(h) : null, h !== null && (x = W(h), A = h.tag, h !== x || A !== 5 && A !== 27 && A !== 6) && (h = null)) : (y = null, h = d), y !== h && (A = uv, T = "onMouseLeave", m = "onMouseEnter", v = "mouse", (l === "pointerout" || l === "pointerover") && (A = ev, T = "onPointerLeave", m = "onPointerEnter", v = "pointer"), x = y == null ? b : de(y), s = h == null ? b : de(h), b = new A(
            T,
            v + "leave",
            y,
            u,
            g
          ), b.target = x, b.relatedTarget = s, T = null, Wu(g) === d && (A = new A(
            m,
            v + "enter",
            h,
            u,
            g
          ), A.target = s, A.relatedTarget = x, T = A), x = T, A = y && h ? ft(
            y,
            h,
            ns
          ) : null, y !== null && tm(
            E,
            b,
            y,
            A,
            !1
          ), h !== null && x !== null && tm(
            E,
            x,
            h,
            A,
            !0
          )));
        }
        l: {
          if (y = d ? de(d) : window, h = y.nodeName && y.nodeName.toLowerCase(), h === "select" || h === "input" && y.type === "file")
            var O = mv;
          else if (ov(y))
            if (dv)
              O = vd;
            else {
              O = cd;
              var w = fd;
            }
          else
            h = y.nodeName, !h || h.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? d && If(d.elementType) && (O = mv) : O = id;
          if (O && (O = O(l, d))) {
            yv(
              E,
              O,
              u,
              g
            );
            break l;
          }
          w && w(l, y, d);
        }
        switch (w = d ? de(d) : window, l) {
          case "focusin":
            (ov(w) || w.contentEditable === "true") && (Ma = w, mc = d, be = null);
            break;
          case "focusout":
            be = mc = Ma = null;
            break;
          case "mousedown":
            dc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            dc = !1, zv(E, u, g);
            break;
          case "selectionchange":
            if (yd) break;
          case "keydown":
          case "keyup":
            zv(E, u, g);
        }
        var M;
        if (cc)
          l: {
            switch (l) {
              case "compositionstart":
                var Y = "onCompositionStart";
                break l;
              case "compositionend":
                Y = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Y = "onCompositionUpdate";
                break l;
            }
            Y = void 0;
          }
        else
          Da ? iv(l, u) && (Y = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (Y = "onCompositionStart");
        Y && (nv && u.locale !== "ko" && (Da || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && Da && (M = lv()) : (Tu = g, uc = "value" in Tu ? Tu.value : Tu.textContent, Da = !0)), w = Af(d, Y), 0 < w.length && (Y = new av(
          Y,
          l,
          null,
          u,
          g
        ), E.push({ event: Y, listeners: w }), M ? Y.data = M : (M = vv(u), M !== null && (Y.data = M)))), (M = td ? ud(l, u) : ad(l, u)) && (Y = Af(d, "onBeforeInput"), 0 < Y.length && (w = new av(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          g
        ), E.push({
          event: w,
          listeners: Y
        }), w.data = M)), ts(
          E,
          l,
          d,
          u,
          g
        );
      }
      Py(E, t);
    });
  }
  function we(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Af(l, t) {
    for (var u = t + "Capture", a = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = se(l, u), e != null && a.unshift(
        we(l, e, n)
      ), e = se(l, t), e != null && a.push(
        we(l, e, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function ns(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function tm(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var c = u, i = c.alternate, d = c.stateNode;
      if (c = c.tag, i !== null && i === a) break;
      c !== 5 && c !== 26 && c !== 27 || d === null || (i = d, e ? (d = se(u, n), d != null && f.unshift(
        we(u, d, i)
      )) : e || (d = se(u, n), d != null && f.push(
        we(u, d, i)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var fs = /\r\n?/g, cs = /\u0000|\uFFFD/g;
  function um(l) {
    return (typeof l == "string" ? l : "" + l).replace(fs, `
`).replace(cs, "");
  }
  function am(l, t) {
    return t = um(t), um(l) === t;
  }
  function il(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        rn(l, "class", a);
        break;
      case "tabIndex":
        rn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        rn(l, u, a);
        break;
      case "style":
        I0(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          rn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = Sn(a), l.setAttribute(u, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && il(l, t, "name", e.name, e, null), il(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), il(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), il(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (il(l, t, "encType", e.encType, e, null), il(l, t, "method", e.method, e, null), il(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = Sn(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "onScroll":
        a != null && K("scroll", l);
        return;
      case "onScrollEnd":
        a != null && K("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = Sn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
        break;
      case "popover":
        K("beforetoggle", l), K("toggle", l), gn(l, "popover", a);
        break;
      case "xlinkActuate":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        tu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        tu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = N1.get(u) || u, gn(l, u, a);
        else return;
    }
    k = !0;
  }
  function $i(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        I0(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && K("scroll", l);
        return;
      case "onScrollEnd":
        a != null && K("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Z0.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[lt] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            k = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : gn(l, u, a);
          }
        return;
    }
    k = !0;
  }
  function Kl(l, t, u) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        K("error", l), K("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  il(l, t, n, f, u, null);
              }
          }
        e && il(l, t, "srcSet", u.srcSet, u, null), a && il(l, t, "src", u.src, u, null);
        return;
      case "input":
        K("invalid", l);
        var c = n = f = e = null, i = null, d = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var g = u[a];
            if (g != null)
              switch (a) {
                case "name":
                  e = g;
                  break;
                case "type":
                  f = g;
                  break;
                case "checked":
                  i = g;
                  break;
                case "defaultChecked":
                  d = g;
                  break;
                case "value":
                  n = g;
                  break;
                case "defaultValue":
                  c = g;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null)
                    throw Error(r(137, t));
                  break;
                default:
                  il(l, t, a, g, u, null);
              }
          }
        w0(
          l,
          n,
          c,
          i,
          d,
          f,
          e,
          !1
        );
        return;
      case "select":
        K("invalid", l), a = f = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (c = u[e], c != null))
            switch (e) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                f = c;
                break;
              case "multiple":
                a = c;
              default:
                il(l, t, e, c, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? _a(l, !!a, t, !1) : u != null && _a(l, !!a, u, !0);
        return;
      case "textarea":
        K("invalid", l), n = e = a = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (c = u[f], c != null))
            switch (f) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                e = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(r(91));
                break;
              default:
                il(l, t, f, c, u, null);
            }
        $0(l, a, e, n);
        return;
      case "option":
        for (i in u)
          if (u.hasOwnProperty(i) && (a = u[i], a != null))
            switch (i) {
              case "selected":
                l.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                il(l, t, i, a, u, null);
            }
        return;
      case "dialog":
        K("beforetoggle", l), K("toggle", l), K("cancel", l), K("close", l);
        break;
      case "iframe":
      case "object":
        K("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Je.length; a++)
          K(Je[a], l);
        break;
      case "image":
        K("error", l), K("load", l);
        break;
      case "details":
        K("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        K("error", l), K("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (d in u)
          if (u.hasOwnProperty(d) && (a = u[d], a != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                il(l, t, d, a, u, null);
            }
        return;
      default:
        if (If(t)) {
          for (g in u)
            u.hasOwnProperty(g) && (a = u[g], a !== void 0 && $i(
              l,
              t,
              g,
              a,
              u,
              void 0
            ));
          return;
        }
    }
    for (c in u)
      u.hasOwnProperty(c) && (a = u[c], a != null && il(l, t, c, a, u, null));
  }
  var is = {};
  function vs(l, t, u, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var e = null, n = null, f = null, c = null, i = null, d = null, g = null;
        for (h in u) {
          var E = u[h];
          if (u.hasOwnProperty(h) && E != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                i = E;
              default:
                a.hasOwnProperty(h) || il(l, t, h, null, a, E);
            }
        }
        for (var y in a) {
          var h = a[y];
          if (E = u[y], a.hasOwnProperty(y) && (h != null || E != null))
            switch (y) {
              case "type":
                h !== E && (k = !0), n = h;
                break;
              case "name":
                h !== E && (k = !0), e = h;
                break;
              case "checked":
                h !== E && (k = !0), d = h;
                break;
              case "defaultChecked":
                h !== E && (k = !0), g = h;
                break;
              case "value":
                h !== E && (k = !0), f = h;
                break;
              case "defaultValue":
                h !== E && (k = !0), c = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(r(137, t));
                break;
              default:
                h !== E && il(
                  l,
                  t,
                  y,
                  h,
                  a,
                  E
                );
            }
        }
        $f(
          l,
          f,
          c,
          i,
          d,
          g,
          n,
          e
        );
        return;
      case "select":
        h = f = c = y = null;
        for (n in u)
          if (i = u[n], u.hasOwnProperty(n) && i != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                h = i;
              default:
                a.hasOwnProperty(n) || il(
                  l,
                  t,
                  n,
                  null,
                  a,
                  i
                );
            }
        for (e in a)
          if (n = a[e], i = u[e], a.hasOwnProperty(e) && (n != null || i != null))
            switch (e) {
              case "value":
                n !== i && (k = !0), y = n;
                break;
              case "defaultValue":
                n !== i && (k = !0), c = n;
                break;
              case "multiple":
                n !== i && (k = !0), f = n;
              default:
                n !== i && il(
                  l,
                  t,
                  e,
                  n,
                  a,
                  i
                );
            }
        t = c, u = f, a = h, y != null ? _a(l, !!u, y, !1) : !!a != !!u && (t != null ? _a(l, !!u, t, !0) : _a(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        h = y = null;
        for (c in u)
          if (e = u[c], u.hasOwnProperty(c) && e != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                il(l, t, c, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (k = !0), y = e;
                break;
              case "defaultValue":
                e !== n && (k = !0), h = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(r(91));
                break;
              default:
                e !== n && il(l, t, f, e, a, n);
            }
        W0(l, y, h);
        return;
      case "option":
        for (var b in u)
          if (y = u[b], u.hasOwnProperty(b) && y != null && !a.hasOwnProperty(b))
            switch (b) {
              case "selected":
                l.selected = !1;
                break;
              default:
                il(
                  l,
                  t,
                  b,
                  null,
                  a,
                  y
                );
            }
        for (i in a)
          if (y = a[i], h = u[i], a.hasOwnProperty(i) && y !== h && (y != null || h != null))
            switch (i) {
              case "selected":
                y !== h && (k = !0), l.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                il(
                  l,
                  t,
                  i,
                  y,
                  a,
                  h
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var A in u)
          y = u[A], u.hasOwnProperty(A) && y != null && !a.hasOwnProperty(A) && il(l, t, A, null, a, y);
        for (d in a)
          if (y = a[d], h = u[d], a.hasOwnProperty(d) && y !== h && (y != null || h != null))
            switch (d) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(r(137, t));
                break;
              default:
                il(
                  l,
                  t,
                  d,
                  y,
                  a,
                  h
                );
            }
        return;
      default:
        if (If(t)) {
          for (var x in u)
            y = u[x], u.hasOwnProperty(x) && y !== void 0 && !a.hasOwnProperty(x) && $i(
              l,
              t,
              x,
              void 0,
              a,
              y
            );
          for (g in a)
            y = a[g], h = u[g], !a.hasOwnProperty(g) || y === h || y === void 0 && h === void 0 || $i(
              l,
              t,
              g,
              y,
              a,
              h
            );
          return;
        }
    }
    for (var m in u)
      y = u[m], u.hasOwnProperty(m) && y != null && !a.hasOwnProperty(m) && il(l, t, m, null, a, y);
    for (E in a)
      y = a[E], h = u[E], !a.hasOwnProperty(E) || y === h || y == null && h == null || il(l, t, E, y, a, h);
  }
  function em(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function os() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, c = e.duration;
        if (n && c && em(f)) {
          for (f = 0, c = e.responseEnd, a += 1; a < u.length; a++) {
            var i = u[a], d = i.startTime;
            if (d > c) break;
            var g = i.transferSize, E = i.initiatorType;
            g && em(E) && (i = i.responseEnd, f += g * (i < c ? 1 : (c - d) / (i - d)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Fi = null, Ii = null;
  function We(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function nm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fm(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function cm(l, t, u, a) {
    return u = We(
      u
    ).createElement(l), u[xl] = a, u[lt] = t, Kl(u, l, t), Hl(u), u;
  }
  function ki(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Pi = null;
  function ys() {
    var l = window.event;
    return l && l.type === "popstate" ? l === Pi ? !1 : (Pi = l, !0) : (Pi = null, !1);
  }
  var l0 = typeof setTimeout == "function" ? setTimeout : void 0, ms = typeof clearTimeout == "function" ? clearTimeout : void 0, im = typeof Promise == "function" ? Promise : void 0, vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : l0, ds = typeof queueMicrotask == "function" ? queueMicrotask : typeof im < "u" ? function(l) {
    return im.resolve(null).then(l).catch(ss);
  } : l0;
  function ss(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function ju(l) {
    return l === "head";
  }
  function om(l, t) {
    var u = t, a = 0;
    do {
      var e = u.nextSibling;
      if (l.removeChild(u), e && e.nodeType === 8)
        if (u = e.data, u === "/$" || u === "/&") {
          if (a === 0) {
            l.removeChild(e), ce(t);
            return;
          }
          a--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          a++;
        else if (u === "html")
          i0(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, i0(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, c = n.nodeName;
            n[me] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && i0(l.ownerDocument.body);
      u = e;
    } while (u);
    ce(t);
  }
  function ym(l, t) {
    var u = l;
    l = 0;
    do {
      var a = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
        if (u = a.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = a;
    } while (u);
  }
  function mm(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var e = a = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function dm(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function hs(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function t0(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return hs(t, u, l);
  }
  function gs(l) {
    return l.documentElement.clientHeight;
  }
  function rs(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Ss(l, t, u, a, e, n, f, c, i) {
    var d = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var g = d.startViewTransition({
        update: function() {
          var y = d.defaultView, h = y.navigation && y.navigation.transition, b = d.fonts.status;
          a();
          var A = [];
          if (b === "loaded" && (gs(d), d.fonts.status === "loading" && A.push(d.fonts.ready)), b = A.length, l !== null)
            for (var x = l.suspenseyImages, m = 0, v = 0; v < x.length; v++) {
              var s = x[v];
              if (!s.complete) {
                var T = s.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < y.innerHeight && T.left < y.innerWidth) {
                  if (m += qm(s), m > Mf) {
                    A.length = b;
                    break;
                  }
                  s = new Promise(
                    rs.bind(s)
                  ), A.push(s);
                }
              }
            }
          if (0 < A.length)
            return y = Promise.race([
              Promise.all(A),
              new Promise(function(O) {
                return setTimeout(O, 500);
              })
            ]).then(e, e), (h ? Promise.allSettled([h.finished, y]) : y).then(n, n);
          if (e(), h)
            return h.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      d.__reactViewTransition = g;
      var E = [];
      return g.ready.then(
        function() {
          for (var y = d.documentElement.getAnimations({
            subtree: !0
          }), h = 0; h < y.length; h++) {
            var b = y[h], A = b.effect, x = A.pseudoElement;
            if (x != null && x.startsWith("::view-transition")) {
              E.push(b), b = A.getKeyframes();
              for (var m = x = void 0, v = !0, s = 0; s < b.length; s++) {
                var T = b[s], O = T.width;
                if (x === void 0) x = O;
                else if (x !== O) {
                  v = !1;
                  break;
                }
                if (O = T.height, m === void 0) m = O;
                else if (m !== O) {
                  v = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              v && x !== void 0 && m !== void 0 && (A.setKeyframes(b), v = getComputedStyle(
                A.target,
                A.pseudoElement
              ), v.width !== x || v.height !== m) && (v = b[0], v.width = x, v.height = m, v = b[b.length - 1], v.width = x, v.height = m, A.setKeyframes(b));
            }
          }
          f();
        },
        function(y) {
          d.__reactViewTransition === g && (d.__reactViewTransition = null);
          try {
            if (typeof y == "object" && y !== null)
              switch (y.name) {
                case "InvalidStateError":
                  (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null);
              }
            y !== null && i(y);
          } finally {
            a(), e(), f();
          }
        }
      ), g.finished.finally(function() {
        for (var y = 0; y < E.length; y++)
          E[y].cancel();
        d.__reactViewTransition === g && (d.__reactViewTransition = null), c();
      }), g;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function ha(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ha.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : p({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ha.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, ha.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function sm(l) {
    return {
      name: l,
      group: new ha("group", l),
      imagePair: new ha("image-pair", l),
      old: new ha("old", l),
      new: new ha("new", l)
    };
  }
  function St(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  St.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (gm(n, l, t, u) === -1) {
        var f = this, c = t;
        u != null && typeof u != "boolean" && u.once === !0 && (c = function(i) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
        }), a !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = te(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: c,
          cleanup: e
        }), S(
          this._fragmentFiber.child,
          !1,
          Ts,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ts(l, t, u, a) {
    return nl(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  St.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = gm(
      a,
      l,
      t,
      u
    ), t !== -1)) {
      var e = a[t];
      u = e.attachedListener;
      var n = e.cleanup;
      e = te(e.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Es,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Es(l, t, u, a) {
    return nl(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function te(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function hm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function gm(l, t, u, a) {
    if (l.length === 0) return -1;
    a = hm(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && hm(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  St.prototype.dispatchEvent = function(l) {
    var t = H(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = nl(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.addEventListener(
            n.type,
            n.attachedListener,
            te(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), u)
        for (e = 0; e < u.length; e++)
          n = u[e], a.removeEventListener(
            n.type,
            n.attachedListener,
            te(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, St.prototype.focus = function(l) {
    S(
      this._fragmentFiber.child,
      !0,
      rm,
      l,
      void 0,
      void 0
    );
  };
  function rm(l, t) {
    return l.tag === 6 ? !1 : (l = nl(l), Hs(l, t));
  }
  St.prototype.focusLast = function(l) {
    var t = [];
    S(
      this._fragmentFiber.child,
      !0,
      u0,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !rm(t[u], l); u--) ;
  };
  function u0(l, t) {
    return t.push(l), !1;
  }
  St.prototype.blur = function() {
    var l = H(
      this._fragmentFiber
    );
    l !== null && (l = nl(l), l = We(l).activeElement, l !== null && S(
      this._fragmentFiber.child,
      !1,
      zs,
      l,
      void 0,
      void 0
    ));
  };
  function zs(l, t) {
    return l.tag === 6 ? !1 : (l = nl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  St.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), S(
      this._fragmentFiber.child,
      !1,
      bs,
      l,
      void 0,
      void 0
    );
  };
  function bs(l, t) {
    return l.tag === 6 || (l = nl(l), t.observe(l)), !1;
  }
  St.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), S(
        this._fragmentFiber.child,
        !1,
        _s,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Gt.length; u++) {
        var a = Gt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Gt[t++] = a;
      }
      Gt.length = t;
    }
  };
  function _s(l, t) {
    return l.tag === 6 || (l = nl(l), t.unobserve(l)), !1;
  }
  var Gt = [], a0 = !1;
  function Os(l, t, u) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), a0 || (a0 = !0, Ys(function() {
      a0 = !1;
      var a = Gt;
      Gt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  St.prototype.getClientRects = function() {
    var l = [];
    return S(
      this._fragmentFiber.child,
      !1,
      As,
      l,
      void 0,
      void 0
    ), l;
  };
  function As(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = nl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  St.prototype.getRootNode = function(l) {
    var t = H(
      this._fragmentFiber
    );
    return t === null ? this : nl(t).getRootNode(l);
  }, St.prototype.compareDocumentPosition = function(l) {
    var t = H(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    S(
      this._fragmentFiber.child,
      !1,
      u0,
      u,
      void 0,
      void 0
    );
    var a = nl(t);
    if (u.length === 0) {
      if (u = a, Al(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var e = a = u.compareDocumentPosition(l);
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = Xl(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = nl(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = nl(u[0]), e = nl(u[u.length - 1]);
    var n = Al(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), c = e.compareDocumentPosition(l), i = f & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || i || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ns(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ns(l, t, u, a, e) {
    var n = Wu(e);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
      l: {
        for (n = t, t = H(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = ft(
      u,
      n,
      Xt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      Tl,
      n,
      u
    ), n = $l, $l = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ft(
      a,
      n,
      Xt
    ), t === null ? t = !1 : (S(
      t,
      !0,
      wl,
      n,
      a
    ), n = $l, Q = $l = null, t = n !== null)), t) : !1;
  }
  function Sm(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  St.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    S(
      this._fragmentFiber.child,
      !1,
      u0,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = Xl(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || H(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = nl(a), Sm(l, u);
        return;
      }
      if (a = nl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = nl(e), Sm(e, u)) : nl(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function Ds(l, t) {
    return l = nl(l), Tm(l, t), !1;
  }
  function Tm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Em(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.addEventListener(
          e.type,
          e.attachedListener,
          te(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, c = 0; c < Gt.length; c++) {
        var i = Gt[c];
        (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (Gt[f++] = i);
      }
      Gt.length = f, n.observe(l);
    }), Tm(l, t));
  }
  function Ms(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          te(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Os(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function e0(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          e0(u), hn(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Us(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[me])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Mt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Rs(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Mt(l.nextSibling), l === null)) return null;
    return l;
  }
  function zm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Mt(l.nextSibling), l === null)) return null;
    return l;
  }
  function n0(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function f0(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Cs(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), u.removeEventListener("DOMContentLoaded", a);
      };
      u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Mt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var c0 = null;
  function bm(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Mt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function _m(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Hs(l, t) {
    function u() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return a;
  }
  function Ys(l) {
    vm(function() {
      vm(function(t) {
        return l(t);
      });
    });
  }
  function Om(l, t, u) {
    switch (t = We(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(r(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(r(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(r(454));
        return l;
      default:
        throw Error(r(451));
    }
  }
  function Am(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && il(l, t, a, null, is, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Zt && (l.onclick = null), hn(l);
  }
  function i0(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var Ut = /* @__PURE__ */ new Map(), Nm = /* @__PURE__ */ new Set();
  function $e(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var su = G.d;
  G.d = {
    f: qs,
    r: Bs,
    D: Gs,
    C: Xs,
    L: Qs,
    m: js,
    X: Zs,
    S: xs,
    M: Vs
  };
  function qs() {
    var l = su.f(), t = Tf();
    return l || t;
  }
  function Bs(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Mo(t) : su.r(l);
  }
  var ue = typeof document > "u" ? null : document;
  function Dm(l, t, u) {
    var a = ue;
    if (a && typeof t == "string" && t) {
      var e = zt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Nm.has(e) || (Nm.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Kl(t, "link", l), Hl(t), a.head.appendChild(t)));
    }
  }
  function Gs(l) {
    su.D(l), Dm("dns-prefetch", l, null);
  }
  function Xs(l, t) {
    su.C(l, t), Dm("preconnect", l, t);
  }
  function Qs(l, t, u) {
    su.L(l, t, u);
    var a = ue;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + zt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + zt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + zt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + zt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ae(l);
          break;
        case "script":
          n = ee(l);
      }
      if (!(Ut.has(n) || (l = p(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Ut.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(Fe(n)) || t === "script" && a.querySelector(Ie(n))))) {
        var f = a.createElement("link");
        Kl(f, "link", l), t === "style" && (f[sn] = !0, f.onload = f.onerror = function() {
          j0(f);
        }), Hl(f), a.head.appendChild(f);
      }
    }
  }
  function js(l, t) {
    su.m(l, t);
    var u = ue;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + zt(a) + '"][href="' + zt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ee(l);
      }
      if (!Ut.has(n) && (l = p({ rel: "modulepreload", href: l }, t), Ut.set(n, l), u.querySelector(e) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(Ie(n)))
              return;
        }
        a = u.createElement("link"), Kl(a, "link", l), Hl(a), u.head.appendChild(a);
      }
    }
  }
  function xs(l, t, u) {
    su.S(l, t, u);
    var a = ue;
    if (a && l) {
      var e = za(a).hoistableStyles, n = ae(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var c = { loading: 0, preload: null };
        if (f = a.querySelector(
          Fe(n)
        ))
          c.loading = 5;
        else {
          l = p(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Ut.get(n)) && v0(l, u);
          var i = f = a.createElement("link");
          Hl(i), Kl(i, "link", l), i._p = new Promise(function(d, g) {
            i.onload = d, i.onerror = g;
          }), i.addEventListener("load", function() {
            c.loading |= 1;
          }), i.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Nf(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: c
        }, e.set(n, f);
      }
    }
  }
  function Zs(l, t) {
    su.X(l, t);
    var u = ue;
    if (u && l) {
      var a = za(u).hoistableScripts, e = ee(l), n = a.get(e);
      n || (n = u.querySelector(Ie(e)), n || (l = p({ src: l, async: !0 }, t), (t = Ut.get(e)) && o0(l, t), n = u.createElement("script"), Hl(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Vs(l, t) {
    su.M(l, t);
    var u = ue;
    if (u && l) {
      var a = za(u).hoistableScripts, e = ee(l), n = a.get(e);
      n || (n = u.querySelector(Ie(e)), n || (l = p({ src: l, async: !0, type: "module" }, t), (t = Ut.get(e)) && o0(l, t), n = u.createElement("script"), Hl(n), Kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Mm(l, t, u, a) {
    var e = (e = gu.current) ? $e(e) : null;
    if (!e) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ae(u.href), t = za(
          e
        ).hoistableStyles, a = t.get(u), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = ae(u.href);
          var n = za(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            Fe(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Ut.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Ut.set(l, n)), ps(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ee(u), t = za(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function ae(l) {
    return 'href="' + zt(l) + '"';
  }
  function Fe(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Um(l) {
    return p({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function ps(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[sn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[sn] = !0, t.onload = t.onerror = j0.bind(null, t), Kl(t, "link", u), Hl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ee(l) {
    return '[src="' + zt(l) + '"]';
  }
  function Ie(l) {
    return "script[async]" + l;
  }
  function Rm(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + zt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, Hl(a), a;
          var e = p({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Hl(a), Kl(a, "style", e), Nf(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ae(u.href);
          var n = l.querySelector(
            Fe(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Hl(n), n;
          a = Um(u), (e = Ut.get(e)) && v0(a, e), n = (l.ownerDocument || l).createElement("link"), Hl(n);
          var f = n;
          return f._p = new Promise(function(c, i) {
            f.onload = c, f.onerror = i;
          }), Kl(n, "link", a), t.state.loading |= 4, Nf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = ee(u.src), (e = l.querySelector(
            Ie(n)
          )) ? (t.instance = e, Hl(e), e) : (a = u, (e = Ut.get(n)) && (a = p({}, u), o0(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), Hl(e), Kl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Nf(a, u.precedence, l));
    return t.instance;
  }
  function Nf(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
      var c = a[f];
      if (c.dataset.precedence === t) n = c;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function v0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function o0(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Df = null;
  function Cm(l, t, u) {
    if (Df === null) {
      var a = /* @__PURE__ */ new Map(), e = Df = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = Df, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[me] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var c = a.get(f);
        c ? c.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function y0(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Ls(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return l = t.disabled, typeof t.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Hm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ym(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function qm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += qm(t), l.suspenseyImages.push(t)), l = ws.bind(l), t.decode().then(l, l));
  }
  function Ks(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ae(a.href), n = t.querySelector(
          Fe(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ke.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Hl(n);
          return;
        }
        n = t.ownerDocument || t, a = Um(a), (e = Ut.get(e)) && v0(a, e), n = n.createElement("link"), Hl(n);
        var f = n;
        f._p = new Promise(function(c, i) {
          f.onload = c, f.onerror = i;
        }), Kl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ke.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Mf = 0;
  function Js(l, t) {
    return l.stylesheets && l.count === 0 && Rf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && Rf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Mf === 0 && (Mf = 62500 * os());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Rf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Mf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function Gm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Rf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ke() {
    this.count--, Gm(this);
  }
  function ws() {
    this.imgCount--, Gm(this);
  }
  var Uf = null;
  function Rf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Uf = /* @__PURE__ */ new Map(), t.forEach(Ws, l), Uf = null, ke.call(l));
  }
  function Ws(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Uf.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Uf.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
        }
        a && u.set(null, a);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = ke.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ne = {
    $$typeof: Cl,
    Provider: null,
    Consumer: null,
    _currentValue: Pt,
    _currentValue2: Pt,
    _threadCount: 0
  };
  function $s(l, t, u, a, e, n, f, c, i) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Kf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kf(0), this.hiddenUpdates = Kf(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xm(l, t, u, a, e, n, f, c, i, d, g, E) {
    return l = new $s(
      l,
      t,
      u,
      f,
      i,
      d,
      g,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = tt(3, null, null, t), l.current = n, n.stateNode = l, t = Nc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, Rc(n), l;
  }
  function Qm(l) {
    return l ? (l = Ca, l) : Ca;
  }
  function jm(l, t, u, a, e, n) {
    e = Qm(e), a.context === null ? a.context = e : a.pendingContext = e, a = Du(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Mu(l, a, t), u !== null && (nt(u, l, t), Ue(u, l, t));
  }
  function xm(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function m0(l, t) {
    xm(l, t), (l = l.alternate) && xm(l, t);
  }
  function Zm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ku(l, 67108864);
      t !== null && nt(t, l, 67108864), m0(l, 67108864);
    }
  }
  function Vm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = rt();
      t = Jf(t);
      var u = ku(l, t);
      u !== null && nt(u, l, t), m0(l, t);
    }
  }
  var fe = !0;
  function Fs(l, t, u, a) {
    var e = D.T;
    D.T = null;
    var n = G.p;
    try {
      G.p = 2, d0(l, t, u, a);
    } finally {
      G.p = n, D.T = e;
    }
  }
  function Is(l, t, u, a) {
    var e = D.T;
    D.T = null;
    var n = G.p;
    try {
      G.p = 8, d0(l, t, u, a);
    } finally {
      G.p = n, D.T = e;
    }
  }
  function d0(l, t, u, a) {
    if (fe) {
      var e = s0(a);
      if (e === null)
        Wi(
          l,
          t,
          a,
          Cf,
          u
        ), Lm(l, a);
      else if (Ps(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (Lm(l, a), t & 4 && -1 < ks.indexOf(l)) {
        for (; e !== null; ) {
          var n = Ea(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = wu(n.pendingLanes);
                  if (f !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; f; ) {
                      var i = 1 << 31 - ot(f);
                      c.entanglements[1] |= i, f &= ~i;
                    }
                    It(n), (tl & 6) === 0 && (gf = it() + 500, Ke(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ku(n, 2), c !== null && nt(c, n, 2), Tf(), m0(n, 2);
            }
          if (n = s0(a), n === null && Wi(
            l,
            t,
            a,
            Cf,
            u
          ), n === e) break;
          e = n;
        }
        e !== null && a.stopPropagation();
      } else
        Wi(
          l,
          t,
          a,
          null,
          u
        );
    }
  }
  function s0(l) {
    return l = Pf(l), h0(l);
  }
  var Cf = null;
  function h0(l) {
    if (Cf = null, l = Wu(l), l !== null) {
      var t = W(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = Z(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = Gl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Cf = l, null;
  }
  function pm(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (o1()) {
          case D0:
            return 2;
          case M0:
            return 8;
          case vn:
          case y1:
            return 32;
          case U0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var g0 = !1, xu = null, Zu = null, Vu = null, Pe = /* @__PURE__ */ new Map(), ln = /* @__PURE__ */ new Map(), pu = [], ks = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Lm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        xu = null;
        break;
      case "dragenter":
      case "dragleave":
        Zu = null;
        break;
      case "mouseover":
      case "mouseout":
        Vu = null;
        break;
      case "pointerover":
      case "pointerout":
        Pe.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ln.delete(t.pointerId);
    }
  }
  function tn(l, t, u, a, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = Ea(t), t !== null && Zm(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function Ps(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return xu = tn(
          xu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Zu = tn(
          Zu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return Vu = tn(
          Vu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return Pe.set(
          n,
          tn(
            Pe.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, ln.set(
          n,
          tn(
            ln.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
    }
    return !1;
  }
  function Km(l) {
    var t = Wu(l.target);
    if (t !== null) {
      var u = W(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = Z(u), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              Vm(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Gl(u), t !== null) {
            l.blockedOn = t, G0(l.priority, function() {
              Vm(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Hf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = s0(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        kf = a, u.target.dispatchEvent(a), kf = null;
      } else
        return t = Ea(u), t !== null && Zm(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function Jm(l, t, u) {
    Hf(l) && u.delete(t);
  }
  function lh() {
    g0 = !1, xu !== null && Hf(xu) && (xu = null), Zu !== null && Hf(Zu) && (Zu = null), Vu !== null && Hf(Vu) && (Vu = null), Pe.forEach(Jm), ln.forEach(Jm);
  }
  function Yf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, g0 || (g0 = !0, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      lh
    )));
  }
  var qf = null;
  function wm(l) {
    qf !== l && (qf = l, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      function() {
        qf === l && (qf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (h0(a || u) === null)
              continue;
            break;
          }
          var n = Ea(u);
          n !== null && (l.splice(t, 3), t -= 3, Ic(
            n,
            {
              pending: !0,
              data: e,
              method: u.method,
              action: a
            },
            a,
            e
          ));
        }
      }
    ));
  }
  function ce(l) {
    function t(i) {
      return Yf(i, l);
    }
    xu !== null && Yf(xu, l), Zu !== null && Yf(Zu, l), Vu !== null && Yf(Vu, l), Pe.forEach(t), ln.forEach(t);
    for (var u = 0; u < pu.length; u++) {
      var a = pu[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < pu.length && (u = pu[0], u.blockedOn === null); )
      Km(u), u.blockedOn === null && pu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[lt] || null;
        if (typeof n == "function")
          f || wm(u);
        else if (f) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[lt] || null)
              c = f.formAction;
            else if (h0(e) !== null) continue;
          } else c = f.action;
          typeof c == "function" ? u[a + 1] = c : (u.splice(a, 3), a -= 3), wm(u);
        }
      }
  }
  function Wm() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), a || setTimeout(u, 20);
    }
    function u() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function r0(l) {
    this._internalRoot = l;
  }
  Bf.prototype.render = r0.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var u = t.current, a = rt();
    jm(u, a, l, t, null, null);
  }, Bf.prototype.unmount = r0.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      jm(l.current, 2, null, l, null, null), Tf(), t[Ta] = null;
    }
  };
  function Bf(l) {
    this._internalRoot = l;
  }
  Bf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = B0();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < pu.length && t !== 0 && t < pu[u].priority; u++) ;
      pu.splice(u, 0, l), u === 0 && Km(l);
    }
  };
  var $m = Ol.version;
  if ($m !== "19.3.1")
    throw Error(
      r(
        527,
        $m,
        "19.3.1"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = rl(t), l = l !== null ? C(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var th = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gf.isDisabled && Gf.supportsFiber)
      try {
        ve = Gf.inject(
          th
        ), vt = Gf;
      } catch {
      }
  }
  return an.createRoot = function(l, t) {
    if (!gl(l)) throw Error(r(299));
    var u = !1, a = "", e = Qo, n = jo, f = xo;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Xm(
      l,
      1,
      !1,
      null,
      null,
      u,
      a,
      null,
      e,
      n,
      f,
      Wm
    ), l[Ta] = t.current, wi(l), new r0(t);
  }, an.hydrateRoot = function(l, t, u) {
    if (!gl(l)) throw Error(r(299));
    var a = !1, e = "", n = Qo, f = jo, c = xo, i = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (c = u.onRecoverableError), u.formState !== void 0 && (i = u.formState)), t = Xm(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      i,
      n,
      f,
      c,
      Wm
    ), t.context = Qm(null), u = t.current, a = rt(), a = Jf(a), e = Du(a), e.callback = null, Mu(u, e, a), u = a, t.current.lanes = u, ye(t, u), It(t), l[Ta] = t.current, wi(l), new Bf(t);
  }, an.version = "19.3.1", an;
}
var n1;
function yh() {
  if (n1) return T0.exports;
  n1 = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (Ol) {
        console.error(Ol);
      }
  }
  return N(), T0.exports = oh(), T0.exports;
}
var mh = yh(), en = O0();
const dh = () => {
  const N = en.useRef(null), Ol = en.useRef(null), ul = en.useRef(!1), r = en.useRef(0);
  return en.useEffect(() => {
    const gl = N.current, W = Ol.current, Z = W.getContext("2d"), Gl = window.devicePixelRatio || 1;
    let ol = 0, rl = 0, C = !1;
    const S = () => {
      Z.globalCompositeOperation = "source-over", Z.fillStyle = "#efe9db", Z.fillRect(0, 0, ol, rl), Z.strokeStyle = "rgba(0,0,0,0.07)", Z.lineWidth = 1;
      for (let Q = 0; Q <= ol; Q += 26)
        Z.beginPath(), Z.moveTo(Q, 0), Z.lineTo(Q, rl), Z.stroke();
      for (let Q = 0; Q <= rl; Q += 26)
        Z.beginPath(), Z.moveTo(0, Q), Z.lineTo(ol, Q), Z.stroke();
      Z.fillStyle = "rgba(29,19,12,0.55)", Z.font = "700 22px Caveat, ui-rounded, sans-serif", Z.textAlign = "center", Z.textBaseline = "middle", Z.fillText("scratch me!!!!", ol / 2, rl / 2), Z.globalCompositeOperation = "destination-out";
    }, H = () => {
      const Q = gl.clientWidth, Tl = gl.clientHeight;
      !Q || !Tl || Math.abs(Q - r.current) < 2 || (r.current = Q, ol = Q, rl = Tl, W.width = Q * Gl, W.height = Tl * Gl, W.style.width = Q + "px", W.style.height = Tl + "px", Z.setTransform(Gl, 0, 0, Gl, 0, 0), C = !1, S());
    }, Al = (Q) => {
      const Tl = W.getBoundingClientRect();
      return { x: Q.clientX - Tl.left, y: Q.clientY - Tl.top };
    }, Xl = (Q) => {
      if (!ul.current || C) return;
      const { x: Tl, y: wl } = Al(Q);
      Z.beginPath(), Z.arc(Tl, wl, 16, 0, Math.PI * 2), Z.fill();
    }, Ql = (Q) => {
      var Tl;
      ul.current = !0, (Tl = W.setPointerCapture) == null || Tl.call(W, Q.pointerId), Xl(Q);
    }, nl = () => {
      if (ul.current = !1, C) return;
      const Q = Z.getImageData(0, 0, W.width, W.height).data;
      let Tl = 0;
      for (let wl = 3; wl < Q.length; wl += 40) Q[wl] === 0 && Tl++;
      Tl / (Q.length / 40) > 0.45 && (C = !0, Z.clearRect(0, 0, ol, rl));
    };
    H(), W.addEventListener("pointerdown", Ql), W.addEventListener("pointermove", Xl), window.addEventListener("pointerup", nl);
    const $l = new ResizeObserver(H);
    return $l.observe(gl), () => {
      W.removeEventListener("pointerdown", Ql), W.removeEventListener("pointermove", Xl), window.removeEventListener("pointerup", nl), $l.disconnect();
    };
  }, []), /* @__PURE__ */ ga.jsxs("div", { className: "shrink-0 mx-auto md:mx-0", children: [
    /* @__PURE__ */ ga.jsxs("div", { ref: N, className: "relative w-[242px] h-[176px] sm:w-[286px] sm:h-[198px] rounded-lg overflow-hidden border border-black/10 shadow-sm", children: [
      /* @__PURE__ */ ga.jsx("div", { className: "absolute inset-0 flex items-center justify-center p-5 text-center bg-white", children: /* @__PURE__ */ ga.jsx("p", { className: "font-script text-xl md:text-2xl text-brand-dark leading-snug", children: "“I'm not a genius — these are just the things I've built with.”" }) }),
      /* @__PURE__ */ ga.jsx("canvas", { ref: Ol, className: "absolute inset-0 cursor-pointer touch-none" })
    ] }),
    /* @__PURE__ */ ga.jsx("p", { className: "font-sans text-[11px] text-brand-medium/50 text-center md:text-right mt-2 font-medium uppercase tracking-widest", children: "go on, scratch it" })
  ] });
}, f1 = document.getElementById("scratchcard-root");
f1 && mh.createRoot(f1).render(/* @__PURE__ */ ga.jsx(dh, {}));
