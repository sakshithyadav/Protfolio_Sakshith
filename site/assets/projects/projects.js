var Jc = { exports: {} }, Kl = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hg;
function KT() {
  if (Hg) return Kl;
  Hg = 1;
  var i = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function r(o, c, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      d = {};
      for (var y in c)
        y !== "key" && (d[y] = c[y]);
    } else d = c;
    return c = d.ref, {
      $$typeof: i,
      type: o,
      key: h,
      ref: c !== void 0 ? c : null,
      props: d
    };
  }
  return Kl.Fragment = l, Kl.jsx = r, Kl.jsxs = r, Kl;
}
var Lg;
function JT() {
  return Lg || (Lg = 1, Jc.exports = KT()), Jc.exports;
}
var I = JT();
typeof globalThis.process > "u" && (globalThis.process = { env: { NODE_ENV: "production" } });
var Pc = { exports: {} }, Jl = {}, Fc = { exports: {} }, kc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gg;
function PT() {
  return Gg || (Gg = 1, (function(i) {
    function l(H, at) {
      var K = H.length;
      H.push(at);
      t: for (; 0 < K; ) {
        var rt = K - 1 >>> 1, ht = H[rt];
        if (0 < c(ht, at))
          H[rt] = at, H[K] = ht, K = rt;
        else break t;
      }
    }
    function r(H) {
      return H.length === 0 ? null : H[0];
    }
    function o(H) {
      if (H.length === 0) return null;
      var at = H[0], K = H.pop();
      if (K !== at) {
        H[0] = K;
        t: for (var rt = 0, ht = H.length, It = ht >>> 1; rt < It; ) {
          var ke = 2 * (rt + 1) - 1, Ea = H[ke], A = ke + 1, B = H[A];
          if (0 > c(Ea, K))
            A < ht && 0 > c(B, Ea) ? (H[rt] = B, H[A] = K, rt = A) : (H[rt] = Ea, H[ke] = K, rt = ke);
          else if (A < ht && 0 > c(B, K))
            H[rt] = B, H[A] = K, rt = A;
          else break t;
        }
      }
      return at;
    }
    function c(H, at) {
      var K = H.sortIndex - at.sortIndex;
      return K !== 0 ? K : H.id - at.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      i.unstable_now = function() {
        return d.now();
      };
    } else {
      var h = Date, y = h.now();
      i.unstable_now = function() {
        return h.now() - y;
      };
    }
    var v = [], S = [], p = 1, g = null, b = 3, z = !1, N = !1, U = !1, w = !1, j = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function X(H) {
      for (var at = r(S); at !== null; ) {
        if (at.callback === null) o(S);
        else if (at.startTime <= H)
          o(S), at.sortIndex = at.expirationTime, l(v, at);
        else break;
        at = r(S);
      }
    }
    function et(H) {
      if (U = !1, X(H), !N)
        if (r(v) !== null)
          N = !0, ft || (ft = !0, Rt());
        else {
          var at = r(S);
          at !== null && zt(et, at.startTime - H);
        }
    }
    var ft = !1, Z = -1, q = 5, Ot = -1;
    function W() {
      return w ? !0 : !(i.unstable_now() - Ot < q);
    }
    function vt() {
      if (w = !1, ft) {
        var H = i.unstable_now();
        Ot = H;
        var at = !0;
        try {
          t: {
            N = !1, U && (U = !1, L(Z), Z = -1), z = !0;
            var K = b;
            try {
              e: {
                for (X(H), g = r(v); g !== null && !(g.expirationTime > H && W()); ) {
                  var rt = g.callback;
                  if (typeof rt == "function") {
                    g.callback = null, b = g.priorityLevel;
                    var ht = rt(
                      g.expirationTime <= H
                    );
                    if (H = i.unstable_now(), typeof ht == "function") {
                      g.callback = ht, X(H), at = !0;
                      break e;
                    }
                    g === r(v) && o(v), X(H);
                  } else o(v);
                  g = r(v);
                }
                if (g !== null) at = !0;
                else {
                  var It = r(S);
                  It !== null && zt(
                    et,
                    It.startTime - H
                  ), at = !1;
                }
              }
              break t;
            } finally {
              g = null, b = K, z = !1;
            }
            at = void 0;
          }
        } finally {
          at ? Rt() : ft = !1;
        }
      }
    }
    var Rt;
    if (typeof Y == "function")
      Rt = function() {
        Y(vt);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), Wt = de.port2;
      de.port1.onmessage = vt, Rt = function() {
        Wt.postMessage(null);
      };
    } else
      Rt = function() {
        j(vt, 0);
      };
    function zt(H, at) {
      Z = j(function() {
        H(i.unstable_now());
      }, at);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, i.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < H ? Math.floor(1e3 / H) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, i.unstable_next = function(H) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var at = 3;
          break;
        default:
          at = b;
      }
      var K = b;
      b = at;
      try {
        return H();
      } finally {
        b = K;
      }
    }, i.unstable_requestPaint = function() {
      w = !0;
    }, i.unstable_runWithPriority = function(H, at) {
      switch (H) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          H = 3;
      }
      var K = b;
      b = H;
      try {
        return at();
      } finally {
        b = K;
      }
    }, i.unstable_scheduleCallback = function(H, at, K) {
      var rt = i.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? rt + K : rt) : K = rt, H) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = K + ht, H = {
        id: p++,
        callback: at,
        priorityLevel: H,
        startTime: K,
        expirationTime: ht,
        sortIndex: -1
      }, K > rt ? (H.sortIndex = K, l(S, H), r(v) === null && H === r(S) && (U ? (L(Z), Z = -1) : U = !0, zt(et, K - rt))) : (H.sortIndex = ht, l(v, H), N || z || (N = !0, ft || (ft = !0, Rt()))), H;
    }, i.unstable_shouldYield = W, i.unstable_wrapCallback = function(H) {
      var at = b;
      return function() {
        var K = b;
        b = at;
        try {
          return H.apply(this, arguments);
        } finally {
          b = K;
        }
      };
    };
  })(kc)), kc;
}
var Yg;
function FT() {
  return Yg || (Yg = 1, Fc.exports = PT()), Fc.exports;
}
var Wc = { exports: {} }, lt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qg;
function kT() {
  if (qg) return lt;
  qg = 1;
  var i = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), h = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), z = Symbol.iterator;
  function N(A) {
    return A === null || typeof A != "object" ? null : (A = z && A[z] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var U = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, w = Object.assign, j = {};
  function L(A, B, $) {
    this.props = A, this.context = B, this.refs = j, this.updater = $ || U;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(A, B) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, B, "setState");
  }, L.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = L.prototype;
  function X(A, B, $) {
    this.props = A, this.context = B, this.refs = j, this.updater = $ || U;
  }
  var et = X.prototype = new Y();
  et.constructor = X, w(et, L.prototype), et.isPureReactComponent = !0;
  var ft = Array.isArray;
  function Z() {
  }
  var q = { H: null, A: null, T: null, S: null }, Ot = Object.prototype.hasOwnProperty;
  function W(A, B, $) {
    var tt = $.ref;
    return {
      $$typeof: i,
      type: A,
      key: B,
      ref: tt !== void 0 ? tt : null,
      props: $
    };
  }
  function vt(A, B) {
    return W(A.type, B, A.props);
  }
  function Rt(A) {
    return typeof A == "object" && A !== null && A.$$typeof === i;
  }
  function de(A) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function($) {
      return B[$];
    });
  }
  var Wt = /\/+/g;
  function zt(A, B) {
    return typeof A == "object" && A !== null && A.key != null ? de("" + A.key) : B.toString(36);
  }
  function H(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(Z, Z) : (A.status = "pending", A.then(
          function(B) {
            A.status === "pending" && (A.status = "fulfilled", A.value = B);
          },
          function(B) {
            A.status === "pending" && (A.status = "rejected", A.reason = B);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function at(A, B, $, tt, St) {
    var Tt = typeof A;
    (Tt === "undefined" || Tt === "boolean") && (A = null);
    var Et = !1;
    if (A === null) Et = !0;
    else
      switch (Tt) {
        case "bigint":
        case "string":
        case "number":
          Et = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case i:
            case l:
              Et = !0;
              break;
            case p:
              return Et = A._init, at(
                Et(A._payload),
                B,
                $,
                tt,
                St
              );
          }
      }
    if (Et)
      return St = St(A), Et = tt === "" ? "." + zt(A, 0) : tt, ft(St) ? ($ = "", Et != null && ($ = Et.replace(Wt, "$&/") + "/"), at(St, B, $, "", function(xn) {
        return xn;
      })) : St != null && (Rt(St) && (St = vt(
        St,
        $ + (St.key == null || A && A.key === St.key ? "" : ("" + St.key).replace(
          Wt,
          "$&/"
        ) + "/") + Et
      )), B.push(St)), 1;
    Et = 0;
    var F = tt === "" ? "." : tt + ":";
    if (ft(A))
      for (var it = 0; it < A.length; it++)
        tt = A[it], Tt = F + zt(tt, it), Et += at(
          tt,
          B,
          $,
          Tt,
          St
        );
    else if (it = N(A), typeof it == "function")
      for (A = it.call(A), it = 0; !(tt = A.next()).done; )
        tt = tt.value, Tt = F + zt(tt, it++), Et += at(
          tt,
          B,
          $,
          Tt,
          St
        );
    else if (Tt === "object") {
      if (typeof A.then == "function")
        return at(
          H(A),
          B,
          $,
          tt,
          St
        );
      throw B = String(A), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Et;
  }
  function K(A, B, $) {
    if (A == null) return A;
    var tt = [], St = 0;
    return at(A, tt, "", "", function(Tt) {
      return B.call($, Tt, St++);
    }), tt;
  }
  function rt(A) {
    if (A._status === -1) {
      var B = A._result, $ = B();
      $.then(
        function(tt) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = tt, $.status === void 0 && ($.status = "fulfilled", $.value = tt));
        },
        function(tt) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = tt, $.status === void 0 && ($.status = "rejected", $.reason = tt));
        }
      ), A._status === -1 && (A._status = 0, A._result = $);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function It(A) {
    var B = q.T, $ = {};
    $.types = B !== null ? B.types : null, q.T = $;
    try {
      var tt = A(), St = q.S;
      St !== null && St($, tt), typeof tt == "object" && tt !== null && typeof tt.then == "function" && tt.then(Z, ht);
    } catch (Tt) {
      ht(Tt);
    } finally {
      B !== null && $.types !== null && (B.types = $.types), q.T = B;
    }
  }
  function ke(A) {
    var B = q.T;
    if (B !== null) {
      var $ = B.types;
      $ === null ? B.types = [A] : $.indexOf(A) === -1 && $.push(A);
    } else It(ke.bind(null, A));
  }
  var Ea = {
    map: K,
    forEach: function(A, B, $) {
      K(
        A,
        function() {
          B.apply(this, arguments);
        },
        $
      );
    },
    count: function(A) {
      var B = 0;
      return K(A, function() {
        B++;
      }), B;
    },
    toArray: function(A) {
      return K(A, function(B) {
        return B;
      }) || [];
    },
    only: function(A) {
      if (!Rt(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return lt.Activity = g, lt.Children = Ea, lt.Component = L, lt.Fragment = r, lt.Profiler = c, lt.PureComponent = X, lt.StrictMode = o, lt.Suspense = v, lt.ViewTransition = b, lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, lt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return q.H.useMemoCache(A);
    }
  }, lt.addTransitionType = ke, lt.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, lt.cacheSignal = function() {
    return null;
  }, lt.cloneElement = function(A, B, $) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var tt = w({}, A.props), St = A.key;
    if (B != null)
      for (Tt in B.key !== void 0 && (St = "" + B.key), B)
        !Ot.call(B, Tt) || Tt === "key" || Tt === "__self" || Tt === "__source" || Tt === "ref" && B.ref === void 0 || (tt[Tt] = B[Tt]);
    var Tt = arguments.length - 2;
    if (Tt === 1) tt.children = $;
    else if (1 < Tt) {
      for (var Et = Array(Tt), F = 0; F < Tt; F++)
        Et[F] = arguments[F + 2];
      tt.children = Et;
    }
    return W(A.type, St, tt);
  }, lt.createContext = function(A) {
    return A = {
      $$typeof: h,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: d,
      _context: A
    }, A;
  }, lt.createElement = function(A, B, $) {
    var tt, St = {}, Tt = null;
    if (B != null)
      for (tt in B.key !== void 0 && (Tt = "" + B.key), B)
        Ot.call(B, tt) && tt !== "key" && tt !== "__self" && tt !== "__source" && (St[tt] = B[tt]);
    var Et = arguments.length - 2;
    if (Et === 1) St.children = $;
    else if (1 < Et) {
      for (var F = Array(Et), it = 0; it < Et; it++)
        F[it] = arguments[it + 2];
      St.children = F;
    }
    if (A && A.defaultProps)
      for (tt in Et = A.defaultProps, Et)
        St[tt] === void 0 && (St[tt] = Et[tt]);
    return W(A, Tt, St);
  }, lt.createRef = function() {
    return { current: null };
  }, lt.forwardRef = function(A) {
    return { $$typeof: y, render: A };
  }, lt.isValidElement = Rt, lt.lazy = function(A) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: A },
      _init: rt
    };
  }, lt.memo = function(A, B) {
    return {
      $$typeof: S,
      type: A,
      compare: B === void 0 ? null : B
    };
  }, lt.startTransition = It, lt.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, lt.use = function(A) {
    return q.H.use(A);
  }, lt.useActionState = function(A, B, $) {
    return q.H.useActionState(A, B, $);
  }, lt.useCallback = function(A, B) {
    return q.H.useCallback(A, B);
  }, lt.useContext = function(A) {
    return q.H.useContext(A);
  }, lt.useDebugValue = function() {
  }, lt.useDeferredValue = function(A, B) {
    return q.H.useDeferredValue(A, B);
  }, lt.useEffect = function(A, B) {
    return q.H.useEffect(A, B);
  }, lt.useEffectEvent = function(A) {
    return q.H.useEffectEvent(A);
  }, lt.useId = function() {
    return q.H.useId();
  }, lt.useImperativeHandle = function(A, B, $) {
    return q.H.useImperativeHandle(A, B, $);
  }, lt.useInsertionEffect = function(A, B) {
    return q.H.useInsertionEffect(A, B);
  }, lt.useLayoutEffect = function(A, B) {
    return q.H.useLayoutEffect(A, B);
  }, lt.useMemo = function(A, B) {
    return q.H.useMemo(A, B);
  }, lt.useOptimistic = function(A, B) {
    return q.H.useOptimistic(A, B);
  }, lt.useReducer = function(A, B, $) {
    return q.H.useReducer(A, B, $);
  }, lt.useRef = function(A) {
    return q.H.useRef(A);
  }, lt.useState = function(A) {
    return q.H.useState(A);
  }, lt.useSyncExternalStore = function(A, B, $) {
    return q.H.useSyncExternalStore(
      A,
      B,
      $
    );
  }, lt.useTransition = function() {
    return q.H.useTransition();
  }, lt.version = "19.3.1", lt;
}
var Xg;
function Yf() {
  return Xg || (Xg = 1, Wc.exports = kT()), Wc.exports;
}
var Ic = { exports: {} }, ce = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qg;
function WT() {
  if (Qg) return ce;
  Qg = 1;
  var i = Yf();
  function l(p) {
    var g = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        g += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + p + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(l(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, c = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), h = Symbol.for("react.optimistic_key");
  function y(p, g, b) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: z == null ? null : z === h ? h : "" + z,
      children: p,
      containerInfo: g,
      implementation: b
    };
  }
  var v = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function S(p, g) {
    if (p === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ce.browser = function(p) {
    return { $$typeof: d, _reason: p };
  }, ce.createPortal = function(p, g) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(l(299));
    return y(p, g, null, b);
  }, ce.flushSync = function(p) {
    var g = v.T, b = o.p;
    try {
      if (v.T = null, o.p = 2, p) return p();
    } finally {
      v.T = g, o.p = b, o.d.f();
    }
  }, ce.preconnect = function(p, g) {
    typeof p == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(p, g));
  }, ce.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, ce.preinit = function(p, g) {
    if (typeof p == "string" && g && typeof g.as == "string") {
      var b = g.as, z = S(b, g.crossOrigin), N = typeof g.integrity == "string" ? g.integrity : void 0, U = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      b === "style" ? o.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: z,
          integrity: N,
          fetchPriority: U
        }
      ) : b === "script" && o.d.X(p, {
        crossOrigin: z,
        integrity: N,
        fetchPriority: U,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ce.preinitModule = function(p, g) {
    if (typeof p == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var b = S(
            g.as,
            g.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: b,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && o.d.M(p);
  }, ce.preload = function(p, g) {
    if (typeof p == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var b = g.as, z = S(b, g.crossOrigin);
      o.d.L(p, b, {
        crossOrigin: z,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, ce.preloadModule = function(p, g) {
    if (typeof p == "string")
      if (g) {
        var b = S(g.as, g.crossOrigin);
        o.d.m(p, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else o.d.m(p);
  }, ce.requestFormReset = function(p) {
    o.d.r(p);
  }, ce.unstable_batchedUpdates = function(p, g) {
    return p(g);
  }, ce.useFormState = function(p, g, b) {
    return v.H.useFormState(p, g, b);
  }, ce.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, ce.version = "19.3.1", ce;
}
var Zg;
function IT() {
  if (Zg) return Ic.exports;
  Zg = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (l) {
        console.error(l);
      }
  }
  return i(), Ic.exports = WT(), Ic.exports;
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
var Kg;
function $T() {
  if (Kg) return Jl;
  Kg = 1;
  var i = FT(), l = Yf(), r = IT();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function d(t) {
    for (var e = t, n = e; n && !n.alternate; )
      e = n, (e.flags & 4098) !== 0 && (t = e.return), n = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (d(t) !== t)
      throw Error(o(188));
  }
  function S(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var u = n.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === n) return v(u), t;
          if (s === a) return v(u), e;
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) n = u, a = s;
      else {
        for (var f = !1, m = u.child; m; ) {
          if (m === n) {
            f = !0, n = u, a = s;
            break;
          }
          if (m === a) {
            f = !0, a = u, n = s;
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = s.child; m; ) {
            if (m === n) {
              f = !0, n = s, a = u;
              break;
            }
            if (m === a) {
              f = !0, a = s, n = u;
              break;
            }
            m = m.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? t : e;
  }
  function p(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = p(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function g(t, e, n, a, u, s) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, u, s) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        n,
        a,
        u,
        s
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function z(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function N(t) {
    var e = [null, null], n = b(t);
    return n === null || U(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function U(t, e, n, a) {
    for (; n !== null; ) {
      if (n === e) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && U(
        t,
        e,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function w(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var j = null, L = null;
  function Y(t, e, n) {
    return t === n ? !0 : t === e ? (j = t, !0) : !1;
  }
  function X(t, e, n) {
    return t === n ? (L = t, !1) : t === e ? (L !== null && (j = t), !0) : !1;
  }
  function et(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ft(t, e, n) {
    for (var a = 0, u = t; u; u = n(u)) a++;
    u = 0;
    for (var s = e; s; s = n(s)) u++;
    for (; 0 < a - u; ) t = n(t), a--;
    for (; 0 < u - a; ) e = n(e), u--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var Z = Object.assign, q = Symbol.for("react.element"), Ot = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), vt = Symbol.for("react.fragment"), Rt = Symbol.for("react.strict_mode"), de = Symbol.for("react.profiler"), Wt = Symbol.for("react.consumer"), zt = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), at = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), rt = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), It = Symbol.for("react.activity"), ke = Symbol.for("react.legacy_hidden"), Ea = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function tt(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = Symbol.for("react.client.reference");
  function Tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case vt:
        return "Fragment";
      case de:
        return "Profiler";
      case Rt:
        return "StrictMode";
      case at:
        return "Suspense";
      case K:
        return "SuspenseList";
      case It:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case W:
          return "Portal";
        case zt:
          return t.displayName || "Context";
        case Wt:
          return (t._context.displayName || "Context") + ".Consumer";
        case H:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case rt:
          return e = t.displayName || null, e !== null ? e : Tt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return Tt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Et = Array.isArray, F = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, it = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, fo = [], Ia = -1;
  function sn(t) {
    return { current: t };
  }
  function ae(t) {
    0 > Ia || (t.current = fo[Ia], fo[Ia] = null, Ia--);
  }
  function Ut(t, e) {
    Ia++, fo[Ia] = t.current, t.current = e;
  }
  var on = sn(null), Ii = sn(null), Yn = sn(null), ru = sn(null);
  function cu(t, e) {
    switch (Ut(Yn, e), Ut(Ii, t), Ut(on, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Jy(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Jy(e), t = Py(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    ae(on), Ut(on, t);
  }
  function $a() {
    ae(on), ae(Ii), ae(Yn);
  }
  function ho(t) {
    var e = t.memoizedState;
    e !== null && (Gi._currentValue = e.memoizedState, Ut(ru, t)), e = on.current;
    var n = Py(e, t.type);
    e !== n && (Ut(Ii, t), Ut(on, n));
  }
  function fu(t) {
    Ii.current === t && (ae(on), ae(Ii)), ru.current === t && (ae(ru), Gi._currentValue = xn);
  }
  var mo, mh;
  function qn(t) {
    if (mo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        mo = e && e[1] || "", mh = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + mo + t + mh;
  }
  var yo = !1;
  function go(t, e) {
    if (!t || yo) return "";
    yo = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var V = function() {
                throw Error();
              };
              if (Object.defineProperty(V.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(V, []);
                } catch (G) {
                  var x = G;
                }
                Reflect.construct(t, [], V);
              } else {
                try {
                  V.call();
                } catch (G) {
                  x = G;
                }
                V = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), V = !0, new t();
                } finally {
                  V && (O !== void 0 ? Object.defineProperty(t.prototype, "props", O) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                x = G;
              }
              (V = t()) && typeof V.catch == "function" && V.catch(function() {
              });
            }
          } catch (G) {
            if (G && x && typeof G.stack == "string")
              return [G.stack, x.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = a.DetermineComponentFrameRoot(), f = s[0], m = s[1];
      if (f && m) {
        var T = f.split(`
`), D = m.split(`
`);
        for (u = a = 0; a < T.length && !T[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < D.length && !D[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === T.length || u === D.length)
          for (a = T.length - 1, u = D.length - 1; 1 <= a && 0 <= u && T[a] !== D[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (T[a] !== D[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || T[a] !== D[u]) {
                  var R = `
` + T[a].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      yo = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? qn(n) : "";
  }
  function kv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return qn(t.type);
      case 16:
        return qn("Lazy");
      case 13:
        return t.child !== e && e !== null ? qn("Suspense Fallback") : qn("Suspense");
      case 19:
        return qn("SuspenseList");
      case 0:
      case 15:
        return go(t.type, !1);
      case 11:
        return go(t.type.render, !1);
      case 1:
        return go(t.type, !0);
      case 31:
        return qn("Activity");
      case 30:
        return qn("ViewTransition");
      default:
        return "";
    }
  }
  function yh(t) {
    try {
      var e = "", n = null;
      do
        e += kv(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var po = Object.prototype.hasOwnProperty, vo = i.unstable_scheduleCallback, So = i.unstable_cancelCallback, Wv = i.unstable_shouldYield, Iv = i.unstable_requestPaint, Oe = i.unstable_now, $v = i.unstable_getCurrentPriorityLevel, gh = i.unstable_ImmediatePriority, ph = i.unstable_UserBlockingPriority, hu = i.unstable_NormalPriority, t1 = i.unstable_LowPriority, vh = i.unstable_IdlePriority, e1 = i.log, n1 = i.unstable_setDisableYieldValue, $i = null, Re = null;
  function Xn(t) {
    if (typeof e1 == "function" && n1(t), Re && typeof Re.setStrictMode == "function")
      try {
        Re.setStrictMode($i, t);
      } catch {
      }
  }
  var ze = Math.clz32 ? Math.clz32 : l1, a1 = Math.log, i1 = Math.LN2;
  function l1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (a1(t) / i1 | 0) | 0;
  }
  var du = 256, mu = 262144, yu = 4194304;
  function Aa(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function gu(t, e, n) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, s = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var m = a & 134217727;
    return m !== 0 ? (a = m & ~s, a !== 0 ? u = Aa(a) : (f &= m, f !== 0 ? u = Aa(f) : n || (n = m & ~t, n !== 0 && (u = Aa(n))))) : (m = a & ~s, m !== 0 ? u = Aa(m) : f !== 0 ? u = Aa(f) : n || (n = a & ~t, n !== 0 && (u = Aa(n)))), u === 0 ? 0 : e !== 0 && e !== u && (e & s) === 0 && (s = u & -u, n = e & -e, s >= n || s === 32 && (n & 4194048) !== 0) ? e : u;
  }
  function tl(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Sh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - ze(n), u = 1 << a;
        e |= t[a], n &= ~u;
      }
    return e;
  }
  function u1(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function Th() {
    var t = yu;
    return yu <<= 1, (yu & 62914560) === 0 && (yu = 4194304), t;
  }
  function To(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function el(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function s1(t, e, n, a, u, s) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var m = t.entanglements, T = t.expirationTimes, D = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var R = 31 - ze(n), V = 1 << R;
      m[R] = 0, T[R] = -1;
      var x = D[R];
      if (x !== null)
        for (D[R] = null, R = 0; R < x.length; R++) {
          var O = x[R];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~V;
    }
    a !== 0 && bh(t, a, 0), s !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= s & ~(f & ~e));
  }
  function bh(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - ze(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function Eh(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - ze(n), u = 1 << a;
      u & e | t[a] & e && (t[a] |= e), n &= ~u;
    }
  }
  function Ah(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : bo(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function bo(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Eo(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xh() {
    var t = it.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ng(t.type));
  }
  function Mh(t, e) {
    var n = it.p;
    try {
      return it.p = t, e();
    } finally {
      it.p = n;
    }
  }
  var Mn = Math.random().toString(36).slice(2), ie = "__reactFiber$" + Mn, be = "__reactProps$" + Mn, ti = "__reactContainer$" + Mn, Dh = "__reactEvents$" + Mn, o1 = "__reactListeners$" + Mn, r1 = "__reactHandles$" + Mn, Ch = "__reactResources$" + Mn, nl = "__reactMarker$" + Mn, pu = "__reactLoad$" + Mn;
  function vu(t) {
    delete t[ie], delete t[be], delete t[o1], delete t[r1];
  }
  function xa(t) {
    var e;
    if (e = t[ie]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[ti] || n[ie]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = fg(t); t !== null; ) {
            if (n = t[ie]) return n;
            t = fg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function ei(t) {
    if (t = t[ie] || t[ti]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function al(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function ni(t) {
    var e = t[Ch];
    return e || (e = t[Ch] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function $t(t) {
    t[nl] = !0;
  }
  function Oh(t) {
    t[pu] = void 0;
  }
  var Rh = /* @__PURE__ */ new Set(), zh = {};
  function Ma(t, e) {
    ai(t, e), ai(t + "Capture", e);
  }
  function ai(t, e) {
    for (zh[t] = e, t = 0; t < e.length; t++)
      Rh.add(e[t]);
  }
  var c1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Nh = {}, _h = {};
  function f1(t) {
    return po.call(_h, t) ? !0 : po.call(Nh, t) ? !1 : c1.test(t) ? _h[t] = !0 : (Nh[t] = !0, !1);
  }
  var bt = !1;
  function Vh() {
    var t = bt;
    return bt = !1, t;
  }
  function Su(t, e, n) {
    if (f1(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, n);
      }
  }
  function Tu(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, n);
    }
  }
  function Dn(t, e, n, a) {
    if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, a);
    }
  }
  function Ne(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function wh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function h1(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, s = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(f) {
          n = "" + f, s.call(this, f);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ao(t) {
    if (!t._valueTracker) {
      var e = wh(t) ? "checked" : "value";
      t._valueTracker = h1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Uh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), a = "";
    return t && (a = wh(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== n ? (e.setValue(t), !0) : !1;
  }
  var d1 = /[\n"\\]/g;
  function Le(t) {
    return t.replace(
      d1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xo(t, e, n, a, u, s, f, m) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ne(e)) : t.value !== "" + Ne(e) && (t.value = "" + Ne(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Mo(t, Ne(t.value)) : Mo(t, Ne(e)) : n != null ? Mo(t, Ne(n)) : a != null && t.removeAttribute("value"), u == null && s != null && (t.defaultChecked = !!s), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Ne(m) : t.removeAttribute("name");
  }
  function Bh(t, e, n, a, u, s, f, m) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.type = s), e != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || e != null)) {
        Ao(t);
        return;
      }
      n = n != null ? "" + Ne(n) : "", e = e != null ? "" + Ne(e) : n, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = m ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Ao(t);
  }
  function Mo(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function ii(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < n.length; u++)
        e["$" + n[u]] = !0;
      for (n = 0; n < t.length; n++)
        u = e.hasOwnProperty("$" + t[n].value), t[n].selected !== u && (t[n].selected = u), u && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ne(n), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === n) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function jh(t, e, n) {
    if (e != null && (e = "" + Ne(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Ne(n) : "";
  }
  function Hh(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (Et(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), e = n;
    }
    n = Ne(e), t.defaultValue = n, a = t.textContent, a === n && a !== "" && a !== null && (t.value = a), Ao(t);
  }
  function li(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var m1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Lh(t, e, n) {
    var a = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, n) : typeof n != "number" || n === 0 || m1.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function Gh(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", bt = !0);
      for (var u in e)
        a = e[u], e.hasOwnProperty(u) && n[u] !== a && (Lh(t, u, a), bt = !0);
    } else
      for (var s in e)
        e.hasOwnProperty(s) && Lh(t, s, e[s]);
  }
  function Do(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var y1 = /* @__PURE__ */ new Map([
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
  ]), g1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bu(t) {
    return g1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function rn() {
  }
  var Co = null;
  function Oo(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ui = null, si = null;
  function Yh(t) {
    var e = ei(t);
    if (e && (t = e.stateNode)) {
      var n = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (xo(
            t,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), e = n.name, n.type === "radio" && e != null) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Le(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var a = n[e];
              if (a !== t && a.form === t.form) {
                var u = a[be] || null;
                if (!u) throw Error(o(90));
                xo(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              a = n[e], a.form === t.form && Uh(a);
          }
          break t;
        case "textarea":
          jh(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && ii(t, !!n.multiple, e, !1);
      }
    }
  }
  var Ro = !1;
  function qh(t, e, n) {
    if (Ro) return t(e, n);
    Ro = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Ro = !1, (ui !== null || si !== null) && (bs(), ui && (e = ui, t = si, si = ui = null, Yh(e), t)))
        for (e = 0; e < t.length; e++) Yh(t[e]);
    }
  }
  function il(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var a = n[be] || null;
    if (a === null) return null;
    n = a[e];
    t: switch (e) {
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
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function")
      throw Error(
        o(231, e, typeof n)
      );
    return n;
  }
  var Cn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zo = !1;
  if (Cn)
    try {
      var ll = {};
      Object.defineProperty(ll, "passive", {
        get: function() {
          zo = !0;
        }
      }), window.addEventListener("test", ll, ll), window.removeEventListener("test", ll, ll);
    } catch {
      zo = !1;
    }
  var Qn = null, No = null, Eu = null;
  function Xh() {
    if (Eu) return Eu;
    var t, e = No, n = e.length, a, u = "value" in Qn ? Qn.value : Qn.textContent, s = u.length;
    for (t = 0; t < n && e[t] === u[t]; t++) ;
    var f = n - t;
    for (a = 1; a <= f && e[n - a] === u[s - a]; a++) ;
    return Eu = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Au(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function xu() {
    return !0;
  }
  function Qh() {
    return !1;
  }
  function ye(t) {
    function e(n, a, u, s, f) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = s, this.target = f, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (n = t[m], this[m] = n ? n(s) : s[m]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? xu : Qh, this.isPropagationStopped = Qh, this;
    }
    return Z(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = xu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = xu);
      },
      persist: function() {
      },
      isPersistent: xu
    }), e;
  }
  var Zn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Mu = ye(Zn), ul = Z({}, Zn, { view: 0, detail: 0 }), p1 = ye(ul), _o, Vo, sl, Du = Z({}, ul, {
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
    getModifierState: Uo,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== sl && (sl && t.type === "mousemove" ? (_o = t.screenX - sl.screenX, Vo = t.screenY - sl.screenY) : Vo = _o = 0, sl = t), _o);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Vo;
    }
  }), Zh = ye(Du), v1 = Z({}, Du, { dataTransfer: 0 }), S1 = ye(v1), T1 = Z({}, ul, { relatedTarget: 0 }), wo = ye(T1), b1 = Z({}, Zn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), E1 = ye(b1), A1 = Z({}, Zn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), x1 = ye(A1), M1 = Z({}, Zn, { data: 0 }), Kh = ye(M1), D1 = {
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
  }, C1 = {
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
  }, O1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function R1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = O1[t]) ? !!e[t] : !1;
  }
  function Uo() {
    return R1;
  }
  var z1 = Z({}, ul, {
    key: function(t) {
      if (t.key) {
        var e = D1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Au(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? C1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Uo,
    charCode: function(t) {
      return t.type === "keypress" ? Au(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Au(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), N1 = ye(z1), _1 = Z({}, Du, {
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
  }), Jh = ye(_1), V1 = Z({}, Zn, { submitter: 0 }), w1 = ye(V1), U1 = Z({}, ul, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Uo
  }), B1 = ye(U1), j1 = Z({}, Zn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H1 = ye(j1), L1 = Z({}, Du, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), G1 = ye(L1), Y1 = Z({}, Zn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), q1 = ye(Y1), X1 = [9, 13, 27, 32], Bo = Cn && "CompositionEvent" in window, ol = null;
  Cn && "documentMode" in document && (ol = document.documentMode);
  var Q1 = Cn && "TextEvent" in window && !ol, Ph = Cn && (!Bo || ol && 8 < ol && 11 >= ol), Fh = " ", kh = !1;
  function Wh(t, e) {
    switch (t) {
      case "keyup":
        return X1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ih(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var oi = !1;
  function Z1(t, e) {
    switch (t) {
      case "compositionend":
        return Ih(e);
      case "keypress":
        return e.which !== 32 ? null : (kh = !0, Fh);
      case "textInput":
        return t = e.data, t === Fh && kh ? null : t;
      default:
        return null;
    }
  }
  function K1(t, e) {
    if (oi)
      return t === "compositionend" || !Bo && Wh(t, e) ? (t = Xh(), Eu = No = Qn = null, oi = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Ph && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var J1 = {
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
  function $h(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!J1[t.type] : e === "textarea";
  }
  function td(t, e, n, a) {
    ui ? si ? si.push(a) : si = [a] : ui = a, e = Cs(e, "onChange"), 0 < e.length && (n = new Mu(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var rl = null, cl = null;
  function P1(t) {
    Yy(t, 0);
  }
  function Cu(t) {
    var e = al(t);
    if (Uh(e)) return t;
  }
  function ed(t, e) {
    if (t === "change") return e;
  }
  var nd = !1;
  if (Cn) {
    var jo;
    if (Cn) {
      var Ho = "oninput" in document;
      if (!Ho) {
        var ad = document.createElement("div");
        ad.setAttribute("oninput", "return;"), Ho = typeof ad.oninput == "function";
      }
      jo = Ho;
    } else jo = !1;
    nd = jo && (!document.documentMode || 9 < document.documentMode);
  }
  function id() {
    rl && (rl.detachEvent("onpropertychange", ld), cl = rl = null);
  }
  function ld(t) {
    if (t.propertyName === "value" && Cu(cl)) {
      var e = [];
      td(
        e,
        cl,
        t,
        Oo(t)
      ), qh(P1, e);
    }
  }
  function F1(t, e, n) {
    t === "focusin" ? (id(), rl = e, cl = n, rl.attachEvent("onpropertychange", ld)) : t === "focusout" && id();
  }
  function k1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Cu(cl);
  }
  function W1(t, e) {
    if (t === "click") return Cu(e);
  }
  function I1(t, e) {
    if (t === "input" || t === "change")
      return Cu(e);
  }
  function $1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var _e = typeof Object.is == "function" ? Object.is : $1;
  function fl(t, e) {
    if (_e(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!po.call(e, u) || !_e(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function Lo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ud(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function sd(t, e) {
    var n = ud(t);
    t = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = t + n.textContent.length, t <= e && a >= e)
          return { node: n, offset: e - t };
        t = a;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = ud(n);
    }
  }
  function od(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? od(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function rd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Lo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Lo(t.document);
    }
    return e;
  }
  function Go(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var tS = Cn && "documentMode" in document && 11 >= document.documentMode, ri = null, Yo = null, hl = null, qo = !1;
  function cd(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    qo || ri == null || ri !== Lo(a) || (a = ri, "selectionStart" in a && Go(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), hl && fl(hl, a) || (hl = a, a = Cs(Yo, "onSelect"), 0 < a.length && (e = new Mu(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: a }), e.target = ri)));
  }
  function Da(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var ci = {
    animationend: Da("Animation", "AnimationEnd"),
    animationiteration: Da("Animation", "AnimationIteration"),
    animationstart: Da("Animation", "AnimationStart"),
    transitionrun: Da("Transition", "TransitionRun"),
    transitionstart: Da("Transition", "TransitionStart"),
    transitioncancel: Da("Transition", "TransitionCancel"),
    transitionend: Da("Transition", "TransitionEnd")
  }, Xo = {}, fd = {};
  Cn && (fd = document.createElement("div").style, "AnimationEvent" in window || (delete ci.animationend.animation, delete ci.animationiteration.animation, delete ci.animationstart.animation), "TransitionEvent" in window || delete ci.transitionend.transition);
  function Ca(t) {
    if (Xo[t]) return Xo[t];
    if (!ci[t]) return t;
    var e = ci[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in fd)
        return Xo[t] = e[n];
    return t;
  }
  var hd = Ca("animationend"), dd = Ca("animationiteration"), md = Ca("animationstart"), eS = Ca("transitionrun"), nS = Ca("transitionstart"), aS = Ca("transitioncancel"), yd = Ca("transitionend"), gd = /* @__PURE__ */ new Map(), Qo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qo.push("scrollEnd");
  function We(t, e) {
    gd.set(t, e), Ma(e, [t]);
  }
  var iS = 0;
  function On(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = en.identifierPrefix;
    var n = iS++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function pd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = zi;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = t[n[a]];
        if (u != null) {
          if (u === "none") return "none";
          e = e == null ? u : e + (" " + u);
        }
      }
    return e ?? t.default;
  }
  function Rn(t, e) {
    return t = pd(t), e = pd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ou = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ge = [], fi = 0, Zo = 0;
  function Ru() {
    for (var t = fi, e = Zo = fi = 0; e < t; ) {
      var n = Ge[e];
      Ge[e++] = null;
      var a = Ge[e];
      Ge[e++] = null;
      var u = Ge[e];
      Ge[e++] = null;
      var s = Ge[e];
      if (Ge[e++] = null, a !== null && u !== null) {
        var f = a.pending;
        f === null ? u.next = u : (u.next = f.next, f.next = u), a.pending = u;
      }
      s !== 0 && vd(n, u, s);
    }
  }
  function zu(t, e, n, a) {
    Ge[fi++] = t, Ge[fi++] = e, Ge[fi++] = n, Ge[fi++] = a, Zo |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Ko(t, e, n, a) {
    return zu(t, e, n, a), Nu(t);
  }
  function Oa(t, e) {
    return zu(t, null, null, e), Nu(t);
  }
  function vd(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, s = t.return; s !== null; )
      s.childLanes |= n, a = s.alternate, a !== null && (a.childLanes |= n), s.tag === 22 && (t = s.stateNode, t === null || t._visibility & 1 || (u = !0)), t = s, s = s.return;
    return t.tag === 3 ? (s = t.stateNode, u && e !== null && (u = 31 - ze(n), t = s.hiddenUpdates, a = t[u], a === null ? t[u] = [e] : a.push(e), e.lane = n | 536870912), s) : null;
  }
  function Nu(t) {
    if (50 < wl)
      throw wl = 0, Ts = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var hi = {};
  function lS(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ee(t, e, n, a) {
    return new lS(t, e, n, a);
  }
  function Jo(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function zn(t, e) {
    var n = t.alternate;
    return n === null ? (n = Ee(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Sd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function _u(t, e, n, a, u, s) {
    var f = 0;
    if (a = t, typeof a == "function") Jo(a) && (f = 1);
    else if (typeof a == "string")
      f = VT(
        t,
        n,
        on.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case It:
          return t = Ee(31, n, e, u), t.elementType = It, t.lanes = s, t;
        case vt:
          return Ra(n.children, u, s, e);
        case Rt:
          f = 8, u |= 24;
          break;
        case de:
          return t = Ee(12, n, e, u | 2), t.elementType = de, t.lanes = s, t;
        case at:
          return t = Ee(13, n, e, u), t.elementType = at, t.lanes = s, t;
        case K:
          return t = Ee(19, n, e, u), t.elementType = K, t.lanes = s, t;
        case ke:
        case A:
          return t = u | 32, t = Ee(30, n, e, t), t.elementType = A, t.lanes = s, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case zt:
                f = 10;
                break t;
              case Wt:
                f = 9;
                break t;
              case H:
                f = 11;
                break t;
              case rt:
                f = 14;
                break t;
              case ht:
                f = 16, a = null;
                break t;
            }
          f = 29, n = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = Ee(f, n, e, u), e.elementType = t, e.type = a, e.lanes = s, e;
  }
  function Ra(t, e, n, a) {
    return t = Ee(7, t, a, e), t.lanes = n, t;
  }
  function Po(t, e, n) {
    return t = Ee(6, t, null, e), t.lanes = n, t;
  }
  function Td(t) {
    var e = Ee(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Fo(t, e, n) {
    return e = Ee(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = n, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var bd = /* @__PURE__ */ new WeakMap();
  function Ye(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = bd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: yh(e)
      }, bd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: yh(e)
    };
  }
  var di = [], mi = 0, Vu = null, dl = 0, qe = [], Xe = 0, Kn = null, cn = 1, fn = "";
  function Nn(t, e) {
    di[mi++] = dl, di[mi++] = Vu, Vu = t, dl = e;
  }
  function Ed(t, e, n) {
    qe[Xe++] = cn, qe[Xe++] = fn, qe[Xe++] = Kn, Kn = t;
    var a = cn;
    t = fn;
    var u = 32 - ze(a) - 1;
    a &= ~(1 << u), n += 1;
    var s = 32 - ze(e) + u;
    if (30 < s) {
      var f = u - u % 5;
      s = (a & (1 << f) - 1).toString(32), a >>= f, u -= f, cn = 1 << 32 - ze(e) + u | n << u | a, fn = s + t;
    } else
      cn = 1 << s | n << u | a, fn = t;
  }
  function wu(t) {
    t.return !== null && (Nn(t, 1), Ed(t, 1, 0));
  }
  function ko(t) {
    for (; t === Vu; )
      Vu = di[--mi], di[mi] = null, dl = di[--mi], di[mi] = null;
    for (; t === Kn; )
      Kn = qe[--Xe], qe[Xe] = null, fn = qe[--Xe], qe[Xe] = null, cn = qe[--Xe], qe[Xe] = null;
  }
  function Ad(t, e) {
    qe[Xe++] = cn, qe[Xe++] = fn, qe[Xe++] = Kn, cn = e.id, fn = e.overflow, Kn = t;
  }
  var te = null, Bt = null, ct = !1, Jn = null, Qe = !1, Wo = Error(o(519));
  function Pn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ml(Ye(e, t)), Wo;
  }
  function xd(t) {
    var e = t.stateNode, n = t.type, a = t.memoizedProps;
    switch (e[ie] = t, e[be] = a, n) {
      case "dialog":
        mt("cancel", e), mt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        mt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Bl.length; n++)
          mt(Bl[n], e);
        break;
      case "source":
        mt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        mt("error", e), mt("load", e);
        break;
      case "details":
        mt("toggle", e);
        break;
      case "input":
        mt("invalid", e), Bh(
          e,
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
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), Hh(e, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || Zy(e.textContent, n) ? (a.popover != null && (mt("beforetoggle", e), mt("toggle", e)), a.onScroll != null && mt("scroll", e), a.onScrollEnd != null && mt("scrollend", e), a.onClick != null && (e.onclick = rn), e = !0) : e = !1, e || Pn(t, !0);
  }
  function Uu(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Qe = !1;
          return;
        case 27:
        case 3:
          Qe = !0;
          return;
        default:
          te = te.return;
      }
  }
  function yi(t) {
    if (t !== te) return !1;
    if (!ct) return Uu(t), ct = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Cc(t.type, t.memoizedProps)), n = !n), n && Bt && Pn(t), Uu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = cg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = cg(t);
    } else
      e === 27 ? (e = Bt, ca(t.type) ? (t = Bc, Bc = null, Bt = t) : Bt = e) : Bt = te ? Ke(t.stateNode.nextSibling) : null;
    return !0;
  }
  function za() {
    Bt = te = null, ct = !1;
  }
  function Io() {
    var t = Jn;
    return t !== null && (Me === null ? Me = t : Me.push.apply(
      Me,
      t
    ), Jn = null), t;
  }
  function ml(t) {
    Jn === null ? Jn = [t] : Jn.push(t);
  }
  var $o = sn(null), Na = null, _n = null;
  function Fn(t, e, n) {
    Ut($o, e._currentValue), e._currentValue = n;
  }
  function Vn(t) {
    t._currentValue = $o.current, ae($o);
  }
  function Bu(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function tr(t, e, n, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var f = u.child;
        s = s.firstContext;
        t: for (; s !== null; ) {
          var m = s;
          s = u;
          for (var T = 0; T < e.length; T++)
            if (m.context === e[T]) {
              s.lanes |= n, m = s.alternate, m !== null && (m.lanes |= n), Bu(
                s.return,
                n,
                t
              ), a || (f = null);
              break t;
            }
          s = m.next;
        }
      } else if (u.tag === 18) {
        if (f = u.return, f === null) throw Error(o(341));
        f.lanes |= n, s = f.alternate, s !== null && (s.lanes |= n), Bu(f, n, t), f = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), Bu(
          u.return,
          n,
          t
        ), f = u.child, f = f !== null ? f.sibling : null) : f = u.child;
      if (f !== null) f.return = u;
      else
        for (f = u; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (u = f.sibling, u !== null) {
            u.return = f.return, f = u;
            break;
          }
          f = f.return;
        }
      u = f;
    }
  }
  function _a(t, e, n, a) {
    t = null;
    for (var u = e, s = !1; u !== null; ) {
      if (!s) {
        if ((u.flags & 524288) !== 0) s = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var f = u.alternate;
        if (f === null) throw Error(o(387));
        if (f = f.memoizedProps, f !== null) {
          var m = u.type;
          _e(u.pendingProps.value, f.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (u === ru.current) {
        if (f = u.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(Gi) : t = [Gi]);
      }
      u = u.return;
    }
    return t !== null && tr(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function ju(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!_e(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Va(t) {
    Na = t, _n = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function le(t) {
    return Md(Na, t);
  }
  function Hu(t, e) {
    return Na === null && Va(t), Md(t, e);
  }
  function Md(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, _n === null) {
      if (t === null) throw Error(o(308));
      _n = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else _n = _n.next = e;
    return n;
  }
  var uS = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(n) {
        return n();
      });
    };
  }, sS = i.unstable_scheduleCallback, oS = i.unstable_NormalPriority, Qt = {
    $$typeof: zt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function er() {
    return {
      controller: new uS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function yl(t) {
    t.refCount--, t.refCount === 0 && sS(oS, function() {
      t.controller.abort();
    });
  }
  function Dd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var gl = null;
  function rS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var pl = null, nr = 0, wa = 0, gi = null;
  function cS(t, e) {
    if (pl === null) {
      var n = pl = [];
      nr = 0, wa = vc(), gi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return nr++, e.then(Cd, Cd), e;
  }
  function Cd() {
    if (--nr === 0 && (gl = null, pl !== null)) {
      gi !== null && (gi.status = "fulfilled");
      var t = pl;
      pl = null, wa = 0, gi = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function fS(t, e) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var u = 0; u < n.length; u++) (0, n[u])(e);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var Od = F.S;
  F.S = function(t, e) {
    if (Ty = Oe(), typeof e == "object" && e !== null && typeof e.then == "function" && cS(t, e), gl !== null)
      for (var n = wi; n !== null; )
        Dd(n, gl), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = wi; a !== null; )
        Dd(a, n), a = a.next;
      if (wa !== 0) {
        a = gl, a === null && (a = gl = []);
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    Od !== null && Od(t, e);
  };
  var Ua = sn(null);
  function ar() {
    var t = Ua.current;
    return t !== null ? t : _t.pooledCache;
  }
  function Lu(t, e) {
    e === null ? Ut(Ua, Ua.current) : Ut(Ua, e.pool);
  }
  function Rd() {
    var t = ar();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var pi = Error(o(460)), ir = Error(o(474)), Gu = Error(o(542)), Yu = { then: function() {
  } };
  function zd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Nd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(rn, rn), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Vd(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(rn, rn);
        else {
          if (t = _t, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var u = e;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var u = e;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Vd(t), t;
        }
        throw ja = e, pi;
    }
  }
  function Ba(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ja = n, pi) : n;
    }
  }
  var ja = null;
  function _d() {
    if (ja === null) throw Error(o(459));
    var t = ja;
    return ja = null, t;
  }
  function Vd(t) {
    if (t === pi || t === Gu)
      throw Error(o(483));
  }
  var vi = null, vl = 0;
  function qu(t) {
    var e = vl;
    return vl += 1, vi === null && (vi = []), Nd(vi, t, e);
  }
  function kn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Xu(t, e) {
    throw e.$$typeof === q ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function wd(t) {
    function e(M, E) {
      if (t) {
        var C = M.deletions;
        C === null ? (M.deletions = [E], M.flags |= 16) : C.push(E);
      }
    }
    function n(M, E) {
      if (!t) return null;
      for (; E !== null; )
        e(M, E), E = E.sibling;
      return null;
    }
    function a(M) {
      for (var E = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? E.set(M.index, M) : E.set(M.key, M), M = M.sibling;
      return E;
    }
    function u(M, E) {
      return M = zn(M, E), M.index = 0, M.sibling = null, M;
    }
    function s(M, E, C) {
      return M.index = C, t ? (C = M.alternate, C !== null ? (C = C.index, C < E ? (M.flags |= 2, E) : C) : (M.flags |= 134217730, E)) : (M.flags |= 1048576, E);
    }
    function f(M) {
      return t && M.alternate === null && (M.flags |= 134217730), M;
    }
    function m(M, E, C, _) {
      return E === null || E.tag !== 6 ? (E = Po(C, M.mode, _), E.return = M, E) : (E = u(E, C), E.return = M, E);
    }
    function T(M, E, C, _) {
      var Q = C.type;
      return Q === vt ? (M = R(
        M,
        E,
        C.props.children,
        _,
        C.key
      ), kn(M, C), M) : E !== null && (E.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ht && Ba(Q) === E.type) ? (E = u(E, C.props), kn(E, C), E.return = M, E) : (E = _u(
        C.type,
        C.key,
        C.props,
        null,
        M.mode,
        _
      ), kn(E, C), E.return = M, E);
    }
    function D(M, E, C, _) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== C.containerInfo || E.stateNode.implementation !== C.implementation ? (E = Fo(C, M.mode, _), E.return = M, E) : (E = u(E, C.children || []), E.return = M, E);
    }
    function R(M, E, C, _, Q) {
      return E === null || E.tag !== 7 ? (E = Ra(
        C,
        M.mode,
        _,
        Q
      ), E.return = M, E) : (E = u(E, C), E.return = M, E);
    }
    function V(M, E, C) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = Po(
          "" + E,
          M.mode,
          C
        ), E.return = M, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ot:
            return C = _u(
              E.type,
              E.key,
              E.props,
              null,
              M.mode,
              C
            ), kn(C, E), C.return = M, C;
          case W:
            return E = Fo(
              E,
              M.mode,
              C
            ), E.return = M, E;
          case ht:
            return E = Ba(E), V(M, E, C);
        }
        if (Et(E) || tt(E))
          return E = Ra(
            E,
            M.mode,
            C,
            null
          ), E.return = M, E;
        if (typeof E.then == "function")
          return V(M, qu(E), C);
        if (E.$$typeof === zt)
          return V(
            M,
            Hu(M, E),
            C
          );
        Xu(M, E);
      }
      return null;
    }
    function x(M, E, C, _) {
      var Q = E !== null ? E.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return Q !== null ? null : m(M, E, "" + C, _);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ot:
            return C.key === Q ? T(M, E, C, _) : null;
          case W:
            return C.key === Q ? D(M, E, C, _) : null;
          case ht:
            return C = Ba(C), x(M, E, C, _);
        }
        if (Et(C) || tt(C))
          return Q !== null ? null : R(M, E, C, _, null);
        if (typeof C.then == "function")
          return x(
            M,
            E,
            qu(C),
            _
          );
        if (C.$$typeof === zt)
          return x(
            M,
            E,
            Hu(M, C),
            _
          );
        Xu(M, C);
      }
      return null;
    }
    function O(M, E, C, _, Q) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return M = M.get(C) || null, m(E, M, "" + _, Q);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ot:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, T(E, M, _, Q);
          case W:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, D(E, M, _, Q);
          case ht:
            return _ = Ba(_), O(
              M,
              E,
              C,
              _,
              Q
            );
        }
        if (Et(_) || tt(_))
          return M = M.get(C) || null, R(E, M, _, Q, null);
        if (typeof _.then == "function")
          return O(
            M,
            E,
            C,
            qu(_),
            Q
          );
        if (_.$$typeof === zt)
          return O(
            M,
            E,
            C,
            Hu(E, _),
            Q
          );
        Xu(E, _);
      }
      return null;
    }
    function G(M, E, C, _) {
      for (var Q = null, gt = null, k = E, nt = E = 0, Jt = null; k !== null && nt < C.length; nt++) {
        k.index > nt ? (Jt = k, k = null) : Jt = k.sibling;
        var pt = x(
          M,
          k,
          C[nt],
          _
        );
        if (pt === null) {
          k === null && (k = Jt);
          break;
        }
        t && k && pt.alternate === null && e(M, k), E = s(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt, k = Jt;
      }
      if (nt === C.length)
        return n(M, k), ct && Nn(M, nt), Q;
      if (k === null) {
        for (; nt < C.length; nt++)
          k = V(M, C[nt], _), k !== null && (E = s(
            k,
            E,
            nt
          ), gt === null ? Q = k : gt.sibling = k, gt = k);
        return ct && Nn(M, nt), Q;
      }
      for (k = a(k); nt < C.length; nt++)
        Jt = O(
          k,
          M,
          nt,
          C[nt],
          _
        ), Jt !== null && (t && (pt = Jt.alternate, pt !== null && k.delete(pt.key === null ? nt : pt.key)), E = s(
          Jt,
          E,
          nt
        ), gt === null ? Q = Jt : gt.sibling = Jt, gt = Jt);
      return t && k.forEach(function(ya) {
        return e(M, ya);
      }), ct && Nn(M, nt), Q;
    }
    function J(M, E, C, _) {
      if (C == null) throw Error(o(151));
      for (var Q = null, gt = null, k = E, nt = E = 0, Jt = null, pt = C.next(); k !== null && !pt.done; nt++, pt = C.next()) {
        k.index > nt ? (Jt = k, k = null) : Jt = k.sibling;
        var ya = x(M, k, pt.value, _);
        if (ya === null) {
          k === null && (k = Jt);
          break;
        }
        t && k && ya.alternate === null && e(M, k), E = s(ya, E, nt), gt === null ? Q = ya : gt.sibling = ya, gt = ya, k = Jt;
      }
      if (pt.done)
        return n(M, k), ct && Nn(M, nt), Q;
      if (k === null) {
        for (; !pt.done; nt++, pt = C.next())
          pt = V(M, pt.value, _), pt !== null && (E = s(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt);
        return ct && Nn(M, nt), Q;
      }
      for (k = a(k); !pt.done; nt++, pt = C.next())
        pt = O(k, M, nt, pt.value, _), pt !== null && (t && (Jt = pt.alternate, Jt !== null && k.delete(
          Jt.key === null ? nt : Jt.key
        )), E = s(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt);
      return t && k.forEach(function(ZT) {
        return e(M, ZT);
      }), ct && Nn(M, nt), Q;
    }
    function ot(M, E, C, _) {
      if (typeof C == "object" && C !== null && C.type === vt && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Ot:
            t: {
              for (var Q = C.key; E !== null; ) {
                if (E.key === Q) {
                  if (Q = C.type, Q === vt) {
                    if (E.tag === 7) {
                      n(
                        M,
                        E.sibling
                      ), _ = u(
                        E,
                        C.props.children
                      ), kn(_, C), _.return = M, M = _;
                      break t;
                    }
                  } else if (E.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ht && Ba(Q) === E.type) {
                    n(
                      M,
                      E.sibling
                    ), _ = u(E, C.props), kn(_, C), _.return = M, M = _;
                    break t;
                  }
                  n(M, E);
                  break;
                } else e(M, E);
                E = E.sibling;
              }
              C.type === vt ? (_ = Ra(
                C.props.children,
                M.mode,
                _,
                C.key
              ), kn(_, C), _.return = M, M = _) : (_ = _u(
                C.type,
                C.key,
                C.props,
                null,
                M.mode,
                _
              ), kn(_, C), _.return = M, M = _);
            }
            return f(M);
          case W:
            t: {
              for (Q = C.key; E !== null; ) {
                if (E.key === Q)
                  if (E.tag === 4 && E.stateNode.containerInfo === C.containerInfo && E.stateNode.implementation === C.implementation) {
                    n(
                      M,
                      E.sibling
                    ), _ = u(E, C.children || []), _.return = M, M = _;
                    break t;
                  } else {
                    n(M, E);
                    break;
                  }
                else e(M, E);
                E = E.sibling;
              }
              _ = Fo(C, M.mode, _), _.return = M, M = _;
            }
            return f(M);
          case ht:
            return C = Ba(C), ot(
              M,
              E,
              C,
              _
            );
        }
        if (Et(C))
          return G(
            M,
            E,
            C,
            _
          );
        if (tt(C)) {
          if (Q = tt(C), typeof Q != "function") throw Error(o(150));
          return C = Q.call(C), J(
            M,
            E,
            C,
            _
          );
        }
        if (typeof C.then == "function")
          return ot(
            M,
            E,
            qu(C),
            _
          );
        if (C.$$typeof === zt)
          return ot(
            M,
            E,
            Hu(M, C),
            _
          );
        Xu(M, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, E !== null && E.tag === 6 ? (n(M, E.sibling), _ = u(E, C), _.return = M, M = _) : (n(M, E), _ = Po(C, M.mode, _), _.return = M, M = _), f(M)) : n(M, E);
    }
    return function(M, E, C, _) {
      try {
        vl = 0;
        var Q = ot(
          M,
          E,
          C,
          _
        );
        return vi = null, Q;
      } catch (k) {
        if (k === pi || k === Gu) throw k;
        var gt = Ee(29, k, null, M.mode);
        return gt.lanes = _, gt.return = M, gt;
      } finally {
      }
    };
  }
  var Ha = wd(!0), Ud = wd(!1), Wn = !1;
  function lr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ur(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function In(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function $n(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (At & 2) !== 0) {
      var u = a.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), a.pending = e, e = Nu(t), vd(t, null, n), e;
    }
    return zu(t, a, e, n), Nu(t);
  }
  function Sl(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, Eh(t, n);
    }
  }
  function sr(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? u = s = f : s = s.next = f, n = n.next;
        } while (n !== null);
        s === null ? u = s = e : s = s.next = e;
      } else u = s = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var or = !1;
  function Tl() {
    if (or) {
      var t = gi;
      if (t !== null) throw t;
    }
  }
  function bl(t, e, n, a) {
    or = !1;
    var u = t.updateQueue;
    Wn = !1;
    var s = u.firstBaseUpdate, f = u.lastBaseUpdate, m = u.shared.pending;
    if (m !== null) {
      u.shared.pending = null;
      var T = m, D = T.next;
      T.next = null, f === null ? s = D : f.next = D, f = T;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== f && (m === null ? R.firstBaseUpdate = D : m.next = D, R.lastBaseUpdate = T));
    }
    if (s !== null) {
      var V = u.baseState;
      f = 0, R = D = T = null, m = s;
      do {
        var x = m.lane & -536870913, O = x !== m.lane;
        if (O ? (yt & x) === x : (a & x) === x) {
          x !== 0 && x === wa && (or = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var G = t, J = m;
            x = e;
            var ot = n;
            switch (J.tag) {
              case 1:
                if (G = J.payload, typeof G == "function") {
                  V = G.call(ot, V, x);
                  break t;
                }
                V = G;
                break t;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = J.payload, x = typeof G == "function" ? G.call(ot, V, x) : G, x == null) break t;
                V = Z({}, V, x);
                break t;
              case 2:
                Wn = !0;
            }
          }
          x = m.callback, x !== null && (t.flags |= 64, O && (t.flags |= 8192), O = u.callbacks, O === null ? u.callbacks = [x] : O.push(x));
        } else
          O = {
            lane: x,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (D = R = O, T = V) : R = R.next = O, f |= x;
        if (m = m.next, m === null) {
          if (m = u.shared.pending, m === null)
            break;
          O = m, m = O.next, O.next = null, u.lastBaseUpdate = O, u.shared.pending = null;
        }
      } while (!0);
      R === null && (T = V), u.baseState = T, u.firstBaseUpdate = D, u.lastBaseUpdate = R, s === null && (u.shared.lanes = 0), ua |= f, t.lanes = f, t.memoizedState = V;
    }
  }
  function Bd(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function jd(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Bd(n[t], e);
  }
  var ta = sn(null), Qu = sn(0);
  function Hd(t, e) {
    t = Hn, Ut(Qu, t), Ut(ta, e), Hn = t | e.baseLanes;
  }
  function rr() {
    Ut(Qu, Hn), Ut(ta, ta.current);
  }
  function cr() {
    Hn = Qu.current, ae(ta), ae(Qu);
  }
  var ue = sn(null), me = null;
  function ea(t) {
    var e = t.alternate;
    Ut(se, se.current & 1), Ut(ue, t), me === null && (e === null || ta.current !== null || e.memoizedState !== null) && (me = t);
  }
  function fr(t) {
    Ut(se, se.current), Ut(ue, t), me === null && (me = t);
  }
  function Ld(t) {
    t.tag === 22 ? (Ut(se, se.current), Ut(ue, t), me === null && (me = t)) : na();
  }
  function na() {
    Ut(se, se.current), Ut(ue, ue.current);
  }
  function Ve(t) {
    ae(ue), me === t && (me = null), ae(se);
  }
  var se = sn(0);
  function El(t, e) {
    Ut(ue, ue.current), Ut(se, e);
  }
  function hr(t) {
    ae(se), ae(ue), me === t && (me = null);
  }
  function Zu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || wc(n) || Uc(n)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var wn = 0, st = null, Nt = null, Zt = null, Ku = !1, Si = !1, La = !1, Ju = 0, Al = 0, Ti = null, hS = 0;
  function Yt() {
    throw Error(o(321));
  }
  function dr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!_e(t[n], e[n])) return !1;
    return !0;
  }
  function mr(t, e, n, a, u, s) {
    return wn = s, st = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, F.H = t === null || t.memoizedState === null ? Em : Am, La = !1, s = n(a, u), La = !1, Si && (s = Yd(
      e,
      n,
      a,
      u
    )), Gd(t), s;
  }
  function Gd(t) {
    F.H = ts;
    var e = Nt !== null && Nt.next !== null;
    if (wn = 0, Zt = Nt = st = null, Ku = !1, Al = 0, Ti = null, e) throw Error(o(300));
    t === null || Kt || (t = t.dependencies, t !== null && ju(t) && (Kt = !0));
  }
  function Yd(t, e, n, a) {
    st = t;
    var u = 0;
    do {
      if (Si && (Ti = null), Al = 0, Si = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Zt = Nt = null, t.updateQueue != null) {
        var s = t.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      F.H = TS, s = e(n, a);
    } while (Si);
    return s;
  }
  function dS() {
    var t = F.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? xl(e) : e, t = t.useState()[0], (Nt !== null ? Nt.memoizedState : null) !== t && (st.flags |= 1024), e;
  }
  function yr() {
    var t = Ju !== 0;
    return Ju = 0, t;
  }
  function gr(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function pr(t) {
    if (Ku) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Ku = !1;
    }
    wn = 0, Zt = Nt = st = null, Si = !1, Al = Ju = 0, Ti = null;
  }
  function ge() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Zt === null ? st.memoizedState = Zt = t : Zt = Zt.next = t, Zt;
  }
  function Xt() {
    if (Nt === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Nt.next;
    var e = Zt === null ? st.memoizedState : Zt.next;
    if (e !== null)
      Zt = e, Nt = t;
    else {
      if (t === null)
        throw st.alternate === null ? Error(o(467)) : Error(o(310));
      Nt = t, t = {
        memoizedState: Nt.memoizedState,
        baseState: Nt.baseState,
        baseQueue: Nt.baseQueue,
        queue: Nt.queue,
        next: null
      }, Zt === null ? st.memoizedState = Zt = t : Zt = Zt.next = t;
    }
    return Zt;
  }
  function Pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xl(t) {
    var e = Al;
    return Al += 1, Ti === null && (Ti = []), t = Nd(Ti, t, e), e = st, (Zt === null ? e.memoizedState : Zt.next) === null && (e = e.alternate, F.H = e === null || e.memoizedState === null ? Em : Am), t;
  }
  function Fu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return xl(t);
      if (t.$$typeof === B) return;
      if (t.$$typeof === zt) return le(t);
    }
    throw Error(o(438, String(t)));
  }
  function vr(t) {
    var e = null, n = st.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = st.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Pu(), st.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = Ea;
    return e.index++, n;
  }
  function Un(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ku(t) {
    var e = Xt();
    return Sr(e, Nt, t);
  }
  function Sr(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var u = t.baseQueue, s = a.pending;
    if (s !== null) {
      if (u !== null) {
        var f = u.next;
        u.next = s.next, s.next = f;
      }
      e.baseQueue = u = s, a.pending = null;
    }
    if (s = t.baseState, u === null) t.memoizedState = s;
    else {
      e = u.next;
      var m = f = null, T = null, D = e, R = !1;
      do {
        var V = D.lane & -536870913;
        if (V !== D.lane ? (yt & V) === V : (wn & V) === V) {
          var x = D.revertLane;
          if (x === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), V === wa && (R = !0);
          else if ((wn & x) === x) {
            D = D.next, x === wa && (R = !0);
            continue;
          } else
            V = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, T === null ? (m = T = V, f = s) : T = T.next = V, st.lanes |= x, ua |= x;
          V = D.action, La && n(s, V), s = D.hasEagerState ? D.eagerState : n(s, V);
        } else
          x = {
            lane: V,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, T === null ? (m = T = x, f = s) : T = T.next = x, st.lanes |= V, ua |= V;
        D = D.next;
      } while (D !== null && D !== e);
      if (T === null ? f = s : T.next = m, !_e(s, t.memoizedState) && (Kt = !0, R && (n = gi, n !== null)))
        throw n;
      t.memoizedState = s, t.baseState = f, t.baseQueue = T, a.lastRenderedState = s;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Tr(t) {
    var e = Xt(), n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, u = n.pending, s = e.memoizedState;
    if (u !== null) {
      n.pending = null;
      var f = u = u.next;
      do
        s = t(s, f.action), f = f.next;
      while (f !== u);
      _e(s, e.memoizedState) || (Kt = !0), e.memoizedState = s, e.baseQueue === null && (e.baseState = s), n.lastRenderedState = s;
    }
    return [s, a];
  }
  function qd(t, e, n) {
    var a = st, u = Xt(), s = ct;
    if (s) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var f = !_e(
      (Nt || u).memoizedState,
      n
    );
    if (f && (u.memoizedState = n, Kt = !0), u = u.queue, Ar(Zd.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== e || f || Zt !== null && (Zt.memoizedState.tag & 1) !== 0, bi(
      t ? 9 : 8,
      { destroy: void 0 },
      Qd.bind(null, a, u, n, e),
      null
    ), t) {
      if (a.flags |= 2048, _t === null) throw Error(o(349));
      s || (wn & 127) !== 0 || Xd(a, e, n);
    }
    return n;
  }
  function Xd(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = st.updateQueue, e === null ? (e = Pu(), st.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Qd(t, e, n, a) {
    e.value = n, e.getSnapshot = a, Kd(e) && Jd(t);
  }
  function Zd(t, e, n) {
    return n(function() {
      Kd(e) && Jd(t);
    });
  }
  function Kd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !_e(t, n);
    } catch {
      return !0;
    }
  }
  function Jd(t) {
    var e = Oa(t, 2);
    e !== null && De(e, t, 2);
  }
  function br(t) {
    var e = ge();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), La) {
        Xn(!0);
        try {
          n();
        } finally {
          Xn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Un,
      lastRenderedState: t
    }, e;
  }
  function Pd(t, e, n, a) {
    return t.baseState = n, Sr(
      t,
      Nt,
      typeof a == "function" ? a : Un
    );
  }
  function mS(t, e, n, a, u) {
    if ($u(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var s = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          s.listeners.push(f);
        }
      };
      F.T !== null ? n(!0) : s.isTransition = !1, a(s), n = e.pending, n === null ? (s.next = e.pending = s, Fd(e, s)) : (s.next = n.next, e.pending = n.next = s);
    }
  }
  function Fd(t, e) {
    var n = e.action, a = e.payload, u = t.state;
    if (e.isTransition) {
      var s = F.T, f = {};
      f.types = s !== null ? s.types : null, F.T = f;
      try {
        var m = n(u, a), T = F.S;
        T !== null && T(f, m), kd(t, e, m);
      } catch (D) {
        Er(t, e, D);
      } finally {
        s !== null && f.types !== null && (s.types = f.types), F.T = s;
      }
    } else
      try {
        s = n(u, a), kd(t, e, s);
      } catch (D) {
        Er(t, e, D);
      }
  }
  function kd(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Wd(t, e, a);
      },
      function(a) {
        return Er(t, e, a);
      }
    ) : Wd(t, e, n);
  }
  function Wd(t, e, n) {
    e.status = "fulfilled", e.value = n, Id(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Fd(t, n)));
  }
  function Er(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, Id(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Id(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function $d(t, e) {
    return e;
  }
  function tm(t, e) {
    if (ct) {
      var n = _t.formState;
      if (n !== null) {
        t: {
          var a = st;
          if (ct) {
            if (Bt) {
              e: {
                for (var u = Bt, s = Qe; u.nodeType !== 8; ) {
                  if (!s) {
                    u = null;
                    break e;
                  }
                  if (u = Ke(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                s = u.data, u = s === "F!" || s === "F" ? u : null;
              }
              if (u) {
                Bt = Ke(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            Pn(a);
          }
          a = !1;
        }
        a && (e = n[0]);
      }
    }
    return n = ge(), n.memoizedState = n.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: $d,
      lastRenderedState: e
    }, n.queue = a, n = Sm.bind(
      null,
      st,
      a
    ), a.dispatch = n, a = br(!1), s = Or.bind(
      null,
      st,
      !1,
      a.queue
    ), a = ge(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, n = mS.bind(
      null,
      st,
      u,
      s,
      n
    ), u.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function em(t) {
    var e = Xt();
    return nm(e, Nt, t);
  }
  function nm(t, e, n) {
    if (e = Sr(
      t,
      e,
      $d
    )[0], t = ku(Un)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = xl(e);
      } catch (f) {
        throw f === pi ? Gu : f;
      }
    else a = e;
    e = Xt();
    var u = e.queue, s = u.dispatch;
    return n !== e.memoizedState && (st.flags |= 2048, bi(
      9,
      { destroy: void 0 },
      yS.bind(null, u, n),
      null
    )), [a, s, t];
  }
  function yS(t, e) {
    t.action = e;
  }
  function am(t) {
    var e = Xt(), n = Nt;
    if (n !== null)
      return nm(e, n, t);
    Xt(), e = e.memoizedState, n = Xt();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function bi(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = st.updateQueue, e === null && (e = Pu(), st.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function im() {
    return Xt().memoizedState;
  }
  function Wu(t, e, n, a) {
    var u = ge();
    st.flags |= t, u.memoizedState = bi(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Iu(t, e, n, a) {
    var u = Xt();
    a = a === void 0 ? null : a;
    var s = u.memoizedState.inst;
    Nt !== null && a !== null && dr(a, Nt.memoizedState.deps) ? u.memoizedState = bi(e, s, n, a) : (st.flags |= t, u.memoizedState = bi(
      1 | e,
      s,
      n,
      a
    ));
  }
  function lm(t, e) {
    Wu(8390656, 8, t, e);
  }
  function Ar(t, e) {
    Iu(2048, 8, t, e);
  }
  function gS(t) {
    st.flags |= 4;
    var e = st.updateQueue;
    if (e === null)
      e = Pu(), st.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function um(t) {
    var e = Xt().memoizedState;
    return gS({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function sm(t, e) {
    return Iu(4, 2, t, e);
  }
  function om(t, e) {
    return Iu(4, 4, t, e);
  }
  function rm(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function() {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function cm(t, e, n) {
    n = n != null ? n.concat([t]) : null, Iu(4, 4, rm.bind(null, e, t), n);
  }
  function xr() {
  }
  function fm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && dr(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function hm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && dr(e, a[1]))
      return a[0];
    if (a = t(), La) {
      Xn(!0);
      try {
        t();
      } finally {
        Xn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function Mr(t, e, n) {
    return n === void 0 || (wn & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Ey(), st.lanes |= t, ua |= t, n);
  }
  function dm(t, e, n, a) {
    return _e(n, e) ? n : ta.current !== null ? (t = Mr(t, n, a), _e(t, e) || (Kt = !0), t) : (wn & 106) === 0 || (wn & 1073741824) !== 0 && (yt & 261930) === 0 ? (Kt = !0, t.memoizedState = n) : (t = Ey(), st.lanes |= t, ua |= t, e);
  }
  function mm(t, e, n, a, u) {
    var s = it.p;
    it.p = s !== 0 && 8 > s ? s : 8;
    var f = F.T, m = {};
    m.types = f !== null ? f.types : null, F.T = m, Or(t, !1, e, n);
    try {
      var T = u(), D = F.S;
      if (D !== null && D(m, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var R = fS(
          T,
          a
        );
        Ml(
          t,
          e,
          R,
          je(t)
        );
      } else
        Ml(
          t,
          e,
          a,
          je(t)
        );
    } catch (V) {
      Ml(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: V },
        je()
      );
    } finally {
      it.p = s, f !== null && m.types !== null && (f.types = m.types), F.T = f;
    }
  }
  function pS() {
  }
  function Dr(t, e, n, a) {
    if (t.tag !== 5) throw Error(o(476));
    var u = ym(t).queue;
    mm(
      t,
      u,
      e,
      xn,
      n === null ? pS : function() {
        return gm(t), n(a);
      }
    );
  }
  function ym(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: xn,
      baseState: xn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: xn
      },
      next: null
    };
    var n = {};
    return e.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function gm(t) {
    var e = ym(t);
    e.next === null && (e = t.alternate.memoizedState), Ml(
      t,
      e.next.queue,
      {},
      je()
    );
  }
  function Cr() {
    return le(Gi);
  }
  function pm() {
    return Xt().memoizedState;
  }
  function vm() {
    return Xt().memoizedState;
  }
  function vS(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = je();
          t = In(n);
          var a = $n(e, t, n);
          a !== null && (De(a, e, n), Sl(a, e, n)), e = { cache: er() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function SS(t, e, n) {
    var a = je();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $u(t) ? Tm(e, n) : (n = Ko(t, e, n, a), n !== null && (De(n, t, a), bm(n, e, a)));
  }
  function Sm(t, e, n) {
    var a = je();
    Ml(t, e, n, a);
  }
  function Ml(t, e, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if ($u(t)) Tm(e, u);
    else {
      var s = t.alternate;
      if (t.lanes === 0 && (s === null || s.lanes === 0) && (s = e.lastRenderedReducer, s !== null))
        try {
          var f = e.lastRenderedState, m = s(f, n);
          if (u.hasEagerState = !0, u.eagerState = m, _e(m, f))
            return zu(t, e, u, 0), _t === null && Ru(), !1;
        } catch {
        } finally {
        }
      if (n = Ko(t, e, u, a), n !== null)
        return De(n, t, a), bm(n, e, a), !0;
    }
    return !1;
  }
  function Or(t, e, n, a) {
    if (a = {
      lane: 2,
      revertLane: vc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, $u(t)) {
      if (e) throw Error(o(479));
    } else
      e = Ko(
        t,
        n,
        a,
        2
      ), e !== null && De(e, t, 2);
  }
  function $u(t) {
    var e = t.alternate;
    return t === st || e !== null && e === st;
  }
  function Tm(t, e) {
    Si = Ku = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function bm(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, Eh(t, n);
    }
  }
  var ts = {
    readContext: le,
    use: Fu,
    useCallback: Yt,
    useContext: Yt,
    useEffect: Yt,
    useImperativeHandle: Yt,
    useLayoutEffect: Yt,
    useInsertionEffect: Yt,
    useMemo: Yt,
    useReducer: Yt,
    useRef: Yt,
    useState: Yt,
    useDebugValue: Yt,
    useDeferredValue: Yt,
    useTransition: Yt,
    useSyncExternalStore: Yt,
    useId: Yt,
    useHostTransitionStatus: Yt,
    useFormState: Yt,
    useActionState: Yt,
    useOptimistic: Yt,
    useMemoCache: Yt,
    useCacheRefresh: Yt,
    useEffectEvent: Yt
  }, Em = {
    readContext: le,
    use: Fu,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
    useEffect: lm,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, Wu(
        4194308,
        4,
        rm.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return Wu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Wu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ge();
      e = e === void 0 ? null : e;
      var a = t();
      if (La) {
        Xn(!0);
        try {
          t();
        } finally {
          Xn(!1);
        }
      }
      return n.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, n) {
      var a = ge();
      if (n !== void 0) {
        var u = n(e);
        if (La) {
          Xn(!0);
          try {
            n(e);
          } finally {
            Xn(!1);
          }
        }
      } else u = e;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = SS.bind(
        null,
        st,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = br(t);
      var e = t.queue, n = Sm.bind(null, st, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = ge();
      return Mr(n, t, e);
    },
    useTransition: function() {
      var t = br(!1);
      return t = mm.bind(
        null,
        st,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = st, u = ge();
      if (ct) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = e(), _t === null)
          throw Error(o(349));
        (yt & 127) !== 0 || Xd(a, e, n);
      }
      u.memoizedState = n;
      var s = { value: n, getSnapshot: e };
      return u.queue = s, lm(Zd.bind(null, a, s, t), [
        t
      ]), a.flags |= 2048, bi(
        9,
        { destroy: void 0 },
        Qd.bind(
          null,
          a,
          s,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ge(), e = _t.identifierPrefix;
      if (ct) {
        var n = fn, a = cn;
        n = (a & ~(1 << 32 - ze(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Ju++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = hS++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Cr,
    useFormState: tm,
    useActionState: tm,
    useOptimistic: function(t) {
      var e = ge();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Or.bind(
        null,
        st,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: vr,
    useCacheRefresh: function() {
      return ge().memoizedState = vS.bind(
        null,
        st
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((At & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Am = {
    readContext: le,
    use: Fu,
    useCallback: fm,
    useContext: le,
    useEffect: Ar,
    useImperativeHandle: cm,
    useInsertionEffect: sm,
    useLayoutEffect: om,
    useMemo: hm,
    useReducer: ku,
    useRef: im,
    useState: function() {
      return ku(Un);
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return dm(
        n,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ku(Un)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : xl(t),
        e
      ];
    },
    useSyncExternalStore: qd,
    useId: pm,
    useHostTransitionStatus: Cr,
    useFormState: em,
    useActionState: em,
    useOptimistic: function(t, e) {
      var n = Xt();
      return Pd(n, Nt, t, e);
    },
    useMemoCache: vr,
    useCacheRefresh: vm,
    useEffectEvent: um
  }, TS = {
    readContext: le,
    use: Fu,
    useCallback: fm,
    useContext: le,
    useEffect: Ar,
    useImperativeHandle: cm,
    useInsertionEffect: sm,
    useLayoutEffect: om,
    useMemo: hm,
    useReducer: Tr,
    useRef: im,
    useState: function() {
      return Tr(Un);
    },
    useDebugValue: xr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return Nt === null ? Mr(n, t, e) : dm(
        n,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Tr(Un)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : xl(t),
        e
      ];
    },
    useSyncExternalStore: qd,
    useId: pm,
    useHostTransitionStatus: Cr,
    useFormState: am,
    useActionState: am,
    useOptimistic: function(t, e) {
      var n = Xt();
      return Nt !== null ? Pd(n, Nt, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: vr,
    useCacheRefresh: vm,
    useEffectEvent: um
  };
  function Rr(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : Z({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var zr = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = je(), u = In(a);
      u.payload = e, n != null && (u.callback = n), e = $n(t, u, a), e !== null && (De(e, t, a), Sl(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = je(), u = In(a);
      u.tag = 1, u.payload = e, n != null && (u.callback = n), e = $n(t, u, a), e !== null && (De(e, t, a), Sl(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = je(), a = In(n);
      a.tag = 2, e != null && (a.callback = e), e = $n(t, a, n), e !== null && (De(e, t, n), Sl(e, t, n));
    }
  };
  function xm(t, e, n, a, u, s, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, s, f) : e.prototype && e.prototype.isPureReactComponent ? !fl(n, a) || !fl(u, s) : !0;
  }
  function Mm(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && zr.enqueueReplaceState(e, e.state, null);
  }
  function Ga(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e)
        a !== "ref" && (n[a] = e[a]);
    }
    if (t = t.defaultProps) {
      n === e && (n = Z({}, n));
      for (var u in t)
        n[u] === void 0 && (n[u] = t[u]);
    }
    return n;
  }
  function Dm(t) {
    Ou(t);
  }
  function Cm(t) {
    console.error(t);
  }
  function Om(t) {
    Ou(t);
  }
  function es(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Rm(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Nr(t, e, n) {
    return n = In(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      es(t, e);
    }, n;
  }
  function zm(t) {
    return t = In(t), t.tag = 3, t;
  }
  function Nm(t, e, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = a.value;
      t.payload = function() {
        return u(s);
      }, t.callback = function() {
        Rm(e, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Rm(e, n, a), typeof u != "function" && (sa === null ? sa = /* @__PURE__ */ new Set([this]) : sa.add(this));
      var m = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function bS(t, e, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && _a(
        e,
        n,
        u,
        !0
      ), n = ue.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Es() : n.alternate === null && qt === 0 && (qt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === Yu ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), yc(t, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === Yu ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), yc(t, a, u)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return yc(t, a, u), Es(), !1;
    }
    if (ct)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, a !== Wo && (t = Error(o(422), { cause: a }), ml(Ye(t, n)))) : (a !== Wo && (e = Error(o(423), {
        cause: a
      }), ml(
        Ye(e, n)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = Ye(a, n), u = Nr(
        t.stateNode,
        a,
        u
      ), sr(t, u), qt !== 4 && (qt = 2)), !1;
    var s = Error(o(520), { cause: a });
    if (s = Ye(s, n), Vl === null ? Vl = [s] : Vl.push(s), qt !== 4 && (qt = 2), e === null) return !0;
    a = Ye(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = u & -u, n.lanes |= t, t = Nr(n.stateNode, a, t), sr(n, t), !1;
        case 1:
          if (e = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (sa === null || !sa.has(s))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = zm(u), Nm(
              u,
              t,
              n,
              a
            ), sr(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var _r = Error(o(461)), Kt = !1;
  function Ft(t, e, n, a) {
    e.child = t === null ? Ud(e, null, n, a) : Ha(
      e,
      t.child,
      n,
      a
    );
  }
  function _m(t, e, n, a, u) {
    n = n.render;
    var s = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var m in a)
        m !== "ref" && (f[m] = a[m]);
    } else f = a;
    return Va(e), a = mr(
      t,
      e,
      n,
      f,
      s,
      u
    ), m = yr(), t !== null && !Kt ? (gr(t, e, u), Bn(t, e, u)) : (ct && m && wu(e), e.flags |= 1, Ft(t, e, a, u), e.child);
  }
  function Vm(t, e, n, a, u) {
    if (t === null) {
      var s = n.type;
      return typeof s == "function" && !Jo(s) && s.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = s, wm(
        t,
        e,
        s,
        a,
        u
      )) : (t = _u(
        n.type,
        null,
        a,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (s = t.child, !Gr(t, u)) {
      var f = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fl, n(f, a) && t.ref === e.ref)
        return Bn(t, e, u);
    }
    return e.flags |= 1, t = zn(s, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function wm(t, e, n, a, u) {
    if (t !== null) {
      var s = t.memoizedProps;
      if (fl(s, a) && t.ref === e.ref)
        if (Kt = !1, e.pendingProps = a = s, Gr(t, u))
          (t.flags & 131072) !== 0 && (Kt = !0);
        else
          return e.lanes = t.lanes, Bn(t, e, u);
    }
    return Vr(
      t,
      e,
      n,
      a,
      u
    );
  }
  function Um(t, e, n, a) {
    var u = a.children, s = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~s;
        } else a = 0, e.child = null;
        return Bm(
          t,
          e,
          s,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Lu(
          e,
          s !== null ? s.cachePool : null
        ), s !== null ? Hd(e, s) : rr(), Ld(e);
      else
        return a = e.lanes = 536870912, Bm(
          t,
          e,
          s !== null ? s.baseLanes | n : n,
          n,
          a
        );
    } else
      s !== null ? (Lu(e, s.cachePool), Hd(e, s), na(), e.memoizedState = null) : (t !== null && Lu(e, null), rr(), na());
    return Ft(t, e, u, n), e.child;
  }
  function Dl(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Bm(t, e, n, a, u) {
    var s = ar();
    return s = s === null ? null : { parent: Qt._currentValue, pool: s }, e.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, t !== null && Lu(e, null), rr(), Ld(e), t !== null && _a(t, e, a, !0), e.childLanes = u, null;
  }
  function ns(t, e) {
    return e = as(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function jm(t, e, n) {
    return Ha(e, t.child, null, n), t = ns(e, e.pendingProps), t.flags |= 2, Ve(e), e.memoizedState = null, t;
  }
  function ES(t, e, n) {
    var a = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ct) {
        if (a.mode === "hidden")
          return t = ns(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Dl(null, t);
        if (fr(e), (t = Bt) ? (t = rg(
          t,
          Qe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Td(t), n.return = e, e.child = n, te = e, Bt = null)) : t = null, t === null) throw Pn(e);
        return e.lanes = 536870912, null;
      }
      return ns(e, a);
    }
    var s = t.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (fr(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = jm(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Kt || _a(t, e, n, !1), u = (n & t.childLanes) !== 0, Kt || u) {
        if (ta.current === null) {
          if (a = _t, a !== null && (f = Ah(a, n), f !== 0 && f !== s.retryLane))
            throw s.retryLane = f, Oa(t, f), De(a, t, f), _r;
          Es();
        }
        e = jm(
          t,
          e,
          n
        );
      } else
        t = s.treeContext, Bt = Ke(f.nextSibling), te = e, ct = !0, Jn = null, Qe = !1, t !== null && Ad(e, t), e = ns(e, a), e.flags |= 134221824;
      return e;
    }
    return t = zn(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ei(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Vr(t, e, n, a, u) {
    return Va(e), n = mr(
      t,
      e,
      n,
      a,
      void 0,
      u
    ), a = yr(), t !== null && !Kt ? (gr(t, e, u), Bn(t, e, u)) : (ct && a && wu(e), e.flags |= 1, Ft(t, e, n, u), e.child);
  }
  function Hm(t, e, n, a, u, s) {
    return Va(e), e.updateQueue = null, n = Yd(
      e,
      a,
      n,
      u
    ), Gd(t), a = yr(), t !== null && !Kt ? (gr(t, e, s), Bn(t, e, s)) : (ct && a && wu(e), e.flags |= 1, Ft(t, e, n, s), e.child);
  }
  function Lm(t, e, n, a, u) {
    if (Va(e), e.stateNode === null) {
      var s = hi, f = n.contextType;
      typeof f == "object" && f !== null && (s = le(f)), s = new n(a, s), e.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = zr, e.stateNode = s, s._reactInternals = e, s = e.stateNode, s.props = a, s.state = e.memoizedState, s.refs = {}, lr(e), f = n.contextType, s.context = typeof f == "object" && f !== null ? le(f) : hi, s.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Rr(
        e,
        n,
        f,
        a
      ), s.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (f = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), f !== s.state && zr.enqueueReplaceState(s, s.state, null), bl(e, a, s, u), Tl(), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      s = e.stateNode;
      var m = e.memoizedProps, T = Ga(n, m);
      s.props = T;
      var D = s.context, R = n.contextType;
      f = hi, typeof R == "object" && R !== null && (f = le(R));
      var V = n.getDerivedStateFromProps;
      R = typeof V == "function" || typeof s.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m || D !== f) && Mm(
        e,
        s,
        a,
        f
      ), Wn = !1;
      var x = e.memoizedState;
      s.state = x, bl(e, a, s, u), Tl(), D = e.memoizedState, m || x !== D || Wn ? (typeof V == "function" && (Rr(
        e,
        n,
        V,
        a
      ), D = e.memoizedState), (T = Wn || xm(
        e,
        n,
        T,
        a,
        x,
        D,
        f
      )) ? (R || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = D), s.props = a, s.state = D, s.context = f, a = T) : (typeof s.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      s = e.stateNode, ur(t, e), f = e.memoizedProps, R = Ga(n, f), s.props = R, V = e.pendingProps, x = s.context, D = n.contextType, T = hi, typeof D == "object" && D !== null && (T = le(D)), m = n.getDerivedStateFromProps, (D = typeof m == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (f !== V || x !== T) && Mm(
        e,
        s,
        a,
        T
      ), Wn = !1, x = e.memoizedState, s.state = x, bl(e, a, s, u), Tl();
      var O = e.memoizedState;
      f !== V || x !== O || Wn || t !== null && t.dependencies !== null && ju(t.dependencies) ? (typeof m == "function" && (Rr(
        e,
        n,
        m,
        a
      ), O = e.memoizedState), (R = Wn || xm(
        e,
        n,
        R,
        a,
        x,
        O,
        T
      ) || t !== null && t.dependencies !== null && ju(t.dependencies)) ? (D || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, O, T), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        O,
        T
      )), typeof s.componentDidUpdate == "function" && (e.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = O), s.props = a, s.state = O, s.context = T, a = R) : (typeof s.componentDidUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return s = a, Ei(t, e), a = (e.flags & 128) !== 0, s || a ? (s = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : s.render(), e.flags |= 1, t !== null && a ? (e.child = Ha(
      e,
      t.child,
      null,
      u
    ), e.child = Ha(
      e,
      null,
      n,
      u
    )) : Ft(t, e, n, u), e.memoizedState = s.state, t = e.child) : t = Bn(
      t,
      e,
      u
    ), t;
  }
  function Gm(t, e, n, a) {
    return za(), e.flags |= 256, Ft(t, e, n, a), e.child;
  }
  var wr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ur(t) {
    return { baseLanes: t, cachePool: Rd() };
  }
  function Br(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= Be), t;
  }
  function Ym(t, e, n) {
    var a = e.pendingProps, u = !1, s = (e.flags & 128) !== 0, f;
    if ((f = s) || (f = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), f && (u = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ct) {
        if (u ? ea(e) : na(), (t = Bt) ? (t = rg(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Td(t), n.return = e, e.child = n, te = e, Bt = null)) : t = null, t === null) throw Pn(e);
        return Uc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return s = a.children, a = a.fallback, u ? (na(), u = e.mode, s = as(
        { mode: "hidden", children: s },
        u
      ), a = Ra(
        a,
        u,
        n,
        null
      ), s.return = e, a.return = e, s.sibling = a, e.child = s, a = e.child, a.memoizedState = Ur(n), a.childLanes = Br(
        t,
        f,
        n
      ), e.memoizedState = wr, Dl(null, a)) : (ea(e), jr(e, s));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var T = m.dehydrated;
      if (T !== null)
        return AS(
          t,
          e,
          s,
          f,
          a,
          T,
          m,
          n
        );
    }
    return u ? (na(), u = a.fallback, s = e.mode, m = t.child, T = m.sibling, a = zn(m, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = m.subtreeFlags & 1206910976, T !== null ? u = zn(T, u) : (u = Ra(
      u,
      s,
      n,
      null
    ), u.flags |= 2), u.return = e, a.return = e, a.sibling = u, e.child = a, Dl(null, a), a = e.child, u = t.child.memoizedState, u === null ? u = Ur(n) : (s = u.cachePool, s !== null ? (m = Qt._currentValue, s = s.parent !== m ? { parent: m, pool: m } : s) : s = Rd(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: s
    }), a.memoizedState = u, a.childLanes = Br(
      t,
      f,
      n
    ), e.memoizedState = wr, Dl(t.child, a)) : (ea(e), n = t.child, t = n.sibling, n = zn(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function jr(t, e) {
    return e = as(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function as(t, e) {
    return t = Ee(22, t, null, e), t.lanes = 0, t;
  }
  function is(t, e, n) {
    return Ha(e, t.child, null, n), t = jr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function AS(t, e, n, a, u, s, f, m) {
    if (n)
      return e.flags & 256 ? (ea(e), e.flags &= -257, is(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (na(), e.child = t.child, e.flags |= 128, null) : (na(), s = u.fallback, f = e.mode, u = as(
        { mode: "visible", children: u.children },
        f
      ), s = Ra(
        s,
        f,
        m,
        null
      ), s.flags |= 2, u.return = e, s.return = e, u.sibling = s, e.child = u, Ha(e, t.child, null, m), u = e.child, u.memoizedState = Ur(m), u.childLanes = Br(
        t,
        a,
        m
      ), e.memoizedState = wr, Dl(null, u));
    if (ea(e), Uc(s)) {
      if (a = s.nextSibling && s.nextSibling.dataset, a) var T = a.dgst;
      return a = T, a !== "" && (u = Error(o(419)), u.stack = "", u.digest = a, ml({ value: u, source: null, stack: null })), is(
        t,
        e,
        m
      );
    }
    if (Kt || _a(t, e, m, !1), a = (m & t.childLanes) !== 0, Kt || a) {
      if (ta.current !== null)
        return is(
          t,
          e,
          m
        );
      if (a = _t, a !== null && (u = Ah(
        a,
        m
      ), u !== 0 && u !== f.retryLane))
        throw f.retryLane = u, Oa(t, u), De(a, t, u), _r;
      return wc(s) || Es(), is(
        t,
        e,
        m
      );
    }
    return wc(s) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, Bt = Ke(s.nextSibling), te = e, ct = !0, Jn = null, Qe = !1, t !== null && Ad(e, t), e = jr(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function qm(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Bu(t.return, e, n);
  }
  function Xm(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && Zu(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ls(t, e, n, a, u, s) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: s
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = u, f.treeForkCount = s);
  }
  function Hr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Lr(t, e, n) {
    var a = e.pendingProps, u = a.revealOrder, s = a.tail;
    a = a.children;
    var f = se.current;
    if (e.flags & 128)
      return El(e, f), null;
    var m = (f & 2) !== 0;
    if (m ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, El(e, f), u === "backwards" && t !== null ? (Hr(t), Ft(t, e, a, n), Hr(t)) : Ft(t, e, a, n), a = ct ? dl : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && qm(t, n, e);
        else if (t.tag === 19)
          qm(t, n, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        n = Xm(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null, Hr(e)), ls(
          e,
          !0,
          u,
          null,
          s,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Zu(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = n, n = u, u = t;
        }
        ls(
          e,
          !0,
          n,
          null,
          s,
          a
        );
        break;
      case "together":
        ls(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        n = Xm(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null), ls(
          e,
          !1,
          u,
          n,
          s,
          a
        );
    }
    return e.child;
  }
  function Qm(t, e, n) {
    var a = e.pendingProps;
    return Fn(e, e.type, a.value), Ft(t, e, a.children, n), e.child;
  }
  function Bn(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), ua |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (_a(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, n = zn(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = zn(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Gr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && ju(t)));
  }
  function xS(t, e, n) {
    switch (e.tag) {
      case 3:
        cu(e, e.stateNode.containerInfo), Fn(e, Qt, t.memoizedState.cache), za();
        break;
      case 27:
      case 5:
        ho(e);
        break;
      case 4:
        cu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Fn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, fr(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ea(e), e.flags |= 128, null;
          a = _a(
            t,
            e,
            n,
            !1
          );
          var u = e.child.childLanes;
          return a || (n & u) !== 0 ? Ym(t, e, n) : (ea(e), t = Bn(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        ea(e);
        break;
      case 19:
        if (e.flags & 128)
          return Lr(
            t,
            e,
            n
          );
        if (u = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (_a(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), u) {
          if (a)
            return Lr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), El(e, se.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Um(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Fn(e, Qt, t.memoizedState.cache);
    }
    return Bn(t, e, n);
  }
  function Zm(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Kt = !0;
      else {
        if (!Gr(t, n) && (e.flags & 128) === 0)
          return Kt = !1, xS(
            t,
            e,
            n
          );
        Kt = (t.flags & 131072) !== 0;
      }
    else
      Kt = !1, ct && (e.flags & 1048576) !== 0 && Ed(e, dl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Ba(e.elementType), e.type = t, typeof t == "function")
            Jo(t) ? (a = Ga(t, a), e.tag = 1, e = Lm(
              null,
              e,
              t,
              a,
              n
            )) : (e.tag = 0, e = Vr(
              null,
              e,
              t,
              a,
              n
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === H) {
                e.tag = 11, e = _m(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (u === rt) {
                e.tag = 14, e = Vm(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (u === zt) {
                e.tag = 10, e.type = t, e = Qm(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Tt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Vr(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return a = e.type, u = Ga(
          a,
          e.pendingProps
        ), Lm(
          t,
          e,
          a,
          u,
          n
        );
      case 3:
        t: {
          if (cu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var s = e.memoizedState;
          u = s.element, ur(t, e), bl(e, a, null, n);
          var f = e.memoizedState;
          if (a = f.cache, Fn(e, Qt, a), a !== s.cache && tr(
            e,
            [Qt],
            n,
            !0
          ), Tl(), a = f.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = s, e.memoizedState = s, e.flags & 256) {
              e = Gm(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== u) {
              u = Ye(
                Error(o(424)),
                e
              ), ml(u), e = Gm(
                t,
                e,
                a,
                n
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Bt = Ke(t.firstChild), te = e, ct = !0, Jn = null, Qe = !0, n = Ud(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (za(), a === u) {
              e = Bn(
                t,
                e,
                n
              );
              break t;
            }
            Ft(t, e, a, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ei(t, e), t === null ? (n = gg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ct || (e.stateNode = Fy(
          e.type,
          e.pendingProps,
          Yn.current,
          e
        )) : e.memoizedState = gg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ho(e), t === null && ct && (a = e.stateNode = hg(
          e.type,
          e.pendingProps,
          Yn.current
        ), te = e, Qe = !0, u = Bt, ca(e.type) ? (Bc = u, Bt = Ke(a.firstChild)) : Bt = u), Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), Ei(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ct && ((u = a = Bt) && (a = vT(
          a,
          e.type,
          e.pendingProps,
          Qe
        ), a !== null ? (e.stateNode = a, te = e, Bt = Ke(a.firstChild), Qe = !1, u = !0) : u = !1), u || Pn(e)), ho(e), u = e.type, s = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = s.children, Cc(u, s) ? a = null : f !== null && Cc(u, f) && (e.flags |= 32), e.memoizedState !== null && (u = mr(
          t,
          e,
          dS,
          null,
          null,
          n
        ), Gi._currentValue = u), Ei(t, e), Ft(t, e, a, n), e.child;
      case 6:
        return t === null && ct && ((t = n = Bt) && (n = ST(
          n,
          e.pendingProps,
          Qe
        ), n !== null ? (e.stateNode = n, te = e, Bt = null, t = !0) : t = !1), t || Pn(e)), null;
      case 13:
        return Ym(t, e, n);
      case 4:
        return cu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ha(
          e,
          null,
          a,
          n
        ) : Ft(t, e, a, n), e.child;
      case 11:
        return _m(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return a = e.pendingProps, Ei(t, e), Ft(t, e, a, n), e.child;
      case 8:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return Qm(t, e, n);
      case 9:
        return u = e.type._context, a = e.pendingProps.children, Va(e), u = le(u), a = a(u), e.flags |= 1, Ft(t, e, a, n), e.child;
      case 14:
        return Vm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return wm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Lr(t, e, n);
      case 31:
        return ES(t, e, n);
      case 22:
        return Um(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return Va(e), a = le(Qt), t === null ? (u = ar(), u === null && (u = _t, s = er(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= n), u = s), e.memoizedState = { parent: a, cache: u }, lr(e), Fn(e, Qt, u)) : ((t.lanes & n) !== 0 && (ur(t, e), bl(e, null, null, n), Tl()), u = t.memoizedState, s = e.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Fn(e, Qt, a)) : (a = s.cache, Fn(e, Qt, a), a !== u.cache && tr(
          e,
          [Qt],
          n,
          !0
        ))), Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ct && wu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ei(t, e), Ft(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function jn(t) {
    t.flags |= 4;
  }
  function Yr(t, e, n, a, u) {
    var s;
    if ((s = (t.mode & 32) !== 0) && (s = n === null ? Tg(e, a) : Tg(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), s) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Dy()) t.flags |= 8192;
        else
          throw ja = Yu, ir;
    } else t.flags &= -16777217;
  }
  function Km(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !bg(e))
      if (Dy()) t.flags |= 8192;
      else
        throw ja = Yu, ir;
  }
  function us(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Th() : 536870912, t.lanes |= e, Ci |= e);
  }
  function Cl(t, e) {
    if (!ct)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = t.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? t.tail = null : n.sibling = null;
      }
  }
  function jt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function MS(t, e, n) {
    var a = e.pendingProps;
    switch (ko(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return jt(e), null;
      case 1:
        return jt(e), null;
      case 3:
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Vn(Qt), $a(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (yi(e) ? jn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Io())), jt(e), null;
      case 26:
        var u = e.type, s = e.memoizedState;
        return t === null ? (jn(e), s !== null ? (jt(e), Km(e, s)) : (jt(e), Yr(
          e,
          u,
          null,
          a,
          n
        ))) : s ? s !== t.memoizedState ? (jn(e), jt(e), Km(e, s)) : (jt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && jn(e), jt(e), Yr(
          e,
          u,
          t,
          a,
          n
        )), null;
      case 27:
        if (fu(e), n = Yn.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && jn(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return jt(e), e.subtreeFlags &= -33554433, null;
          }
          t = on.current, yi(e) ? xd(e) : (t = hg(u, a, n), e.stateNode = t, jn(e));
        }
        return jt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (fu(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && jn(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return jt(e), e.subtreeFlags &= -33554433, null;
          }
          if (s = on.current, yi(e))
            xd(e);
          else {
            var f = Hl(
              Yn.current
            );
            switch (s) {
              case 1:
                s = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                s = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    s = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    s = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    s = f.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? f.createElement(u, { is: a.is }) : f.createElement(u);
                }
            }
            s[ie] = e, s[be] = a;
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                s.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === e) break t;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === e)
                  break t;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            e.stateNode = s;
            t: switch (re(s, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && jn(e);
          }
        }
        return jt(e), e.subtreeFlags &= -33554433, Yr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && jn(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Yn.current, yi(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, u = te, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[ie] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Zy(t.nodeValue, n)), t || Pn(e, !0);
          } else
            t = Hl(t).createTextNode(
              a
            ), t[ie] = e, e.stateNode = t;
        }
        return jt(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = yi(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ie] = e;
            } else
              za(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            jt(e), t = !1;
          } else
            n = Io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return jt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = yi(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(o(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[ie] = e;
            } else
              za(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            jt(e), u = !1;
          } else
            u = Io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
        }
        return Ve(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== u && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), us(e, e.updateQueue), jt(e), null);
      case 4:
        return $a(), t === null && Ec(e.stateNode.containerInfo), e.flags |= 67108864, jt(e), null;
      case 10:
        return Vn(e.type), jt(e), null;
      case 19:
        if (hr(e), a = e.memoizedState, a === null) return jt(e), null;
        if (u = (e.flags & 128) !== 0, s = a.rendering, s === null)
          if (u) Cl(a, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (s = Zu(t), s !== null) {
                  for (e.flags |= 128, Cl(a, !1), t = s.updateQueue, e.updateQueue = t, us(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Sd(n, t), n = n.sibling;
                  return El(
                    e,
                    se.current & 1 | 2
                  ), ct && Nn(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Oe() > vs && (e.flags |= 128, u = !0, Cl(a, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Zu(s), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, us(e, t), Cl(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !s.alternate && !ct)
                return jt(e), null;
            } else
              2 * Oe() - a.renderingStartTime > vs && n !== 536870912 && (e.flags |= 128, u = !0, Cl(a, !1), e.lanes = 4194304);
          a.isBackwards ? (s.sibling = e.child, e.child = s) : (t = a.last, t !== null ? t.sibling = s : e.child = s, a.last = s);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (n = t; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break t;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Oe(), t.sibling = null, s = se.current, s = u ? s & 1 | 2 : s & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ct ? El(e, s) : (n = s, Ut(ue, e), Ut(se, n), me === null && (me = e)), ct && Nn(e, a.treeForkCount), t;
        }
        return jt(e), null;
      case 22:
      case 23:
        return Ve(e), cr(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (jt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : jt(e), n = e.updateQueue, n !== null && us(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && ae(Ua), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Vn(Qt), jt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, jt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function DS(t, e) {
    switch (ko(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Vn(Qt), $a(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return fu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ve(e), e.alternate === null)
            throw Error(o(340));
          za();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ve(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          za();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return hr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return $a(), null;
      case 10:
        return Vn(e.type), null;
      case 22:
      case 23:
        return Ve(e), cr(), t !== null && ae(Ua), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Vn(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Jm(t, e) {
    switch (ko(e), e.tag) {
      case 3:
        Vn(Qt), $a();
        break;
      case 26:
      case 27:
      case 5:
        fu(e);
        break;
      case 4:
        $a();
        break;
      case 31:
        e.memoizedState !== null && Ve(e);
        break;
      case 13:
        Ve(e);
        break;
      case 19:
        hr(e);
        break;
      case 10:
        Vn(e.type);
        break;
      case 22:
      case 23:
        Ve(e), cr(), t !== null && ae(Ua);
        break;
      case 24:
        Vn(Qt);
    }
  }
  function Ol(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var s = n.create, f = n.inst;
            a = s(), f.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (m) {
      Dt(e, e.return, m);
    }
  }
  function aa(t, e, n) {
    try {
      var a = e.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        a = s;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst, m = f.destroy;
            if (m !== void 0) {
              f.destroy = void 0, u = e;
              var T = n, D = m;
              try {
                D();
              } catch (R) {
                Dt(
                  u,
                  T,
                  R
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (R) {
      Dt(e, e.return, R);
    }
  }
  function Pm(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        jd(e, n);
      } catch (a) {
        Dt(t, t.return, a);
      }
    }
  }
  function Fm(t, e, n) {
    n.props = Ga(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Dt(t, e, a);
    }
  }
  function hn(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, s = On(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = ng(s)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new He(t);
              g(
                t.child,
                !1,
                gT,
                f,
                void 0,
                void 0
              ), t.stateNode = f;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(a) : n.current = a;
      }
    } catch (m) {
      Dt(t, e, m);
    }
  }
  function oe(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Dt(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          Dt(t, e, u);
        }
      else n.current = null;
  }
  function ss(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        og(
          t.stateNode,
          e[n]
        );
  }
  function km(t) {
    for (var e = t.return; e !== null && (Xr(e) && og(t.stateNode, e.stateNode), !qr(e)); )
      e = e.return;
  }
  function Rl(t) {
    for (var e = t.return; e !== null && (Xr(e) && pT(t.stateNode, e.stateNode), !qr(e)); )
      e = e.return;
  }
  function qr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Xr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Qr(t) {
    var e = t.type, n = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break t;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  function Zr(t, e, n) {
    try {
      var a = t.stateNode;
      IS(a, t.type, n, e), a[be] = e;
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  function Wm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ca(t.type) || t.tag === 4;
  }
  function Kr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Wm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ca(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Jr(t, e, n, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(u), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = rn)), ss(t, a), bt = !0;
    else if (u !== 4 && (u === 27 && (ss(t, a), a = null, ca(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Jr(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        Jr(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function os(t, e, n, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? n.insertBefore(u, e) : n.appendChild(u), ss(t, a), bt = !0;
    else if (u !== 4 && (u === 27 && (ss(t, a), a = null, ca(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (os(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        os(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function Im(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      re(e, a, n), e[ie] = t, e[be] = n;
    } catch (s) {
      Dt(t, t.return, s);
    }
  }
  var rs = !1, we = null;
  function $m(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (rs = !0);
  }
  var dn = null;
  function ty() {
    var t = dn;
    return dn = null, t;
  }
  var Ae = 0;
  function Ai(t, e, n, a, u) {
    return Ae = 0, ey(
      t.child,
      e,
      n,
      a,
      u
    );
  }
  function ey(t, e, n, a, u) {
    for (var s = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var m = zc(f);
          a.push(m), m.view && (s = !0);
        } else
          s || zc(f).view && (s = !0);
        rs = !0, tg(
          f,
          Ae === 0 ? e : e + "_" + Ae,
          n
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || ey(
        t.child,
        e,
        n,
        a,
        u
      ) && (s = !0));
      t = t.sibling;
    }
    return s;
  }
  function mn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? eg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || mn(
        t.child,
        e
      )), t = t.sibling;
  }
  function cs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (cs(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var n = e.name;
          e = Rn(e.default, e.share), e !== "none" && (Ai(
            t,
            n,
            e,
            null,
            !1
          ) || mn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Pr(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, u = On(a, n), s = Rn(
        a.default,
        n.paired ? a.share : a.enter
      );
      s !== "none" ? Ai(t, u, s, null, !1) ? (cs(t), n.paired || e || Ni(t, a.onEnter)) : mn(t.child, !1) : cs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Pr(t, e), t = t.sibling;
    else cs(t);
  }
  function Fr(t) {
    if (we !== null && we.size !== 0) {
      var e = we;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var u = e.get(a);
                if (u !== void 0) {
                  var s = Rn(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Ai(
                    t,
                    a,
                    s,
                    null,
                    !1
                  ) ? (s = t.stateNode, u.paired = s, s.paired = u, Ni(t, n.onShare)) : mn(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Fr(t);
          }
          t = t.sibling;
        }
    }
  }
  function kr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = On(e, t.stateNode), a = we !== null ? we.get(n) : void 0, u = Rn(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Ai(t, n, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, we.delete(n), Ni(t, e.onShare)) : Ni(t, e.onExit) : mn(t.child, !1)), we !== null && Fr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        kr(t), t = t.sibling;
    else
      we !== null && Fr(t);
  }
  function ny(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = On(e, t.stateNode);
        e = Rn(e.default, e.update), t.flags &= -5, e !== "none" && Ai(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && ny(t);
      t = t.sibling;
    }
  }
  function Wr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, mn(t.child, !1));
          }
          Wr(t);
        }
        t = t.sibling;
      }
  }
  function fs(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, mn(t.child, !1), Wr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        fs(t), t = t.sibling;
    else Wr(t);
  }
  function ay(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? mn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && ay(t), t = t.sibling;
  }
  function Ir(t, e, n, a, u, s, f) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (s !== null && Ae < s.length) {
          var D = s[Ae], R = zc(T);
          (D.view || R.view) && (m = !0);
          var V;
          if (V = (t.flags & 4) === 0)
            if (R.clip) V = !0;
            else {
              V = D.rect;
              var x = R.rect;
              V = V.y !== x.y || V.x !== x.x || V.height !== x.height || V.width !== x.width;
            }
          V && (t.flags |= 4), R.abs ? R = !D.abs : (D = D.rect, R = R.rect, R = D.height !== R.height || D.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && tg(
          T,
          Ae === 0 ? n : n + "_" + Ae,
          u
        ), m && (t.flags & 4) !== 0 || (dn === null && (dn = []), dn.push(
          T,
          Ae === 0 ? a : a + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Ir(
        t,
        e.child,
        n,
        a,
        u,
        s,
        f
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function iy(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, u = On(n, a), s = Rn(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var m = t.child;
        Ae = 0, u = Ir(
          a,
          m,
          u,
          u,
          s,
          f,
          !1
        ), (t.flags & 4) !== 0 && u && Ni(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && iy(t);
      t = t.sibling;
    }
  }
  var ee = !1, xt = !1, yn = !1, $r = !1, ly = typeof WeakSet == "function" ? WeakSet : Set, ne = null, gn = !1, zl = !1, hs = !1, tc = !1;
  function CS(t, e, n) {
    if (t = t.containerInfo, Mc = Yi, t = rd(t), Go(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var s = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break t;
            }
            var m = 0, T = -1, D = -1, R = 0, V = 0, x = t, O = null;
            e: for (; ; ) {
              for (var G; x !== a || s !== 0 && x.nodeType !== 3 || (T = m + s), x !== f || u !== 0 && x.nodeType !== 3 || (D = m + u), x.nodeType === 3 && (m += x.nodeValue.length), (G = x.firstChild) !== null; )
                O = x, x = G;
              for (; ; ) {
                if (x === t) break e;
                if (O === a && ++R === s && (T = m), O === f && ++V === u && (D = m), (G = x.nextSibling) !== null) break;
                x = O, O = x.parentNode;
              }
              x = G;
            }
            a = T === -1 || D === -1 ? null : { start: T, end: D };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Dc = { focusedElem: t, selectionRange: a }, Yi = !1, n = (n & 335544064) === n, ne = e, e = n ? 9270 : 1024; ne !== null; ) {
      if (t = ne, n && (a = t.deletions, a !== null))
        for (s = 0; s < a.length; s++)
          n && kr(a[s]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && $m(t), ds(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && kr(a), ds(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && $m(t), ds(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ne = a) : (n && ny(t), ds(n));
      }
    }
    we = null;
  }
  function ds(t) {
    for (; ne !== null; ) {
      var e = ne, n = t, a = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            n = void 0, u = a.memoizedProps, a = a.memoizedState;
            var s = e.stateNode;
            try {
              var f = Ga(
                e.type,
                u
              );
              n = s.getSnapshotBeforeUpdate(
                f,
                a
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (m) {
              Dt(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, n = a.nodeType, n === 9)
              Vc(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vc(a);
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
          n && a !== null && (n = On(
            a.memoizedProps,
            a.stateNode
          ), u = e.memoizedProps, u = Rn(u.default, u.update), u !== "none" && Ai(
            a,
            n,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(o(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, ne = a;
        break;
      }
      ne = e.return;
    }
  }
  function uy(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        pn(t, n), a & 4 && Ol(5, n);
        break;
      case 1:
        if (pn(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              Dt(n, n.return, f);
            }
          else {
            var u = Ga(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Dt(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && Pm(n), a & 512 && hn(n, n.return);
        break;
      case 3:
        if (pn(t, n), a & 64 && (t = n.updateQueue, t !== null)) {
          if (e = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            jd(t, e);
          } catch (f) {
            Dt(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Im(n);
      case 26:
      case 5:
        pn(t, n), e === null && a & 4 && Qr(n), a & 512 && hn(n, n.return);
        break;
      case 12:
        pn(t, n);
        break;
      case 31:
        pn(t, n), a & 4 && cy(t, n);
        break;
      case 13:
        pn(t, n), a & 4 && fy(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = LS.bind(
          null,
          n
        ), TT(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ee, !a) {
          var s = e !== null && e.memoizedState !== null || xt;
          e = ee, u = xt, ee = a, (xt = s) && !u ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), tn(
            t,
            n,
            a
          )) : pn(t, n), ee = e, xt = u;
        }
        break;
      case 30:
        pn(t, n), a & 512 && hn(n, n.return);
        break;
      case 7:
        a & 512 && hn(n, n.return);
      default:
        pn(t, n);
    }
  }
  function ec(t, e) {
    for (t = t.child; t !== null; )
      sy(t, e), t = t.sibling;
  }
  function sy(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, s = t.memoizedProps.style, f = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (T) {
          Dt(t, t.return, T);
        }
        nc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, bt = !0;
        } catch (T) {
          Dt(t, t.return, T);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? $y(m, !0) : $y(t.stateNode, !1);
        } catch (T) {
          Dt(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ec(t, e);
        break;
      default:
        ec(t, e);
    }
  }
  function nc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              sy(n, a);
              break t;
            case 22:
              n.memoizedState === null && nc(n, a);
              break t;
            default:
              nc(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function oy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, oy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && vu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ht = null, xe = !1;
  function Ie(t, e, n) {
    for (n = n.child; n !== null; )
      ry(t, e, n), n = n.sibling;
  }
  function ry(t, e, n) {
    if (Re && typeof Re.onCommitFiberUnmount == "function")
      try {
        Re.onCommitFiberUnmount($i, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        xt || oe(n, e), Ie(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !xt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        xt || oe(n, e), Rl(n);
        var a = Ht, u = xe;
        ca(n.type) && (Ht = n.stateNode, xe = !1), Ie(
          t,
          e,
          n
        ), dg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ht = a, xe = u;
        break;
      case 5:
        xt || oe(n, e), Rl(n);
      case 6:
        if (n.tag === 6 && Rl(n), a = Ht, u = xe, Ht = null, Ie(
          t,
          e,
          n
        ), Ht = a, xe = u, Ht !== null)
          if (xe)
            try {
              (Ht.nodeType === 9 ? Ht.body : Ht.nodeName === "HTML" ? Ht.ownerDocument.body : Ht).removeChild(n.stateNode), bt = !0;
            } catch (s) {
              Dt(
                n,
                e,
                s
              );
            }
          else
            try {
              Ht.removeChild(n.stateNode), bt = !0;
            } catch (s) {
              Dt(
                n,
                e,
                s
              );
            }
        break;
      case 18:
        Ht !== null && (xe ? (t = Ht, Iy(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), qi(t)) : Iy(Ht, n.stateNode));
        break;
      case 4:
        a = Ht, u = xe, Ht = n.stateNode.containerInfo, xe = !0, Ie(
          t,
          e,
          n
        ), Ht = a, xe = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        aa(2, n, e), xt || aa(4, n, e), Ie(
          t,
          e,
          n
        );
        break;
      case 1:
        xt || (oe(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && Fm(
          n,
          e,
          a
        )), Ie(
          t,
          e,
          n
        );
        break;
      case 21:
        Ie(
          t,
          e,
          n
        );
        break;
      case 22:
        xt = (a = xt) || n.memoizedState !== null, Ie(
          t,
          e,
          n
        ), xt = a;
        break;
      case 30:
        oe(n, e), Ie(
          t,
          e,
          n
        );
        break;
      case 7:
        xt || oe(n, e), Ie(
          t,
          e,
          n
        );
        break;
      default:
        Ie(
          t,
          e,
          n
        );
    }
  }
  function cy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        qi(t);
      } catch (n) {
        Dt(e, e.return, n);
      }
    }
  }
  function fy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        qi(t);
      } catch (n) {
        Dt(e, e.return, n);
      }
  }
  function OS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new ly()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new ly()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ms(t, e) {
    var n = OS(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = GS.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function pe(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var s = a[u], f = t, m = e, T = m;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (ca(T.type)) {
                Ht = T.stateNode, xe = !1;
                break t;
              }
              break;
            case 5:
              Ht = T.stateNode, xe = !1;
              break t;
            case 3:
            case 4:
              Ht = T.stateNode.containerInfo, xe = !0;
              break t;
          }
          T = T.return;
        }
        if (Ht === null) throw Error(o(160));
        ry(f, m, s), Ht = null, xe = !1, f = s.alternate, f !== null && (f.return = null), s.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        hy(e, t, n), e = e.sibling;
  }
  var $e = null;
  function hy(t, e, n) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var s = 0; s < a.length; s++) {
            var f = a[s];
            f.ref.impl = f.nextImpl;
          }
        pe(e, t, n), ve(t), u & 4 && (aa(3, t, t.return), Ol(3, t), aa(5, t, t.return));
        break;
      case 1:
        pe(e, t, n), ve(t), u & 512 && (xt || a === null || oe(a, a.return)), u & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (s = $e, pe(e, t, n), ve(t), u & 512 && (xt || a === null || oe(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = Fy(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, u = s.ownerDocument || s;
                    e: switch (e) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[nl] || a[ie] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(e), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), re(a, e, n), a[ie] = t, $t(a), e = a;
                        break t;
                      case "link":
                        if (s = Sg(
                          "link",
                          "href",
                          u
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (a = s[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(f, 1);
                              break e;
                            }
                        }
                        a = u.createElement(e), re(a, e, n), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (s = Sg(
                          "meta",
                          "content",
                          u
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (a = s[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(f, 1);
                              break e;
                            }
                        }
                        a = u.createElement(e), re(a, e, n), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[ie] = t, $t(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || Gc(s, t.type, t.stateNode);
            else
              t.stateNode = vg(
                s,
                n,
                t.memoizedProps
              );
          else
            u !== n ? (u === null ? (e = a.stateNode, e === null || xt || e.parentNode.removeChild(e)) : u.count--, n === null ? ee || Gc(s, t.type, t.stateNode) : vg(s, n, t.memoizedProps)) : n === null && t.stateNode !== null && Zr(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        pe(e, t, n), ve(t), u & 512 && (xt || a === null || oe(a, a.return)), a !== null && u & 4 && Zr(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (s = yn, yn = !1, pe(e, t, n), yn = s, ve(t), u & 512 && (xt || a === null || oe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            li(e, ""), bt = !0;
          } catch (R) {
            Dt(t, t.return, R);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, Zr(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), u & 1024 && ($r = !0);
        break;
      case 6:
        if (pe(e, t, n), ve(t), u & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, bt = !0;
          } catch (R) {
            Dt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (bt = !1, Rs = null, s = $e, $e = Ll(e.containerInfo), pe(e, t, n), $e = s, ve(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            qi(e.containerInfo);
          } catch (R) {
            Dt(t, t.return, R);
          }
        $r && ($r = !1, dy(t)), bt = !1;
        break;
      case 4:
        u = yn, yn = ee, a = Vh(), s = $e, $e = Ll(
          t.stateNode.containerInfo
        ), pe(e, t, n), ve(t), $e = s, bt && zl && (hs = !0), bt = a, yn = u;
        break;
      case 12:
        pe(e, t, n), ve(t);
        break;
      case 31:
        pe(e, t, n), ve(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ms(t, e)));
        break;
      case 13:
        pe(e, t, n), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ps = Oe()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ms(t, e)));
        break;
      case 22:
        s = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var m = ee, T = xt, D = yn;
        ee = m || s, yn = D || s, xt = T || f, pe(e, t, n), xt = T, yn = D, ee = m, ve(t), u & 8192 && (e = t.stateNode, e._visibility = s ? e._visibility & -2 : e._visibility | 1, !s || a === null || f || ee || xt || (e = f || xt, n = ee, a = xt, ee = s || ee, xt = e, ia(t, 2), ee = n, xt = a), !s && yn || ec(t, s)), u & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, ms(t, n))));
        break;
      case 19:
        pe(e, t, n), ve(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ms(t, e)));
        break;
      case 30:
        u & 512 && (xt || a === null || oe(a, a.return)), u = Vh(), s = zl, f = (n & 335544064) === n, m = t.memoizedProps, zl = f && Rn(
          m.default,
          m.update
        ) !== "none", pe(e, t, n), ve(t), f && a !== null && bt && (t.flags |= 4), zl = s, bt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (xt || a === null || oe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        pe(e, t, n), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (Wm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (Xr(u)) {
            var s = u.stateNode;
            a === null ? a = [s] : a.push(s);
          }
          if (qr(u)) break;
          u = u.return;
        }
        var f = a;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var m = n.stateNode, T = Kr(t);
            os(
              t,
              T,
              m,
              f
            );
            break;
          case 5:
            var D = n.stateNode;
            n.flags & 32 && (li(D, ""), n.flags &= -33);
            var R = Kr(t);
            os(
              t,
              R,
              D,
              f
            );
            break;
          case 3:
          case 4:
            var V = n.stateNode.containerInfo, x = Kr(t);
            Jr(
              t,
              x,
              V,
              f
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        Dt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function dy(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        dy(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Yi = !0, e.reset(), Yi = !1), t = t.sibling;
      }
  }
  function xi(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        my(e, t), e = e.sibling;
    else iy(e);
  }
  function my(t, e) {
    var n = t.alternate;
    if (n === null) Pr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (tc = gn = !1, ty(), xi(e, t), !gn && !hs) {
            if (t = dn, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var u = t[a + 1];
                eg(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), tc = !0;
          }
          dn = null;
          break;
        case 5:
          xi(e, t);
          break;
        case 4:
          a = gn, gn = !1, xi(e, t), gn && (hs = !0), gn = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Pr(t, !1) : xi(e, t));
          break;
        case 30:
          a = gn, u = ty(), gn = !1, xi(e, t), gn && (t.flags |= 4);
          var s = t.memoizedProps, f = t.stateNode;
          e = On(s, f), f = On(n.memoizedProps, f);
          var m = Rn(s.default, s.update);
          m === "none" ? e = !1 : (s = n.memoizedState, n.memoizedState = null, n = t.child, Ae = 0, e = Ir(
            t,
            n,
            e,
            f,
            m,
            s,
            !0
          ), Ae !== (s === null ? 0 : s.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Ni(
            t,
            t.memoizedProps.onUpdate
          ), dn = u) : u !== null && (u.push.apply(u, dn), dn = u), gn = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          xi(e, t);
      }
  }
  function pn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        uy(t, e.alternate, e), e = e.sibling;
  }
  function ia(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, a = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          aa(4, n, n.return), ia(
            n,
            a
          );
          break;
        case 1:
          oe(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && Fm(
            n,
            n.return,
            u
          ), ia(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && dg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          oe(n, n.return), n.tag !== 5 && n.tag !== 27 || Rl(n), ia(
            n,
            a
          );
          break;
        case 6:
          Rl(n);
          break;
        case 26:
          oe(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || xt || u.parentNode.removeChild(u), ia(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ia(
            n,
            a
          );
          break;
        case 30:
          oe(n, n.return), ia(
            n,
            a
          );
          break;
        case 7:
          oe(n, n.return);
        default:
          ia(
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function tn(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var a = e.alternate, u = t, s = e, f = s.flags, m = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            u,
            s,
            n
          ), Ol(4, s);
          break;
        case 1:
          if (tn(
            u,
            s,
            n
          ), a = s, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (R) {
              Dt(a, a.return, R);
            }
          if (a = s, u = a.updateQueue, u !== null) {
            var T = a.stateNode;
            try {
              var D = u.shared.hiddenCallbacks;
              if (D !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < D.length; u++)
                  Bd(D[u], T);
            } catch (R) {
              Dt(a, a.return, R);
            }
          }
          m && f & 64 && Pm(s), hn(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && Im(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || km(s), tn(
            u,
            s,
            n
          ), m && a === null && f & 4 && Qr(s), hn(s, s.return);
          break;
        case 6:
          km(s);
          break;
        case 26:
          T = s.stateNode, s.memoizedState !== null || T === null || ee || Gc(
            Ll(T.ownerDocument),
            s.type,
            T
          ), tn(
            u,
            s,
            n
          ), m && a === null && f & 4 && Qr(s), hn(s, s.return);
          break;
        case 12:
          tn(
            u,
            s,
            n
          );
          break;
        case 31:
          tn(
            u,
            s,
            n
          ), m && f & 4 && cy(u, s);
          break;
        case 13:
          tn(
            u,
            s,
            n
          ), m && f & 4 && fy(u, s);
          break;
        case 22:
          s.memoizedState === null && tn(
            u,
            s,
            n
          ), hn(s, s.return);
          break;
        case 30:
          tn(
            u,
            s,
            n
          ), hn(s, s.return);
          break;
        case 7:
          hn(s, s.return);
        default:
          tn(
            u,
            s,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ac(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && yl(n));
  }
  function ic(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && yl(t));
  }
  function Ze(t, e, n, a) {
    var u = (n & 335544064) === n;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        yy(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else u && ay(e);
  }
  function yy(t, e, n, a) {
    var u = (n & 335544064) === n;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && fs(e);
    var s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ze(
          t,
          e,
          n,
          a
        ), s & 2048 && Ol(9, e);
        break;
      case 1:
        Ze(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        Ze(
          t,
          e,
          n,
          a
        ), u && tc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), s & 2048 && (s = null, e.alternate !== null && (s = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== s && (e.refCount++, s != null && yl(s)));
        break;
      case 12:
        if (s & 2048) {
          Ze(
            t,
            e,
            n,
            a
          ), s = e.stateNode;
          try {
            var f = e.memoizedProps, m = f.id, T = f.onPostCommit;
            typeof T == "function" && T(
              m,
              e.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Dt(e, e.return, D);
          }
        } else
          Ze(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        Ze(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        Ze(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, m = e.alternate, e.memoizedState !== null ? (u && m !== null && m.memoizedState === null && fs(m), f._visibility & 2 ? Ze(
          t,
          e,
          n,
          a
        ) : Nl(
          t,
          e
        )) : (u && m !== null && m.memoizedState !== null && fs(e), f._visibility & 2 ? Ze(
          t,
          e,
          n,
          a
        ) : (f._visibility |= 2, Mi(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && ac(m, e);
        break;
      case 24:
        Ze(
          t,
          e,
          n,
          a
        ), s & 2048 && ic(e.alternate, e);
        break;
      case 30:
        u && (s = e.alternate, s !== null && (mn(s.child, !0), mn(e.child, !0))), Ze(
          t,
          e,
          n,
          a
        );
        break;
      default:
        Ze(
          t,
          e,
          n,
          a
        );
    }
  }
  function Mi(t, e, n, a, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var s = t, f = e, m = n, T = a, D = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Mi(
            s,
            f,
            m,
            T,
            u
          ), Ol(8, f);
          break;
        case 23:
          break;
        case 22:
          var R = f.stateNode;
          f.memoizedState !== null ? R._visibility & 2 ? Mi(
            s,
            f,
            m,
            T,
            u
          ) : Nl(
            s,
            f
          ) : (R._visibility |= 2, Mi(
            s,
            f,
            m,
            T,
            u
          )), u && D & 2048 && ac(
            f.alternate,
            f
          );
          break;
        case 24:
          Mi(
            s,
            f,
            m,
            T,
            u
          ), u && D & 2048 && ic(f.alternate, f);
          break;
        default:
          Mi(
            s,
            f,
            m,
            T,
            u
          );
      }
      e = e.sibling;
    }
  }
  function Nl(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, u = a.flags;
        switch (a.tag) {
          case 22:
            Nl(n, a), u & 2048 && ac(
              a.alternate,
              a
            );
            break;
          case 24:
            Nl(n, a), u & 2048 && ic(a.alternate, a);
            break;
          default:
            Nl(n, a);
        }
        e = e.sibling;
      }
  }
  var Ya = 8192;
  function qa(t, e, n) {
    if (t.subtreeFlags & Ya)
      for (t = t.child; t !== null; )
        gy(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function gy(t, e, n) {
    switch (t.tag) {
      case 26:
        qa(
          t,
          e,
          n
        ), t.flags & Ya && (t.memoizedState !== null ? wT(
          n,
          $e,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Ag(n, t)));
        break;
      case 5:
        qa(
          t,
          e,
          n
        ), t.flags & Ya && (t = t.stateNode, (e & 335544128) === e && Ag(n, t));
        break;
      case 3:
      case 4:
        var a = $e;
        $e = Ll(t.stateNode.containerInfo), qa(
          t,
          e,
          n
        ), $e = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ya, Ya = 16777216, qa(
          t,
          e,
          n
        ), Ya = a) : qa(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Ya) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, we === null && (we = /* @__PURE__ */ new Map()), we.set(a, u);
        }
        qa(
          t,
          e,
          n
        );
        break;
      default:
        qa(
          t,
          e,
          n
        );
    }
  }
  function py(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function _l(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          ne = a, Sy(
            a,
            t
          );
        }
      py(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        vy(t), t = t.sibling;
  }
  function vy(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _l(t), t.flags & 2048 && aa(9, t, t.return);
        break;
      case 3:
        _l(t);
        break;
      case 12:
        _l(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ys(t)) : _l(t);
        break;
      default:
        _l(t);
    }
  }
  function ys(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          ne = a, Sy(
            a,
            t
          );
        }
      py(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          aa(8, e, e.return), ys(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, ys(e));
          break;
        default:
          ys(e);
      }
      t = t.sibling;
    }
  }
  function Sy(t, e) {
    for (; ne !== null; ) {
      var n = ne;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          aa(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          yl(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, ne = a;
      else
        t: for (n = t; ne !== null; ) {
          a = ne;
          var u = a.sibling, s = a.return;
          if (oy(a), a === n) {
            ne = null;
            break t;
          }
          if (u !== null) {
            u.return = s, ne = u;
            break t;
          }
          ne = s;
        }
    }
  }
  var RS = {
    getCacheForType: function(t) {
      var e = le(Qt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return le(Qt).controller.signal;
    }
  }, zS = typeof WeakMap == "function" ? WeakMap : Map, At = 0, _t = null, dt = null, yt = 0, Mt = 0, Ue = null, la = !1, Di = !1, lc = !1, Hn = 0, qt = 0, ua = 0, Xa = 0, gs = 0, Be = 0, Ci = 0, Vl = null, Me = null, uc = !1, ps = 0, Ty = 0, vs = 1 / 0, Ss = null, sa = null, Lt = 0, en = null, Qa = null, vn = 0, sc = 0, oc = null, by = null, Oi = null, Ri = null, zi = null, wl = 0, Ts = null;
  function je() {
    return (At & 2) !== 0 && yt !== 0 ? yt & -yt : F.T !== null ? vc() : xh();
  }
  function Ey() {
    if (Be === 0)
      if ((yt & 536870912) === 0 || ct) {
        var t = mu;
        mu <<= 1, (mu & 3932160) === 0 && (mu = 262144), Be = t;
      } else Be = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), Be;
  }
  function Ni(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = ng(
        On(t.memoizedProps, n)
      )), Ri === null && (Ri = []), Ri.push(e.bind(null, a));
    }
  }
  function De(t, e, n) {
    (t === _t && (Mt === 2 || Mt === 9) || t.cancelPendingCommit !== null) && (_i(t, 0), oa(
      t,
      yt,
      Be,
      !1
    )), el(t, n), ((At & 2) === 0 || t !== _t) && (t === _t && ((At & 2) === 0 && (Xa |= n), qt === 4 && oa(
      t,
      yt,
      Be,
      !1
    )), Sn(t));
  }
  function Ay(t, e, n) {
    if ((At & 6) !== 0) throw Error(o(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || tl(t, e), u = a ? VS(t, e) : cc(t, e, !0), s = a;
    do {
      if (u === 0) {
        Di && !a && oa(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, s && !NS(n)) {
          u = cc(t, e, !1), s = !1;
          continue;
        }
        if (u === 2) {
          if (s = e, t.errorRecoveryDisabledLanes & s)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var m = t;
              u = Vl;
              var T = m.current.memoizedState.isDehydrated;
              if (T && (_i(m, f).flags |= 256), f = cc(
                m,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (lc && !T) {
                  m.errorRecoveryDisabledLanes |= s, Xa |= s, u = 4;
                  break t;
                }
                s = Me, Me = u, s !== null && (Me === null ? Me = s : Me.push.apply(
                  Me,
                  s
                ));
              }
              u = f;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          _i(t, 0), oa(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, s = u, s) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              oa(
                a,
                e,
                Be,
                !la
              );
              break t;
            case 2:
              Me = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (u = ps + 300 - Oe(), 10 < u)) {
            if (oa(
              a,
              e,
              Be,
              !la
            ), gu(a, 0, !0) !== 0) break t;
            vn = e, a.timeoutHandle = Rc(
              xy.bind(
                null,
                a,
                n,
                Me,
                Ss,
                uc,
                e,
                Be,
                Xa,
                Ci,
                la,
                s,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          xy(
            a,
            n,
            Me,
            Ss,
            uc,
            e,
            Be,
            Xa,
            Ci,
            la,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sn(t);
  }
  function xy(t, e, n, a, u, s, f, m, T, D, R, V, x, O) {
    t.timeoutHandle = -1;
    var G = e.subtreeFlags, J = (s & 335544064) === s;
    if (V = null, (J || G & 8192 || (G & 16785408) === 16785408) && (V = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: rn
    }, we = null, gy(
      e,
      s,
      V
    ), J && (G = V, J = t.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (G.count++, G.waitingForViewTransition = !0, G = ql.bind(G), J.finished.then(G, G))), G = (s & 62914560) === s ? ps - Oe() : (s & 4194048) === s ? Ty - Oe() : 0, G = UT(
      V,
      G
    ), G !== null)) {
      vn = s, t.cancelPendingCommit = G(
        _y.bind(
          null,
          t,
          e,
          s,
          n,
          a,
          u,
          f,
          m,
          T,
          D,
          R,
          V,
          null,
          x,
          O
        )
      ), oa(t, s, f, !D);
      return;
    }
    _y(
      t,
      e,
      s,
      n,
      a,
      u,
      f,
      m,
      T,
      D,
      R,
      V
    );
  }
  function NS(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], s = u.getSnapshot;
          u = u.value;
          try {
            if (!_e(s(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = e.child, e.subtreeFlags & 16384 && n !== null)
        n.return = e, e = n;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function oa(t, e, n, a) {
    e = Sh(t, e), e &= ~gs, e &= ~Xa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var s = 31 - ze(u), f = 1 << s;
      a[s] = -1, u &= ~f;
    }
    n !== 0 && bh(t, n, e);
  }
  function bs() {
    return (At & 6) === 0 ? (Ul(0), !1) : !0;
  }
  function rc() {
    if (dt !== null) {
      if (Mt === 0)
        var t = dt.return;
      else
        t = dt, _n = Na = null, pr(t), vi = null, vl = 0, t = dt;
      for (; t !== null; )
        Jm(t.alternate, t), t = t.return;
      dt = null;
    }
  }
  function _i(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, eT(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), vn = 0, rc(), _t = t, dt = n = zn(t.current, null), yt = e, Mt = 0, Ue = null, la = !1, Di = tl(t, e), lc = !1, Ci = Be = gs = Xa = ua = qt = 0, Me = Vl = null, uc = !1, Hn = Sh(t, e), Ru(), n;
  }
  function My(t, e) {
    st = null, F.H = ts, e === pi || e === Gu ? (e = _d(), Mt = 3) : e === ir ? (e = _d(), Mt = 4) : Mt = e === _r ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ue = e, dt === null && (qt = 1, es(
      t,
      Ye(e, t.current)
    ));
  }
  function Dy() {
    var t = ue.current;
    return t === null ? !0 : (yt & 4194048) === yt ? me === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === me : !1;
  }
  function Cy() {
    var t = F.H;
    return F.H = ts, t === null ? ts : t;
  }
  function Oy() {
    var t = F.A;
    return F.A = RS, t;
  }
  function Es() {
    qt = 4, la || (yt & 4194048) !== yt && ue.current !== null || (Di = !0), (ua & 134217727) === 0 && (Xa & 134217727) === 0 || _t === null || oa(
      _t,
      yt,
      Be,
      !1
    );
  }
  function cc(t, e, n) {
    var a = At;
    At |= 2;
    var u = Cy(), s = Oy();
    (_t !== t || yt !== e) && (Ss = null, _i(t, e)), e = !1;
    var f = qt;
    t: do
      try {
        if (Mt !== 0 && dt !== null) {
          var m = dt, T = Ue;
          switch (Mt) {
            case 8:
              rc(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ue.current === null && (e = !0);
              var D = Mt;
              if (Mt = 0, Ue = null, Vi(t, m, T, D), n && Di) {
                f = 0;
                break t;
              }
              break;
            default:
              D = Mt, Mt = 0, Ue = null, Vi(t, m, T, D);
          }
        }
        _S(), f = qt;
        break;
      } catch (R) {
        My(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, _n = Na = null, At = a, F.H = u, F.A = s, dt === null && (_t = null, yt = 0, Ru()), f;
  }
  function _S() {
    for (; dt !== null; ) Ry(dt);
  }
  function VS(t, e) {
    var n = At;
    At |= 2;
    var a = Cy(), u = Oy();
    _t !== t || yt !== e ? (Ss = null, vs = Oe() + 500, _i(t, e)) : Di = tl(
      t,
      e
    );
    t: do
      try {
        if (Mt !== 0 && dt !== null) {
          e = dt;
          var s = Ue;
          e: switch (Mt) {
            case 1:
              Mt = 0, Ue = null, Vi(t, e, s, 1);
              break;
            case 2:
            case 9:
              if (zd(s)) {
                Mt = 0, Ue = null, zy(e);
                break;
              }
              e = function() {
                Mt !== 2 && Mt !== 9 || _t !== t || (Mt = 7), Sn(t);
              }, s.then(e, e);
              break t;
            case 3:
              Mt = 7;
              break t;
            case 4:
              Mt = 5;
              break t;
            case 7:
              zd(s) ? (Mt = 0, Ue = null, zy(e)) : (Mt = 0, Ue = null, Vi(t, e, s, 7));
              break;
            case 5:
              var f = null;
              switch (dt.tag) {
                case 26:
                  f = dt.memoizedState;
                case 5:
                case 27:
                  var m = dt;
                  if (f ? bg(f) : m.stateNode.complete) {
                    Mt = 0, Ue = null;
                    var T = m.sibling;
                    if (T !== null) dt = T;
                    else {
                      var D = m.return;
                      D !== null ? (dt = D, As(D)) : dt = null;
                    }
                    break e;
                  }
              }
              Mt = 0, Ue = null, Vi(t, e, s, 5);
              break;
            case 6:
              Mt = 0, Ue = null, Vi(t, e, s, 6);
              break;
            case 8:
              rc(), qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        wS();
        break;
      } catch (R) {
        My(t, R);
      }
    while (!0);
    return _n = Na = null, F.H = a, F.A = u, At = n, dt !== null ? 0 : (_t = null, yt = 0, Ru(), qt);
  }
  function wS() {
    for (; dt !== null && !Wv(); )
      Ry(dt);
  }
  function Ry(t) {
    var e = Zm(t.alternate, t, Hn);
    t.memoizedProps = t.pendingProps, e === null ? As(t) : dt = e;
  }
  function zy(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Hm(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = Hm(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        pr(e);
        var a = e;
        a === te && (ct ? (Uu(a), a.tag === 5 && a.stateNode != null && (Bt = a.stateNode)) : (Uu(a), ct = !0));
      default:
        Jm(n, e), e = dt = Sd(e, Hn), e = Zm(n, e, Hn);
    }
    t.memoizedProps = t.pendingProps, e === null ? As(t) : dt = e;
  }
  function Vi(t, e, n, a) {
    _n = Na = null, pr(e), vi = null, vl = 0;
    var u = e.return;
    try {
      if (bS(
        t,
        u,
        e,
        n,
        yt
      )) {
        qt = 1, es(
          t,
          Ye(n, t.current)
        ), dt = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw dt = u, s;
      qt = 1, es(
        t,
        Ye(n, t.current)
      ), dt = null;
      return;
    }
    e.flags & 32768 ? (ct || a === 1 ? t = !0 : Di || (yt & 536870912) !== 0 ? t = !1 : (la = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ue.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ny(e, t)) : As(e);
  }
  function As(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ny(
          e,
          la
        );
        return;
      }
      t = e.return;
      var n = MS(
        e.alternate,
        e,
        Hn
      );
      if (n !== null) {
        dt = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        dt = e;
        return;
      }
      dt = e = t;
    } while (e !== null);
    qt === 0 && (qt = 5);
  }
  function Ny(t, e) {
    do {
      var n = DS(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, dt = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        dt = t;
        return;
      }
      dt = t = n;
    } while (t !== null);
    qt = 6, dt = null;
  }
  function _y(t, e, n, a, u, s, f, m, T, D, R, V) {
    t.cancelPendingCommit = null;
    do
      xs();
    while (Lt !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === _t && (dt = _t = null, yt = 0), Qa = e, en = t, vn = n, oc = u, by = a, US(
        t,
        e,
        n,
        f,
        m,
        T,
        V
      );
    }
  }
  function US(t, e, n, a, u, s, f) {
    var m = e.lanes | e.childLanes;
    if (sc = m, m |= Zo, s1(
      t,
      n,
      m,
      a,
      u,
      s
    ), Ri = null, (n & 335544064) === n ? (zi = rS(t), a = 10262) : (zi = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, YS(hu, function() {
      return mc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), rs = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = F.T, F.T = null, u = it.p, it.p = 2, s = At, At |= 4;
      try {
        CS(t, e, n);
      } finally {
        At = s, it.p = u, F.T = a;
      }
    }
    Lt = 1, rs ? Oi = sT(
      f,
      t.containerInfo,
      zi,
      fc,
      hc,
      jS,
      dc,
      mc,
      BS
    ) : (fc(), hc(), dc());
  }
  function BS(t) {
    if (Lt !== 0) {
      var e = en.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function jS() {
    Lt === 3 && (Lt = 0, my(Qa, en), Lt = 4);
  }
  function fc() {
    if (Lt === 1) {
      Lt = 0;
      var t = en, e = Qa, n = vn, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = F.T, F.T = null;
        var u = it.p;
        it.p = 2;
        var s = At;
        At |= 4;
        try {
          zl = hs = !1, hy(e, t, n), n = Dc;
          var f = rd(t.containerInfo), m = n.focusedElem, T = n.selectionRange;
          if (f !== m && m && m.ownerDocument && od(
            m.ownerDocument.documentElement,
            m
          )) {
            if (T !== null && Go(m)) {
              var D = T.start, R = T.end;
              if (R === void 0 && (R = D), "selectionStart" in m)
                m.selectionStart = D, m.selectionEnd = Math.min(
                  R,
                  m.value.length
                );
              else {
                var V = m.ownerDocument || document, x = V && V.defaultView || window;
                if (x.getSelection) {
                  var O = x.getSelection(), G = m.textContent.length, J = Math.min(T.start, G), ot = T.end === void 0 ? J : Math.min(T.end, G);
                  !O.extend && J > ot && (f = ot, ot = J, J = f);
                  var M = sd(
                    m,
                    J
                  ), E = sd(
                    m,
                    ot
                  );
                  if (M && E && (O.rangeCount !== 1 || O.anchorNode !== M.node || O.anchorOffset !== M.offset || O.focusNode !== E.node || O.focusOffset !== E.offset)) {
                    var C = V.createRange();
                    C.setStart(M.node, M.offset), O.removeAllRanges(), J > ot ? (O.addRange(C), O.extend(E.node, E.offset)) : (C.setEnd(E.node, E.offset), O.addRange(C));
                  }
                }
              }
            }
            for (V = [], O = m; O = O.parentNode; )
              O.nodeType === 1 && V.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < V.length; m++) {
              var _ = V[m];
              _.element.scrollLeft = _.left, _.element.scrollTop = _.top;
            }
          }
          Yi = !!Mc, Dc = Mc = null;
        } finally {
          At = s, it.p = u, F.T = a;
        }
      }
      t.current = e, Lt = 2;
    }
  }
  function hc() {
    if (Lt === 2) {
      Lt = 0;
      var t = en, e = Qa, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = F.T, F.T = null;
        var a = it.p;
        it.p = 2;
        var u = At;
        At |= 4;
        try {
          uy(t, e.alternate, e);
        } finally {
          At = u, it.p = a, F.T = n;
        }
      }
      Lt = 3;
    }
  }
  function dc() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = Oi;
      Oi = null, Iv();
      var e = en, n = Qa, a = vn, u = by, s = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? Lt = 5 : (Lt = 0, Qa = en = null, Vy(e, e.pendingLanes)), s = e.pendingLanes, s === 0 && (sa = null), Eo(a), n = n.stateNode, Re && typeof Re.onCommitFiberRoot == "function")
        try {
          Re.onCommitFiberRoot(
            $i,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = F.T, s = it.p, it.p = 2, F.T = null;
        try {
          for (var f = e.onRecoverableError, m = 0; m < u.length; m++) {
            var T = u[m];
            f(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          F.T = n, it.p = s;
        }
      }
      if (u = Ri, f = zi, zi = null, u !== null && (Ri = null, f === null && (f = []), t !== null))
        for (T = 0; T < u.length; T++)
          n = (0, u[T])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (vn & 3) !== 0 && xs(), Sn(e), s = e.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? e === Ts ? wl++ : (wl = 0, Ts = e) : (wl = 0, Ts = null), Ul(0);
    }
  }
  function Vy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, yl(e)));
  }
  function xs() {
    return Oi !== null && (Oi.skipTransition(), Oi = null), fc(), hc(), dc(), mc();
  }
  function mc() {
    if (Lt !== 5) return !1;
    var t = en, e = sc;
    sc = 0;
    var n = Eo(vn), a = F.T, u = it.p;
    try {
      it.p = 32 > n ? 32 : n, F.T = null, n = oc, oc = null;
      var s = en, f = vn;
      if (Lt = 0, Qa = en = null, vn = 0, (At & 6) !== 0) throw Error(o(331));
      var m = At;
      if (At |= 4, vy(s.current), yy(
        s,
        s.current,
        f,
        n
      ), At = m, Ul(0, !1), Re && typeof Re.onPostCommitFiberRoot == "function")
        try {
          Re.onPostCommitFiberRoot($i, s);
        } catch {
        }
      return !0;
    } finally {
      it.p = u, F.T = a, Vy(t, e);
    }
  }
  function wy(t, e, n) {
    e = Ye(n, e), e = Nr(t.stateNode, e, 2), t = $n(t, e, 2), t !== null && (el(t, 2), Sn(t));
  }
  function Dt(t, e, n) {
    if (t.tag === 3)
      wy(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          wy(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (sa === null || !sa.has(a))) {
            t = Ye(n, t), n = zm(2), a = $n(e, n, 2), a !== null && (Nm(
              n,
              a,
              e,
              t
            ), el(a, 2), Sn(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function yc(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new zS();
      var u = /* @__PURE__ */ new Set();
      a.set(e, u);
    } else
      u = a.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(e, u));
    u.has(n) || (lc = !0, u.add(n), t = HS.bind(null, t, e, n), e.then(t, t));
  }
  function HS(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, _t === t && (yt & n) === n && ((qt === 4 || qt === 3 && (yt & 62914560) === yt && 300 > Oe() - ps) && (At & 2) === 0 ? _i(t, 0) : gs |= n, Ci === yt && (Ci = 0)), Sn(t);
  }
  function Uy(t, e) {
    e === 0 && (e = Th()), t = Oa(t, e), t !== null && (el(t, e), Sn(t));
  }
  function LS(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), Uy(t, n);
  }
  function GS(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(e), Uy(t, n);
  }
  function YS(t, e) {
    return vo(t, e);
  }
  var wi = null, Ui = null, gc = !1, Ms = !1, pc = !1, ra = 0;
  function Sn(t) {
    t !== Ui && t.next === null && (Ui === null ? wi = Ui = t : Ui = Ui.next = t), Ms = !0, gc || (gc = !0, XS());
  }
  function Ul(t, e) {
    if (!pc && Ms) {
      pc = !0;
      do
        for (var n = !1, a = wi; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var f = a.suspendedLanes, m = a.pingedLanes;
              s = (1 << 31 - ze(42 | t) + 1) - 1, s &= u & ~(f & ~m), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, Ly(a, s));
          } else
            s = yt, s = gu(
              a,
              a === _t ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || tl(a, s) || (n = !0, Ly(a, s));
          a = a.next;
        }
      while (n);
      pc = !1;
    }
  }
  function qS() {
    By();
  }
  function By() {
    Ms = gc = !1;
    var t = 0;
    ra !== 0 && tT() && (t = ra);
    for (var e = Oe(), n = null, a = wi; a !== null; ) {
      var u = a.next, s = jy(a, e);
      s === 0 ? (a.next = null, n === null ? wi = u : n.next = u, u === null && (Ui = n)) : (n = a, (t !== 0 || (s & 3) !== 0) && (Ms = !0)), a = u;
    }
    Lt !== 0 && Lt !== 5 || Ul(t), ra !== 0 && (ra = 0);
  }
  function jy(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, s = t.pendingLanes & -62914561; 0 < s; ) {
      var f = 31 - ze(s), m = 1 << f, T = u[f];
      T === -1 ? ((m & n) === 0 || (m & a) !== 0) && (u[f] = u1(m, e)) : T <= e && (t.expiredLanes |= m), s &= ~m;
    }
    if (e = _t, n = yt, n = gu(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, n === 0 || t === e && (Mt === 2 || Mt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && So(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || tl(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (a !== null && So(a), Eo(n)) {
        case 2:
        case 8:
          n = ph;
          break;
        case 32:
          n = hu;
          break;
        case 268435456:
          n = vh;
          break;
        default:
          n = hu;
      }
      return a = Hy.bind(null, t), n = vo(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && So(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Hy(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (xs() && t.callbackNode !== n)
      return null;
    var a = yt;
    return a = gu(
      t,
      t === _t ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Ay(t, a, e), jy(t, Oe()), t.callbackNode != null && t.callbackNode === n ? Hy.bind(null, t) : null);
  }
  function Ly(t, e) {
    if (xs()) return null;
    Ay(t, e, !0);
  }
  function XS() {
    nT(function() {
      (At & 6) !== 0 ? vo(
        gh,
        qS
      ) : By();
    });
  }
  function vc() {
    if (ra === 0) {
      var t = wa;
      t === 0 && (t = du, du <<= 1, (du & 261888) === 0 && (du = 256)), ra = t;
    }
    return ra;
  }
  function Gy(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : bu(t);
  }
  function QS(t, e, n, a, u) {
    if (e === "submit" && n && n.stateNode === u) {
      var s = Gy(
        (u[be] || null).action
      ), f = a.submitter;
      f && (e = (e = f[be] || null) ? Gy(e.formAction) : f.getAttribute("formAction"), e !== null && (s = e, f = null));
      var m = new Mu(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ra !== 0) {
                  var T = new FormData(u, f);
                  Dr(
                    n,
                    {
                      pending: !0,
                      data: T,
                      method: u.method,
                      action: s
                    },
                    null,
                    T
                  );
                }
              } else
                typeof s == "function" && (m.preventDefault(), T = new FormData(u, f), Dr(
                  n,
                  {
                    pending: !0,
                    data: T,
                    method: u.method,
                    action: s
                  },
                  s,
                  T
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Sc = 0; Sc < Qo.length; Sc++) {
    var Tc = Qo[Sc], ZS = Tc.toLowerCase(), KS = Tc[0].toUpperCase() + Tc.slice(1);
    We(
      ZS,
      "on" + KS
    );
  }
  We(hd, "onAnimationEnd"), We(dd, "onAnimationIteration"), We(md, "onAnimationStart"), We("dblclick", "onDoubleClick"), We("focusin", "onFocus"), We("focusout", "onBlur"), We(eS, "onTransitionRun"), We(nS, "onTransitionStart"), We(aS, "onTransitionCancel"), We(yd, "onTransitionEnd"), ai("onMouseEnter", ["mouseout", "mouseover"]), ai("onMouseLeave", ["mouseout", "mouseover"]), ai("onPointerEnter", ["pointerout", "pointerover"]), ai("onPointerLeave", ["pointerout", "pointerover"]), Ma(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ma(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ma("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ma(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ma(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ma(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Bl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), JS = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bl)
  );
  function Yy(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], u = a.event;
      a = a.listeners;
      t: {
        var s = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var m = a[f], T = m.instance, D = m.currentTarget;
            if (m = m.listener, T !== s && u.isPropagationStopped())
              break t;
            s = m, u.currentTarget = D;
            try {
              s(u);
            } catch (R) {
              Ou(R);
            }
            u.currentTarget = null, s = T;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (m = a[f], T = m.instance, D = m.currentTarget, m = m.listener, T !== s && u.isPropagationStopped())
              break t;
            s = m, u.currentTarget = D;
            try {
              s(u);
            } catch (R) {
              Ou(R);
            }
            u.currentTarget = null, s = T;
          }
      }
    }
  }
  function mt(t, e) {
    var n = e[Dh];
    n === void 0 && (n = e[Dh] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (qy(e, t, 2, !1), n.add(a));
  }
  function bc(t, e, n) {
    var a = 0;
    e && (a |= 4), qy(
      n,
      t,
      a,
      e
    );
  }
  var Ds = "_reactListening" + Math.random().toString(36).slice(2);
  function Ec(t) {
    if (!t[Ds]) {
      t[Ds] = !0, Rh.forEach(function(n) {
        n !== "selectionchange" && (JS.has(n) || bc(n, !1, t), bc(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ds] || (e[Ds] = !0, bc("selectionchange", !1, e));
    }
  }
  function qy(t, e, n, a) {
    switch (Ng(e)) {
      case 2:
        var u = LT;
        break;
      case 8:
        u = GT;
        break;
      default:
        u = qc;
    }
    n = u.bind(
      null,
      e,
      n,
      t
    ), u = void 0, !zo || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, n, !0) : u !== void 0 ? t.addEventListener(e, n, {
      passive: u
    }) : t.addEventListener(e, n, !1);
  }
  function Ac(t, e, n, a, u) {
    var s = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var m = a.stateNode.containerInfo;
          if (m === u) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var T = f.tag;
              if ((T === 3 || T === 4) && f.stateNode.containerInfo === u)
                return;
              f = f.return;
            }
          for (; m !== null; ) {
            if (f = xa(m), f === null) return;
            if (T = f.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              a = s = f;
              continue t;
            }
            m = m.parentNode;
          }
        }
        a = a.return;
      }
    qh(function() {
      var D = s, R = Oo(n), V = [];
      t: {
        var x = gd.get(t);
        if (x !== void 0) {
          var O = Mu, G = t;
          switch (t) {
            case "keypress":
              if (Au(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = N1;
              break;
            case "focusin":
              G = "focus", O = wo;
              break;
            case "focusout":
              G = "blur", O = wo;
              break;
            case "beforeblur":
            case "afterblur":
              O = wo;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = Zh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = S1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = B1;
              break;
            case hd:
            case dd:
            case md:
              O = E1;
              break;
            case yd:
              O = H1;
              break;
            case "scroll":
            case "scrollend":
              O = p1;
              break;
            case "wheel":
              O = G1;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = x1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Jh;
              break;
            case "submit":
              O = w1;
              break;
            case "toggle":
            case "beforetoggle":
              O = q1;
          }
          var J = (e & 4) !== 0, ot = !J && (t === "scroll" || t === "scrollend"), M = J ? x !== null ? x + "Capture" : null : x;
          J = [];
          for (var E = D, C; E !== null; ) {
            var _ = E;
            if (C = _.stateNode, _ = _.tag, _ !== 5 && _ !== 26 && _ !== 27 || C === null || M === null || (_ = il(E, M), _ != null && J.push(
              jl(E, _, C)
            )), ot) break;
            E = E.return;
          }
          0 < J.length && (x = new O(
            x,
            G,
            null,
            n,
            R
          ), V.push({ event: x, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (O = t === "mouseover" || t === "pointerover", x = t === "mouseout" || t === "pointerout", O && n !== Co && (G = n.relatedTarget || n.fromElement) && (xa(G) || G[ti]))
            break t;
          (x || O) && (G = R.window === R ? R : (O = R.ownerDocument) ? O.defaultView || O.parentWindow : window, x ? (O = n.relatedTarget || n.toElement, x = D, O = O ? xa(O) : null, O !== null && (ot = d(O), J = O.tag, O !== ot || J !== 5 && J !== 27 && J !== 6) && (O = null)) : (x = null, O = D), x !== O && (J = Zh, _ = "onMouseLeave", M = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (J = Jh, _ = "onPointerLeave", M = "onPointerEnter", E = "pointer"), ot = x == null ? G : al(x), C = O == null ? G : al(O), G = new J(
            _,
            E + "leave",
            x,
            n,
            R
          ), G.target = ot, G.relatedTarget = C, _ = null, xa(R) === D && (J = new J(
            M,
            E + "enter",
            O,
            n,
            R
          ), J.target = C, J.relatedTarget = ot, _ = J), ot = _, J = x && O ? ft(
            x,
            O,
            PS
          ) : null, x !== null && Xy(
            V,
            G,
            x,
            J,
            !1
          ), O !== null && ot !== null && Xy(
            V,
            ot,
            O,
            J,
            !0
          )));
        }
        t: {
          if (x = D ? al(D) : window, O = x.nodeName && x.nodeName.toLowerCase(), O === "select" || O === "input" && x.type === "file")
            var Q = ed;
          else if ($h(x))
            if (nd)
              Q = I1;
            else {
              Q = k1;
              var gt = F1;
            }
          else
            O = x.nodeName, !O || O.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? D && Do(D.elementType) && (Q = ed) : Q = W1;
          if (Q && (Q = Q(t, D))) {
            td(
              V,
              Q,
              n,
              R
            );
            break t;
          }
          gt && gt(t, x, D);
        }
        switch (gt = D ? al(D) : window, t) {
          case "focusin":
            ($h(gt) || gt.contentEditable === "true") && (ri = gt, Yo = D, hl = null);
            break;
          case "focusout":
            hl = Yo = ri = null;
            break;
          case "mousedown":
            qo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qo = !1, cd(V, n, R);
            break;
          case "selectionchange":
            if (tS) break;
          case "keydown":
          case "keyup":
            cd(V, n, R);
        }
        var k;
        if (Bo)
          t: {
            switch (t) {
              case "compositionstart":
                var nt = "onCompositionStart";
                break t;
              case "compositionend":
                nt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                nt = "onCompositionUpdate";
                break t;
            }
            nt = void 0;
          }
        else
          oi ? Wh(t, n) && (nt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (nt = "onCompositionStart");
        nt && (Ph && n.locale !== "ko" && (oi || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && oi && (k = Xh()) : (Qn = R, No = "value" in Qn ? Qn.value : Qn.textContent, oi = !0)), gt = Cs(D, nt), 0 < gt.length && (nt = new Kh(
          nt,
          t,
          null,
          n,
          R
        ), V.push({ event: nt, listeners: gt }), k ? nt.data = k : (k = Ih(n), k !== null && (nt.data = k)))), (k = Q1 ? Z1(t, n) : K1(t, n)) && (nt = Cs(D, "onBeforeInput"), 0 < nt.length && (gt = new Kh(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          R
        ), V.push({
          event: gt,
          listeners: nt
        }), gt.data = k)), QS(
          V,
          t,
          D,
          n,
          R
        );
      }
      Yy(V, e);
    });
  }
  function jl(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Cs(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var u = t, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = il(t, n), u != null && a.unshift(
        jl(t, u, s)
      ), u = il(t, e), u != null && a.push(
        jl(t, u, s)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function PS(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Xy(t, e, n, a, u) {
    for (var s = e._reactName, f = []; n !== null && n !== a; ) {
      var m = n, T = m.alternate, D = m.stateNode;
      if (m = m.tag, T !== null && T === a) break;
      m !== 5 && m !== 26 && m !== 27 || D === null || (T = D, u ? (D = il(n, s), D != null && f.unshift(
        jl(n, D, T)
      )) : u || (D = il(n, s), D != null && f.push(
        jl(n, D, T)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var FS = /\r\n?/g, kS = /\u0000|\uFFFD/g;
  function Qy(t) {
    return (typeof t == "string" ? t : "" + t).replace(FS, `
`).replace(kS, "");
  }
  function Zy(t, e) {
    return e = Qy(e), Qy(t) === e;
  }
  function Ct(t, e, n, a, u, s) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || li(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && li(t, "" + a);
        else return;
        break;
      case "className":
        Tu(t, "class", a);
        break;
      case "tabIndex":
        Tu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tu(t, n, a);
        break;
      case "style":
        Gh(t, a, s);
        return;
      case "data":
        if (e !== "object") {
          Tu(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = bu(a), t.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (e !== "input" && Ct(t, e, "name", u.name, u, null), Ct(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ct(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ct(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ct(t, e, "encType", u.encType, u, null), Ct(t, e, "method", u.method, u, null), Ct(t, e, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = bu(a), t.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (t.onclick = rn);
        return;
      case "onScroll":
        a != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && mt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            (s != null ? s.__html : void 0) !== n && (t.innerHTML = n);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
          t.removeAttribute("xlink:href");
          break;
        }
        n = bu(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, a) : t.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, a) : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(n, a) : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(n) : t.setAttribute(n, a);
        break;
      case "popover":
        mt("beforetoggle", t), mt("toggle", t), Su(t, "popover", a);
        break;
      case "xlinkActuate":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Dn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Dn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Su(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = y1.get(n) || n, Su(t, n, a);
        else return;
    }
    bt = !0;
  }
  function xc(t, e, n, a, u, s) {
    switch (n) {
      case "style":
        Gh(t, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            (s != null ? s.__html : void 0) !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") li(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          li(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && mt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = rn);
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
        if (!zh.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), s = n.slice(2, u ? n.length - 7 : void 0), e = t[be] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(s, e, u), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(s, a, u);
              break t;
            }
            bt = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : Su(t, n, a);
          }
        return;
    }
    bt = !0;
  }
  function re(t, e, n) {
    switch (e) {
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
        mt("error", t), mt("load", t);
        var a = !1, u = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var f = n[s];
            if (f != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ct(t, e, s, f, n, null);
              }
          }
        u && Ct(t, e, "srcSet", n.srcSet, n, null), a && Ct(t, e, "src", n.src, n, null);
        return;
      case "input":
        mt("invalid", t);
        var m = s = f = u = null, T = null, D = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var R = n[a];
            if (R != null)
              switch (a) {
                case "name":
                  u = R;
                  break;
                case "type":
                  f = R;
                  break;
                case "checked":
                  T = R;
                  break;
                case "defaultChecked":
                  D = R;
                  break;
                case "value":
                  s = R;
                  break;
                case "defaultValue":
                  m = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ct(t, e, a, R, n, null);
              }
          }
        Bh(
          t,
          s,
          m,
          T,
          D,
          f,
          u,
          !1
        );
        return;
      case "select":
        mt("invalid", t), a = f = s = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (m = n[u], m != null))
            switch (u) {
              case "value":
                s = m;
                break;
              case "defaultValue":
                f = m;
                break;
              case "multiple":
                a = m;
              default:
                Ct(t, e, u, m, n, null);
            }
        e = s, n = f, t.multiple = !!a, e != null ? ii(t, !!a, e, !1) : n != null && ii(t, !!a, n, !0);
        return;
      case "textarea":
        mt("invalid", t), s = u = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (m = n[f], m != null))
            switch (f) {
              case "value":
                a = m;
                break;
              case "defaultValue":
                u = m;
                break;
              case "children":
                s = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                Ct(t, e, f, m, n, null);
            }
        Hh(t, a, u, s);
        return;
      case "option":
        for (T in n)
          if (n.hasOwnProperty(T) && (a = n[T], a != null))
            switch (T) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ct(t, e, T, a, n, null);
            }
        return;
      case "dialog":
        mt("beforetoggle", t), mt("toggle", t), mt("cancel", t), mt("close", t);
        break;
      case "iframe":
      case "object":
        mt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Bl.length; a++)
          mt(Bl[a], t);
        break;
      case "image":
        mt("error", t), mt("load", t);
        break;
      case "details":
        mt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        mt("error", t), mt("load", t);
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
        for (D in n)
          if (n.hasOwnProperty(D) && (a = n[D], a != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ct(t, e, D, a, n, null);
            }
        return;
      default:
        if (Do(e)) {
          for (R in n)
            n.hasOwnProperty(R) && (a = n[R], a !== void 0 && xc(
              t,
              e,
              R,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (a = n[m], a != null && Ct(t, e, m, a, n, null));
  }
  var WS = {};
  function IS(t, e, n, a) {
    switch (e) {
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
        var u = null, s = null, f = null, m = null, T = null, D = null, R = null;
        for (O in n) {
          var V = n[O];
          if (n.hasOwnProperty(O) && V != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = V;
              default:
                a.hasOwnProperty(O) || Ct(t, e, O, null, a, V);
            }
        }
        for (var x in a) {
          var O = a[x];
          if (V = n[x], a.hasOwnProperty(x) && (O != null || V != null))
            switch (x) {
              case "type":
                O !== V && (bt = !0), s = O;
                break;
              case "name":
                O !== V && (bt = !0), u = O;
                break;
              case "checked":
                O !== V && (bt = !0), D = O;
                break;
              case "defaultChecked":
                O !== V && (bt = !0), R = O;
                break;
              case "value":
                O !== V && (bt = !0), f = O;
                break;
              case "defaultValue":
                O !== V && (bt = !0), m = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, e));
                break;
              default:
                O !== V && Ct(
                  t,
                  e,
                  x,
                  O,
                  a,
                  V
                );
            }
        }
        xo(
          t,
          f,
          m,
          T,
          D,
          R,
          s,
          u
        );
        return;
      case "select":
        O = f = m = x = null;
        for (s in n)
          if (T = n[s], n.hasOwnProperty(s) && T != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                O = T;
              default:
                a.hasOwnProperty(s) || Ct(
                  t,
                  e,
                  s,
                  null,
                  a,
                  T
                );
            }
        for (u in a)
          if (s = a[u], T = n[u], a.hasOwnProperty(u) && (s != null || T != null))
            switch (u) {
              case "value":
                s !== T && (bt = !0), x = s;
                break;
              case "defaultValue":
                s !== T && (bt = !0), m = s;
                break;
              case "multiple":
                s !== T && (bt = !0), f = s;
              default:
                s !== T && Ct(
                  t,
                  e,
                  u,
                  s,
                  a,
                  T
                );
            }
        e = m, n = f, a = O, x != null ? ii(t, !!n, x, !1) : !!a != !!n && (e != null ? ii(t, !!n, e, !0) : ii(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = x = null;
        for (m in n)
          if (u = n[m], n.hasOwnProperty(m) && u != null && !a.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ct(t, e, m, null, a, u);
            }
        for (f in a)
          if (u = a[f], s = n[f], a.hasOwnProperty(f) && (u != null || s != null))
            switch (f) {
              case "value":
                u !== s && (bt = !0), x = u;
                break;
              case "defaultValue":
                u !== s && (bt = !0), O = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== s && Ct(t, e, f, u, a, s);
            }
        jh(t, x, O);
        return;
      case "option":
        for (var G in n)
          if (x = n[G], n.hasOwnProperty(G) && x != null && !a.hasOwnProperty(G))
            switch (G) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ct(
                  t,
                  e,
                  G,
                  null,
                  a,
                  x
                );
            }
        for (T in a)
          if (x = a[T], O = n[T], a.hasOwnProperty(T) && x !== O && (x != null || O != null))
            switch (T) {
              case "selected":
                x !== O && (bt = !0), t.selected = x && typeof x != "function" && typeof x != "symbol";
                break;
              default:
                Ct(
                  t,
                  e,
                  T,
                  x,
                  a,
                  O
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
        for (var J in n)
          x = n[J], n.hasOwnProperty(J) && x != null && !a.hasOwnProperty(J) && Ct(t, e, J, null, a, x);
        for (D in a)
          if (x = a[D], O = n[D], a.hasOwnProperty(D) && x !== O && (x != null || O != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, e));
                break;
              default:
                Ct(
                  t,
                  e,
                  D,
                  x,
                  a,
                  O
                );
            }
        return;
      default:
        if (Do(e)) {
          for (var ot in n)
            x = n[ot], n.hasOwnProperty(ot) && x !== void 0 && !a.hasOwnProperty(ot) && xc(
              t,
              e,
              ot,
              void 0,
              a,
              x
            );
          for (R in a)
            x = a[R], O = n[R], !a.hasOwnProperty(R) || x === O || x === void 0 && O === void 0 || xc(
              t,
              e,
              R,
              x,
              a,
              O
            );
          return;
        }
    }
    for (var M in n)
      x = n[M], n.hasOwnProperty(M) && x != null && !a.hasOwnProperty(M) && Ct(t, e, M, null, a, x);
    for (V in a)
      x = a[V], O = n[V], !a.hasOwnProperty(V) || x === O || x == null && O == null || Ct(t, e, V, x, a, O);
  }
  function Ky(t) {
    switch (t) {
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
  function $S() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], s = u.transferSize, f = u.initiatorType, m = u.duration;
        if (s && m && Ky(f)) {
          for (f = 0, m = u.responseEnd, a += 1; a < n.length; a++) {
            var T = n[a], D = T.startTime;
            if (D > m) break;
            var R = T.transferSize, V = T.initiatorType;
            R && Ky(V) && (T = T.responseEnd, f += R * (T < m ? 1 : (m - D) / (T - D)));
          }
          if (--a, e += 8 * (s + f) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Mc = null, Dc = null;
  function Hl(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Jy(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Py(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Fy(t, e, n, a) {
    return n = Hl(
      n
    ).createElement(t), n[ie] = a, n[be] = e, re(n, t, e), $t(n), n;
  }
  function Cc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Oc = null;
  function tT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Oc ? !1 : (Oc = t, !0) : (Oc = null, !1);
  }
  var Rc = typeof setTimeout == "function" ? setTimeout : void 0, eT = typeof clearTimeout == "function" ? clearTimeout : void 0, ky = typeof Promise == "function" ? Promise : void 0, Wy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Rc, nT = typeof queueMicrotask == "function" ? queueMicrotask : typeof ky < "u" ? function(t) {
    return ky.resolve(null).then(t).catch(aT);
  } : Rc;
  function aT(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ca(t) {
    return t === "head";
  }
  function Iy(t, e) {
    var n = e, a = 0;
    do {
      var u = n.nextSibling;
      if (t.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(u), qi(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          jc(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, jc(n);
          for (var s = n.firstChild; s; ) {
            var f = s.nextSibling, m = s.nodeName;
            s[nl] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = f;
          }
        } else
          n === "body" && jc(t.ownerDocument.body);
      n = u;
    } while (n);
    qi(e);
  }
  function $y(t, e) {
    var n = t;
    t = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
      n = a;
    } while (n);
  }
  function tg(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var u = a = 0; u < e.length; u++) {
          var s = e[u];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function eg(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function iT(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function zc(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return iT(e, n, t);
  }
  function lT(t) {
    return t.documentElement.clientHeight;
  }
  function uT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function sT(t, e, n, a, u, s, f, m, T) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = D.startViewTransition({
        update: function() {
          var x = D.defaultView, O = x.navigation && x.navigation.transition, G = D.fonts.status;
          a();
          var J = [];
          if (G === "loaded" && (lT(D), D.fonts.status === "loading" && J.push(D.fonts.ready)), G = J.length, t !== null)
            for (var ot = t.suspenseyImages, M = 0, E = 0; E < ot.length; E++) {
              var C = ot[E];
              if (!C.complete) {
                var _ = C.getBoundingClientRect();
                if (0 < _.bottom && 0 < _.right && _.top < x.innerHeight && _.left < x.innerWidth) {
                  if (M += Eg(C), M > zs) {
                    J.length = G;
                    break;
                  }
                  C = new Promise(
                    uT.bind(C)
                  ), J.push(C);
                }
              }
            }
          if (0 < J.length)
            return x = Promise.race([
              Promise.all(J),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(u, u), (O ? Promise.allSettled([O.finished, x]) : x).then(s, s);
          if (u(), O)
            return O.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      D.__reactViewTransition = R;
      var V = [];
      return R.ready.then(
        function() {
          for (var x = D.documentElement.getAnimations({
            subtree: !0
          }), O = 0; O < x.length; O++) {
            var G = x[O], J = G.effect, ot = J.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              V.push(G), G = J.getKeyframes();
              for (var M = ot = void 0, E = !0, C = 0; C < G.length; C++) {
                var _ = G[C], Q = _.width;
                if (ot === void 0) ot = Q;
                else if (ot !== Q) {
                  E = !1;
                  break;
                }
                if (Q = _.height, M === void 0) M = Q;
                else if (M !== Q) {
                  E = !1;
                  break;
                }
                delete _.width, delete _.height, _.transform === "none" && delete _.transform;
              }
              E && ot !== void 0 && M !== void 0 && (J.setKeyframes(G), E = getComputedStyle(
                J.target,
                J.pseudoElement
              ), E.width !== ot || E.height !== M) && (E = G[0], E.width = ot, E.height = M, E = G[G.length - 1], E.width = ot, E.height = M, J.setKeyframes(G));
            }
          }
          f();
        },
        function(x) {
          D.__reactViewTransition === R && (D.__reactViewTransition = null);
          try {
            if (typeof x == "object" && x !== null)
              switch (x.name) {
                case "InvalidStateError":
                  (x.message === "View transition was skipped because document visibility state is hidden." || x.message === "Skipping view transition because document visibility state has become hidden." || x.message === "Skipping view transition because viewport size changed." || x.message === "Transition was aborted because of invalid state") && (x = null);
              }
            x !== null && T(x);
          } finally {
            a(), u(), f();
          }
        }
      ), R.finished.finally(function() {
        for (var x = 0; x < V.length; x++)
          V[x].cancel();
        D.__reactViewTransition === R && (D.__reactViewTransition = null), m();
      }), R;
    } catch {
      return a(), u(), f(), null;
    }
  }
  function Za(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Za.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Z({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Za.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < n.length; u++) {
      var s = n[u].effect;
      s !== null && s.target === t && s.pseudoElement === e && a.push(n[u]);
    }
    return a;
  }, Za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ng(t) {
    return {
      name: t,
      group: new Za("group", t),
      imagePair: new Za("image-pair", t),
      old: new Za("old", t),
      new: new Za("new", t)
    };
  }
  function He(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  He.prototype.addEventListener = function(t, e, n) {
    var a = null, u = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (ig(s, t, e, n) === -1) {
        var f = this, m = e;
        n != null && typeof n != "boolean" && n.once === !0 && (m = function(T) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), a !== null && (u = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = Bi(n), s.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: m,
          cleanup: u
        }), g(
          this._fragmentFiber.child,
          !1,
          oT,
          t,
          m,
          a
        );
      }
      this._eventListeners = s;
    }
  };
  function oT(t, e, n, a) {
    return w(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  He.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = ig(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var u = a[e];
      n = u.attachedListener;
      var s = u.cleanup;
      u = Bi(u.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        rT,
        t,
        n,
        u
      ), a.splice(e, 1), s !== null && s();
    }
  };
  function rT(t, e, n, a) {
    return w(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function Bi(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function ag(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function ig(t, e, n, a) {
    if (t.length === 0) return -1;
    a = ag(a);
    for (var u = 0; u < t.length; u++) {
      var s = t[u];
      if (s.type === e && s.listener === n && ag(s.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  He.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = w(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          a.addEventListener(
            s.type,
            s.attachedListener,
            Bi(s.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (u = 0; u < n.length; u++)
          s = n[u], a.removeEventListener(
            s.type,
            s.attachedListener,
            Bi(s.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, He.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      lg,
      t,
      void 0,
      void 0
    );
  };
  function lg(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), bT(t, e));
  }
  He.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      Nc,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !lg(e[n], t); n--) ;
  };
  function Nc(t, e) {
    return e.push(t), !1;
  }
  He.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = w(t), t = Hl(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      cT,
      t,
      void 0,
      void 0
    ));
  };
  function cT(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  He.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      fT,
      t,
      void 0,
      void 0
    );
  };
  function fT(t, e) {
    return t.tag === 6 || (t = w(t), e.observe(t)), !1;
  }
  He.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        hT,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < nn.length; n++) {
        var a = nn[n];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : nn[e++] = a;
      }
      nn.length = e;
    }
  };
  function hT(t, e) {
    return t.tag === 6 || (t = w(t), e.unobserve(t)), !1;
  }
  var nn = [], _c = !1;
  function dT(t, e, n) {
    nn.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), _c || (_c = !0, ET(function() {
      _c = !1;
      var a = nn;
      nn = [];
      for (var u = 0; u < a.length; u++) {
        var s = a[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  He.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      mT,
      t,
      void 0,
      void 0
    ), t;
  };
  function mT(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = w(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  He.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : w(e).getRootNode(t);
  }, He.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      Nc,
      n,
      void 0,
      void 0
    );
    var a = w(e);
    if (n.length === 0) {
      if (n = a, z(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (n = e);
      }
      e = this._fragmentFiber;
      var u = a = n.compareDocumentPosition(t);
      return n === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(e)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = w(n).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = w(n[0]), u = w(n[n.length - 1]);
    var s = z(this._fragmentFiber) ? e.parentElement : a;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = s.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), m = u.compareDocumentPosition(t), T = f & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = a && s && f & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || s && u === t || T || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !s && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || yT(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function yT(t, e, n, a, u) {
    var s = xa(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!s)
        t: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === e || s.alternate === e)) {
              n = !0;
              break t;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = u.ownerDocument, u === s || u === s.documentElement || u === s.body;
      t: {
        for (s = e, e = b(e); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== e && s.alternate !== e)) {
            s = !0;
            break t;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!s) && !(e = s === n) && (e = ft(
      n,
      s,
      et
    ), e === null ? e = !1 : (g(
      e,
      !0,
      Y,
      s,
      n
    ), s = j, j = null, e = s !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!s) && !(e = s === a) && (e = ft(
      a,
      s,
      et
    ), e === null ? e = !1 : (g(
      e,
      !0,
      X,
      s,
      a
    ), s = j, L = j = null, e = s !== null)), e) : !1;
  }
  function ug(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  He.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      Nc,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var a = N(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || b(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = w(a), ug(t, n);
        return;
      }
      if (a = w(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = n ? e.length - 1 : 0; a !== (n ? -1 : e.length); ) {
      var u = e[a];
      u.tag === 6 ? (u = w(u), ug(u, n)) : w(u).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function gT(t, e) {
    return t = w(t), sg(t, e), !1;
  }
  function sg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function og(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          Bi(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(s) {
      for (var f = 0, m = 0; m < nn.length; m++) {
        var T = nn[m];
        (T.fragmentInstance !== e || T.observer !== s || T.instance !== t) && (nn[f++] = T);
      }
      nn.length = f, s.observe(t);
    }), sg(t, e));
  }
  function pT(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          Bi(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? dT(
        e,
        s,
        t
      ) : s.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Vc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vc(n), vu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function vT(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var u = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[nl])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (s = t.getAttribute("rel"), s === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (s !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (s = t.getAttribute("src"), (s !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && s && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var s = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === s)
          return t;
      } else return t;
      if (t = Ke(t.nextSibling), t === null) break;
    }
    return null;
  }
  function ST(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function rg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function wc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Uc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function TT(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Ke(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Bc = null;
  function cg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Ke(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function fg(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else n !== "/$" && n !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function bT(t, e) {
    function n() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function ET(t) {
    Wy(function() {
      Wy(function(e) {
        return t(e);
      });
    });
  }
  function hg(t, e, n) {
    switch (e = Hl(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function dg(t, e, n) {
    for (var a in n) {
      var u = n[a];
      n.hasOwnProperty(a) && u != null && Ct(t, e, a, null, WS, u);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === rn && (t.onclick = null), vu(t);
  }
  function jc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    vu(t);
  }
  var Je = /* @__PURE__ */ new Map(), mg = /* @__PURE__ */ new Set();
  function Ll(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ln = it.d;
  it.d = {
    f: AT,
    r: xT,
    D: MT,
    C: DT,
    L: CT,
    m: OT,
    X: zT,
    S: RT,
    M: NT
  };
  function AT() {
    var t = Ln.f(), e = bs();
    return t || e;
  }
  function xT(t) {
    var e = ei(t);
    e !== null && e.tag === 5 && e.type === "form" ? gm(e) : Ln.r(t);
  }
  var ji = typeof document > "u" ? null : document;
  function yg(t, e, n) {
    var a = ji;
    if (a && typeof e == "string" && e) {
      var u = Le(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), mg.has(u) || (mg.add(u), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(u) === null && (e = a.createElement("link"), re(e, "link", t), $t(e), a.head.appendChild(e)));
    }
  }
  function MT(t) {
    Ln.D(t), yg("dns-prefetch", t, null);
  }
  function DT(t, e) {
    Ln.C(t, e), yg("preconnect", t, e);
  }
  function CT(t, e, n) {
    Ln.L(t, e, n);
    var a = ji;
    if (a && t && e) {
      var u = 'link[rel="preload"][as="' + Le(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + Le(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + Le(
        n.imageSizes
      ) + '"]')) : u += '[href="' + Le(t) + '"]';
      var s = u;
      switch (e) {
        case "style":
          s = Hi(t);
          break;
        case "script":
          s = Li(t);
      }
      if (!(Je.has(s) || (t = Z(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Je.set(s, t), a.querySelector(u) !== null || e === "style" && a.querySelector(Gl(s)) || e === "script" && a.querySelector(Yl(s))))) {
        var f = a.createElement("link");
        re(f, "link", t), e === "style" && (f[pu] = !0, f.onload = f.onerror = function() {
          Oh(f);
        }), $t(f), a.head.appendChild(f);
      }
    }
  }
  function OT(t, e) {
    Ln.m(t, e);
    var n = ji;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + Le(a) + '"][href="' + Le(t) + '"]', s = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Li(t);
      }
      if (!Je.has(s) && (t = Z({ rel: "modulepreload", href: t }, e), Je.set(s, t), n.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Yl(s)))
              return;
        }
        a = n.createElement("link"), re(a, "link", t), $t(a), n.head.appendChild(a);
      }
    }
  }
  function RT(t, e, n) {
    Ln.S(t, e, n);
    var a = ji;
    if (a && t) {
      var u = ni(a).hoistableStyles, s = Hi(t);
      e = e || "default";
      var f = u.get(s);
      if (!f) {
        var m = { loading: 0, preload: null };
        if (f = a.querySelector(
          Gl(s)
        ))
          m.loading = 5;
        else {
          t = Z(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Je.get(s)) && Hc(t, n);
          var T = f = a.createElement("link");
          $t(T), re(T, "link", t), T._p = new Promise(function(D, R) {
            T.onload = D, T.onerror = R;
          }), T.addEventListener("load", function() {
            m.loading |= 1;
          }), T.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, Os(f, e, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: m
        }, u.set(s, f);
      }
    }
  }
  function zT(t, e) {
    Ln.X(t, e);
    var n = ji;
    if (n && t) {
      var a = ni(n).hoistableScripts, u = Li(t), s = a.get(u);
      s || (s = n.querySelector(Yl(u)), s || (t = Z({ src: t, async: !0 }, e), (e = Je.get(u)) && Lc(t, e), s = n.createElement("script"), $t(s), re(s, "link", t), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function NT(t, e) {
    Ln.M(t, e);
    var n = ji;
    if (n && t) {
      var a = ni(n).hoistableScripts, u = Li(t), s = a.get(u);
      s || (s = n.querySelector(Yl(u)), s || (t = Z({ src: t, async: !0, type: "module" }, e), (e = Je.get(u)) && Lc(t, e), s = n.createElement("script"), $t(s), re(s, "link", t), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function gg(t, e, n, a) {
    var u = (u = Yn.current) ? Ll(u) : null;
    if (!u) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Hi(n.href), e = ni(
          u
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = Hi(n.href);
          var s = ni(
            u
          ).hoistableStyles, f = s.get(t);
          if (f || (u = u.ownerDocument || u, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(t, f), (s = u.querySelector(
            Gl(t)
          )) ? s._p || (f.instance = s, f.state.loading = 5) : (s = Je.get(t), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Je.set(t, s)), _T(
            u,
            t,
            s,
            f.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return f;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = Li(n), e = ni(
          u
        ).hoistableScripts, a = e.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function Hi(t) {
    return 'href="' + Le(t) + '"';
  }
  function Gl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function pg(t) {
    return Z({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function _T(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[pu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[pu] = !0, e.onload = e.onerror = Oh.bind(null, e), re(e, "link", n), $t(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Li(t) {
    return '[src="' + Le(t) + '"]';
  }
  function Yl(t) {
    return "script[async]" + t;
  }
  function vg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Le(n.href) + '"]'
          );
          if (a)
            return e.instance = a, $t(a), a;
          var u = Z({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), $t(a), re(a, "style", u), Os(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          u = Hi(n.href);
          var s = t.querySelector(
            Gl(u)
          );
          if (s)
            return e.state.loading |= 4, e.instance = s, $t(s), s;
          a = pg(n), (u = Je.get(u)) && Hc(a, u), s = (t.ownerDocument || t).createElement("link"), $t(s);
          var f = s;
          return f._p = new Promise(function(m, T) {
            f.onload = m, f.onerror = T;
          }), re(s, "link", a), e.state.loading |= 4, Os(s, n.precedence, t), e.instance = s;
        case "script":
          return s = Li(n.src), (u = t.querySelector(
            Yl(s)
          )) ? (e.instance = u, $t(u), u) : (a = n, (u = Je.get(s)) && (a = Z({}, n), Lc(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), $t(u), re(u, "link", a), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Os(a, n.precedence, t));
    return e.instance;
  }
  function Os(t, e, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, s = u, f = 0; f < a.length; f++) {
      var m = a[f];
      if (m.dataset.precedence === e) s = m;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(t, s.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Hc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Lc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Rs = null;
  function Sg(t, e, n) {
    if (Rs === null) {
      var a = /* @__PURE__ */ new Map(), u = Rs = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = Rs, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), u = 0; u < n.length; u++) {
      var s = n[u];
      if (!(s[nl] || s[ie] || t === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = s.getAttribute(e) || "";
        f = t + f;
        var m = a.get(f);
        m ? m.push(s) : a.set(f, [s]);
      }
    }
    return a;
  }
  function Gc(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function VT(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Tg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function bg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Eg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ag(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Eg(e), t.suspenseyImages.push(e)), t = BT.bind(t), e.decode().then(t, t));
  }
  function wT(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = Hi(a.href), s = e.querySelector(
          Gl(u)
        );
        if (s) {
          e = s._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ql.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = s, $t(s);
          return;
        }
        s = e.ownerDocument || e, a = pg(a), (u = Je.get(u)) && Hc(a, u), s = s.createElement("link"), $t(s);
        var f = s;
        f._p = new Promise(function(m, T) {
          f.onload = m, f.onerror = T;
        }), re(s, "link", a), n.instance = s;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = ql.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var zs = 0;
  function UT(t, e) {
    return t.stylesheets && t.count === 0 && _s(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && _s(t, t.stylesheets), t.unsuspend) {
          var s = t.unsuspend;
          t.unsuspend = null, s();
        }
      }, 6e4 + e);
      0 < t.imgBytes && zs === 0 && (zs = 62500 * $S());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && _s(t, t.stylesheets), t.unsuspend)) {
            var s = t.unsuspend;
            t.unsuspend = null, s();
          }
        },
        (t.imgBytes > zs ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function xg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) _s(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ql() {
    this.count--, xg(this);
  }
  function BT() {
    this.imgCount--, xg(this);
  }
  var Ns = null;
  function _s(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ns = /* @__PURE__ */ new Map(), e.forEach(jT, t), Ns = null, ql.call(t));
  }
  function jT(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Ns.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Ns.set(t, n);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var f = u[s];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      u = e.instance, f = u.getAttribute("data-precedence"), s = n.get(f) || a, s === a && n.set(null, u), n.set(f, u), this.count++, a = ql.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), s ? s.parentNode.insertBefore(u, s.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Gi = {
    $$typeof: zt,
    Provider: null,
    Consumer: null,
    _currentValue: xn,
    _currentValue2: xn,
    _threadCount: 0
  };
  function HT(t, e, n, a, u, s, f, m, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = To(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = To(0), this.hiddenUpdates = To(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Mg(t, e, n, a, u, s, f, m, T, D, R, V) {
    return t = new HT(
      t,
      e,
      n,
      f,
      T,
      D,
      R,
      V,
      m
    ), e = 1, s === !0 && (e |= 24), s = Ee(3, null, null, e), t.current = s, s.stateNode = t, e = er(), e.refCount++, t.pooledCache = e, e.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, lr(s), t;
  }
  function Dg(t) {
    return t ? (t = hi, t) : hi;
  }
  function Cg(t, e, n, a, u, s) {
    u = Dg(u), a.context === null ? a.context = u : a.pendingContext = u, a = In(e), a.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (a.callback = s), n = $n(t, a, e), n !== null && (De(n, t, e), Sl(n, t, e));
  }
  function Og(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Yc(t, e) {
    Og(t, e), (t = t.alternate) && Og(t, e);
  }
  function Rg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oa(t, 67108864);
      e !== null && De(e, t, 67108864), Yc(t, 67108864);
    }
  }
  function zg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = je();
      e = bo(e);
      var n = Oa(t, e);
      n !== null && De(n, t, e), Yc(t, e);
    }
  }
  var Yi = !0;
  function LT(t, e, n, a) {
    var u = F.T;
    F.T = null;
    var s = it.p;
    try {
      it.p = 2, qc(t, e, n, a);
    } finally {
      it.p = s, F.T = u;
    }
  }
  function GT(t, e, n, a) {
    var u = F.T;
    F.T = null;
    var s = it.p;
    try {
      it.p = 8, qc(t, e, n, a);
    } finally {
      it.p = s, F.T = u;
    }
  }
  function qc(t, e, n, a) {
    if (Yi) {
      var u = Xc(a);
      if (u === null)
        Ac(
          t,
          e,
          a,
          Vs,
          n
        ), _g(t, a);
      else if (qT(
        u,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (_g(t, a), e & 4 && -1 < YT.indexOf(t)) {
        for (; u !== null; ) {
          var s = ei(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var f = Aa(s.pendingLanes);
                  if (f !== 0) {
                    var m = s;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; f; ) {
                      var T = 1 << 31 - ze(f);
                      m.entanglements[1] |= T, f &= ~T;
                    }
                    Sn(s), (At & 6) === 0 && (vs = Oe() + 500, Ul(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Oa(s, 2), m !== null && De(m, s, 2), bs(), Yc(s, 2);
            }
          if (s = Xc(a), s === null && Ac(
            t,
            e,
            a,
            Vs,
            n
          ), s === u) break;
          u = s;
        }
        u !== null && a.stopPropagation();
      } else
        Ac(
          t,
          e,
          a,
          null,
          n
        );
    }
  }
  function Xc(t) {
    return t = Oo(t), Qc(t);
  }
  var Vs = null;
  function Qc(t) {
    if (Vs = null, t = xa(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = y(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Vs = t, null;
  }
  function Ng(t) {
    switch (t) {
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
        switch ($v()) {
          case gh:
            return 2;
          case ph:
            return 8;
          case hu:
          case t1:
            return 32;
          case vh:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Zc = !1, fa = null, ha = null, da = null, Xl = /* @__PURE__ */ new Map(), Ql = /* @__PURE__ */ new Map(), ma = [], YT = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _g(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        fa = null;
        break;
      case "dragenter":
      case "dragleave":
        ha = null;
        break;
      case "mouseover":
      case "mouseout":
        da = null;
        break;
      case "pointerover":
      case "pointerout":
        Xl.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ql.delete(e.pointerId);
    }
  }
  function Zl(t, e, n, a, u, s) {
    return t === null || t.nativeEvent !== s ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [u]
    }, e !== null && (e = ei(e), e !== null && Rg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function qT(t, e, n, a, u) {
    switch (e) {
      case "focusin":
        return fa = Zl(
          fa,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return ha = Zl(
          ha,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return da = Zl(
          da,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var s = u.pointerId;
        return Xl.set(
          s,
          Zl(
            Xl.get(s) || null,
            t,
            e,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return s = u.pointerId, Ql.set(
          s,
          Zl(
            Ql.get(s) || null,
            t,
            e,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Vg(t) {
    var e = xa(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, Mh(t.priority, function() {
              zg(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = y(n), e !== null) {
            t.blockedOn = e, Mh(t.priority, function() {
              zg(n);
            });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ws(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Xc(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Co = a, n.target.dispatchEvent(a), Co = null;
      } else
        return e = ei(n), e !== null && Rg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function wg(t, e, n) {
    ws(t) && n.delete(e);
  }
  function XT() {
    Zc = !1, fa !== null && ws(fa) && (fa = null), ha !== null && ws(ha) && (ha = null), da !== null && ws(da) && (da = null), Xl.forEach(wg), Ql.forEach(wg);
  }
  function Us(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Zc || (Zc = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      XT
    )));
  }
  var Bs = null;
  function Ug(t) {
    Bs !== t && (Bs = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        Bs === t && (Bs = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], u = t[e + 2];
          if (typeof a != "function") {
            if (Qc(a || n) === null)
              continue;
            break;
          }
          var s = ei(n);
          s !== null && (t.splice(e, 3), e -= 3, Dr(
            s,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function qi(t) {
    function e(T) {
      return Us(T, t);
    }
    fa !== null && Us(fa, t), ha !== null && Us(ha, t), da !== null && Us(da, t), Xl.forEach(e), Ql.forEach(e);
    for (var n = 0; n < ma.length; n++) {
      var a = ma[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ma.length && (n = ma[0], n.blockedOn === null); )
      Vg(n), n.blockedOn === null && ma.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], s = n[a + 1], f = u[be] || null;
        if (typeof s == "function")
          f || Ug(n);
        else if (f) {
          var m = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, f = s[be] || null)
              m = f.formAction;
            else if (Qc(u) !== null) continue;
          } else m = f.action;
          typeof m == "function" ? n[a + 1] = m : (n.splice(a, 3), a -= 3), Ug(n);
        }
      }
  }
  function Bg() {
    function t(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(f) {
            return u = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      u !== null && (u(), u = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), u !== null && (u(), u = null);
      };
    }
  }
  function Kc(t) {
    this._internalRoot = t;
  }
  js.prototype.render = Kc.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var n = e.current, a = je();
    Cg(n, a, t, e, null, null);
  }, js.prototype.unmount = Kc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Cg(t.current, 2, null, t, null, null), bs(), e[ti] = null;
    }
  };
  function js(t) {
    this._internalRoot = t;
  }
  js.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = xh();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < ma.length && e !== 0 && e < ma[n].priority; n++) ;
      ma.splice(n, 0, t), n === 0 && Vg(t);
    }
  };
  var jg = l.version;
  if (jg !== "19.3.1")
    throw Error(
      o(
        527,
        jg,
        "19.3.1"
      )
    );
  it.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = S(e), t = t !== null ? p(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var QT = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: F,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hs.isDisabled && Hs.supportsFiber)
      try {
        $i = Hs.inject(
          QT
        ), Re = Hs;
      } catch {
      }
  }
  return Jl.createRoot = function(t, e) {
    if (!c(t)) throw Error(o(299));
    var n = !1, a = "", u = Dm, s = Cm, f = Om;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (s = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Mg(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      u,
      s,
      f,
      Bg
    ), t[ti] = e.current, Ec(t), new Kc(e);
  }, Jl.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(o(299));
    var a = !1, u = "", s = Dm, f = Cm, m = Om, T = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), e = Mg(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      u,
      T,
      s,
      f,
      m,
      Bg
    ), e.context = Dg(null), n = e.current, a = je(), a = bo(a), u = In(a), u.callback = null, $n(n, u, a), n = a, e.current.lanes = n, el(e, n), Sn(e), t[ti] = e.current, Ec(t), new js(e);
  }, Jl.version = "19.3.1", Jl;
}
var Jg;
function tb() {
  if (Jg) return Pc.exports;
  Jg = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (l) {
        console.error(l);
      }
  }
  return i(), Pc.exports = $T(), Pc.exports;
}
var eb = tb(), ut = Yf();
const hp = ut.createContext({});
function nb(i) {
  const l = ut.useRef(null);
  return l.current === null && (l.current = i()), l.current;
}
const ab = typeof window < "u", ib = ab ? ut.useLayoutEffect : ut.useEffect, qf = /* @__PURE__ */ ut.createContext(null);
function Xf(i, l) {
  i.indexOf(l) === -1 && i.push(l);
}
function Ws(i, l) {
  const r = i.indexOf(l);
  r > -1 && i.splice(r, 1);
}
const An = (i, l, r) => r > l ? l : r < i ? i : r;
function Pg(i, l) {
  return l ? `${i}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${l}` : i;
}
let iu = () => {
}, va = () => {
};
var fp;
typeof process < "u" && ((fp = process.env) == null ? void 0 : fp.NODE_ENV) !== "production" && (iu = (i, l, r) => {
  !i && typeof console < "u" && console.warn(Pg(l, r));
}, va = (i, l, r) => {
  if (!i)
    throw new Error(Pg(l, r));
});
const Sa = {}, dp = (i) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i), mp = (i) => typeof i == "object" && i !== null, yp = (i) => /^0[^.\s]+$/u.test(i);
// @__NO_SIDE_EFFECTS__
function gp(i) {
  let l;
  return () => (l === void 0 && (l = i()), l);
}
const Fe = /* @__NO_SIDE_EFFECTS__ */ (i) => i, lu = (...i) => i.reduce((l, r) => (o) => r(l(o))), tu = /* @__NO_SIDE_EFFECTS__ */ (i, l, r) => {
  const o = l - i;
  return o ? (r - i) / o : 1;
};
class Qf {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return Xf(this.subscriptions, l), () => Ws(this.subscriptions, l);
  }
  notify(l, r, o) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1)
        this.subscriptions[0](l, r, o);
      else
        for (let d = 0; d < c; d++) {
          const h = this.subscriptions[d];
          h && h(l, r, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Ce = /* @__NO_SIDE_EFFECTS__ */ (i) => i * 1e3, Pe = /* @__NO_SIDE_EFFECTS__ */ (i) => i / 1e3, pp = /* @__NO_SIDE_EFFECTS__ */ (i, l) => l ? i * (1e3 / l) : 0, vp = (i, l, r) => (((1 - 3 * r + 3 * l) * i + (3 * r - 6 * l)) * i + 3 * l) * i, lb = 1e-7, ub = 12;
function sb(i, l, r, o, c) {
  let d, h, y = 0;
  do
    h = l + (r - l) / 2, d = vp(h, o, c) - i, d > 0 ? r = h : l = h;
  while (Math.abs(d) > lb && ++y < ub);
  return h;
}
// @__NO_SIDE_EFFECTS__
function uu(i, l, r, o) {
  if (i === l && r === o)
    return Fe;
  const c = (d) => sb(d, 0, 1, i, r);
  return (d) => d === 0 || d === 1 ? d : vp(c(d), l, o);
}
const Sp = /* @__NO_SIDE_EFFECTS__ */ (i) => (l) => l <= 0.5 ? i(2 * l) / 2 : (2 - i(2 * (1 - l))) / 2, Tp = /* @__NO_SIDE_EFFECTS__ */ (i) => (l) => 1 - i(1 - l), bp = /* @__PURE__ */ uu(0.33, 1.53, 0.69, 0.99), Zf = /* @__PURE__ */ Tp(bp), Ep = /* @__PURE__ */ Sp(Zf), Ap = (i) => i >= 1 ? 1 : (i *= 2) < 1 ? 0.5 * Zf(i) : 0.5 * (2 - Math.pow(2, -10 * (i - 1))), Kf = (i) => 1 - Math.sin(Math.acos(i)), xp = /* @__PURE__ */ Tp(Kf), Mp = /* @__PURE__ */ Sp(Kf), ob = /* @__PURE__ */ uu(0.42, 0, 1, 1), rb = /* @__PURE__ */ uu(0, 0, 0.58, 1), Dp = /* @__PURE__ */ uu(0.42, 0, 0.58, 1), cb = /* @__NO_SIDE_EFFECTS__ */ (i) => Array.isArray(i) && typeof i[0] != "number", Cp = /* @__NO_SIDE_EFFECTS__ */ (i) => Array.isArray(i) && typeof i[0] == "number", Fg = {
  linear: Fe,
  easeIn: ob,
  easeInOut: Dp,
  easeOut: rb,
  circIn: Kf,
  circInOut: Mp,
  circOut: xp,
  backIn: Zf,
  backInOut: Ep,
  backOut: bp,
  anticipate: Ap
}, fb = (i) => typeof i == "string", kg = (i) => {
  if (/* @__PURE__ */ Cp(i)) {
    va(i.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [l, r, o, c] = i;
    return /* @__PURE__ */ uu(l, r, o, c);
  } else if (fb(i))
    return va(Fg[i] !== void 0, `Invalid easing type '${i}'`, "invalid-easing-type"), Fg[i];
  return i;
}, Ls = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function hb(i) {
  let l = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), o = !1, c = !1;
  const d = /* @__PURE__ */ new WeakSet();
  let h = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function y(S) {
    d.has(S) && (v.schedule(S), i()), S(h);
  }
  const v = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (S, p = !1, g = !1) => {
      const z = g && o ? l : r;
      return p && d.add(S), z.add(S), S;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (S) => {
      r.delete(S), d.delete(S);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (S) => {
      if (h = S, o) {
        c = !0;
        return;
      }
      o = !0;
      const p = l;
      l = r, r = p, l.forEach(y), l.clear(), o = !1, c && (c = !1, v.process(S));
    }
  };
  return v;
}
const db = 40;
function Op(i, l) {
  let r = !1, o = !0;
  const c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => r = !0, h = Ls.reduce((Y, X) => (Y[X] = hb(d), Y), {}), { setup: y, read: v, resolveKeyframes: S, preUpdate: p, update: g, preRender: b, render: z, postRender: N } = h, U = () => {
    const Y = Sa.useManualTiming, X = Y ? c.timestamp : performance.now();
    r = !1, Y || (c.delta = o ? 1e3 / 60 : Math.max(Math.min(X - c.timestamp, db), 1)), c.timestamp = X, c.isProcessing = !0, y.process(c), v.process(c), S.process(c), p.process(c), g.process(c), b.process(c), z.process(c), N.process(c), c.isProcessing = !1, r && l && (o = !1, i(U));
  }, w = () => {
    r = !0, o = !0, c.isProcessing || i(U);
  };
  return { schedule: Ls.reduce((Y, X) => {
    const et = h[X];
    return Y[X] = (ft, Z = !1, q = !1) => (r || w(), et.schedule(ft, Z, q)), Y;
  }, {}), cancel: (Y) => {
    for (let X = 0; X < Ls.length; X++)
      h[Ls[X]].cancel(Y);
  }, state: c, steps: h };
}
const { schedule: wt, cancel: Ta, state: fe, steps: $c } = /* @__PURE__ */ Op(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Fe, !0);
let Xs;
function mb() {
  Xs = void 0;
}
const Se = {
  now: () => (Xs === void 0 && Se.set(fe.isProcessing || Sa.useManualTiming ? fe.timestamp : performance.now()), Xs),
  set: (i) => {
    Xs = i, queueMicrotask(mb);
  }
}, Rp = (i) => (l) => typeof l == "string" && l.startsWith(i), zp = /* @__PURE__ */ Rp("--"), yb = /* @__PURE__ */ Rp("var(--"), Jf = (i) => yb(i) ? gb.test(i.split("/*")[0].trim()) : !1, gb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Wg(i) {
  return typeof i != "string" ? !1 : i.split("/*")[0].includes("var(--");
}
const Fi = {
  test: (i) => typeof i == "number",
  parse: parseFloat,
  transform: (i) => i
}, eu = {
  ...Fi,
  transform: (i) => An(0, 1, i)
}, Gs = {
  ...Fi,
  default: 1
}, kl = (i) => Math.round(i * 1e5) / 1e5, Pf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function pb(i) {
  return i == null;
}
const vb = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Ff = (i, l) => (r) => !!(typeof r == "string" && vb.test(r) && r.startsWith(i) || l && !pb(r) && Object.prototype.hasOwnProperty.call(r, l)), Np = (i, l, r) => (o) => {
  if (typeof o != "string")
    return o;
  const [c, d, h, y] = o.match(Pf);
  return {
    [i]: parseFloat(c),
    [l]: parseFloat(d),
    [r]: parseFloat(h),
    alpha: y !== void 0 ? parseFloat(y) : 1
  };
}, Sb = (i) => An(0, 255, i), tf = {
  ...Fi,
  transform: (i) => Math.round(Sb(i))
}, Pa = {
  test: /* @__PURE__ */ Ff("rgb", "red"),
  parse: /* @__PURE__ */ Np("red", "green", "blue"),
  transform: ({ red: i, green: l, blue: r, alpha: o = 1 }) => "rgba(" + tf.transform(i) + ", " + tf.transform(l) + ", " + tf.transform(r) + ", " + kl(eu.transform(o)) + ")"
};
function Tb(i) {
  let l = "", r = "", o = "", c = "";
  return i.length > 5 ? (l = i.substring(1, 3), r = i.substring(3, 5), o = i.substring(5, 7), c = i.substring(7, 9)) : (l = i.substring(1, 2), r = i.substring(2, 3), o = i.substring(3, 4), c = i.substring(4, 5), l += l, r += r, o += o, c += c), {
    red: parseInt(l, 16),
    green: parseInt(r, 16),
    blue: parseInt(o, 16),
    alpha: c ? parseInt(c, 16) / 255 : 1
  };
}
const gf = {
  test: /* @__PURE__ */ Ff("#"),
  parse: Tb,
  transform: Pa.transform
}, su = /* @__NO_SIDE_EFFECTS__ */ (i) => ({
  test: (l) => typeof l == "string" && l.endsWith(i) && l.split(" ").length === 1,
  parse: parseFloat,
  transform: (l) => `${l}${i}`
}), Gn = /* @__PURE__ */ su("deg"), En = /* @__PURE__ */ su("%"), P = /* @__PURE__ */ su("px"), bb = /* @__PURE__ */ su("vh"), Eb = /* @__PURE__ */ su("vw"), Ig = {
  ...En,
  parse: (i) => En.parse(i) / 100,
  transform: (i) => En.transform(i * 100)
}, Qi = {
  test: /* @__PURE__ */ Ff("hsl", "hue"),
  parse: /* @__PURE__ */ Np("hue", "saturation", "lightness"),
  transform: ({ hue: i, saturation: l, lightness: r, alpha: o = 1 }) => "hsla(" + Math.round(i) + ", " + En.transform(kl(l)) + ", " + En.transform(kl(r)) + ", " + kl(eu.transform(o)) + ")"
}, Pt = {
  test: (i) => Pa.test(i) || gf.test(i) || Qi.test(i),
  parse: (i) => Pa.test(i) ? Pa.parse(i) : Qi.test(i) ? Qi.parse(i) : gf.parse(i),
  transform: (i) => typeof i == "string" ? i : i.hasOwnProperty("red") ? Pa.transform(i) : Qi.transform(i),
  getAnimatableNone: (i) => {
    const l = Pt.parse(i);
    return l.alpha = 0, Pt.transform(l);
  }
}, Ab = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function xb(i) {
  var l, r;
  return isNaN(i) && typeof i == "string" && (((l = i.match(Pf)) == null ? void 0 : l.length) || 0) + (((r = i.match(Ab)) == null ? void 0 : r.length) || 0) > 0;
}
const _p = "number", Vp = "color", Mb = "var", Db = "var(", $g = "${}", Cb = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Ji(i) {
  const l = i.toString(), r = [], o = {
    color: [],
    number: [],
    var: []
  }, c = [];
  let d = 0;
  const y = l.replace(Cb, (v) => (Pt.test(v) ? (o.color.push(d), c.push(Vp), r.push(Pt.parse(v))) : v.startsWith(Db) ? (o.var.push(d), c.push(Mb), r.push(v)) : (o.number.push(d), c.push(_p), r.push(parseFloat(v))), ++d, $g)).split($g);
  return { values: r, split: y, indexes: o, types: c };
}
function Ob(i) {
  return Ji(i).values;
}
function wp({ split: i, types: l }) {
  const r = i.length;
  return (o) => {
    let c = "";
    for (let d = 0; d < r; d++)
      if (c += i[d], o[d] !== void 0) {
        const h = l[d];
        h === _p ? c += kl(o[d]) : h === Vp ? c += Pt.transform(o[d]) : c += o[d];
      }
    return c;
  };
}
function Rb(i) {
  return wp(Ji(i));
}
const zb = (i) => typeof i == "number" ? 0 : Pt.test(i) ? Pt.getAnimatableNone(i) : i, Nb = (i, l) => typeof i == "number" ? l != null && l.trim().endsWith("/") ? i : 0 : zb(i);
function _b(i) {
  const l = Ji(i);
  return wp(l)(l.values.map((o, c) => Nb(o, l.split[c])));
}
const un = {
  test: xb,
  parse: Ob,
  createTransformer: Rb,
  getAnimatableNone: _b
};
function ef(i, l, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? i + (l - i) * 6 * r : r < 1 / 2 ? l : r < 2 / 3 ? i + (l - i) * (2 / 3 - r) * 6 : i;
}
function Vb({ hue: i, saturation: l, lightness: r, alpha: o }) {
  i /= 360, l /= 100, r /= 100;
  let c = 0, d = 0, h = 0;
  if (!l)
    c = d = h = r;
  else {
    const y = r < 0.5 ? r * (1 + l) : r + l - r * l, v = 2 * r - y;
    c = ef(v, y, i + 1 / 3), d = ef(v, y, i), h = ef(v, y, i - 1 / 3);
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: o
  };
}
function Is(i, l) {
  return (r) => r > 0 ? l : i;
}
const Vt = (i, l, r) => i + (l - i) * r, nf = (i, l, r) => {
  const o = i * i, c = r * (l * l - o) + o;
  return c < 0 ? 0 : Math.sqrt(c);
}, wb = [gf, Pa, Qi], Ub = (i) => wb.find((l) => l.test(i));
function t0(i) {
  const l = Ub(i);
  if (iu(!!l, `'${i}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !l)
    return !1;
  let r = l.parse(i);
  return l === Qi && (r = Vb(r)), r;
}
const e0 = (i, l) => {
  const r = t0(i), o = t0(l);
  if (!r || !o)
    return Is(i, l);
  const c = { ...r };
  return (d) => (c.red = nf(r.red, o.red, d), c.green = nf(r.green, o.green, d), c.blue = nf(r.blue, o.blue, d), c.alpha = Vt(r.alpha, o.alpha, d), Pa.transform(c));
}, pf = /* @__PURE__ */ new Set(["none", "hidden"]);
function Bb(i, l) {
  return pf.has(i) ? (r) => r <= 0 ? i : l : (r) => r >= 1 ? l : i;
}
function jb(i, l) {
  return (r) => Vt(i, l, r);
}
function kf(i) {
  return typeof i == "number" ? jb : typeof i == "string" ? Jf(i) ? Is : Pt.test(i) ? e0 : Gb : Array.isArray(i) ? Up : typeof i == "object" ? Pt.test(i) ? e0 : Hb : Is;
}
function Up(i, l) {
  const r = [...i], o = r.length, c = i.map((d, h) => kf(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < o; h++)
      r[h] = c[h](d);
    return r;
  };
}
function Hb(i, l) {
  const r = { ...i, ...l }, o = {};
  for (const c in r)
    i[c] !== void 0 && l[c] !== void 0 && (o[c] = kf(i[c])(i[c], l[c]));
  return (c) => {
    for (const d in o)
      r[d] = o[d](c);
    return r;
  };
}
function Lb(i, l) {
  const r = [], o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < l.values.length; c++) {
    const d = l.types[c], h = i.indexes[d][o[d]], y = i.values[h] ?? 0;
    r[c] = y, o[d]++;
  }
  return r;
}
const Gb = (i, l) => {
  const r = un.createTransformer(l), o = Ji(i), c = Ji(l);
  return o.indexes.var.length === c.indexes.var.length && o.indexes.color.length === c.indexes.color.length && o.indexes.number.length >= c.indexes.number.length ? pf.has(i) && !c.values.length || pf.has(l) && !o.values.length ? Bb(i, l) : lu(Up(Lb(o, c), c.values), r) : (iu(!0, `Complex values '${i}' and '${l}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Is(i, l));
};
function Bp(i, l, r) {
  return typeof i == "number" && typeof l == "number" && typeof r == "number" ? Vt(i, l, r) : kf(i)(i, l);
}
const Yb = (i) => {
  const l = ({ timestamp: r }) => i(r);
  return {
    start: (r = !0) => wt.update(l, r),
    stop: () => Ta(l),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => fe.isProcessing ? fe.timestamp : Se.now()
  };
}, jp = (i, l, r = 10) => {
  let o = "";
  const c = Math.max(Math.round(l / r), 2);
  for (let d = 0; d < c; d++)
    o += Math.round(i(d / (c - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${o.substring(0, o.length - 2)})`;
}, $s = 2e4;
function Wf(i) {
  let l = 0;
  const r = 50;
  let o = i.next(l);
  for (; !o.done && l < $s; )
    l += r, o = i.next(l);
  return l >= $s ? 1 / 0 : l;
}
function qb(i, l = 100, r) {
  const o = r({ ...i, keyframes: [0, l] }), c = Math.min(Wf(o), $s);
  return {
    type: "keyframes",
    ease: (d) => o.next(c * d).value / l,
    duration: /* @__PURE__ */ Pe(c)
  };
}
const Gt = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function vf(i, l) {
  return i * Math.sqrt(1 - l * l);
}
const Xb = 12;
function Qb(i, l, r) {
  let o = r;
  for (let c = 1; c < Xb; c++)
    o = o - i(o) / l(o);
  return o;
}
const af = 1e-3;
function Zb({ duration: i = Gt.duration, bounce: l = Gt.bounce, velocity: r = Gt.velocity, mass: o = Gt.mass }) {
  let c, d;
  iu(i <= /* @__PURE__ */ Ce(Gt.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let h = 1 - l;
  h = An(Gt.minDamping, Gt.maxDamping, h), i = An(Gt.minDuration, Gt.maxDuration, /* @__PURE__ */ Pe(i)), h < 1 ? (c = (S) => {
    const p = S * h, g = p * i, b = p - r, z = vf(S, h), N = Math.exp(-g);
    return af - b / z * N;
  }, d = (S) => {
    const g = S * h * i, b = g * r + r, z = Math.pow(h, 2) * Math.pow(S, 2) * i, N = Math.exp(-g), U = vf(Math.pow(S, 2), h);
    return (-c(S) + af > 0 ? -1 : 1) * ((b - z) * N) / U;
  }) : (c = (S) => {
    const p = Math.exp(-S * i), g = (S - r) * i + 1;
    return -af + p * g;
  }, d = (S) => {
    const p = Math.exp(-S * i), g = (r - S) * (i * i);
    return p * g;
  });
  const y = 5 / i, v = Qb(c, d, y);
  if (i = /* @__PURE__ */ Ce(i), isNaN(v))
    return {
      stiffness: Gt.stiffness,
      damping: Gt.damping,
      duration: i
    };
  {
    const S = Math.pow(v, 2) * o;
    return {
      stiffness: S,
      damping: h * 2 * Math.sqrt(o * S),
      duration: i
    };
  }
}
const Kb = ["duration", "bounce"], Jb = ["stiffness", "damping", "mass"];
function n0(i, l) {
  return l.some((r) => i[r] !== void 0);
}
function Pb(i) {
  let l = {
    velocity: Gt.velocity,
    stiffness: Gt.stiffness,
    damping: Gt.damping,
    mass: Gt.mass,
    isResolvedFromDuration: !1,
    ...i
  };
  if (!n0(i, Jb) && n0(i, Kb))
    if (l.velocity = 0, i.visualDuration) {
      const r = i.visualDuration, o = 2 * Math.PI / (r * 1.2), c = o * o, d = 2 * An(0.05, 1, 1 - (i.bounce || 0)) * Math.sqrt(c);
      l = {
        ...l,
        mass: Gt.mass,
        stiffness: c,
        damping: d
      };
    } else {
      const r = Zb({ ...i, velocity: 0 });
      l = {
        ...l,
        ...r,
        mass: Gt.mass
      }, l.isResolvedFromDuration = !0;
    }
  return l;
}
function to(i = Gt.visualDuration, l = Gt.bounce) {
  const r = typeof i != "object" ? {
    visualDuration: i,
    keyframes: [0, 1],
    bounce: l
  } : i;
  let { restSpeed: o, restDelta: c } = r;
  const d = r.keyframes[0], h = r.keyframes[r.keyframes.length - 1], y = { done: !1, value: d }, { stiffness: v, damping: S, mass: p, duration: g, velocity: b, isResolvedFromDuration: z } = Pb({
    ...r,
    velocity: -/* @__PURE__ */ Pe(r.velocity || 0)
  }), N = b || 0, U = S / (2 * Math.sqrt(v * p)), w = h - d, j = /* @__PURE__ */ Pe(Math.sqrt(v / p)), L = Math.abs(w) < 5;
  o || (o = L ? Gt.restSpeed.granular : Gt.restSpeed.default), c || (c = L ? Gt.restDelta.granular : Gt.restDelta.default);
  let Y, X, et, ft, Z, q;
  if (U < 1)
    et = vf(j, U), ft = (N + U * j * w) / et, Y = (W) => {
      const vt = Math.exp(-U * j * W);
      return h - vt * (ft * Math.sin(et * W) + w * Math.cos(et * W));
    }, Z = U * j * ft + w * et, q = U * j * w - ft * et, X = (W) => Math.exp(-U * j * W) * (Z * Math.sin(et * W) + q * Math.cos(et * W));
  else if (U === 1) {
    Y = (vt) => h - Math.exp(-j * vt) * (w + (N + j * w) * vt);
    const W = N + j * w;
    X = (vt) => Math.exp(-j * vt) * (j * W * vt - N);
  } else {
    const W = j * Math.sqrt(U * U - 1);
    Y = (Wt) => {
      const zt = Math.exp(-U * j * Wt), H = Math.min(W * Wt, 300);
      return h - zt * ((N + U * j * w) * Math.sinh(H) + W * w * Math.cosh(H)) / W;
    };
    const vt = (N + U * j * w) / W, Rt = U * j * vt - w * W, de = U * j * w - vt * W;
    X = (Wt) => {
      const zt = Math.exp(-U * j * Wt), H = Math.min(W * Wt, 300);
      return zt * (Rt * Math.sinh(H) + de * Math.cosh(H));
    };
  }
  const Ot = {
    calculatedDuration: z && g || null,
    velocity: (W) => /* @__PURE__ */ Ce(X(W)),
    next: (W) => {
      if (!z && U < 1) {
        const Rt = Math.exp(-U * j * W), de = Math.sin(et * W), Wt = Math.cos(et * W), zt = h - Rt * (ft * de + w * Wt), H = /* @__PURE__ */ Ce(Rt * (Z * de + q * Wt));
        return y.done = Math.abs(H) <= o && Math.abs(h - zt) <= c, y.value = y.done ? h : zt, y;
      }
      const vt = Y(W);
      if (z)
        y.done = W >= g;
      else {
        const Rt = /* @__PURE__ */ Ce(X(W));
        y.done = Math.abs(Rt) <= o && Math.abs(h - vt) <= c;
      }
      return y.value = y.done ? h : vt, y;
    },
    toString: () => {
      const W = Math.min(Wf(Ot), $s), vt = jp((Rt) => Ot.next(W * Rt).value, W, 30);
      return W + "ms " + vt;
    },
    toTransition: () => {
    }
  };
  return Ot;
}
to.applyToOptions = (i) => {
  const l = qb(i, 100, to);
  return i.ease = l.ease, i.duration = /* @__PURE__ */ Ce(l.duration), i.type = "keyframes", i;
};
const Fb = 5;
function Hp(i, l, r) {
  const o = Math.max(l - Fb, 0);
  return /* @__PURE__ */ pp(r - i(o), l - o);
}
function Sf({ keyframes: i, velocity: l = 0, power: r = 0.8, timeConstant: o = 325, bounceDamping: c = 10, bounceStiffness: d = 500, modifyTarget: h, min: y, max: v, restDelta: S = 0.5, restSpeed: p }) {
  const g = i[0], b = {
    done: !1,
    value: g
  }, z = (q) => y !== void 0 && q < y || v !== void 0 && q > v, N = (q) => y === void 0 ? v : v === void 0 || Math.abs(y - q) < Math.abs(v - q) ? y : v;
  let U = r * l;
  const w = g + U, j = h === void 0 ? w : h(w);
  j !== w && (U = j - g);
  const L = (q) => -U * Math.exp(-q / o), Y = (q) => j + L(q), X = (q) => {
    const Ot = L(q), W = Y(q);
    b.done = Math.abs(Ot) <= S, b.value = b.done ? j : W;
  };
  let et, ft;
  const Z = (q) => {
    z(b.value) && (et = q, ft = to({
      keyframes: [b.value, N(b.value)],
      velocity: Hp(Y, q, b.value),
      // TODO: This should be passing * 1000
      damping: c,
      stiffness: d,
      restDelta: S,
      restSpeed: p
    }));
  };
  return Z(0), {
    calculatedDuration: null,
    next: (q) => {
      let Ot = !1;
      return !ft && et === void 0 && (Ot = !0, X(q), Z(q)), et !== void 0 && q >= et ? ft.next(q - et) : (!Ot && X(q), b);
    }
  };
}
function kb(i, l, r) {
  const o = [], c = r || Sa.mix || Bp, d = i.length - 1;
  for (let h = 0; h < d; h++) {
    let y = c(i[h], i[h + 1]);
    if (l) {
      const v = Array.isArray(l) ? l[h] || Fe : l;
      y = lu(v, y);
    }
    o.push(y);
  }
  return o;
}
function Wb(i, l, { clamp: r = !0, ease: o, mixer: c } = {}) {
  const d = i.length;
  if (va(d === l.length, "Both input and output ranges must be the same length", "range-length"), d === 1)
    return () => l[0];
  if (d === 2 && l[0] === l[1])
    return () => l[1];
  const h = i[0] === i[1];
  i[0] > i[d - 1] && (i = [...i].reverse(), l = [...l].reverse());
  const y = kb(l, o, c), v = y.length, S = (p) => {
    if (h && p < i[0])
      return l[0];
    let g = 0;
    if (v > 1)
      for (; g < i.length - 2 && !(p < i[g + 1]); g++)
        ;
    const b = /* @__PURE__ */ tu(i[g], i[g + 1], p);
    return y[g](b);
  };
  return r ? (p) => S(An(i[0], i[d - 1], p)) : S;
}
function Ib(i, l) {
  const r = i[i.length - 1];
  for (let o = 1; o <= l; o++) {
    const c = /* @__PURE__ */ tu(0, l, o);
    i.push(Vt(r, 1, c));
  }
}
function $b(i) {
  const l = [0];
  return Ib(l, i.length - 1), l;
}
function tE(i, l) {
  return i.map((r) => r * l);
}
function eE(i, l) {
  return i.map(() => l || Dp).splice(0, i.length - 1);
}
function Wl({ duration: i = 300, keyframes: l, times: r, ease: o = "easeInOut" }) {
  const c = /* @__PURE__ */ cb(o) ? o.map(kg) : kg(o), d = {
    done: !1,
    value: l[0]
  }, h = tE(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    r && r.length === l.length ? r : $b(l),
    i
  ), y = Wb(h, l, {
    ease: Array.isArray(c) ? c : eE(l, c)
  });
  return {
    calculatedDuration: i,
    next: (v) => (d.value = y(v), d.done = v >= i, d)
  };
}
const nE = (i) => i !== null;
function so(i, { repeat: l, repeatType: r = "loop" }, o, c = 1) {
  const d = i.filter(nE), y = c < 0 || l && r !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
  return !y || o === void 0 ? d[y] : o;
}
const aE = {
  decay: Sf,
  inertia: Sf,
  tween: Wl,
  keyframes: Wl,
  spring: to
};
function Lp(i) {
  typeof i.type == "string" && (i.type = aE[i.type]);
}
class If {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((l) => {
      this.resolve = l;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(l, r) {
    return this.finished.then(l, r);
  }
}
const iE = (i) => i / 100;
class eo extends If {
  constructor(l) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var o, c;
      const { motionValue: r } = this.options;
      r && r.updatedAt !== Se.now() && this.tick(Se.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (c = (o = this.options).onStop) == null || c.call(o));
    }, this.options = l, this.initAnimation(), this.play(), l.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: l } = this;
    Lp(l);
    const { type: r = Wl, repeat: o = 0, repeatDelay: c = 0, repeatType: d, velocity: h = 0 } = l;
    let { keyframes: y } = l;
    const v = r || Wl;
    v !== Wl && typeof y[0] != "number" && (this.mixKeyframes = lu(iE, Bp(y[0], y[1])), y = [0, 100]);
    const S = v({ ...l, keyframes: y });
    d === "mirror" && (this.mirroredGenerator = v({
      ...l,
      keyframes: [...y].reverse(),
      velocity: -h
    })), S.calculatedDuration === null && (S.calculatedDuration = Wf(S));
    const { calculatedDuration: p } = S;
    this.calculatedDuration = p, this.resolvedDuration = p + c, this.totalDuration = this.resolvedDuration * (o + 1) - c, this.generator = S;
  }
  updateTime(l) {
    const r = Math.round(l - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = r;
  }
  tick(l, r = !1) {
    const { generator: o, totalDuration: c, mixKeyframes: d, mirroredGenerator: h, resolvedDuration: y, calculatedDuration: v } = this;
    if (this.startTime === null)
      return o.next(0);
    const { delay: S = 0, keyframes: p, repeat: g, repeatType: b, repeatDelay: z, type: N, onUpdate: U, finalKeyframe: w } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - c / this.speed, this.startTime)), r ? this.currentTime = l : this.updateTime(l);
    const j = this.currentTime - S * (this.playbackSpeed >= 0 ? 1 : -1), L = this.playbackSpeed >= 0 ? j < 0 : j > c;
    this.currentTime = Math.max(j, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let Y = this.currentTime, X = o;
    if (g) {
      const q = Math.min(this.currentTime, c) / y;
      let Ot = Math.floor(q), W = q % 1;
      !W && q >= 1 && (W = 1), W === 1 && Ot--, Ot = Math.min(Ot, g + 1), !!(Ot % 2) && (b === "reverse" ? (W = 1 - W, z && (W -= z / y)) : b === "mirror" && (X = h)), Y = An(0, 1, W) * y;
    }
    let et;
    L ? (this.delayState.value = p[0], et = this.delayState) : et = X.next(Y), d && !L && (et.value = d(et.value));
    let { done: ft } = et;
    !L && v !== null && (ft = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const Z = this.holdTime === null && (this.state === "finished" || this.state === "running" && ft);
    return Z && N !== Sf && (et.value = so(p, this.options, w, this.speed)), U && U(et.value), Z && this.finish(), et;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(l, r) {
    return this.finished.then(l, r);
  }
  get duration() {
    return /* @__PURE__ */ Pe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Pe(l);
  }
  get time() {
    return /* @__PURE__ */ Pe(this.currentTime);
  }
  set time(l) {
    l = /* @__PURE__ */ Ce(l), this.currentTime = l, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = l : this.driver && (this.startTime = this.driver.now() - l / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = l, this.tick(l));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const l = this.currentTime;
    if (l <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(l);
    const r = this.generator.next(l).value;
    return Hp((o) => this.generator.next(o).value, l, r);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(l) {
    const r = this.playbackSpeed !== l;
    r && this.driver && this.updateTime(Se.now()), this.playbackSpeed = l, r && this.driver && (this.time = /* @__PURE__ */ Pe(this.currentTime));
  }
  play() {
    var c, d;
    if (this.isStopped)
      return;
    const { driver: l = Yb, startTime: r } = this.options;
    this.driver || (this.driver = l((h) => this.tick(h))), (d = (c = this.options).onPlay) == null || d.call(c);
    const o = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = o) : this.holdTime !== null ? this.startTime = o - this.holdTime : this.startTime || (this.startTime = r ?? o), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Se.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var l, r;
    this.notifyFinished(), this.teardown(), this.state = "finished", (r = (l = this.options).onComplete) == null || r.call(l);
  }
  cancel() {
    var l, r;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (r = (l = this.options).onCancel) == null || r.call(l);
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(l) {
    return this.startTime = 0, this.tick(l, !0);
  }
  attachTimeline(l) {
    var r;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (r = this.driver) == null || r.stop(), l.observe(this);
  }
}
function lE(i) {
  for (let l = 1; l < i.length; l++)
    i[l] ?? (i[l] = i[l - 1]);
}
const Fa = (i) => i * 180 / Math.PI, Tf = (i) => {
  const l = Fa(Math.atan2(i[1], i[0]));
  return bf(l);
}, uE = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (i) => (Math.abs(i[0]) + Math.abs(i[3])) / 2,
  rotate: Tf,
  rotateZ: Tf,
  skewX: (i) => Fa(Math.atan(i[1])),
  skewY: (i) => Fa(Math.atan(i[2])),
  skew: (i) => (Math.abs(i[1]) + Math.abs(i[2])) / 2
}, bf = (i) => (i = i % 360, i < 0 && (i += 360), i), a0 = Tf, i0 = (i) => Math.sqrt(i[0] * i[0] + i[1] * i[1]), l0 = (i) => Math.sqrt(i[4] * i[4] + i[5] * i[5]), sE = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: i0,
  scaleY: l0,
  scale: (i) => (i0(i) + l0(i)) / 2,
  rotateX: (i) => bf(Fa(Math.atan2(i[6], i[5]))),
  rotateY: (i) => bf(Fa(Math.atan2(-i[2], i[0]))),
  rotateZ: a0,
  rotate: a0,
  skewX: (i) => Fa(Math.atan(i[4])),
  skewY: (i) => Fa(Math.atan(i[1])),
  skew: (i) => (Math.abs(i[1]) + Math.abs(i[4])) / 2
};
function Ef(i) {
  return i.includes("scale") ? 1 : 0;
}
function Af(i, l) {
  if (!i || i === "none")
    return Ef(l);
  const r = i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (r)
    o = sE, c = r;
  else {
    const y = i.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = uE, c = y;
  }
  if (!c)
    return Ef(l);
  const d = o[l], h = c[1].split(",").map(rE);
  return typeof d == "function" ? d(h) : h[d];
}
const oE = (i, l) => {
  const { transform: r = "none" } = getComputedStyle(i);
  return Af(r, l);
};
function rE(i) {
  return parseFloat(i.trim());
}
const ki = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], Wi = /* @__PURE__ */ new Set([...ki, "pathRotation"]), u0 = (i) => i === Fi || i === P, cE = /* @__PURE__ */ new Set(["x", "y", "z"]), fE = ki.filter((i) => !cE.has(i));
function hE(i) {
  const l = [];
  return fE.forEach((r) => {
    const o = i.getValue(r);
    o !== void 0 && (l.push([r, o.get()]), o.set(r.startsWith("scale") ? 1 : 0));
  }), l;
}
const pa = {
  // Dimensions
  width: ({ x: i }, { paddingLeft: l = "0", paddingRight: r = "0", boxSizing: o }) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(l) - parseFloat(r);
  },
  height: ({ y: i }, { paddingTop: l = "0", paddingBottom: r = "0", boxSizing: o }) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(l) - parseFloat(r);
  },
  top: (i, { top: l }) => parseFloat(l),
  left: (i, { left: l }) => parseFloat(l),
  bottom: ({ y: i }, { top: l }) => parseFloat(l) + (i.max - i.min),
  right: ({ x: i }, { left: l }) => parseFloat(l) + (i.max - i.min),
  // Transform
  x: (i, { transform: l }) => Af(l, "x"),
  y: (i, { transform: l }) => Af(l, "y")
};
pa.translateX = pa.x;
pa.translateY = pa.y;
const ka = /* @__PURE__ */ new Set();
let xf = !1, Mf = !1, Df = !1;
function Gp() {
  if (Mf) {
    const i = Array.from(ka).filter((o) => o.needsMeasurement), l = new Set(i.map((o) => o.element)), r = /* @__PURE__ */ new Map();
    l.forEach((o) => {
      const c = hE(o);
      c.length && (r.set(o, c), o.render());
    }), i.forEach((o) => o.measureInitialState()), l.forEach((o) => {
      o.render();
      const c = r.get(o);
      c && c.forEach(([d, h]) => {
        var y;
        (y = o.getValue(d)) == null || y.set(h);
      });
    }), i.forEach((o) => o.measureEndState()), i.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  Mf = !1, xf = !1, ka.forEach((i) => i.complete(Df)), ka.clear();
}
function Yp() {
  ka.forEach((i) => {
    i.readKeyframes(), i.needsMeasurement && (Mf = !0);
  });
}
function dE() {
  Df = !0, Yp(), Gp(), Df = !1;
}
class $f {
  constructor(l, r, o, c, d, h = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...l], this.onComplete = r, this.name = o, this.motionValue = c, this.element = d, this.isAsync = h;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ka.add(this), xf || (xf = !0, wt.read(Yp), wt.resolveKeyframes(Gp))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, name: r, element: o, motionValue: c } = this;
    if (l[0] === null) {
      const d = c == null ? void 0 : c.get(), h = l[l.length - 1];
      if (d !== void 0)
        l[0] = d;
      else if (o && r) {
        const y = o.readValue(r, h);
        y != null && (l[0] = y);
      }
      l[0] === void 0 && (l[0] = h), c && d === void 0 && c.set(l[0]);
    }
    lE(l);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(l = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l), ka.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (ka.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const mE = (i) => i.startsWith("--");
function qp(i, l, r) {
  mE(l) ? i.style.setProperty(l, r) : i.style[l] = r;
}
const yE = {};
function Xp(i, l) {
  const r = /* @__PURE__ */ gp(i);
  return () => yE[l] ?? r();
}
const gE = /* @__PURE__ */ Xp(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Qp = /* @__PURE__ */ Xp(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Fl = ([i, l, r, o]) => `cubic-bezier(${i}, ${l}, ${r}, ${o})`, s0 = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Fl([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Fl([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Fl([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Fl([0.33, 1.53, 0.69, 0.99])
};
function Zp(i, l) {
  if (i)
    return typeof i == "function" ? Qp() ? jp(i, l) : "ease-out" : /* @__PURE__ */ Cp(i) ? Fl(i) : Array.isArray(i) ? i.map((r) => Zp(r, l) || s0.easeOut) : s0[i];
}
function pE(i, l, r, { delay: o = 0, duration: c = 300, repeat: d = 0, repeatType: h = "loop", ease: y = "easeOut", times: v } = {}, S = void 0) {
  const p = {
    [l]: r
  };
  v && (p.offset = v);
  const g = Zp(y, c);
  Array.isArray(g) && (p.easing = g);
  const b = {
    delay: o,
    duration: c,
    easing: Array.isArray(g) ? "linear" : g,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal"
  };
  return S && (b.pseudoElement = S), i.animate(p, b);
}
function Kp(i) {
  return typeof i == "function" && "applyToOptions" in i;
}
function vE({ type: i, ...l }) {
  return Kp(i) && Qp() ? i.applyToOptions(l) : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class Jp extends If {
  constructor(l) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !l)
      return;
    const { element: r, name: o, keyframes: c, pseudoElement: d, allowFlatten: h = !1, finalKeyframe: y, onComplete: v } = l;
    this.isPseudoElement = !!d, this.allowFlatten = h, this.options = l, va(typeof l.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const S = vE(l);
    this.animation = pE(r, o, c, S, d), S.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const p = so(c, this.options, y, this.speed);
        this.updateMotionValue && this.updateMotionValue(p), qp(r, o, p), this.animation.cancel();
      }
      v == null || v(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var l, r;
    (r = (l = this.animation).finish) == null || r.call(l);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: l } = this;
    l === "idle" || l === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var r, o, c;
    const l = (r = this.options) == null ? void 0 : r.element;
    !this.isPseudoElement && (l != null && l.isConnected) && ((c = (o = this.animation).commitStyles) == null || c.call(o));
  }
  get duration() {
    var r, o;
    const l = ((o = (r = this.animation.effect) == null ? void 0 : r.getComputedTiming) == null ? void 0 : o.call(r).duration) || 0;
    return /* @__PURE__ */ Pe(Number(l));
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Pe(l);
  }
  get time() {
    return /* @__PURE__ */ Pe(Number(this.animation.currentTime) || 0);
  }
  set time(l) {
    const r = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Ce(l), r && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(l) {
    l < 0 && (this.finishedTime = null), this.animation.playbackRate = l;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(l) {
    this.manualStartTime = this.animation.startTime = l;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: l, rangeStart: r, rangeEnd: o, observe: c }) {
    var d;
    return this.allowFlatten && ((d = this.animation.effect) == null || d.updateTiming({ easing: "linear" })), this.animation.onfinish = null, l && gE() ? (this.animation.timeline = l, r && (this.animation.rangeStart = r), o && (this.animation.rangeEnd = o), Fe) : c(this);
  }
}
const Pp = {
  anticipate: Ap,
  backInOut: Ep,
  circInOut: Mp
};
function SE(i) {
  return i in Pp;
}
function TE(i) {
  typeof i.ease == "string" && SE(i.ease) && (i.ease = Pp[i.ease]);
}
const lf = 10;
class bE extends Jp {
  constructor(l) {
    TE(l), Lp(l), super(l), l.startTime !== void 0 && l.autoplay !== !1 && (this.startTime = l.startTime), this.options = l;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(l) {
    const { motionValue: r, onUpdate: o, onComplete: c, element: d, ...h } = this.options;
    if (!r)
      return;
    if (l !== void 0) {
      r.set(l);
      return;
    }
    const y = new eo({
      ...h,
      autoplay: !1
    }), v = Math.max(lf, Se.now() - this.startTime), S = An(0, lf, v - lf), p = y.sample(v).value, { name: g } = this.options;
    d && g && qp(d, g, p), r.setWithVelocity(y.sample(Math.max(0, v - S)).value, p, S), y.stop();
  }
}
const o0 = (i, l) => l === "zIndex" ? !1 : !!(typeof i == "number" || Array.isArray(i) || typeof i == "string" && // It's animatable if we have a string
(un.test(i) || i === "0") && // And it contains numbers and/or colors
!i.startsWith("url("));
function EE(i) {
  const l = i[0];
  if (i.length === 1)
    return !0;
  for (let r = 0; r < i.length; r++)
    if (i[r] !== l)
      return !0;
}
function AE(i, l, r, o) {
  const c = i[0];
  if (c === null)
    return !1;
  if (l === "display" || l === "visibility")
    return !0;
  const d = i[i.length - 1], h = o0(c, l), y = o0(d, l);
  return iu(h === y, `You are trying to animate ${l} from "${c}" to "${d}". "${h ? d : c}" is not an animatable value.`, "value-not-animatable"), !h || !y ? !1 : EE(i) || (r === "spring" || Kp(r)) && o;
}
function Cf(i) {
  i.duration = 0, i.type = "keyframes";
}
const Fp = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), xE = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function ME(i) {
  for (let l = 0; l < i.length; l++)
    if (typeof i[l] == "string" && xE.test(i[l]))
      return !0;
  return !1;
}
const DE = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), CE = /* @__PURE__ */ gp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function OE(i) {
  var g;
  const { motionValue: l, name: r, repeatDelay: o, repeatType: c, damping: d, type: h, keyframes: y } = i, v = (g = l == null ? void 0 : l.owner) == null ? void 0 : g.current;
  if (!(v instanceof HTMLElement) && !(v instanceof SVGElement))
    return !1;
  const { onUpdate: S, transformTemplate: p } = l.owner.getProps();
  return CE() && r && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Fp.has(r) || DE.has(r) && ME(y)) && (r !== "transform" || !p) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !S && !o && c !== "mirror" && d !== 0 && h !== "inertia";
}
const RE = 40;
class zE extends If {
  constructor({ autoplay: l = !0, delay: r = 0, type: o = "keyframes", repeat: c = 0, repeatDelay: d = 0, repeatType: h = "loop", keyframes: y, name: v, motionValue: S, element: p, ...g }) {
    var N;
    super(), this.stop = () => {
      var U, w;
      this._animation && (this._animation.stop(), (U = this.stopTimeline) == null || U.call(this)), (w = this.keyframeResolver) == null || w.cancel();
    }, this.createdAt = Se.now();
    const b = {
      autoplay: l,
      delay: r,
      type: o,
      repeat: c,
      repeatDelay: d,
      repeatType: h,
      name: v,
      motionValue: S,
      element: p,
      ...g
    }, z = (p == null ? void 0 : p.KeyframeResolver) || $f;
    this.keyframeResolver = new z(y, (U, w, j) => this.onKeyframesResolved(U, w, b, !j), v, S, p), (N = this.keyframeResolver) == null || N.scheduleResolve();
  }
  onKeyframesResolved(l, r, o, c) {
    var j, L;
    this.keyframeResolver = void 0;
    const { name: d, type: h, velocity: y, delay: v, isHandoff: S, onUpdate: p } = o;
    this.resolvedAt = Se.now();
    let g = !0;
    AE(l, d, h, y) || (g = !1, (Sa.instantAnimations || !v) && (p == null || p(so(l, o, r))), l[0] = l[l.length - 1], Cf(o), o.repeat = 0);
    const z = {
      startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > RE ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: r,
      ...o,
      keyframes: l
    }, N = g && !S && OE(z), U = (L = (j = z.motionValue) == null ? void 0 : j.owner) == null ? void 0 : L.current;
    let w;
    if (N)
      try {
        w = new bE({
          ...z,
          element: U
        });
      } catch {
        w = new eo(z);
      }
    else
      w = new eo(z);
    w.finished.then(() => {
      this.notifyFinished();
    }).catch(Fe), this.pendingTimeline && (this.stopTimeline = w.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = w;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(l, r) {
    return this.finished.finally(l).then(() => {
    });
  }
  get animation() {
    var l;
    return this._animation || ((l = this.keyframeResolver) == null || l.resume(), dE()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(l) {
    this.animation.time = l;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(l) {
    this.animation.speed = l;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(l) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(l) : this.pendingTimeline = l, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var l;
    this._animation && this.animation.cancel(), (l = this.keyframeResolver) == null || l.cancel();
  }
}
function kp(i, l, r, o = 0, c = 1) {
  const d = Array.from(i).sort((S, p) => S.sortNodePosition(p)).indexOf(l), h = i.size, y = (h - 1) * o;
  return typeof r == "function" ? r(d, h) : c === 1 ? d * o : y - d * o;
}
const r0 = 30, NE = (i) => !isNaN(parseFloat(i));
class _E {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(l, r = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (o) => {
      var d;
      const c = Se.now();
      if (this.updatedAt !== c && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(o), this.current !== this.prev && ((d = this.events.change) == null || d.notify(this.current), this.dependents))
        for (const h of this.dependents)
          h.dirty();
    }, this.hasAnimated = !1, this.setCurrent(l), this.owner = r.owner;
  }
  setCurrent(l) {
    this.current = l, this.updatedAt = Se.now(), this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = NE(this.current));
  }
  setPrevFrameValue(l = this.current) {
    this.prevFrameValue = l, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(l) {
    return this.on("change", l);
  }
  on(l, r) {
    this.events[l] || (this.events[l] = new Qf());
    const o = this.events[l].add(r);
    return l === "change" ? () => {
      o(), wt.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : o;
  }
  clearListeners() {
    for (const l in this.events)
      this.events[l].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(l, r) {
    this.passiveEffect = l, this.stopPassiveEffect = r;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(l) {
    this.passiveEffect ? this.passiveEffect(l, this.updateAndNotify) : this.updateAndNotify(l);
  }
  setWithVelocity(l, r, o) {
    this.set(r), this.prev = void 0, this.prevFrameValue = l, this.prevUpdatedAt = this.updatedAt - o;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(l, r = !0) {
    this.updateAndNotify(l), this.prev = l, this.prevUpdatedAt = this.prevFrameValue = void 0, r && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    var l;
    (l = this.events.change) == null || l.notify(this.current);
  }
  addDependent(l) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(l);
  }
  removeDependent(l) {
    this.dependents && this.dependents.delete(l);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const l = Se.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > r0)
      return 0;
    const r = Math.min(this.updatedAt - this.prevUpdatedAt, r0);
    return /* @__PURE__ */ pp(parseFloat(this.current) - parseFloat(this.prevFrameValue), r);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(l) {
    return this.stop(), new Promise((r) => {
      this.hasAnimated = !0, this.animation = l(r), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var l, r;
    (l = this.dependents) == null || l.clear(), (r = this.events.destroy) == null || r.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Pi(i, l) {
  return new _E(i, l);
}
function Wp(i, l) {
  if (i != null && i.inherit && l) {
    const { inherit: r, ...o } = i;
    return { ...l, ...o };
  }
  return i;
}
function th(i, l) {
  const r = (i == null ? void 0 : i[l]) ?? (i == null ? void 0 : i.default) ?? i;
  return r !== i ? Wp(r, i) : r;
}
const VE = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, wE = (i) => ({
  type: "spring",
  stiffness: 550,
  damping: i === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), UE = {
  type: "keyframes",
  duration: 0.8
}, BE = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, jE = (i, { keyframes: l }) => l.length > 2 ? UE : Wi.has(i) ? i.startsWith("scale") ? wE(l[1]) : VE : BE, HE = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function LE(i) {
  for (const l in i)
    if (!HE.has(l))
      return !0;
  return !1;
}
const eh = (i, l, r, o = {}, c, d) => (h) => {
  const y = th(o, i) || {}, v = y.delay || o.delay || 0;
  let { elapsed: S = 0 } = o;
  S = S - /* @__PURE__ */ Ce(v);
  const p = {
    keyframes: Array.isArray(r) ? r : [null, r],
    ease: "easeOut",
    velocity: l.getVelocity(),
    ...y,
    delay: -S,
    onUpdate: (b) => {
      l.set(b), y.onUpdate && y.onUpdate(b);
    },
    onComplete: () => {
      h(), y.onComplete && y.onComplete();
    },
    name: i,
    motionValue: l,
    element: d ? void 0 : c
  };
  LE(y) || Object.assign(p, jE(i, p)), p.duration && (p.duration = /* @__PURE__ */ Ce(p.duration)), p.repeatDelay && (p.repeatDelay = /* @__PURE__ */ Ce(p.repeatDelay)), p.from !== void 0 && (p.keyframes[0] = p.from);
  let g = !1;
  if ((p.type === !1 || p.duration === 0 && !p.repeatDelay) && (Cf(p), p.delay === 0 && (g = !0)), (Sa.instantAnimations || Sa.skipAnimations || c != null && c.shouldSkipAnimations || y.skipAnimations) && (g = !0, Cf(p), p.delay = 0), p.allowFlatten = !y.type && !y.ease, g && !d && l.get() !== void 0) {
    const b = so(p.keyframes, y);
    if (b !== void 0) {
      wt.update(() => {
        p.onUpdate(b), p.onComplete();
      });
      return;
    }
  }
  return y.isSync ? new eo(p) : new zE(p);
}, GE = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function YE(i) {
  const l = GE.exec(i);
  if (!l)
    return [,];
  const [, r, o, c] = l;
  return [`--${r ?? o}`, c];
}
const qE = 4;
function Ip(i, l, r = 1) {
  va(r <= qE, `Max CSS variable fallback depth detected in property "${i}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [o, c] = YE(i);
  if (!o)
    return;
  const d = window.getComputedStyle(l).getPropertyValue(o);
  if (d) {
    const h = d.trim();
    return dp(h) ? parseFloat(h) : h;
  }
  return Jf(c) ? Ip(c, l, r + 1) : c;
}
function c0(i) {
  const l = [{}, {}];
  return i == null || i.values.forEach((r, o) => {
    l[0][o] = r.get(), l[1][o] = r.getVelocity();
  }), l;
}
function nh(i, l, r, o) {
  if (typeof l == "function") {
    const [c, d] = c0(o);
    l = l(r !== void 0 ? r : i.custom, c, d);
  }
  if (typeof l == "string" && (l = i.variants && i.variants[l]), typeof l == "function") {
    const [c, d] = c0(o);
    l = l(r !== void 0 ? r : i.custom, c, d);
  }
  return l;
}
function Wa(i, l, r) {
  const o = i.getProps();
  return nh(o, l, r !== void 0 ? r : o.custom, i);
}
const $p = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ki
]), Of = (i) => Array.isArray(i);
function XE(i, l, r) {
  i.hasValue(l) ? i.getValue(l).set(r) : i.addValue(l, Pi(r));
}
function QE(i) {
  return Of(i) ? i[i.length - 1] || 0 : i;
}
function ZE(i, l) {
  const r = Wa(i, l);
  let { transitionEnd: o = {}, transition: c = {}, ...d } = r || {};
  d = { ...d, ...o };
  for (const h in d) {
    const y = QE(d[h]);
    XE(i, h, y);
  }
}
const he = (i) => !!(i && i.getVelocity);
function KE(i) {
  return !!(he(i) && i.add);
}
function Rf(i, l) {
  const r = i.getValue("willChange");
  if (KE(r))
    return r.add(l);
  if (!r && Sa.WillChange) {
    const o = new Sa.WillChange("auto");
    i.addValue("willChange", o), o.add(l);
  }
}
function ah(i) {
  return i.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const JE = "framerAppearId", tv = "data-" + ah(JE);
function ev(i) {
  return i.props[tv];
}
function PE({ protectedKeys: i, needsAnimating: l }, r) {
  const o = i.hasOwnProperty(r) && l[r] !== !0;
  return l[r] = !1, o;
}
function nv(i, l, { delay: r = 0, transitionOverride: o, type: c } = {}) {
  let { transition: d, transitionEnd: h, ...y } = l;
  const v = i.getDefaultTransition();
  d = d ? Wp(d, v) : v;
  const S = d == null ? void 0 : d.reduceMotion, p = d == null ? void 0 : d.skipAnimations;
  o && (d = o);
  const g = [], b = c && i.animationState && i.animationState.getState()[c], z = d == null ? void 0 : d.path;
  z && z.animateVisualElement(i, y, d, r, g);
  for (const N in y) {
    const U = i.getValue(N, i.latestValues[N] ?? null), w = y[N];
    if (w === void 0 || b && PE(b, N))
      continue;
    const j = {
      delay: r,
      ...th(d || {}, N)
    };
    p && (j.skipAnimations = !0);
    const L = U.get();
    if (L !== void 0 && !U.isAnimating() && !Array.isArray(w) && w === L && !j.velocity) {
      wt.update(() => U.set(w));
      continue;
    }
    let Y = !1;
    if (window.MotionHandoffAnimation) {
      const ft = ev(i);
      if (ft) {
        const Z = window.MotionHandoffAnimation(ft, N, wt);
        Z !== null && (j.startTime = Z, Y = !0);
      }
    }
    Rf(i, N);
    const X = S ?? i.shouldReduceMotion;
    U.start(eh(N, U, w, X && $p.has(N) ? { type: !1 } : j, i, Y));
    const et = U.animation;
    et && g.push(et);
  }
  if (h) {
    const N = () => wt.update(() => {
      h && ZE(i, h);
    });
    g.length ? Promise.all(g).then(N) : N();
  }
  return g;
}
function zf(i, l, r = {}) {
  var v;
  const o = Wa(i, l, r.type === "exit" ? (v = i.presenceContext) == null ? void 0 : v.custom : void 0);
  let { transition: c = i.getDefaultTransition() || {} } = o || {};
  r.transitionOverride && (c = r.transitionOverride);
  const d = o ? () => Promise.all(nv(i, o, r)) : () => Promise.resolve(), h = i.variantChildren && i.variantChildren.size ? (S = 0) => {
    const { delayChildren: p = 0, staggerChildren: g, staggerDirection: b } = c;
    return FE(i, l, S, p, g, b, r);
  } : () => Promise.resolve(), { when: y } = c;
  if (y) {
    const [S, p] = y === "beforeChildren" ? [d, h] : [h, d];
    return S().then(() => p());
  } else
    return Promise.all([d(), h(r.delay)]);
}
function FE(i, l, r = 0, o = 0, c = 0, d = 1, h) {
  const y = [];
  for (const v of i.variantChildren)
    v.notify("AnimationStart", l), y.push(zf(v, l, {
      ...h,
      delay: r + (typeof o == "function" ? 0 : o) + kp(i.variantChildren, v, o, c, d)
    }).then(() => v.notify("AnimationComplete", l)));
  return Promise.all(y);
}
function kE(i, l, r = {}) {
  i.notify("AnimationStart", l);
  let o;
  if (Array.isArray(l)) {
    const c = l.map((d) => zf(i, d, r));
    o = Promise.all(c);
  } else if (typeof l == "string")
    o = zf(i, l, r);
  else {
    const c = typeof l == "function" ? Wa(i, l, r.custom) : l;
    o = Promise.all(nv(i, c, r));
  }
  return o.then(() => {
    i.notify("AnimationComplete", l);
  });
}
const WE = {
  test: (i) => i === "auto",
  parse: (i) => i
}, av = (i) => (l) => l.test(i), iv = [Fi, P, En, Gn, Eb, bb, WE], f0 = (i) => iv.find(av(i));
function IE(i) {
  return typeof i == "number" ? i === 0 : i !== null ? i === "none" || i === "0" || yp(i) : !0;
}
const $E = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function tA(i) {
  const [l, r] = i.slice(0, -1).split("(");
  if (l === "drop-shadow")
    return i;
  const [o] = r.match(Pf) || [];
  if (!o)
    return i;
  const c = r.replace(o, "");
  let d = $E.has(l) ? 1 : 0;
  return o !== r && (d *= 100), l + "(" + d + c + ")";
}
const eA = /\b([a-z-]*)\(.*?\)/gu, Nf = {
  ...un,
  getAnimatableNone: (i) => {
    const l = i.match(eA);
    return l ? l.map(tA).join(" ") : i;
  }
}, _f = {
  ...un,
  getAnimatableNone: (i) => {
    const l = un.parse(i);
    return un.createTransformer(i)(l.map((o) => typeof o == "number" ? 0 : typeof o == "object" ? { ...o, alpha: 1 } : o));
  }
}, h0 = {
  ...Fi,
  transform: Math.round
}, nA = {
  rotate: Gn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Gn,
  rotateX: Gn,
  rotateY: Gn,
  rotateZ: Gn,
  scale: Gs,
  scaleX: Gs,
  scaleY: Gs,
  scaleZ: Gs,
  skew: Gn,
  skewX: Gn,
  skewY: Gn,
  distance: P,
  translateX: P,
  translateY: P,
  translateZ: P,
  x: P,
  y: P,
  z: P,
  perspective: P,
  transformPerspective: P,
  opacity: eu,
  originX: Ig,
  originY: Ig,
  originZ: P
}, no = {
  // Border props
  borderWidth: P,
  borderTopWidth: P,
  borderRightWidth: P,
  borderBottomWidth: P,
  borderLeftWidth: P,
  borderRadius: P,
  borderTopLeftRadius: P,
  borderTopRightRadius: P,
  borderBottomRightRadius: P,
  borderBottomLeftRadius: P,
  // Positioning props
  width: P,
  maxWidth: P,
  height: P,
  maxHeight: P,
  top: P,
  right: P,
  bottom: P,
  left: P,
  inset: P,
  insetBlock: P,
  insetBlockStart: P,
  insetBlockEnd: P,
  insetInline: P,
  insetInlineStart: P,
  insetInlineEnd: P,
  // Spacing props
  padding: P,
  paddingTop: P,
  paddingRight: P,
  paddingBottom: P,
  paddingLeft: P,
  paddingBlock: P,
  paddingBlockStart: P,
  paddingBlockEnd: P,
  paddingInline: P,
  paddingInlineStart: P,
  paddingInlineEnd: P,
  margin: P,
  marginTop: P,
  marginRight: P,
  marginBottom: P,
  marginLeft: P,
  marginBlock: P,
  marginBlockStart: P,
  marginBlockEnd: P,
  marginInline: P,
  marginInlineStart: P,
  marginInlineEnd: P,
  // Typography
  fontSize: P,
  // Misc
  backgroundPositionX: P,
  backgroundPositionY: P,
  ...nA,
  zIndex: h0,
  // SVG
  fillOpacity: eu,
  strokeOpacity: eu,
  numOctaves: h0
}, aA = {
  ...no,
  // Color props
  color: Pt,
  backgroundColor: Pt,
  outlineColor: Pt,
  fill: Pt,
  stroke: Pt,
  // Border props
  borderColor: Pt,
  borderTopColor: Pt,
  borderRightColor: Pt,
  borderBottomColor: Pt,
  borderLeftColor: Pt,
  filter: Nf,
  WebkitFilter: Nf,
  mask: _f,
  WebkitMask: _f
}, lv = (i) => aA[i], iA = /* @__PURE__ */ new Set([Nf, _f]);
function uv(i, l) {
  let r = lv(i);
  return iA.has(r) || (r = un), r.getAnimatableNone ? r.getAnimatableNone(l) : void 0;
}
const lA = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function uA(i, l, r) {
  let o = 0, c;
  for (; o < i.length && !c; ) {
    const d = i[o];
    typeof d == "string" && !lA.has(d) && Ji(d).values.length && (c = i[o]), o++;
  }
  if (c && r)
    for (const d of l)
      i[d] = uv(r, c);
}
class sA extends $f {
  constructor(l, r, o, c, d) {
    super(l, r, o, c, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, element: r, name: o } = this;
    if (!r || !r.current)
      return;
    super.readKeyframes();
    for (let p = 0; p < l.length; p++) {
      let g = l[p];
      if (typeof g == "string" && (g = g.trim(), Jf(g))) {
        const b = Ip(g, r.current);
        b !== void 0 && (l[p] = b), p === l.length - 1 && (this.finalKeyframe = g);
      }
    }
    if (this.resolveNoneKeyframes(), !$p.has(o) || l.length !== 2)
      return;
    const [c, d] = l, h = f0(c), y = f0(d), v = Wg(c), S = Wg(d);
    if (v !== S && pa[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== y)
      if (u0(h) && u0(y))
        for (let p = 0; p < l.length; p++) {
          const g = l[p];
          typeof g == "string" && (l[p] = parseFloat(g));
        }
      else pa[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: r } = this, o = [];
    for (let c = 0; c < l.length; c++)
      (l[c] === null || IE(l[c])) && o.push(c);
    o.length && uA(l, o, r);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: r, name: o } = this;
    if (!l || !l.current)
      return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pa[o](l.measureViewportBox(), window.getComputedStyle(l.current)), r[0] = this.measuredOrigin;
    const c = r[r.length - 1];
    c !== void 0 && l.getValue(o, c).jump(c, !1);
  }
  measureEndState() {
    var y;
    const { element: l, name: r, unresolvedKeyframes: o } = this;
    if (!l || !l.current)
      return;
    const c = l.getValue(r);
    c && c.jump(this.measuredOrigin, !1);
    const d = o.length - 1, h = o[d];
    o[d] = pa[r](l.measureViewportBox(), window.getComputedStyle(l.current)), h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h), (y = this.removedTransforms) != null && y.length && this.removedTransforms.forEach(([v, S]) => {
      l.getValue(v).set(S);
    }), this.resolveNoneKeyframes();
  }
}
const ih = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function sv(i, l, r) {
  if (i == null)
    return [];
  if (i instanceof EventTarget)
    return [i];
  if (typeof i == "string") {
    let o = document;
    const c = (r == null ? void 0 : r[i]) ?? o.querySelectorAll(i);
    return c ? Array.from(c) : [];
  }
  return Array.from(i).filter((o) => o != null);
}
const Vf = (i, l) => l && typeof i == "number" ? l.transform(i) : i;
function oA(i) {
  return mp(i) && "offsetHeight" in i && !("ownerSVGElement" in i);
}
const { schedule: lh } = /* @__PURE__ */ Op(queueMicrotask, !1), ln = {
  x: !1,
  y: !1
};
function ov() {
  return ln.x || ln.y;
}
function rA(i) {
  return i === "x" || i === "y" ? ln[i] ? null : (ln[i] = !0, () => {
    ln[i] = !1;
  }) : ln.x || ln.y ? null : (ln.x = ln.y = !0, () => {
    ln.x = ln.y = !1;
  });
}
function rv(i, l) {
  const r = sv(i), o = new AbortController(), c = {
    passive: !0,
    ...l,
    signal: o.signal
  };
  return [r, c, () => o.abort()];
}
function cA(i) {
  return !(i.pointerType === "touch" || ov());
}
function fA(i, l, r = {}) {
  const [o, c, d] = rv(i, r);
  return o.forEach((h) => {
    let y = !1, v = !1, S;
    const p = () => {
      h.removeEventListener("pointerleave", N);
    }, g = (w) => {
      S && (S(w), S = void 0), p();
    }, b = (w) => {
      y = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), v && (v = !1, g(w));
    }, z = () => {
      y = !0, window.addEventListener("pointerup", b, c), window.addEventListener("pointercancel", b, c);
    }, N = (w) => {
      if (w.pointerType !== "touch") {
        if (y) {
          v = !0;
          return;
        }
        g(w);
      }
    }, U = (w) => {
      if (!cA(w))
        return;
      v = !1;
      const j = l(h, w);
      typeof j == "function" && (S = j, h.addEventListener("pointerleave", N, c));
    };
    h.addEventListener("pointerenter", U, c), h.addEventListener("pointerdown", z, c);
  }), d;
}
const cv = (i, l) => l ? i === l ? !0 : cv(i, l.parentElement) : !1, uh = (i) => i.pointerType === "mouse" ? typeof i.button != "number" || i.button <= 0 : i.isPrimary !== !1, hA = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function dA(i) {
  return hA.has(i.tagName) || i.isContentEditable === !0;
}
const mA = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function yA(i) {
  return mA.has(i.tagName) || i.isContentEditable === !0;
}
const Qs = /* @__PURE__ */ new WeakSet();
function d0(i) {
  return (l) => {
    l.key === "Enter" && i(l);
  };
}
function uf(i, l) {
  i.dispatchEvent(new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 }));
}
const gA = (i, l) => {
  const r = i.currentTarget;
  if (!r)
    return;
  const o = d0(() => {
    if (Qs.has(r))
      return;
    uf(r, "down");
    const c = d0(() => {
      uf(r, "up");
    }), d = () => uf(r, "cancel");
    r.addEventListener("keyup", c, l), r.addEventListener("blur", d, l);
  });
  r.addEventListener("keydown", o, l), r.addEventListener("blur", () => r.removeEventListener("keydown", o), l);
};
function m0(i) {
  return uh(i) && !ov();
}
const y0 = /* @__PURE__ */ new WeakSet();
function pA(i, l, r = {}) {
  const [o, c, d] = rv(i, r), h = (y) => {
    const v = y.currentTarget;
    if (!m0(y) || y0.has(y))
      return;
    Qs.add(v), r.stopPropagation && y0.add(y);
    const S = l(v, y), p = { ...c, capture: !0 }, g = (N, U) => {
      window.removeEventListener("pointerup", b, p), window.removeEventListener("pointercancel", z, p), Qs.has(v) && Qs.delete(v), m0(N) && typeof S == "function" && S(N, { success: U });
    }, b = (N) => {
      g(N, v === window || v === document || r.useGlobalTarget || cv(v, N.target));
    }, z = (N) => {
      g(N, !1);
    };
    window.addEventListener("pointerup", b, p), window.addEventListener("pointercancel", z, p);
  };
  return o.forEach((y) => {
    (r.useGlobalTarget ? window : y).addEventListener("pointerdown", h, c), oA(y) && (y.addEventListener("focus", (S) => gA(S, c)), !dA(y) && !y.hasAttribute("tabindex") && (y.tabIndex = 0));
  }), d;
}
function sh(i) {
  return mp(i) && "ownerSVGElement" in i;
}
const Zs = /* @__PURE__ */ new WeakMap();
let ga;
const fv = (i, l, r) => (o, c) => c && c[0] ? c[0][i + "Size"] : sh(o) && "getBBox" in o ? o.getBBox()[l] : o[r], vA = /* @__PURE__ */ fv("inline", "width", "offsetWidth"), SA = /* @__PURE__ */ fv("block", "height", "offsetHeight");
function TA({ target: i, borderBoxSize: l }) {
  var r;
  (r = Zs.get(i)) == null || r.forEach((o) => {
    o(i, {
      get width() {
        return vA(i, l);
      },
      get height() {
        return SA(i, l);
      }
    });
  });
}
function bA(i) {
  i.forEach(TA);
}
function EA() {
  typeof ResizeObserver > "u" || (ga = new ResizeObserver(bA));
}
function AA(i, l) {
  ga || EA();
  const r = sv(i);
  return r.forEach((o) => {
    let c = Zs.get(o);
    c || (c = /* @__PURE__ */ new Set(), Zs.set(o, c)), c.add(l), ga == null || ga.observe(o);
  }), () => {
    r.forEach((o) => {
      const c = Zs.get(o);
      c == null || c.delete(l), c != null && c.size || ga == null || ga.unobserve(o);
    });
  };
}
const Ks = /* @__PURE__ */ new Set();
let Zi;
function xA() {
  Zi = () => {
    const i = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ks.forEach((l) => l(i));
  }, window.addEventListener("resize", Zi);
}
function MA(i) {
  return Ks.add(i), Zi || xA(), () => {
    Ks.delete(i), !Ks.size && typeof Zi == "function" && (window.removeEventListener("resize", Zi), Zi = void 0);
  };
}
function g0(i, l) {
  return typeof i == "function" ? MA(i) : AA(i, l);
}
function DA(i) {
  return sh(i) && i.tagName === "svg";
}
const CA = [...iv, Pt, un], OA = (i) => CA.find(av(i)), p0 = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Ki = () => ({
  x: p0(),
  y: p0()
}), v0 = () => ({ min: 0, max: 0 }), kt = () => ({
  x: v0(),
  y: v0()
}), RA = /* @__PURE__ */ new WeakMap();
function oo(i) {
  return i !== null && typeof i == "object" && typeof i.start == "function";
}
function nu(i) {
  return typeof i == "string" || Array.isArray(i);
}
const oh = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], rh = ["initial", ...oh];
function ro(i) {
  return oo(i.animate) || rh.some((l) => nu(i[l]));
}
function hv(i) {
  return !!(ro(i) || i.variants);
}
function zA(i, l, r) {
  for (const o in l) {
    const c = l[o], d = r[o];
    if (he(c))
      i.addValue(o, c);
    else if (he(d))
      i.addValue(o, Pi(c, { owner: i }));
    else if (d !== c)
      if (i.hasValue(o)) {
        const h = i.getValue(o);
        h.liveStyle === !0 ? h.jump(c) : h.hasAnimated || h.set(c);
      } else {
        const h = i.getStaticValue(o);
        i.addValue(o, Pi(h !== void 0 ? h : c, { owner: i }));
      }
  }
  for (const o in r)
    l[o] === void 0 && i.removeValue(o);
  return l;
}
const wf = { current: null }, dv = { current: !1 }, NA = typeof window < "u";
function _A() {
  if (dv.current = !0, !!NA)
    if (window.matchMedia) {
      const i = window.matchMedia("(prefers-reduced-motion)"), l = () => wf.current = i.matches;
      i.addEventListener("change", l), l();
    } else
      wf.current = !1;
}
const S0 = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ao = {};
function mv(i) {
  ao = i;
}
function VA() {
  return ao;
}
class wA {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(l, r, o) {
    return {};
  }
  constructor({ parent: l, props: r, presenceContext: o, reducedMotionConfig: c, skipAnimations: d, blockInitialAnimation: h, visualState: y }, v = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = $f, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const z = Se.now();
      this.renderScheduledAt < z && (this.renderScheduledAt = z, wt.render(this.render, !1, !0));
    };
    const { latestValues: S, renderState: p } = y;
    this.latestValues = S, this.baseTarget = { ...S }, this.initialValues = r.initial ? { ...S } : {}, this.renderState = p, this.parent = l, this.props = r, this.presenceContext = o, this.depth = l ? l.depth + 1 : 0, this.reducedMotionConfig = c, this.skipAnimationsConfig = d, this.options = v, this.blockInitialAnimation = !!h, this.isControllingVariants = ro(r), this.isVariantNode = hv(r), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(l && l.current);
    const { willChange: g, ...b } = this.scrapeMotionValuesFromProps(r, {}, this);
    for (const z in b) {
      const N = b[z];
      S[z] !== void 0 && he(N) && N.set(S[z]);
    }
  }
  mount(l) {
    var r, o;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        (r = this.values.get(c)) == null || r.jump(this.initialValues[c]), this.latestValues[c] = this.initialValues[c];
    this.current = l, RA.set(l, this), this.projection && !this.projection.instance && this.projection.mount(l), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((c, d) => this.bindToMotionValue(d, c)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (dv.current || _A(), this.shouldReduceMotion = wf.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (o = this.parent) == null || o.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var l;
    this.projection && this.projection.unmount(), Ta(this.notifyUpdate), Ta(this.render), this.valueSubscriptions.forEach((r) => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (l = this.parent) == null || l.removeChild(this);
    for (const r in this.events)
      this.events[r].clear();
    for (const r in this.features) {
      const o = this.features[r];
      o && (o.unmount(), o.isMounted = !1);
    }
    this.current = null;
  }
  addChild(l) {
    this.children.add(l), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(l);
  }
  removeChild(l) {
    this.children.delete(l), this.enteringChildren && this.enteringChildren.delete(l);
  }
  bindToMotionValue(l, r) {
    if (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(), r.accelerate && Fp.has(l) && this.current instanceof HTMLElement) {
      const { factory: h, keyframes: y, times: v, ease: S, duration: p } = r.accelerate, g = new Jp({
        element: this.current,
        name: l,
        keyframes: y,
        times: v,
        ease: S,
        duration: /* @__PURE__ */ Ce(p)
      }), b = h(g);
      this.valueSubscriptions.set(l, () => {
        b(), g.cancel();
      });
      return;
    }
    const o = Wi.has(l);
    o && this.onBindTransform && this.onBindTransform();
    const c = r.on("change", (h) => {
      this.latestValues[l] = h, this.props.onUpdate && wt.preRender(this.notifyUpdate), o && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let d;
    typeof window < "u" && window.MotionCheckAppearSync && (d = window.MotionCheckAppearSync(this, l, r)), this.valueSubscriptions.set(l, () => {
      c(), d && d();
    });
  }
  sortNodePosition(l) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== l.type ? 0 : this.sortInstanceNodePosition(this.current, l.current);
  }
  updateFeatures() {
    let l = "animation";
    for (l in ao) {
      const r = ao[l];
      if (!r)
        continue;
      const { isEnabled: o, Feature: c } = r;
      if (!this.features[l] && c && o(this.props) && (this.features[l] = new c(this)), this.features[l]) {
        const d = this.features[l];
        d.isMounted ? d.update() : (d.mount(), d.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : kt();
  }
  getStaticValue(l) {
    return this.latestValues[l];
  }
  setStaticValue(l, r) {
    this.latestValues[l] = r;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(l, r) {
    (l.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = l, this.prevPresenceContext = this.presenceContext, this.presenceContext = r;
    for (let o = 0; o < S0.length; o++) {
      const c = S0[o];
      this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
      const d = "on" + c, h = l[d];
      h && (this.propEventSubscriptions[c] = this.on(c, h));
    }
    this.prevMotionValues = zA(this, this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(l) {
    return this.props.variants ? this.props.variants[l] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(l) {
    const r = this.getClosestVariantNode();
    if (r)
      return r.variantChildren && r.variantChildren.add(l), () => r.variantChildren.delete(l);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(l, r) {
    const o = this.values.get(l);
    r !== o && (o && this.removeValue(l), this.bindToMotionValue(l, r), this.values.set(l, r), this.latestValues[l] = r.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(l) {
    this.values.delete(l);
    const r = this.valueSubscriptions.get(l);
    r && (r(), this.valueSubscriptions.delete(l)), delete this.latestValues[l], this.removeValueFromRenderState(l, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(l) {
    return this.values.has(l);
  }
  getValue(l, r) {
    if (this.props.values && this.props.values[l])
      return this.props.values[l];
    let o = this.values.get(l);
    return o === void 0 && r !== void 0 && (o = Pi(r === null ? void 0 : r, { owner: this }), this.addValue(l, o)), o;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(l, r) {
    let o = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
    return o != null && (typeof o == "string" && (dp(o) || yp(o)) ? o = parseFloat(o) : !OA(o) && un.test(r) && (o = uv(l, r)), this.setBaseTarget(l, he(o) ? o.get() : o)), he(o) ? o.get() : o;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(l, r) {
    this.baseTarget[l] = r;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(l) {
    var d;
    const { initial: r } = this.props;
    let o;
    if (typeof r == "string" || typeof r == "object") {
      const h = nh(this.props, r, (d = this.presenceContext) == null ? void 0 : d.custom);
      h && (o = h[l]);
    }
    if (r && o !== void 0)
      return o;
    const c = this.getBaseTargetFromProps(this.props, l);
    return c !== void 0 && !he(c) ? c : this.initialValues[l] !== void 0 && o === void 0 ? void 0 : this.baseTarget[l];
  }
  on(l, r) {
    return this.events[l] || (this.events[l] = new Qf()), this.events[l].add(r);
  }
  notify(l, ...r) {
    this.events[l] && this.events[l].notify(...r);
  }
  scheduleRenderMicrotask() {
    lh.render(this.render);
  }
}
class yv extends wA {
  constructor() {
    super(...arguments), this.KeyframeResolver = sA;
  }
  sortInstanceNodePosition(l, r) {
    return l.compareDocumentPosition(r) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(l, r) {
    const o = l.style;
    return o ? o[r] : void 0;
  }
  removeValueFromRenderState(l, { vars: r, style: o }) {
    delete r[l], delete o[l];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: l } = this.props;
    he(l) && (this.childSubscription = l.on("change", (r) => {
      this.current && (this.current.textContent = `${r}`);
    }));
  }
}
class ba {
  constructor(l) {
    this.isMounted = !1, this.node = l;
  }
  update() {
  }
}
function gv({ top: i, left: l, right: r, bottom: o }) {
  return {
    x: { min: l, max: r },
    y: { min: i, max: o }
  };
}
function UA({ x: i, y: l }) {
  return { top: l.min, right: i.max, bottom: l.max, left: i.min };
}
function BA(i, l) {
  if (!l)
    return i;
  const r = l({ x: i.left, y: i.top }), o = l({ x: i.right, y: i.bottom });
  return {
    top: r.y,
    left: r.x,
    bottom: o.y,
    right: o.x
  };
}
function sf(i) {
  return i === void 0 || i === 1;
}
function Uf({ scale: i, scaleX: l, scaleY: r }) {
  return !sf(i) || !sf(l) || !sf(r);
}
function Ja(i) {
  return Uf(i) || pv(i) || i.z || i.rotate || i.rotateX || i.rotateY || i.skewX || i.skewY;
}
function pv(i) {
  return T0(i.x) || T0(i.y);
}
function T0(i) {
  return i && i !== "0%";
}
function io(i, l, r) {
  const o = i - r, c = l * o;
  return r + c;
}
function b0(i, l, r, o, c) {
  return c !== void 0 && (i = io(i, c, o)), io(i, r, o) + l;
}
function Bf(i, l = 0, r = 1, o, c) {
  i.min = b0(i.min, l, r, o, c), i.max = b0(i.max, l, r, o, c);
}
function vv(i, { x: l, y: r }) {
  Bf(i.x, l.translate, l.scale, l.originPoint), Bf(i.y, r.translate, r.scale, r.originPoint);
}
const E0 = 0.999999999999, A0 = 1.0000000000001;
function jA(i, l, r, o = !1) {
  var y;
  const c = r.length;
  if (!c)
    return;
  l.x = l.y = 1;
  let d, h;
  for (let v = 0; v < c; v++) {
    d = r[v], h = d.projectionDelta;
    const { visualElement: S } = d.options;
    S && S.props.style && S.props.style.display === "contents" || (o && d.options.layoutScroll && d.scroll && d !== d.root && (bn(i.x, -d.scroll.offset.x), bn(i.y, -d.scroll.offset.y)), h && (l.x *= h.x.scale, l.y *= h.y.scale, vv(i, h)), o && Ja(d.latestValues) && Js(i, d.latestValues, (y = d.layout) == null ? void 0 : y.layoutBox));
  }
  l.x < A0 && l.x > E0 && (l.x = 1), l.y < A0 && l.y > E0 && (l.y = 1);
}
function bn(i, l) {
  i.min += l, i.max += l;
}
function x0(i, l, r, o, c = 0.5) {
  const d = Vt(i.min, i.max, c);
  Bf(i, l, r, d, o);
}
function M0(i, l) {
  return typeof i == "string" ? parseFloat(i) / 100 * (l.max - l.min) : i;
}
function Js(i, l, r) {
  const o = r ?? i;
  x0(i.x, M0(l.x, o.x), l.scaleX, l.scale, l.originX), x0(i.y, M0(l.y, o.y), l.scaleY, l.scale, l.originY);
}
function Sv(i, l) {
  return gv(BA(i.getBoundingClientRect(), l));
}
function HA(i, l, r) {
  const o = Sv(i, r), { scroll: c } = l;
  return c && (bn(o.x, c.offset.x), bn(o.y, c.offset.y)), o;
}
const LA = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, GA = ki.length;
function YA(i, l, r) {
  let o = "", c = !0;
  for (let h = 0; h < GA; h++) {
    const y = ki[h], v = i[y];
    if (v === void 0)
      continue;
    let S = !0;
    if (typeof v == "number")
      S = v === (y.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(v);
      S = y.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!S || r) {
      const p = Vf(v, no[y]);
      if (!S) {
        c = !1;
        const g = LA[y] || y;
        o += `${g}(${p}) `;
      }
      r && (l[y] = p);
    }
  }
  const d = i.pathRotation;
  return d && (c = !1, o += `rotate(${Vf(d, no.pathRotation)}) `), o = o.trim(), r ? o = r(l, c ? "" : o) : c && (o = "none"), o;
}
function ch(i, l, r) {
  const { style: o, vars: c, transformOrigin: d } = i;
  let h = !1, y = !1;
  for (const v in l) {
    const S = l[v];
    if (Wi.has(v)) {
      h = !0;
      continue;
    } else if (zp(v)) {
      c[v] = S;
      continue;
    } else {
      const p = Vf(S, no[v]);
      v.startsWith("origin") ? (y = !0, d[v] = p) : o[v] = p;
    }
  }
  if (l.transform || (h || r ? o.transform = YA(l, i.transform, r) : o.transform && (o.transform = "none")), y) {
    const { originX: v = "50%", originY: S = "50%", originZ: p = 0 } = d;
    o.transformOrigin = `${v} ${S} ${p}`;
  }
}
function Tv(i, { style: l, vars: r }, o, c) {
  const d = i.style;
  let h;
  for (h in l)
    d[h] = l[h];
  c == null || c.applyProjectionStyles(d, o);
  for (h in r)
    d.setProperty(h, r[h]);
}
function D0(i, l) {
  return l.max === l.min ? 0 : i / (l.max - l.min) * 100;
}
const Pl = {
  correct: (i, l) => {
    if (!l.target)
      return i;
    if (typeof i == "string")
      if (P.test(i))
        i = parseFloat(i);
      else
        return i;
    const r = D0(i, l.target.x), o = D0(i, l.target.y);
    return `${r}% ${o}%`;
  }
}, qA = {
  correct: (i, { treeScale: l, projectionDelta: r }) => {
    const o = i, c = un.parse(i);
    if (c.length > 5)
      return o;
    const d = un.createTransformer(i), h = typeof c[0] != "number" ? 1 : 0, y = r.x.scale * l.x, v = r.y.scale * l.y;
    c[0 + h] /= y, c[1 + h] /= v;
    const S = Vt(y, v, 0.5);
    return typeof c[2 + h] == "number" && (c[2 + h] /= S), typeof c[3 + h] == "number" && (c[3 + h] /= S), d(c);
  }
}, jf = {
  borderRadius: {
    ...Pl,
    applyTo: [...ih]
  },
  borderTopLeftRadius: Pl,
  borderTopRightRadius: Pl,
  borderBottomLeftRadius: Pl,
  borderBottomRightRadius: Pl,
  boxShadow: qA
};
function bv(i, { layout: l, layoutId: r }) {
  return Wi.has(i) || i.startsWith("origin") || (l || r !== void 0) && (!!jf[i] || i === "opacity");
}
function fh(i, l, r) {
  var h;
  const o = i.style, c = l == null ? void 0 : l.style, d = {};
  if (!o)
    return d;
  for (const y in o)
    (he(o[y]) || c && he(c[y]) || bv(y, i) || ((h = r == null ? void 0 : r.getValue(y)) == null ? void 0 : h.liveStyle) !== void 0) && (d[y] = o[y]);
  return d;
}
function XA(i) {
  return window.getComputedStyle(i);
}
class QA extends yv {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Tv;
  }
  mount(l) {
    va(!!l.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(l);
  }
  readValueFromInstance(l, r) {
    var o;
    if (Wi.has(r))
      return (o = this.projection) != null && o.isProjecting ? Ef(r) : oE(l, r);
    {
      const c = XA(l), d = (zp(r) ? c.getPropertyValue(r) : c[r]) || 0;
      return typeof d == "string" ? d.trim() : d;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: r }) {
    return Sv(l, r);
  }
  build(l, r, o) {
    ch(l, r, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return fh(l, r, o);
  }
}
const ZA = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, KA = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function JA(i, l, r = 1, o = 0, c = !0) {
  i.pathLength = 1;
  const d = c ? ZA : KA;
  i[d.offset] = `${-o}`, i[d.array] = `${l} ${r}`;
}
const PA = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Ev(i, {
  attrX: l,
  attrY: r,
  attrScale: o,
  pathLength: c,
  pathSpacing: d = 1,
  pathOffset: h = 0,
  // This is object creation, which we try to avoid per-frame.
  ...y
}, v, S, p) {
  if (ch(i, y, S), v) {
    i.style.viewBox && (i.attrs.viewBox = i.style.viewBox);
    return;
  }
  i.attrs = i.style, i.style = {};
  const { attrs: g, style: b } = i;
  g.transform && (b.transform = g.transform, delete g.transform), (b.transform || g.transformOrigin) && (b.transformOrigin = g.transformOrigin ?? "50% 50%", delete g.transformOrigin), b.transform && (b.transformBox = (p == null ? void 0 : p.transformBox) ?? "fill-box", delete g.transformBox);
  for (const z of PA)
    g[z] !== void 0 && (b[z] = g[z], delete g[z]);
  l !== void 0 && (g.x = l), r !== void 0 && (g.y = r), o !== void 0 && (g.scale = o), c !== void 0 && JA(g, c, d, h, !1);
}
const Av = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), xv = (i) => typeof i == "string" && i.toLowerCase() === "svg";
function FA(i, l, r, o) {
  Tv(i, l, void 0, o);
  for (const c in l.attrs)
    i.setAttribute(Av.has(c) ? c : ah(c), l.attrs[c]);
}
function Mv(i, l, r) {
  const o = fh(i, l, r);
  for (const c in i)
    if (he(i[c]) || he(l[c])) {
      const d = ki.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
      o[d] = i[c];
    }
  return o;
}
class kA extends yv {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = kt;
  }
  getBaseTargetFromProps(l, r) {
    return l[r];
  }
  readValueFromInstance(l, r) {
    if (Wi.has(r)) {
      const o = lv(r);
      return o && o.default || 0;
    }
    return r = Av.has(r) ? r : ah(r), l.getAttribute(r);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return Mv(l, r, o);
  }
  build(l, r, o) {
    Ev(l, r, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(l, r, o, c) {
    FA(l, r, o, c);
  }
  mount(l) {
    this.isSVGTag = xv(l.tagName), super.mount(l);
  }
}
const WA = rh.length;
function Dv(i) {
  if (!i)
    return;
  if (!i.isControllingVariants) {
    const r = i.parent ? Dv(i.parent) || {} : {};
    return i.props.initial !== void 0 && (r.initial = i.props.initial), r;
  }
  const l = {};
  for (let r = 0; r < WA; r++) {
    const o = rh[r], c = i.props[o];
    (nu(c) || c === !1) && (l[o] = c);
  }
  return l;
}
function Cv(i, l) {
  if (!Array.isArray(l))
    return !1;
  const r = l.length;
  if (r !== i.length)
    return !1;
  for (let o = 0; o < r; o++)
    if (l[o] !== i[o])
      return !1;
  return !0;
}
const IA = [...oh].reverse(), $A = oh.length;
function t2(i) {
  return (l) => Promise.all(l.map(({ animation: r, options: o }) => kE(i, r, o)));
}
function e2(i) {
  let l = t2(i), r = C0(), o = !0, c = !1;
  const d = (S) => (p, g) => {
    var z;
    const b = Wa(i, g, S === "exit" ? (z = i.presenceContext) == null ? void 0 : z.custom : void 0);
    if (b) {
      const { transition: N, transitionEnd: U, ...w } = b;
      p = { ...p, ...w, ...U };
    }
    return p;
  };
  function h(S) {
    l = S(i);
  }
  function y(S) {
    const { props: p } = i, g = Dv(i.parent) || {}, b = [], z = /* @__PURE__ */ new Set();
    let N = {}, U = 1 / 0;
    for (let j = 0; j < $A; j++) {
      const L = IA[j], Y = r[L], X = p[L] !== void 0 ? p[L] : g[L], et = nu(X), ft = L === S ? Y.isActive : null;
      ft === !1 && (U = j);
      let Z = X === g[L] && X !== p[L] && et;
      if (Z && (o || c) && i.manuallyAnimateOnMount && (Z = !1), Y.protectedKeys = { ...N }, // If it isn't active and hasn't *just* been set as inactive
      !Y.isActive && ft === null || // If we didn't and don't have any defined prop for this animation type
      !X && !Y.prevProp || // Or if the prop doesn't define an animation
      oo(X) || typeof X == "boolean")
        continue;
      if (L === "exit" && Y.isActive && ft !== !0) {
        Y.prevResolvedValues && (N = {
          ...N,
          ...Y.prevResolvedValues
        });
        continue;
      }
      const q = n2(Y.prevProp, X);
      let Ot = q || // If we're making this variant active, we want to always make it active
      L === S && Y.isActive && !Z && et || // If we removed a higher-priority variant (i is in reverse order)
      j > U && et, W = !1;
      const vt = Array.isArray(X) ? X : [X];
      let Rt = vt.reduce(d(L), {});
      ft === !1 && (Rt = {});
      const { prevResolvedValues: de = {} } = Y, Wt = {
        ...de,
        ...Rt
      }, zt = (K) => {
        Ot = !0, z.has(K) && (W = !0, z.delete(K)), Y.needsAnimating[K] = !0;
        const rt = i.getValue(K);
        rt && (rt.liveStyle = !1);
      };
      for (const K in Wt) {
        const rt = Rt[K], ht = de[K];
        if (N.hasOwnProperty(K))
          continue;
        let It = !1;
        Of(rt) && Of(ht) ? It = !Cv(rt, ht) || q : It = rt !== ht, It ? rt != null ? zt(K) : z.add(K) : rt !== void 0 && z.has(K) ? zt(K) : Y.protectedKeys[K] = !0;
      }
      Y.prevProp = X, Y.prevResolvedValues = Rt, Y.isActive && (N = { ...N, ...Rt }), (o || c) && i.blockInitialAnimation && (Ot = !1);
      const H = Z && q;
      Ot && (!H || W) && b.push(...vt.map((K) => {
        const rt = { type: L };
        if (typeof K == "string" && (o || c) && !H && i.manuallyAnimateOnMount && i.parent) {
          const { parent: ht } = i, It = Wa(ht, K);
          if (ht.enteringChildren && It) {
            const { delayChildren: ke } = It.transition || {};
            rt.delay = kp(ht.enteringChildren, i, ke);
          }
        }
        return {
          animation: K,
          options: rt
        };
      }));
    }
    if (z.size) {
      const j = {};
      if (typeof p.initial != "boolean") {
        const L = Wa(i, Array.isArray(p.initial) ? p.initial[0] : p.initial);
        L && L.transition && (j.transition = L.transition);
      }
      z.forEach((L) => {
        const Y = i.getBaseTarget(L), X = i.getValue(L);
        X && (X.liveStyle = !0), j[L] = Y ?? null;
      }), b.push({ animation: j });
    }
    let w = !!b.length;
    return o && (p.initial === !1 || p.initial === p.animate) && !i.manuallyAnimateOnMount && (w = !1), o = !1, c = !1, w ? l(b) : Promise.resolve();
  }
  function v(S, p) {
    var b;
    if (r[S].isActive === p)
      return Promise.resolve();
    (b = i.variantChildren) == null || b.forEach((z) => {
      var N;
      return (N = z.animationState) == null ? void 0 : N.setActive(S, p);
    }), r[S].isActive = p;
    const g = y(S);
    for (const z in r)
      r[z].protectedKeys = {};
    return g;
  }
  return {
    animateChanges: y,
    setActive: v,
    setAnimateFunction: h,
    getState: () => r,
    reset: () => {
      r = C0(), c = !0;
    }
  };
}
function n2(i, l) {
  return typeof l == "string" ? l !== i : Array.isArray(l) ? !Cv(l, i) : !1;
}
function Ka(i = !1) {
  return {
    isActive: i,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function C0() {
  return {
    animate: Ka(!0),
    whileInView: Ka(),
    whileHover: Ka(),
    whileTap: Ka(),
    whileDrag: Ka(),
    whileFocus: Ka(),
    exit: Ka()
  };
}
function Hf(i, l) {
  i.min = l.min, i.max = l.max;
}
function an(i, l) {
  Hf(i.x, l.x), Hf(i.y, l.y);
}
function O0(i, l) {
  i.translate = l.translate, i.scale = l.scale, i.originPoint = l.originPoint, i.origin = l.origin;
}
const Ov = 1e-4, a2 = 1 - Ov, i2 = 1 + Ov, Rv = 0.01, l2 = 0 - Rv, u2 = 0 + Rv;
function Te(i) {
  return i.max - i.min;
}
function s2(i, l, r) {
  return Math.abs(i - l) <= r;
}
function R0(i, l, r, o = 0.5) {
  i.origin = o, i.originPoint = Vt(l.min, l.max, i.origin), i.scale = Te(r) / Te(l), i.translate = Vt(r.min, r.max, i.origin) - i.originPoint, (i.scale >= a2 && i.scale <= i2 || isNaN(i.scale)) && (i.scale = 1), (i.translate >= l2 && i.translate <= u2 || isNaN(i.translate)) && (i.translate = 0);
}
function Il(i, l, r, o) {
  R0(i.x, l.x, r.x, o ? o.originX : void 0), R0(i.y, l.y, r.y, o ? o.originY : void 0);
}
function z0(i, l, r, o = 0) {
  const c = o ? Vt(r.min, r.max, o) : r.min;
  i.min = c + l.min, i.max = i.min + Te(l);
}
function o2(i, l, r, o) {
  z0(i.x, l.x, r.x, o == null ? void 0 : o.x), z0(i.y, l.y, r.y, o == null ? void 0 : o.y);
}
function N0(i, l, r, o = 0) {
  const c = o ? Vt(r.min, r.max, o) : r.min;
  i.min = l.min - c, i.max = i.min + Te(l);
}
function lo(i, l, r, o) {
  N0(i.x, l.x, r.x, o == null ? void 0 : o.x), N0(i.y, l.y, r.y, o == null ? void 0 : o.y);
}
function _0(i, l, r, o, c) {
  return i -= l, i = io(i, 1 / r, o), c !== void 0 && (i = io(i, 1 / c, o)), i;
}
function r2(i, l = 0, r = 1, o = 0.5, c, d = i, h = i) {
  if (En.test(l) && (l = parseFloat(l), l = Vt(h.min, h.max, l / 100) - h.min), typeof l != "number")
    return;
  let y = Vt(d.min, d.max, o);
  i === d && (y -= l), i.min = _0(i.min, l, r, y, c), i.max = _0(i.max, l, r, y, c);
}
function V0(i, l, [r, o, c], d, h) {
  r2(i, l[r], l[o], l[c], l.scale, d, h);
}
const c2 = ["x", "scaleX", "originX"], f2 = ["y", "scaleY", "originY"];
function w0(i, l, r, o) {
  V0(i.x, l, c2, r ? r.x : void 0, o ? o.x : void 0), V0(i.y, l, f2, r ? r.y : void 0, o ? o.y : void 0);
}
function U0(i) {
  return i.translate === 0 && i.scale === 1;
}
function zv(i) {
  return U0(i.x) && U0(i.y);
}
function B0(i, l) {
  return i.min === l.min && i.max === l.max;
}
function h2(i, l) {
  return B0(i.x, l.x) && B0(i.y, l.y);
}
function j0(i, l) {
  return Math.round(i.min) === Math.round(l.min) && Math.round(i.max) === Math.round(l.max);
}
function Nv(i, l) {
  return j0(i.x, l.x) && j0(i.y, l.y);
}
function H0(i) {
  return Te(i.x) / Te(i.y);
}
function L0(i, l) {
  return i.translate === l.translate && i.scale === l.scale && i.originPoint === l.originPoint;
}
function Tn(i) {
  return [i("x"), i("y")];
}
function d2(i, l, r) {
  let o = "";
  const c = i.x.translate / l.x, d = i.y.translate / l.y, h = (r == null ? void 0 : r.z) || 0;
  if ((c || d || h) && (o = `translate3d(${c}px, ${d}px, ${h}px) `), (l.x !== 1 || l.y !== 1) && (o += `scale(${1 / l.x}, ${1 / l.y}) `), r) {
    const { transformPerspective: S, rotate: p, pathRotation: g, rotateX: b, rotateY: z, skewX: N, skewY: U } = r;
    S && (o = `perspective(${S}px) ${o}`), p && (o += `rotate(${p}deg) `), g && (o += `rotate(${g}deg) `), b && (o += `rotateX(${b}deg) `), z && (o += `rotateY(${z}deg) `), N && (o += `skewX(${N}deg) `), U && (o += `skewY(${U}deg) `);
  }
  const y = i.x.scale * l.x, v = i.y.scale * l.y;
  return (y !== 1 || v !== 1) && (o += `scale(${y}, ${v})`), o || "none";
}
const m2 = ih.length, G0 = (i) => typeof i == "string" ? parseFloat(i) : i, Y0 = (i) => typeof i == "number" || P.test(i);
function y2(i, l, r, o, c, d) {
  c ? (i.opacity = Vt(0, r.opacity ?? 1, g2(o)), i.opacityExit = Vt(l.opacity ?? 1, 0, p2(o))) : d && (i.opacity = Vt(l.opacity ?? 1, r.opacity ?? 1, o));
  for (let h = 0; h < m2; h++) {
    const y = ih[h];
    let v = q0(l, y), S = q0(r, y);
    if (v === void 0 && S === void 0)
      continue;
    v || (v = 0), S || (S = 0), v === 0 || S === 0 || Y0(v) === Y0(S) ? (i[y] = Math.max(Vt(G0(v), G0(S), o), 0), (En.test(S) || En.test(v)) && (i[y] += "%")) : i[y] = S;
  }
  (l.rotate || r.rotate) && (i.rotate = Vt(l.rotate || 0, r.rotate || 0, o));
}
function q0(i, l) {
  return i[l] !== void 0 ? i[l] : i.borderRadius;
}
const g2 = /* @__PURE__ */ _v(0, 0.5, xp), p2 = /* @__PURE__ */ _v(0.5, 0.95, Fe);
function _v(i, l, r) {
  return (o) => o < i ? 0 : o > l ? 1 : r(/* @__PURE__ */ tu(i, l, o));
}
function v2(i, l, r) {
  const o = he(i) ? i : Pi(i);
  return o.start(eh("", o, l, r)), o.animation;
}
function au(i, l, r, o = { passive: !0 }) {
  return i.addEventListener(l, r, o), () => i.removeEventListener(l, r, o);
}
const S2 = (i, l) => i.depth - l.depth;
class T2 {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(l) {
    Xf(this.children, l), this.isDirty = !0;
  }
  remove(l) {
    Ws(this.children, l), this.isDirty = !0;
  }
  forEach(l) {
    this.isDirty && this.children.sort(S2), this.isDirty = !1, this.children.forEach(l);
  }
}
function b2(i, l) {
  const r = Se.now(), o = ({ timestamp: c }) => {
    const d = c - r;
    d >= l && (Ta(o), i(d - l));
  };
  return wt.setup(o, !0), () => Ta(o);
}
function Ps(i) {
  return he(i) ? i.get() : i;
}
class E2 {
  constructor() {
    this.members = [];
  }
  add(l) {
    Xf(this.members, l);
    for (let r = this.members.length - 1; r >= 0; r--) {
      const o = this.members[r];
      if (o === l || o === this.lead || o === this.prevLead)
        continue;
      const c = o.instance;
      (!c || c.isConnected === !1) && !o.snapshot && (Ws(this.members, o), o.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (Ws(this.members, l), l === this.prevLead && (this.prevLead = void 0), l === this.lead) {
      const r = this.members[this.members.length - 1];
      r && this.promote(r);
    }
  }
  relegate(l) {
    var r;
    for (let o = this.members.indexOf(l) - 1; o >= 0; o--) {
      const c = this.members[o];
      if (c.isPresent !== !1 && ((r = c.instance) == null ? void 0 : r.isConnected) !== !1)
        return this.promote(c), !0;
    }
    return !1;
  }
  promote(l, r) {
    var c;
    const o = this.lead;
    if (l !== o && (this.prevLead = o, this.lead = l, l.show(), o)) {
      o.updateSnapshot(), l.scheduleRender();
      const { layoutDependency: d } = o.options, { layoutDependency: h } = l.options;
      (d === void 0 || d !== h) && (l.resumeFrom = o, r && (o.preserveOpacity = !0), o.snapshot && (l.snapshot = o.snapshot, l.snapshot.latestValues = o.animationValues || o.latestValues), (c = l.root) != null && c.isUpdating && (l.isLayoutDirty = !0)), l.options.crossfade === !1 && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((l) => {
      var r, o, c, d, h;
      (o = (r = l.options).onExitComplete) == null || o.call(r), (h = (c = l.resumingFrom) == null ? void 0 : (d = c.options).onExitComplete) == null || h.call(d);
    });
  }
  scheduleRender() {
    this.members.forEach((l) => l.instance && l.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var l;
    (l = this.lead) != null && l.snapshot && (this.lead.snapshot = void 0);
  }
}
const Fs = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, of = ["", "X", "Y", "Z"], A2 = 1e3;
let x2 = 0;
function rf(i, l, r, o) {
  const { latestValues: c } = l;
  c[i] && (r[i] = c[i], l.setStaticValue(i, 0), o && (o[i] = 0));
}
function Vv(i) {
  if (i.hasCheckedOptimisedAppear = !0, i.root === i)
    return;
  const { visualElement: l } = i.options;
  if (!l)
    return;
  const r = ev(l);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const { layout: c, layoutId: d } = i.options;
    window.MotionCancelOptimisedAnimation(r, "transform", wt, !(c || d));
  }
  const { parent: o } = i;
  o && !o.hasCheckedOptimisedAppear && Vv(o);
}
function wv({ attachResizeListener: i, defaultParent: l, measureScroll: r, checkIsScrollRoot: o, resetTransform: c }) {
  return class {
    constructor(h = {}, y = l == null ? void 0 : l()) {
      this.id = x2++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(C2), this.nodes.forEach(V2), this.nodes.forEach(w2), this.nodes.forEach(O2);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = h, this.root = y ? y.root || y : this, this.path = y ? [...y.path, y] : [], this.parent = y, this.depth = y ? y.depth + 1 : 0;
      for (let v = 0; v < this.path.length; v++)
        this.path[v].shouldResetTransform = !0;
      this.root === this && (this.nodes = new T2());
    }
    addEventListener(h, y) {
      return this.eventHandlers.has(h) || this.eventHandlers.set(h, new Qf()), this.eventHandlers.get(h).add(y);
    }
    notifyListeners(h, ...y) {
      const v = this.eventHandlers.get(h);
      v && v.notify(...y);
    }
    hasListeners(h) {
      return this.eventHandlers.has(h);
    }
    /**
     * Lifecycles
     */
    mount(h) {
      if (this.instance)
        return;
      this.isSVG = sh(h) && !DA(h), this.instance = h;
      const { layoutId: y, layout: v, visualElement: S } = this.options;
      if (S && !S.current && S.mount(h), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (v || y) && (this.isLayoutDirty = !0), i) {
        let p, g = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        wt.read(() => {
          g = window.innerWidth;
        }), i(h, () => {
          const z = window.innerWidth;
          z !== g && (g = z, this.root.updateBlockedByResize = !0, p && p(), p = b2(b, 250), Fs.hasAnimatedSinceResize && (Fs.hasAnimatedSinceResize = !1, this.nodes.forEach(Z0)));
        });
      }
      y && this.root.registerSharedNode(y, this), this.options.animate !== !1 && S && (y || v) && this.addEventListener("didUpdate", ({ delta: p, hasLayoutChanged: g, hasRelativeLayoutChanged: b, layout: z }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const N = this.options.transition || S.getDefaultTransition() || L2, { onLayoutAnimationStart: U, onLayoutAnimationComplete: w } = S.getProps(), j = !this.targetLayout || !Nv(this.targetLayout, z), L = !g && b;
        if (this.options.layoutRoot || this.resumeFrom || L || g && (j || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const Y = {
            ...th(N, "layout"),
            onPlay: U,
            onComplete: w
          };
          (S.shouldReduceMotion || this.options.layoutRoot) && (Y.delay = 0, Y.type = !1), this.startAnimation(Y), this.setAnimationOrigin(p, L, Y.path);
        } else
          g || Z0(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = z;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Ta(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(U2), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: h } = this.options;
      return h && h.getProps().transformTemplate;
    }
    willUpdate(h = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Vv(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        g.shouldResetTransform = !0, (typeof g.latestValues.x == "string" || typeof g.latestValues.y == "string") && (g.isLayoutDirty = !0), g.updateScroll("snapshot"), g.options.layoutRoot && g.willUpdate(!1);
      }
      const { layoutId: y, layout: v } = this.options;
      if (y === void 0 && !v)
        return;
      const S = this.getTransformTemplate();
      this.prevTransformTemplateValue = S ? S(this.latestValues, "") : void 0, this.updateSnapshot(), h && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const v = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), v && this.nodes.forEach(z2), this.nodes.forEach(X0);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Q0);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(N2), this.nodes.forEach(_2), this.nodes.forEach(M2), this.nodes.forEach(D2)) : this.nodes.forEach(Q0), this.clearAllSnapshots();
      const y = Se.now();
      fe.delta = An(0, 1e3 / 60, y - fe.timestamp), fe.timestamp = y, fe.isProcessing = !0, $c.update.process(fe), $c.preRender.process(fe), $c.render.process(fe), fe.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, lh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(R2), this.sharedNodes.forEach(B2);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, wt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      wt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Te(this.snapshot.measuredBox.x) && !Te(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let v = 0; v < this.path.length; v++)
          this.path[v].updateScroll();
      const h = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = kt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: y } = this.options;
      y && y.notify("LayoutMeasure", this.layout.layoutBox, h ? h.layoutBox : void 0);
    }
    updateScroll(h = "measure") {
      let y = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === h && (y = !1), y && this.instance) {
        const v = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: h,
          isRoot: v,
          offset: r(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : v
        };
      }
    }
    resetTransform() {
      if (!c)
        return;
      const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, y = this.projectionDelta && !zv(this.projectionDelta), v = this.getTransformTemplate(), S = v ? v(this.latestValues, "") : void 0, p = S !== this.prevTransformTemplateValue;
      h && this.instance && (y || Ja(this.latestValues) || p) && (c(this.instance, S), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(h = !0) {
      const y = this.measurePageBox();
      let v = this.removeElementScroll(y);
      return h && (v = this.removeTransform(v)), G2(v), {
        animationId: this.root.animationId,
        measuredBox: y,
        layoutBox: v,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      var S;
      const { visualElement: h } = this.options;
      if (!h)
        return kt();
      const y = h.measureViewportBox();
      if (!(((S = this.scroll) == null ? void 0 : S.wasRoot) || this.path.some(Y2))) {
        const { scroll: p } = this.root;
        p && (bn(y.x, p.offset.x), bn(y.y, p.offset.y));
      }
      return y;
    }
    removeElementScroll(h) {
      var v;
      const y = kt();
      if (an(y, h), (v = this.scroll) != null && v.wasRoot)
        return y;
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S], { scroll: g, options: b } = p;
        p !== this.root && g && b.layoutScroll && (g.wasRoot && an(y, h), bn(y.x, g.offset.x), bn(y.y, g.offset.y));
      }
      return y;
    }
    applyTransform(h, y = !1, v) {
      var p, g;
      const S = v || kt();
      an(S, h);
      for (let b = 0; b < this.path.length; b++) {
        const z = this.path[b];
        !y && z.options.layoutScroll && z.scroll && z !== z.root && (bn(S.x, -z.scroll.offset.x), bn(S.y, -z.scroll.offset.y)), Ja(z.latestValues) && Js(S, z.latestValues, (p = z.layout) == null ? void 0 : p.layoutBox);
      }
      return Ja(this.latestValues) && Js(S, this.latestValues, (g = this.layout) == null ? void 0 : g.layoutBox), S;
    }
    removeTransform(h) {
      var v;
      const y = kt();
      an(y, h);
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S];
        if (!Ja(p.latestValues))
          continue;
        let g;
        p.instance && (Uf(p.latestValues) && p.updateSnapshot(), g = kt(), an(g, p.measurePageBox())), w0(y, p.latestValues, (v = p.snapshot) == null ? void 0 : v.layoutBox, g);
      }
      return Ja(this.latestValues) && w0(y, this.latestValues), y;
    }
    setTargetDelta(h) {
      this.targetDelta = h, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(h) {
      this.options = {
        ...this.options,
        ...h,
        crossfade: h.crossfade !== void 0 ? h.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== fe.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(h = !1) {
      var z;
      const y = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = y.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = y.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = y.isSharedProjectionDirty);
      const v = !!this.resumingFrom || this !== y;
      if (!(h || v && this.isSharedProjectionDirty || this.isProjectionDirty || (z = this.parent) != null && z.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: p, layoutId: g } = this.options;
      if (!this.layout || !(p || g))
        return;
      this.resolvedRelativeTargetAt = fe.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = kt(), this.targetWithTransforms = kt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), o2(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : an(this.target, this.layout.layoutBox), vv(this.target, this.targetDelta)) : an(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Uf(this.parent.latestValues) || pv(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(h, y, v) {
      this.relativeParent = h, this.linkedParentVersion = h.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = kt(), this.relativeTargetOrigin = kt(), lo(this.relativeTargetOrigin, y, v, this.options.layoutAnchor || void 0), an(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var N;
      const h = this.getLead(), y = !!this.resumingFrom || this !== h;
      let v = !0;
      if ((this.isProjectionDirty || (N = this.parent) != null && N.isProjectionDirty) && (v = !1), y && (this.isSharedProjectionDirty || this.isTransformDirty) && (v = !1), this.resolvedRelativeTargetAt === fe.timestamp && (v = !1), v)
        return;
      const { layout: S, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(S || p))
        return;
      an(this.layoutCorrected, this.layout.layoutBox);
      const g = this.treeScale.x, b = this.treeScale.y;
      jA(this.layoutCorrected, this.treeScale, this.path, y), h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox, h.targetWithTransforms = kt());
      const { target: z } = h;
      if (!z) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (O0(this.prevProjectionDelta.x, this.projectionDelta.x), O0(this.prevProjectionDelta.y, this.projectionDelta.y)), Il(this.projectionDelta, this.layoutCorrected, z, this.latestValues), (this.treeScale.x !== g || this.treeScale.y !== b || !L0(this.projectionDelta.x, this.prevProjectionDelta.x) || !L0(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", z));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(h = !0) {
      var y;
      if ((y = this.options.visualElement) == null || y.scheduleRender(), h) {
        const v = this.getStack();
        v && v.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Ki(), this.projectionDelta = Ki(), this.projectionDeltaWithTransform = Ki();
    }
    setAnimationOrigin(h, y = !1, v) {
      const S = this.snapshot, p = S ? S.latestValues : {}, g = { ...this.latestValues }, b = Ki();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !y;
      const z = kt(), N = S ? S.source : void 0, U = this.layout ? this.layout.source : void 0, w = N !== U, j = this.getStack(), L = !j || j.members.length <= 1, Y = !!(w && !L && this.options.crossfade === !0 && !this.path.some(H2));
      this.animationProgress = 0;
      let X;
      const et = v == null ? void 0 : v.interpolateProjection(h);
      this.mixTargetDelta = (ft) => {
        const Z = ft / 1e3, q = et == null ? void 0 : et(Z);
        q ? (b.x.translate = q.x, b.x.scale = Vt(h.x.scale, 1, Z), b.x.origin = h.x.origin, b.x.originPoint = h.x.originPoint, b.y.translate = q.y, b.y.scale = Vt(h.y.scale, 1, Z), b.y.origin = h.y.origin, b.y.originPoint = h.y.originPoint) : (K0(b.x, h.x, Z), K0(b.y, h.y, Z)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (lo(z, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), j2(this.relativeTarget, this.relativeTargetOrigin, z, Z), X && h2(this.relativeTarget, X) && (this.isProjectionDirty = !1), X || (X = kt()), an(X, this.relativeTarget)), w && (this.animationValues = g, y2(g, p, this.latestValues, Z, Y, L)), q && q.rotate !== void 0 && (this.animationValues || (this.animationValues = g), this.animationValues.pathRotation = q.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Z;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      var y, v, S;
      this.notifyListeners("animationStart"), (y = this.currentAnimation) == null || y.stop(), (S = (v = this.resumingFrom) == null ? void 0 : v.currentAnimation) == null || S.stop(), this.pendingAnimation && (Ta(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = wt.update(() => {
        Fs.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Pi(0)), this.motionValue.jump(0, !1), this.currentAnimation = v2(this.motionValue, [0, 1e3], {
          ...h,
          velocity: 0,
          isSync: !0,
          onUpdate: (p) => {
            this.mixTargetDelta(p), h.onUpdate && h.onUpdate(p);
          },
          onComplete: () => {
            h.onComplete && h.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const h = this.getStack();
      h && h.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(A2), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let { targetWithTransforms: y, target: v, layout: S, latestValues: p } = h;
      if (!(!y || !v || !S)) {
        if (this !== h && this.layout && S && Uv(this.options.animationType, this.layout.layoutBox, S.layoutBox)) {
          v = this.target || kt();
          const g = Te(this.layout.layoutBox.x);
          v.x.min = h.target.x.min, v.x.max = v.x.min + g;
          const b = Te(this.layout.layoutBox.y);
          v.y.min = h.target.y.min, v.y.max = v.y.min + b;
        }
        an(y, v), Js(y, p), Il(this.projectionDeltaWithTransform, this.layoutCorrected, y, p);
      }
    }
    registerSharedNode(h, y) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new E2()), this.sharedNodes.get(h).add(y);
      const S = y.options.initialPromotionConfig;
      y.promote({
        transition: S ? S.transition : void 0,
        preserveFollowOpacity: S && S.shouldPreserveFollowOpacity ? S.shouldPreserveFollowOpacity(y) : void 0
      });
    }
    isLead() {
      const h = this.getStack();
      return h ? h.lead === this : !0;
    }
    getLead() {
      var y;
      const { layoutId: h } = this.options;
      return h ? ((y = this.getStack()) == null ? void 0 : y.lead) || this : this;
    }
    getPrevLead() {
      var y;
      const { layoutId: h } = this.options;
      return h ? (y = this.getStack()) == null ? void 0 : y.prevLead : void 0;
    }
    getStack() {
      const { layoutId: h } = this.options;
      if (h)
        return this.root.sharedNodes.get(h);
    }
    promote({ needsReset: h, transition: y, preserveFollowOpacity: v } = {}) {
      const S = this.getStack();
      S && S.promote(this, v), h && (this.projectionDelta = void 0, this.needsReset = !0), y && this.setOptions({ transition: y });
    }
    relegate() {
      const h = this.getStack();
      return h ? h.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: h } = this.options;
      if (!h)
        return;
      let y = !1;
      const { latestValues: v } = h;
      if ((v.z || v.rotate || v.rotateX || v.rotateY || v.rotateZ || v.skewX || v.skewY) && (y = !0), !y)
        return;
      const S = {};
      v.z && rf("z", h, S, this.animationValues);
      for (let p = 0; p < of.length; p++)
        rf(`rotate${of[p]}`, h, S, this.animationValues), rf(`skew${of[p]}`, h, S, this.animationValues);
      h.render();
      for (const p in S)
        h.setStaticValue(p, S[p]), this.animationValues && (this.animationValues[p] = S[p]);
      h.scheduleRender();
    }
    applyProjectionStyles(h, y) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        h.visibility = "hidden";
        return;
      }
      const v = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, h.visibility = "", h.opacity = "", h.pointerEvents = Ps(y == null ? void 0 : y.pointerEvents) || "", h.transform = v ? v(this.latestValues, "") : "none";
        return;
      }
      const S = this.getLead();
      if (!this.projectionDelta || !this.layout || !S.target) {
        this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, h.pointerEvents = Ps(y == null ? void 0 : y.pointerEvents) || ""), this.hasProjected && !Ja(this.latestValues) && (h.transform = v ? v({}, "") : "none", this.hasProjected = !1);
        return;
      }
      h.visibility = "";
      const p = S.animationValues || S.latestValues;
      this.applyTransformsToTarget();
      let g = d2(this.projectionDeltaWithTransform, this.treeScale, p);
      v && (g = v(p, g)), h.transform = g;
      const { x: b, y: z } = this.projectionDelta;
      h.transformOrigin = `${b.origin * 100}% ${z.origin * 100}% 0`, S.animationValues ? h.opacity = S === this ? p.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : p.opacityExit : h.opacity = S === this ? p.opacity !== void 0 ? p.opacity : "" : p.opacityExit !== void 0 ? p.opacityExit : 0;
      for (const N in jf) {
        if (p[N] === void 0)
          continue;
        const { correct: U, applyTo: w, isCSSVariable: j } = jf[N], L = g === "none" ? p[N] : U(p[N], S);
        if (w) {
          const Y = w.length;
          for (let X = 0; X < Y; X++)
            h[w[X]] = L;
        } else
          j ? this.options.visualElement.renderState.vars[N] = L : h[N] = L;
      }
      this.options.layoutId && (h.pointerEvents = S === this ? Ps(y == null ? void 0 : y.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((h) => {
        var y;
        return (y = h.currentAnimation) == null ? void 0 : y.stop();
      }), this.root.nodes.forEach(X0), this.root.sharedNodes.clear();
    }
  };
}
function M2(i) {
  i.updateLayout();
}
function D2(i) {
  var r;
  const l = ((r = i.resumeFrom) == null ? void 0 : r.snapshot) || i.snapshot;
  if (i.isLead() && i.layout && l && i.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: c } = i.layout, { animationType: d } = i.options, h = l.source !== i.layout.source;
    if (d === "size")
      Tn((g) => {
        const b = h ? l.measuredBox[g] : l.layoutBox[g], z = Te(b);
        b.min = o[g].min, b.max = b.min + z;
      });
    else if (d === "x" || d === "y") {
      const g = d === "x" ? "y" : "x";
      Hf(h ? l.measuredBox[g] : l.layoutBox[g], o[g]);
    } else Uv(d, l.layoutBox, o) && Tn((g) => {
      const b = h ? l.measuredBox[g] : l.layoutBox[g], z = Te(o[g]);
      b.max = b.min + z, i.relativeTarget && !i.currentAnimation && (i.isProjectionDirty = !0, i.relativeTarget[g].max = i.relativeTarget[g].min + z);
    });
    const y = Ki();
    Il(y, o, l.layoutBox);
    const v = Ki();
    h ? Il(v, i.applyTransform(c, !0), l.measuredBox) : Il(v, o, l.layoutBox);
    const S = !zv(y);
    let p = !1;
    if (!i.resumeFrom) {
      const g = i.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: b, layout: z } = g;
        if (b && z) {
          const N = i.options.layoutAnchor || void 0, U = kt();
          lo(U, l.layoutBox, b.layoutBox, N);
          const w = kt();
          lo(w, o, z.layoutBox, N), Nv(U, w) || (p = !0), g.options.layoutRoot && (i.relativeTarget = w, i.relativeTargetOrigin = U, i.relativeParent = g);
        }
      }
    }
    i.notifyListeners("didUpdate", {
      layout: o,
      snapshot: l,
      delta: v,
      layoutDelta: y,
      hasLayoutChanged: S,
      hasRelativeLayoutChanged: p
    });
  } else if (i.isLead()) {
    const { onExitComplete: o } = i.options;
    o && o();
  }
  i.options.transition = void 0;
}
function C2(i) {
  i.parent && (i.isProjecting() || (i.isProjectionDirty = i.parent.isProjectionDirty), i.isSharedProjectionDirty || (i.isSharedProjectionDirty = !!(i.isProjectionDirty || i.parent.isProjectionDirty || i.parent.isSharedProjectionDirty)), i.isTransformDirty || (i.isTransformDirty = i.parent.isTransformDirty));
}
function O2(i) {
  i.isProjectionDirty = i.isSharedProjectionDirty = i.isTransformDirty = !1;
}
function R2(i) {
  i.clearSnapshot();
}
function X0(i) {
  i.clearMeasurements();
}
function z2(i) {
  i.isLayoutDirty = !0, i.updateLayout();
}
function Q0(i) {
  i.isLayoutDirty = !1;
}
function N2(i) {
  i.isAnimationBlocked && i.layout && !i.isLayoutDirty && (i.snapshot = i.layout, i.isLayoutDirty = !0);
}
function _2(i) {
  const { visualElement: l } = i.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"), i.resetTransform();
}
function Z0(i) {
  i.finishAnimation(), i.targetDelta = i.relativeTarget = i.target = void 0, i.isProjectionDirty = !0;
}
function V2(i) {
  i.resolveTargetDelta();
}
function w2(i) {
  i.calcProjection();
}
function U2(i) {
  i.resetSkewAndRotation();
}
function B2(i) {
  i.removeLeadSnapshot();
}
function K0(i, l, r) {
  i.translate = Vt(l.translate, 0, r), i.scale = Vt(l.scale, 1, r), i.origin = l.origin, i.originPoint = l.originPoint;
}
function J0(i, l, r, o) {
  i.min = Vt(l.min, r.min, o), i.max = Vt(l.max, r.max, o);
}
function j2(i, l, r, o) {
  J0(i.x, l.x, r.x, o), J0(i.y, l.y, r.y, o);
}
function H2(i) {
  return i.animationValues && i.animationValues.opacityExit !== void 0;
}
const L2 = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, P0 = (i) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(i), F0 = P0("applewebkit/") && !P0("chrome/") ? Math.round : Fe;
function k0(i) {
  i.min = F0(i.min), i.max = F0(i.max);
}
function G2(i) {
  k0(i.x), k0(i.y);
}
function Uv(i, l, r) {
  return i === "position" || i === "preserve-aspect" && !s2(H0(l), H0(r), 0.2);
}
function Y2(i) {
  var l;
  return i !== i.root && ((l = i.scroll) == null ? void 0 : l.wasRoot);
}
const q2 = wv({
  attachResizeListener: (i, l) => au(i, "resize", l),
  measureScroll: () => {
    var i, l;
    return {
      x: document.documentElement.scrollLeft || ((i = document.body) == null ? void 0 : i.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((l = document.body) == null ? void 0 : l.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), cf = {
  current: void 0
}, Bv = wv({
  measureScroll: (i) => ({
    x: i.scrollLeft,
    y: i.scrollTop
  }),
  defaultParent: () => {
    if (!cf.current) {
      const i = new q2({});
      i.mount(window), i.setOptions({ layoutScroll: !0 }), cf.current = i;
    }
    return cf.current;
  },
  resetTransform: (i, l) => {
    i.style.transform = l !== void 0 ? l : "none";
  },
  checkIsScrollRoot: (i) => window.getComputedStyle(i).position === "fixed"
}), jv = ut.createContext({
  transformPagePoint: (i) => i,
  isStatic: !1,
  reducedMotion: "never"
});
function X2(i = !0) {
  const l = ut.useContext(qf);
  if (l === null)
    return [!0, null];
  const { isPresent: r, onExitComplete: o, register: c } = l, d = ut.useId();
  ut.useEffect(() => {
    if (i)
      return c(d);
  }, [i]);
  const h = ut.useCallback(() => i && o && o(d), [d, o, i]);
  return !r && o ? [!1, h] : [!0];
}
const Hv = ut.createContext({ strict: !1 }), W0 = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let I0 = !1;
function Q2() {
  if (I0)
    return;
  const i = {};
  for (const l in W0)
    i[l] = {
      isEnabled: (r) => W0[l].some((o) => !!r[o])
    };
  mv(i), I0 = !0;
}
function Lv() {
  return Q2(), VA();
}
function Z2(i) {
  const l = Lv();
  for (const r in i)
    l[r] = {
      ...l[r],
      ...i[r]
    };
  mv(l);
}
const K2 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function uo(i) {
  return i.startsWith("while") || i.startsWith("drag") && i !== "draggable" || i.startsWith("layout") || i.startsWith("onTap") || i.startsWith("onPan") || i.startsWith("onLayout") || K2.has(i);
}
let Gv = (i) => !uo(i);
function J2(i) {
  typeof i == "function" && (Gv = (l) => l.startsWith("on") ? !uo(l) : i(l));
}
try {
  J2(require("@emotion/is-prop-valid").default);
} catch {
}
function P2(i, l, r) {
  const o = {};
  for (const c in i)
    c === "values" && typeof i.values == "object" || he(i[c]) || (Gv(c) || r === !0 && uo(c) || !l && !uo(c) || // If trying to use native HTML drag events, forward drag listeners
    i.draggable && c.startsWith("onDrag")) && (o[c] = i[c]);
  return o;
}
const co = /* @__PURE__ */ ut.createContext({});
function F2(i, l) {
  if (ro(i)) {
    const { initial: r, animate: o } = i;
    return {
      initial: r === !1 || nu(r) ? r : void 0,
      animate: nu(o) ? o : void 0
    };
  }
  return i.inherit !== !1 ? l : {};
}
function k2(i) {
  const { initial: l, animate: r } = F2(i, ut.useContext(co));
  return ut.useMemo(() => ({ initial: l, animate: r }), [$0(l), $0(r)]);
}
function $0(i) {
  return Array.isArray(i) ? i.join(" ") : i;
}
const hh = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Yv(i, l, r) {
  for (const o in l)
    !he(l[o]) && !bv(o, r) && (i[o] = l[o]);
}
function W2({ transformTemplate: i }, l) {
  return ut.useMemo(() => {
    const r = hh();
    return ch(r, l, i), Object.assign({}, r.vars, r.style);
  }, [l]);
}
function I2(i, l) {
  const r = i.style || {}, o = {};
  return Yv(o, r, i), Object.assign(o, W2(i, l)), o;
}
function $2(i, l) {
  const r = {}, o = I2(i, l);
  return i.drag && i.dragListener !== !1 && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = i.drag === !0 ? "none" : `pan-${i.drag === "x" ? "y" : "x"}`), i.tabIndex === void 0 && (i.onTap || i.onTapStart || i.whileTap) && (r.tabIndex = 0), r.style = o, r;
}
const qv = () => ({
  ...hh(),
  attrs: {}
});
function tx(i, l, r, o) {
  const c = ut.useMemo(() => {
    const d = qv();
    return Ev(d, l, xv(o), i.transformTemplate, i.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [l]);
  if (i.style) {
    const d = {};
    Yv(d, i.style, i), c.style = { ...d, ...c.style };
  }
  return c;
}
const ex = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function dh(i) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof i != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    i.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(ex.indexOf(i) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(i))
    )
  );
}
function nx(i, l, r, { latestValues: o }, c, d = !1, h) {
  const v = (h ?? dh(i) ? tx : $2)(l, o, c, i), S = P2(l, typeof i == "string", d), p = i !== ut.Fragment ? { ...S, ...v, ref: r } : {}, { children: g } = l, b = ut.useMemo(() => he(g) ? g.get() : g, [g]);
  return ut.createElement(i, {
    ...p,
    children: b
  });
}
function ax({ scrapeMotionValuesFromProps: i, createRenderState: l }, r, o, c) {
  return {
    latestValues: ix(r, o, c, i),
    renderState: l()
  };
}
function ix(i, l, r, o) {
  const c = {}, d = o(i, {});
  for (const b in d)
    c[b] = Ps(d[b]);
  let { initial: h, animate: y } = i;
  const v = ro(i), S = hv(i);
  l && S && !v && i.inherit !== !1 && (h === void 0 && (h = l.initial), y === void 0 && (y = l.animate));
  let p = r ? r.initial === !1 : !1;
  p = p || h === !1;
  const g = p ? y : h;
  if (g && typeof g != "boolean" && !oo(g)) {
    const b = Array.isArray(g) ? g : [g];
    for (let z = 0; z < b.length; z++) {
      const N = nh(i, b[z]);
      if (N) {
        const { transitionEnd: U, transition: w, ...j } = N;
        for (const L in j) {
          let Y = j[L];
          if (Array.isArray(Y)) {
            const X = p ? Y.length - 1 : 0;
            Y = Y[X];
          }
          Y !== null && (c[L] = Y);
        }
        for (const L in U)
          c[L] = U[L];
      }
    }
  }
  return c;
}
const Xv = (i) => (l, r) => {
  const o = ut.useContext(co), c = ut.useContext(qf), d = () => ax(i, l, o, c);
  return r ? d() : nb(d);
}, lx = /* @__PURE__ */ Xv({
  scrapeMotionValuesFromProps: fh,
  createRenderState: hh
}), ux = /* @__PURE__ */ Xv({
  scrapeMotionValuesFromProps: Mv,
  createRenderState: qv
}), sx = Symbol.for("motionComponentSymbol");
function ox(i, l, r) {
  const o = ut.useRef(r);
  ut.useInsertionEffect(() => {
    o.current = r;
  });
  const c = ut.useRef(null);
  return ut.useCallback((d) => {
    var y;
    d && ((y = i.onMount) == null || y.call(i, d)), l && (d ? l.mount(d) : l.unmount());
    const h = o.current;
    if (typeof h == "function")
      if (d) {
        const v = h(d);
        typeof v == "function" && (c.current = v);
      } else c.current ? (c.current(), c.current = null) : h(d);
    else h && (h.current = d);
  }, [l]);
}
const Qv = ut.createContext({});
function Xi(i) {
  return i && typeof i == "object" && Object.prototype.hasOwnProperty.call(i, "current");
}
function rx(i, l, r, o, c, d) {
  var Y, X;
  const { visualElement: h } = ut.useContext(co), y = ut.useContext(Hv), v = ut.useContext(qf), S = ut.useContext(jv), p = S.reducedMotion, g = S.skipAnimations, b = ut.useRef(null), z = ut.useRef(!1);
  o = o || y.renderer, !b.current && o && (b.current = o(i, {
    visualState: l,
    parent: h,
    props: r,
    presenceContext: v,
    blockInitialAnimation: v ? v.initial === !1 : !1,
    reducedMotionConfig: p,
    skipAnimations: g,
    isSVG: d
  }), z.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const N = b.current, U = ut.useContext(Qv);
  N && !N.projection && c && (N.type === "html" || N.type === "svg") && cx(b.current, r, c, U);
  const w = ut.useRef(!1);
  ut.useInsertionEffect(() => {
    N && w.current && N.update(r, v);
  });
  const j = r[tv], L = ut.useRef(!!j && typeof window < "u" && !((Y = window.MotionHandoffIsComplete) != null && Y.call(window, j)) && ((X = window.MotionHasOptimisedAnimation) == null ? void 0 : X.call(window, j)));
  return ib(() => {
    z.current = !0, N && (w.current = !0, window.MotionIsMounted = !0, N.updateFeatures(), N.scheduleRenderMicrotask(), L.current && N.animationState && N.animationState.animateChanges());
  }), ut.useEffect(() => {
    N && (!L.current && N.animationState && N.animationState.animateChanges(), L.current && (queueMicrotask(() => {
      var et;
      (et = window.MotionHandoffMarkAsComplete) == null || et.call(window, j);
    }), L.current = !1), N.enteringChildren = void 0);
  }), N;
}
function cx(i, l, r, o) {
  const { layoutId: c, layout: d, drag: h, dragConstraints: y, layoutScroll: v, layoutRoot: S, layoutAnchor: p, layoutCrossfade: g } = l;
  i.projection = new r(i.latestValues, l["data-framer-portal-id"] ? void 0 : Zv(i.parent)), i.projection.setOptions({
    layoutId: c,
    layout: d,
    alwaysMeasureLayout: !!h || y && Xi(y),
    visualElement: i,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof d == "string" ? d : "both",
    initialPromotionConfig: o,
    crossfade: g,
    layoutScroll: v,
    layoutRoot: S,
    layoutAnchor: p
  });
}
function Zv(i) {
  if (i)
    return i.options.allowProjection !== !1 ? i.projection : Zv(i.parent);
}
function ff(i, { forwardMotionProps: l = !1, type: r } = {}, o, c) {
  o && Z2(o);
  const d = r ? r === "svg" : dh(i), h = d ? ux : lx;
  function y(S, p) {
    let g;
    const b = {
      ...ut.useContext(jv),
      ...S,
      layoutId: fx(S)
    }, { isStatic: z } = b, N = k2(S), U = h(S, z);
    if (!z && typeof window < "u") {
      hx();
      const w = dx(b);
      g = w.MeasureLayout, N.visualElement = rx(i, U, b, c, w.ProjectionNode, d);
    }
    return I.jsxs(co.Provider, { value: N, children: [g && N.visualElement ? I.jsx(g, { visualElement: N.visualElement, ...b }) : null, nx(i, S, ox(U, N.visualElement, p), U, z, l, d)] });
  }
  y.displayName = `motion.${typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`}`;
  const v = ut.forwardRef(y);
  return v[sx] = i, v;
}
function fx({ layoutId: i }) {
  const l = ut.useContext(hp).id;
  return l && i !== void 0 ? l + "-" + i : i;
}
function hx(i, l) {
  ut.useContext(Hv).strict;
}
function dx(i) {
  const l = Lv(), { drag: r, layout: o } = l;
  if (!r && !o)
    return {};
  const c = { ...r, ...o };
  return {
    MeasureLayout: r != null && r.isEnabled(i) || o != null && o.isEnabled(i) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode
  };
}
function mx(i, l) {
  if (typeof Proxy > "u")
    return ff;
  const r = /* @__PURE__ */ new Map(), o = (d, h) => ff(d, h, i, l), c = (d, h) => o(d, h);
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? o : (r.has(h) || r.set(h, ff(h, void 0, i, l)), r.get(h))
  });
}
const yx = (i, l) => l.isSVG ?? dh(i) ? new kA(l) : new QA(l, {
  allowProjection: i !== ut.Fragment
});
class gx extends ba {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(l) {
    super(l), l.animationState || (l.animationState = e2(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    oo(l) && (this.unmountControls = l.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: l } = this.node.getProps(), { animate: r } = this.node.prevProps || {};
    l !== r && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var l;
    this.node.animationState.reset(), (l = this.unmountControls) == null || l.call(this);
  }
}
let px = 0;
class vx extends ba {
  constructor() {
    super(...arguments), this.id = px++, this.isExitComplete = !1;
  }
  update() {
    var d;
    if (!this.node.presenceContext)
      return;
    const { isPresent: l, onExitComplete: r } = this.node.presenceContext, { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || l === o)
      return;
    if (l && o === !1) {
      if (this.isExitComplete) {
        const { initial: h, custom: y } = this.node.getProps();
        if (typeof h == "string" || typeof h == "object" && h !== null && !Array.isArray(h)) {
          const v = Wa(this.node, h, y);
          if (v) {
            const { transition: S, transitionEnd: p, ...g } = v;
            for (const b in g)
              (d = this.node.getValue(b)) == null || d.jump(g[b]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const c = this.node.animationState.setActive("exit", !l);
    r && !l && c.then(() => {
      this.isExitComplete = !0, r(this.id);
    });
  }
  mount() {
    const { register: l, onExitComplete: r } = this.node.presenceContext || {};
    r && r(this.id), l && (this.unmount = l(this.id));
  }
  unmount() {
  }
}
const Sx = {
  animation: {
    Feature: gx
  },
  exit: {
    Feature: vx
  }
};
function ou(i) {
  return {
    point: {
      x: i.pageX,
      y: i.pageY
    }
  };
}
const Tx = (i) => (l) => uh(l) && i(l, ou(l));
function $l(i, l, r, o) {
  return au(i, l, Tx(r), o);
}
const Kv = ({ current: i }) => i ? i.ownerDocument.defaultView : null, tp = (i, l) => Math.abs(i - l);
function bx(i, l) {
  const r = tp(i.x, l.x), o = tp(i.y, l.y);
  return Math.sqrt(r ** 2 + o ** 2);
}
const ep = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Jv {
  constructor(l, r, { transformPagePoint: o, contextWindow: c = window, dragSnapToOrigin: d = !1, distanceThreshold: h = 3, element: y } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (N) => {
      this.handleScroll(N.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ys(this.lastRawMoveEventInfo, this.transformPagePoint));
      const N = hf(this.lastMoveEventInfo, this.history), U = this.startEvent !== null, w = bx(N.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!U && !w)
        return;
      const { point: j } = N, { timestamp: L } = fe;
      this.history.push({ ...j, timestamp: L });
      const { onStart: Y, onMove: X } = this.handlers;
      U || (Y && Y(this.lastMoveEvent, N), this.startEvent = this.lastMoveEvent), X && X(this.lastMoveEvent, N);
    }, this.handlePointerMove = (N, U) => {
      this.lastMoveEvent = N, this.lastRawMoveEventInfo = U, this.lastMoveEventInfo = Ys(U, this.transformPagePoint), wt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (N, U) => {
      this.end();
      const { onEnd: w, onSessionEnd: j, resumeAnimation: L } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && L && L(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const Y = hf(N.type === "pointercancel" ? this.lastMoveEventInfo : Ys(U, this.transformPagePoint), this.history);
      this.startEvent && w && w(N, Y), j && j(N, Y);
    }, !uh(l))
      return;
    this.dragSnapToOrigin = d, this.handlers = r, this.transformPagePoint = o, this.distanceThreshold = h, this.contextWindow = c || window;
    const v = ou(l), S = Ys(v, this.transformPagePoint), { point: p } = S, { timestamp: g } = fe;
    this.history = [{ ...p, timestamp: g }];
    const { onSessionStart: b } = r;
    b && b(l, hf(S, this.history));
    const z = { passive: !0, capture: !0 };
    this.removeListeners = lu($l(this.contextWindow, "pointermove", this.handlePointerMove, z), $l(this.contextWindow, "pointerup", this.handlePointerUp, z), $l(this.contextWindow, "pointercancel", this.handlePointerUp, z)), y && this.startScrollTracking(y);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(l) {
    let r = l.parentElement;
    for (; r; ) {
      const o = getComputedStyle(r);
      (ep.has(o.overflowX) || ep.has(o.overflowY)) && this.scrollPositions.set(r, {
        x: r.scrollLeft,
        y: r.scrollTop
      }), r = r.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(l) {
    const r = this.scrollPositions.get(l);
    if (!r)
      return;
    const o = l === window, c = o ? { x: window.scrollX, y: window.scrollY } : {
      x: l.scrollLeft,
      y: l.scrollTop
    }, d = { x: c.x - r.x, y: c.y - r.y };
    d.x === 0 && d.y === 0 || (o ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(l, c), wt.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Ta(this.updatePoint);
  }
}
function Ys(i, l) {
  return l ? { point: l(i.point) } : i;
}
function np(i, l) {
  return { x: i.x - l.x, y: i.y - l.y };
}
function hf({ point: i }, l) {
  return {
    point: i,
    delta: np(i, Pv(l)),
    offset: np(i, Ex(l)),
    velocity: Ax(l, 0.1)
  };
}
function Ex(i) {
  return i[0];
}
function Pv(i) {
  return i[i.length - 1];
}
function Ax(i, l) {
  if (i.length < 2)
    return { x: 0, y: 0 };
  let r = i.length - 1, o = null;
  const c = Pv(i);
  for (; r >= 0 && (o = i[r], !(c.timestamp - o.timestamp > /* @__PURE__ */ Ce(l))); )
    r--;
  if (!o)
    return { x: 0, y: 0 };
  o === i[0] && i.length > 2 && c.timestamp - o.timestamp > /* @__PURE__ */ Ce(l) * 2 && (o = i[1]);
  const d = /* @__PURE__ */ Pe(c.timestamp - o.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const h = {
    x: (c.x - o.x) / d,
    y: (c.y - o.y) / d
  };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function xx(i, { min: l, max: r }, o) {
  return l !== void 0 && i < l ? i = o ? Vt(l, i, o.min) : Math.max(i, l) : r !== void 0 && i > r && (i = o ? Vt(r, i, o.max) : Math.min(i, r)), i;
}
function ap(i, l, r) {
  return {
    min: l !== void 0 ? i.min + l : void 0,
    max: r !== void 0 ? i.max + r - (i.max - i.min) : void 0
  };
}
function Mx(i, { top: l, left: r, bottom: o, right: c }) {
  return {
    x: ap(i.x, r, c),
    y: ap(i.y, l, o)
  };
}
function ip(i, l) {
  let r = l.min - i.min, o = l.max - i.max;
  return l.max - l.min < i.max - i.min && ([r, o] = [o, r]), { min: r, max: o };
}
function Dx(i, l) {
  return {
    x: ip(i.x, l.x),
    y: ip(i.y, l.y)
  };
}
function Cx(i, l) {
  let r = 0.5;
  const o = Te(i), c = Te(l);
  return c > o ? r = /* @__PURE__ */ tu(l.min, l.max - o, i.min) : o > c && (r = /* @__PURE__ */ tu(i.min, i.max - c, l.min)), An(0, 1, r);
}
function Ox(i, l) {
  const r = {};
  return l.min !== void 0 && (r.min = l.min - i.min), l.max !== void 0 && (r.max = l.max - i.min), r;
}
const Lf = 0.35;
function Rx(i = Lf) {
  return i === !1 ? i = 0 : i === !0 && (i = Lf), {
    x: lp(i, "left", "right"),
    y: lp(i, "top", "bottom")
  };
}
function lp(i, l, r) {
  return {
    min: up(i, l),
    max: up(i, r)
  };
}
function up(i, l) {
  return typeof i == "number" ? i : i[l] || 0;
}
const zx = /* @__PURE__ */ new WeakMap();
class Nx {
  constructor(l) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = kt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = l;
  }
  start(l, { snapToCursor: r = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1)
      return;
    const d = (g) => {
      r && this.snapToCursor(ou(g).point), this.stopAnimation();
    }, h = (g, b) => {
      const { drag: z, dragPropagation: N, onDragStart: U } = this.getProps();
      if (z && !N && (this.openDragLock && this.openDragLock(), this.openDragLock = rA(z), !this.openDragLock))
        return;
      this.latestPointerEvent = g, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Tn((j) => {
        let L = this.getAxisMotionValue(j).get() || 0;
        if (En.test(L)) {
          const { projection: Y } = this.visualElement;
          if (Y && Y.layout) {
            const X = Y.layout.layoutBox[j];
            X && (L = Te(X) * (parseFloat(L) / 100));
          }
        }
        this.originPoint[j] = L;
      }), U && wt.update(() => U(g, b), !1, !0), Rf(this.visualElement, "transform");
      const { animationState: w } = this.visualElement;
      w && w.setActive("whileDrag", !0);
    }, y = (g, b) => {
      this.latestPointerEvent = g, this.latestPanInfo = b;
      const { dragPropagation: z, dragDirectionLock: N, onDirectionLock: U, onDrag: w } = this.getProps();
      if (!z && !this.openDragLock)
        return;
      const { offset: j } = b;
      if (N && this.currentDirection === null) {
        this.currentDirection = Vx(j), this.currentDirection !== null && U && U(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, j), this.updateAxis("y", b.point, j), this.visualElement.render(), w && wt.update(() => w(g, b), !1, !0);
    }, v = (g, b) => {
      this.latestPointerEvent = g, this.latestPanInfo = b, this.stop(g, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, S = () => {
      const { dragSnapToOrigin: g } = this.getProps();
      (g || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: p } = this.getProps();
    this.panSession = new Jv(l, {
      onSessionStart: d,
      onStart: h,
      onMove: y,
      onSessionEnd: v,
      resumeAnimation: S
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: p,
      distanceThreshold: o,
      contextWindow: Kv(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(l, r) {
    const o = l || this.latestPointerEvent, c = r || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !c || !o)
      return;
    const { velocity: h } = c;
    this.startAnimation(h);
    const { onDragEnd: y } = this.getProps();
    y && wt.postRender(() => y(o, c));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: l, animationState: r } = this.visualElement;
    l && (l.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o && this.openDragLock && (this.openDragLock(), this.openDragLock = null), r && r.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(l, r, o) {
    const { drag: c } = this.getProps();
    if (!o || !qs(l, c, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + o[l];
    this.constraints && this.constraints[l] && (h = xx(h, this.constraints[l], this.elastic[l])), d.set(h);
  }
  resolveConstraints() {
    var d;
    const { dragConstraints: l, dragElastic: r } = this.getProps(), o = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (d = this.visualElement.projection) == null ? void 0 : d.layout, c = this.constraints;
    l && Xi(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && o ? this.constraints = Mx(o.layoutBox, l) : this.constraints = !1, this.elastic = Rx(r), c !== this.constraints && !Xi(l) && o && this.constraints && !this.hasMutatedConstraints && Tn((h) => {
      this.constraints !== !1 && this.getAxisMotionValue(h) && (this.constraints[h] = Ox(o.layoutBox[h], this.constraints[h]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: r } = this.getProps();
    if (!l || !Xi(l))
      return !1;
    const o = l.current;
    va(o !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: c } = this.visualElement;
    if (!c || !c.layout)
      return !1;
    c.root && (c.root.scroll = void 0, c.root.updateScroll());
    const d = HA(o, c.root, this.visualElement.getTransformPagePoint());
    let h = Dx(c.layout.layoutBox, d);
    if (r) {
      const y = r(UA(h));
      this.hasMutatedConstraints = !!y, y && (h = gv(y));
    }
    return h;
  }
  startAnimation(l) {
    const { drag: r, dragMomentum: o, dragElastic: c, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: y } = this.getProps(), v = this.constraints || {}, S = Tn((p) => {
      if (!qs(p, r, this.currentDirection))
        return;
      let g = v && v[p] || {};
      (h === !0 || h === p) && (g = { min: 0, max: 0 });
      const b = c ? 200 : 1e6, z = c ? 40 : 1e7, N = {
        type: "inertia",
        velocity: o ? l[p] : 0,
        bounceStiffness: b,
        bounceDamping: z,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...d,
        ...g
      };
      return this.startAxisValueAnimation(p, N);
    });
    return Promise.all(S).then(y);
  }
  startAxisValueAnimation(l, r) {
    const o = this.getAxisMotionValue(l);
    return Rf(this.visualElement, l), o.start(eh(l, o, 0, r, this.visualElement, !1));
  }
  stopAnimation() {
    Tn((l) => this.getAxisMotionValue(l).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(l) {
    const r = `_drag${l.toUpperCase()}`, c = this.visualElement.getProps()[r];
    return c || this.visualElement.getValue(l, this.visualElement.latestValues[l] ?? 0);
  }
  snapToCursor(l) {
    Tn((r) => {
      const { drag: o } = this.getProps();
      if (!qs(r, o, this.currentDirection))
        return;
      const { projection: c } = this.visualElement, d = this.getAxisMotionValue(r);
      if (c && c.layout) {
        const { min: h, max: y } = c.layout.layoutBox[r], v = d.get() || 0;
        d.set(l[r] - Vt(h, y, 0.5) + v);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: l, dragConstraints: r } = this.getProps(), { projection: o } = this.visualElement;
    if (!Xi(r) || !o || !this.constraints)
      return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Tn((h) => {
      const y = this.getAxisMotionValue(h);
      if (y && this.constraints !== !1) {
        const v = y.get();
        c[h] = Cx({ min: v, max: v }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", o.root && o.root.updateScroll(), o.updateLayout(), this.constraints = !1, this.resolveConstraints(), Tn((h) => {
      if (!qs(h, l, null))
        return;
      const y = this.getAxisMotionValue(h), { min: v, max: S } = this.constraints[h];
      y.set(Vt(v, S, c[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    zx.set(this.visualElement, this);
    const l = this.visualElement.current, r = $l(l, "pointerdown", (S) => {
      const { drag: p, dragListener: g = !0 } = this.getProps(), b = S.target, z = b !== l && yA(b);
      p && g && !z && this.start(S);
    });
    let o;
    const c = () => {
      const { dragConstraints: S } = this.getProps();
      Xi(S) && S.current && (this.constraints = this.resolveRefConstraints(), o || (o = _x(l, S.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, h = d.addEventListener("measure", c);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), wt.read(c);
    const y = au(window, "resize", () => this.scalePositionWithinConstraints()), v = d.addEventListener("didUpdate", (({ delta: S, hasLayoutChanged: p }) => {
      this.isDragging && p && (Tn((g) => {
        const b = this.getAxisMotionValue(g);
        b && (this.originPoint[g] += S[g].translate, b.set(b.get() + S[g].translate));
      }), this.visualElement.render());
    }));
    return () => {
      y(), r(), h(), v && v(), o && o();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(), { drag: r = !1, dragDirectionLock: o = !1, dragPropagation: c = !1, dragConstraints: d = !1, dragElastic: h = Lf, dragMomentum: y = !0 } = l;
    return {
      ...l,
      drag: r,
      dragDirectionLock: o,
      dragPropagation: c,
      dragConstraints: d,
      dragElastic: h,
      dragMomentum: y
    };
  }
}
function sp(i) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    i();
  };
}
function _x(i, l, r) {
  const o = g0(i, sp(r)), c = g0(l, sp(r));
  return () => {
    o(), c();
  };
}
function qs(i, l, r) {
  return (l === !0 || l === i) && (r === null || r === i);
}
function Vx(i, l = 10) {
  let r = null;
  return Math.abs(i.y) > l ? r = "y" : Math.abs(i.x) > l && (r = "x"), r;
}
class wx extends ba {
  constructor(l) {
    super(l), this.removeGroupControls = Fe, this.removeListeners = Fe, this.controls = new Nx(l);
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Fe;
  }
  update() {
    const { dragControls: l } = this.node.getProps(), { dragControls: r } = this.node.prevProps || {};
    l !== r && (this.removeGroupControls(), l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const df = (i) => (l, r) => {
  i && wt.update(() => i(l, r), !1, !0);
};
class Ux extends ba {
  constructor() {
    super(...arguments), this.removePointerDownListener = Fe;
  }
  onPointerDown(l) {
    this.session = new Jv(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Kv(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: l, onPanStart: r, onPan: o, onPanEnd: c } = this.node.getProps();
    return {
      onSessionStart: df(l),
      onStart: df(r),
      onMove: df(o),
      onEnd: (d, h) => {
        delete this.session, c && wt.postRender(() => c(d, h));
      }
    };
  }
  mount() {
    this.removePointerDownListener = $l(this.node.current, "pointerdown", (l) => this.onPointerDown(l));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let mf = !1;
class Bx extends ut.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o, layoutId: c } = this.props, { projection: d } = l;
    d && (r.group && r.group.add(d), o && o.register && c && o.register(d), mf && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Fs.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(l) {
    const { layoutDependency: r, visualElement: o, drag: c, isPresent: d } = this.props, { projection: h } = o;
    return h && (h.isPresent = d, l.layoutDependency !== r && h.setOptions({
      ...h.options,
      layoutDependency: r
    }), mf = !0, c || l.layoutDependency !== r || r === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(), l.isPresent !== d && (d ? h.promote() : h.relegate() || wt.postRender(() => {
      const y = h.getStack();
      (!y || !y.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: l, layoutAnchor: r } = this.props, { projection: o } = l;
    o && (o.options.layoutAnchor = r, o.root.didUpdate(), lh.postRender(() => {
      !o.currentAnimation && o.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o } = this.props, { projection: c } = l;
    mf = !0, c && (c.scheduleCheckAfterUnmount(), r && r.group && r.group.remove(c), o && o.deregister && o.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function Fv(i) {
  const [l, r] = X2(), o = ut.useContext(hp);
  return I.jsx(Bx, { ...i, layoutGroup: o, switchLayoutGroup: ut.useContext(Qv), isPresent: l, safeToRemove: r });
}
const jx = {
  pan: {
    Feature: Ux
  },
  drag: {
    Feature: wx,
    ProjectionNode: Bv,
    MeasureLayout: Fv
  }
};
function op(i, l, r) {
  const { props: o } = i;
  i.animationState && o.whileHover && i.animationState.setActive("whileHover", r === "Start");
  const c = "onHover" + r, d = o[c];
  d && wt.postRender(() => d(l, ou(l)));
}
class Hx extends ba {
  mount() {
    const { current: l } = this.node;
    l && (this.unmount = fA(l, (r, o) => (op(this.node, o, "Start"), (c) => op(this.node, c, "End"))));
  }
  unmount() {
  }
}
class Lx extends ba {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let l = !1;
    try {
      l = this.node.current.matches(":focus-visible");
    } catch {
      l = !0;
    }
    !l || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = lu(au(this.node.current, "focus", () => this.onFocus()), au(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function rp(i, l, r) {
  const { props: o } = i;
  if (i.current instanceof HTMLButtonElement && i.current.disabled)
    return;
  i.animationState && o.whileTap && i.animationState.setActive("whileTap", r === "Start");
  const c = "onTap" + (r === "End" ? "" : r), d = o[c];
  d && wt.postRender(() => d(l, ou(l)));
}
class Gx extends ba {
  mount() {
    const { current: l } = this.node;
    if (!l)
      return;
    const { globalTapTarget: r, propagate: o } = this.node.props;
    this.unmount = pA(l, (c, d) => (rp(this.node, d, "Start"), (h, { success: y }) => rp(this.node, h, y ? "End" : "Cancel")), {
      useGlobalTarget: r,
      stopPropagation: (o == null ? void 0 : o.tap) === !1
    });
  }
  unmount() {
  }
}
const Gf = /* @__PURE__ */ new WeakMap(), yf = /* @__PURE__ */ new WeakMap(), Yx = (i) => {
  const l = Gf.get(i.target);
  l && l(i);
}, qx = (i) => {
  i.forEach(Yx);
};
function Xx({ root: i, ...l }) {
  const r = i || document;
  yf.has(r) || yf.set(r, {});
  const o = yf.get(r), c = JSON.stringify(l);
  return o[c] || (o[c] = new IntersectionObserver(qx, { root: i, ...l })), o[c];
}
function Qx(i, l, r) {
  const o = Xx(l);
  return Gf.set(i, r), o.observe(i), () => {
    Gf.delete(i), o.unobserve(i);
  };
}
const Zx = {
  some: 0,
  all: 1
};
class Kx extends ba {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var v;
    (v = this.stopObserver) == null || v.call(this);
    const { viewport: l = {} } = this.node.getProps(), { root: r, margin: o, amount: c = "some", once: d } = l, h = {
      root: r ? r.current : void 0,
      rootMargin: o,
      threshold: typeof c == "number" ? c : Zx[c]
    }, y = (S) => {
      const { isIntersecting: p } = S;
      if (this.isInView === p || (this.isInView = p, d && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: g, onViewportLeave: b } = this.node.getProps(), z = p ? g : b;
      z && z(S);
    };
    this.stopObserver = Qx(this.node.current, h, y);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: l, prevProps: r } = this.node;
    ["amount", "margin", "root"].some(Jx(l, r)) && this.startObserver();
  }
  unmount() {
    var l;
    (l = this.stopObserver) == null || l.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function Jx({ viewport: i = {} }, { viewport: l = {} } = {}) {
  return (r) => i[r] !== l[r];
}
const Px = {
  inView: {
    Feature: Kx
  },
  tap: {
    Feature: Gx
  },
  focus: {
    Feature: Lx
  },
  hover: {
    Feature: Hx
  }
}, Fx = {
  layout: {
    ProjectionNode: Bv,
    MeasureLayout: Fv
  }
}, kx = {
  ...Sx,
  ...Px,
  ...jx,
  ...Fx
}, Wx = /* @__PURE__ */ mx(kx, yx), Ix = [
  {
    title: "TripMate-Agentic-AI",
    tag: "Agentic AI · Travel",
    description: "Agentic AI-powered travel planning platform built with LangGraph, MCP, and FastAPI. Supervisor-driven multi-agent architecture for flight, hotel, weather, and budget planning with Human-in-the-Loop approval.",
    tech: ["Python", "LangGraph", "FastAPI", "Groq", "MCP", "PostgreSQL"],
    link: "https://github.com/sakshithyadav/TripMate-Agentic-AI",
    live: null,
    reel: null,
    status: "In Progress"
  },
  {
    title: "Enterprise-it-support-RAG-copilot",
    tag: "Agentic RAG · IT Support",
    description: "End-to-end Forward Deployed Engineer project turning a notebook Agentic RAG workflow into a deployable internal product using LangGraph, FastAPI, Pinecone, Groq, Tavily, and HTML/CSS/JS.",
    tech: ["LangGraph", "FastAPI", "Pinecone", "Groq", "Tavily", "HTML/CSS/JS"],
    link: "https://github.com/sakshithyadav/Enterprise-it-support-RAG-copilot",
    live: null,
    reel: null,
    status: null
  },
  {
    title: "RAG-book-assistant",
    tag: "RAG · Local PDF",
    description: "Chat with any PDF fully on your own machine. Upload a book, paper or report and get answers grounded only in that document. Built with Streamlit, LangChain, ChromaDB, and Ollama.",
    tech: ["Streamlit", "LangChain", "ChromaDB", "Ollama", "Python"],
    link: "https://github.com/sakshithyadav/RAG-book-assistant",
    live: null,
    reel: null,
    status: null
  },
  {
    title: "Movie_Recommendation_NLP",
    tag: "NLP · Recommender",
    description: "Content-based movie recommendation app with TF-IDF cosine similarity on 45K+ movies. FastAPI backend, Streamlit frontend, and live TMDB posters.",
    tech: ["Python", "scikit-learn", "FastAPI", "Streamlit", "TMDB API"],
    link: "https://github.com/sakshithyadav/Movie_Recommendation_NLP",
    live: null,
    reel: null,
    status: null
  }
], $x = [
  {
    title: "Mental_Health_Score_Predictor",
    tag: "ML · FastAPI",
    description: "Predicts a student's mental health score (0–10) from screen time, sleep, stress and lifestyle habits. ML model served with FastAPI, sunrise-themed web UI.",
    tech: ["Python", "FastAPI", "ML", "Jupyter Notebook"],
    link: "https://github.com/sakshithyadav/Mental_Health_Score_Predictor"
  },
  {
    title: "Credit_Risk_Assessment_using_SHAP",
    tag: "ML · Credit Risk",
    description: "ML-powered Credit Risk Assessment using XGBoost, SHAP, FastAPI, and a web interface for loan default prediction and explainability.",
    tech: ["Python", "XGBoost", "SHAP", "FastAPI"],
    link: "https://github.com/sakshithyadav/Credit_Risk_Assessment_using_SHAP"
  },
  {
    title: "E-commerce-sales-analytics-sql",
    tag: "SQL · Analytics",
    description: "E-commerce Sales Analytics project using Python, MySQL, and SQL for revenue, customer, product, return, and payment analysis.",
    tech: ["Python", "MySQL", "SQL"],
    link: "https://github.com/sakshithyadav/E-commerce-sales-analytics-sql"
  },
  {
    title: "Travel-Package-Analysis",
    tag: "Web Scraping · EDA",
    description: "Web scraping and exploratory data analysis of TravelTriangle.com travel packages.",
    tech: ["Python", "Jupyter Notebook"],
    link: "https://github.com/sakshithyadav/Travel-Package-Analysis"
  },
  {
    title: "book_my_show_bot",
    tag: "Automation · Python",
    description: "Automated BookMyShow ticket availability checker using GitHub Actions, configurable movie, theater, date, and showtime monitoring, with email notifications.",
    tech: ["Python", "GitHub Actions"],
    link: "https://github.com/sakshithyadav/book_my_show_bot"
  },
  {
    title: "Kalashala_TS_EAPCET_College_Predictor",
    tag: "Flask · Streamlit",
    description: "TS EAPCET College Predictor using Python, Flask, Streamlit, and SQLite to predict eligible engineering colleges based on student counselling preferences.",
    tech: ["Python", "Flask", "Streamlit", "SQLite"],
    link: "https://github.com/sakshithyadav/Kalashala_TS_EAPCET_College_Predictor"
  }
], t3 = {
  featured: { label: "Featured" },
  data: { label: "Data & ML" }
}, e3 = ({ className: i }) => /* @__PURE__ */ I.jsx("svg", { className: i, viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ I.jsx("path", { d: "M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" }) }), ks = ({ className: i }) => /* @__PURE__ */ I.jsx("svg", { className: i, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ I.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M14 5l7 7m0 0l-7 7m7-7H3" }) }), n3 = ({ p: i }) => /* @__PURE__ */ I.jsxs("div", { className: "rounded-2xl bg-white border border-black/[0.07] p-6 hover:border-black/20 transition-colors duration-300 flex flex-col", children: [
  i.reel && /* @__PURE__ */ I.jsxs("a", { href: i.reel, target: "_blank", rel: "noopener noreferrer", className: "font-script text-sm text-brand-accent mb-2 inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity w-fit", children: [
    /* @__PURE__ */ I.jsx("svg", { className: "w-3 h-3", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ I.jsx("path", { d: "M8 5v14l11-7z" }) }),
    "psst — I made a reel about this one!"
  ] }),
  /* @__PURE__ */ I.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
    /* @__PURE__ */ I.jsx("span", { className: "text-[11px] font-bold uppercase tracking-widest text-brand-accent", children: i.tag }),
    i.status && /* @__PURE__ */ I.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-brand-medium", children: i.status })
  ] }),
  /* @__PURE__ */ I.jsx("h3", { className: "text-xl font-black text-brand-dark tracking-tight mb-2", children: i.title }),
  /* @__PURE__ */ I.jsx("p", { className: "text-sm text-gray-500 leading-relaxed font-medium mb-5 flex-1", children: i.description }),
  /* @__PURE__ */ I.jsx("div", { className: "flex flex-wrap gap-1.5 mb-5", children: i.tech.map((l) => /* @__PURE__ */ I.jsx("span", { className: "px-2.5 py-1 text-[11px] font-semibold text-gray-500 bg-black/[0.03] rounded-full", children: l }, l)) }),
  /* @__PURE__ */ I.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
    i.link ? /* @__PURE__ */ I.jsxs("a", { href: i.link, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors", children: [
      /* @__PURE__ */ I.jsx(e3, { className: "w-4 h-4" }),
      " GitHub ",
      /* @__PURE__ */ I.jsx(ks, { className: "w-4 h-4" })
    ] }) : /* @__PURE__ */ I.jsx("span", { className: "text-sm font-bold text-gray-400", children: "Coming soon" }),
    i.live && /* @__PURE__ */ I.jsxs("a", { href: i.live, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors", children: [
      /* @__PURE__ */ I.jsxs("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", strokeWidth: "1.8", viewBox: "0 0 24 24", children: [
        /* @__PURE__ */ I.jsx("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ I.jsx("path", { strokeLinecap: "round", d: "M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" })
      ] }),
      "Live ",
      /* @__PURE__ */ I.jsx(ks, { className: "w-4 h-4" })
    ] }),
    i.reel && /* @__PURE__ */ I.jsxs("a", { href: i.reel, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors", children: [
      /* @__PURE__ */ I.jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ I.jsx("path", { d: "M8 5v14l11-7z" }) }),
      "Reel ",
      /* @__PURE__ */ I.jsx(ks, { className: "w-4 h-4" })
    ] })
  ] })
] }), a3 = () => {
  const [i, l] = ut.useState("featured");
  return /* @__PURE__ */ I.jsx("section", { id: "projects", className: "relative w-full bg-brand-light py-24 md:py-36 px-6 md:px-12 font-sans", children: /* @__PURE__ */ I.jsxs("div", { className: "max-w-6xl mx-auto", children: [
    /* @__PURE__ */ I.jsxs("div", { className: "max-w-2xl mb-10", children: [
      /* @__PURE__ */ I.jsx("div", { className: "inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 bg-white", children: "Selected Work" }),
      /* @__PURE__ */ I.jsx("h2", { className: "text-4xl md:text-6xl font-black text-brand-dark leading-[1.05] tracking-tight mb-5", children: "Projects I've Built" }),
      /* @__PURE__ */ I.jsx("p", { className: "text-brand-medium text-base md:text-lg font-medium leading-relaxed", children: "A curated selection of AI, RAG, and data projects I've built — from agentic systems to local-first ML apps." })
    ] }),
    /* @__PURE__ */ I.jsx("div", { className: "inline-flex bg-black/[0.05] rounded-full p-1 mb-12", role: "tablist", "aria-label": "Project categories", children: Object.entries(t3).map(([r, o]) => /* @__PURE__ */ I.jsxs(
      "button",
      {
        onClick: () => l(r),
        role: "tab",
        "aria-selected": i === r,
        "aria-controls": `panel-${r}`,
        id: `tab-${r}`,
        className: `relative px-5 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${i === r ? "text-white" : "text-brand-medium hover:text-brand-dark"}`,
        children: [
          i === r && /* @__PURE__ */ I.jsx(Wx.span, { layoutId: "projectTab", className: "absolute inset-0 bg-brand-dark rounded-full", transition: { type: "spring", stiffness: 400, damping: 32 } }),
          /* @__PURE__ */ I.jsx("span", { className: "relative z-10", children: o.label })
        ]
      },
      r
    )) }),
    i === "featured" && /* @__PURE__ */ I.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: Ix.map((r) => /* @__PURE__ */ I.jsx(n3, { p: r }, r.title)) }),
    i === "data" && /* @__PURE__ */ I.jsx("div", { className: "border-t border-black/10", children: $x.map((r) => /* @__PURE__ */ I.jsxs(
      "a",
      {
        href: r.link,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 py-6 border-b border-black/10 hover:px-2 transition-[padding] duration-300",
        children: [
          /* @__PURE__ */ I.jsxs("div", { className: "min-w-0 text-left", children: [
            /* @__PURE__ */ I.jsxs("div", { className: "flex items-baseline gap-3 mb-1", children: [
              /* @__PURE__ */ I.jsx("h3", { className: "text-xl md:text-2xl font-black text-brand-dark tracking-tight group-hover:text-brand-accent transition-colors", children: r.title }),
              /* @__PURE__ */ I.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-brand-accent", children: r.tag })
            ] }),
            /* @__PURE__ */ I.jsx("p", { className: "text-sm text-gray-500 font-medium max-w-xl", children: r.description })
          ] }),
          /* @__PURE__ */ I.jsxs("div", { className: "flex items-center gap-4 shrink-0", children: [
            /* @__PURE__ */ I.jsx("div", { className: "hidden md:flex flex-wrap gap-1.5 justify-end max-w-[220px]", children: r.tech.map((o) => /* @__PURE__ */ I.jsx("span", { className: "px-2.5 py-1 text-[11px] font-semibold text-gray-500 bg-black/[0.03] rounded-full", children: o }, o)) }),
            /* @__PURE__ */ I.jsx(ks, { className: "w-5 h-5 text-brand-dark transform group-hover:translate-x-1 transition-transform" })
          ] })
        ]
      },
      r.title
    )) })
  ] }) });
}, cp = document.getElementById("projects-root");
cp && eb.createRoot(cp).render(/* @__PURE__ */ I.jsx(a3, {}));
