var nf = { exports: {} }, kl = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var n0;
function zb() {
  if (n0) return kl;
  n0 = 1;
  var a = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function r(o, c, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      d = {};
      for (var m in c)
        m !== "key" && (d[m] = c[m]);
    } else d = c;
    return c = d.ref, {
      $$typeof: a,
      type: o,
      key: h,
      ref: c !== void 0 ? c : null,
      props: d
    };
  }
  return kl.Fragment = l, kl.jsx = r, kl.jsxs = r, kl;
}
var i0;
function Rb() {
  return i0 || (i0 = 1, nf.exports = zb()), nf.exports;
}
var ht = Rb();
typeof globalThis.process > "u" && (globalThis.process = { env: { NODE_ENV: "production" } });
var af = { exports: {} }, Wl = {}, lf = { exports: {} }, sf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var a0;
function Nb() {
  return a0 || (a0 = 1, (function(a) {
    function l(L, it) {
      var K = L.length;
      L.push(it);
      t: for (; 0 < K; ) {
        var ot = K - 1 >>> 1, ft = L[ot];
        if (0 < c(ft, it))
          L[ot] = it, L[K] = ft, K = ot;
        else break t;
      }
    }
    function r(L) {
      return L.length === 0 ? null : L[0];
    }
    function o(L) {
      if (L.length === 0) return null;
      var it = L[0], K = L.pop();
      if (K !== it) {
        L[0] = K;
        t: for (var ot = 0, ft = L.length, $t = ft >>> 1; ot < $t; ) {
          var We = 2 * (ot + 1) - 1, Ai = L[We], A = We + 1, B = L[A];
          if (0 > c(Ai, K))
            A < ft && 0 > c(B, Ai) ? (L[ot] = B, L[A] = K, ot = A) : (L[ot] = Ai, L[We] = K, ot = We);
          else if (A < ft && 0 > c(B, K))
            L[ot] = B, L[A] = K, ot = A;
          else break t;
        }
      }
      return it;
    }
    function c(L, it) {
      var K = L.sortIndex - it.sortIndex;
      return K !== 0 ? K : L.id - it.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var h = Date, m = h.now();
      a.unstable_now = function() {
        return h.now() - m;
      };
    }
    var v = [], S = [], p = 1, g = null, T = 3, z = !1, N = !1, U = !1, w = !1, H = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function X(L) {
      for (var it = r(S); it !== null; ) {
        if (it.callback === null) o(S);
        else if (it.startTime <= L)
          o(S), it.sortIndex = it.expirationTime, l(v, it);
        else break;
        it = r(S);
      }
    }
    function et(L) {
      if (U = !1, X(L), !N)
        if (r(v) !== null)
          N = !0, ct || (ct = !0, Rt());
        else {
          var it = r(S);
          it !== null && Nt(et, it.startTime - L);
        }
    }
    var ct = !1, Z = -1, q = 5, zt = -1;
    function W() {
      return w ? !0 : !(a.unstable_now() - zt < q);
    }
    function St() {
      if (w = !1, ct) {
        var L = a.unstable_now();
        zt = L;
        var it = !0;
        try {
          t: {
            N = !1, U && (U = !1, j(Z), Z = -1), z = !0;
            var K = T;
            try {
              e: {
                for (X(L), g = r(v); g !== null && !(g.expirationTime > L && W()); ) {
                  var ot = g.callback;
                  if (typeof ot == "function") {
                    g.callback = null, T = g.priorityLevel;
                    var ft = ot(
                      g.expirationTime <= L
                    );
                    if (L = a.unstable_now(), typeof ft == "function") {
                      g.callback = ft, X(L), it = !0;
                      break e;
                    }
                    g === r(v) && o(v), X(L);
                  } else o(v);
                  g = r(v);
                }
                if (g !== null) it = !0;
                else {
                  var $t = r(S);
                  $t !== null && Nt(
                    et,
                    $t.startTime - L
                  ), it = !1;
                }
              }
              break t;
            } finally {
              g = null, T = K, z = !1;
            }
            it = void 0;
          }
        } finally {
          it ? Rt() : ct = !1;
        }
      }
    }
    var Rt;
    if (typeof G == "function")
      Rt = function() {
        G(St);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), It = de.port2;
      de.port1.onmessage = St, Rt = function() {
        It.postMessage(null);
      };
    } else
      Rt = function() {
        H(St, 0);
      };
    function Nt(L, it) {
      Z = H(function() {
        L(a.unstable_now());
      }, it);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, a.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < L ? Math.floor(1e3 / L) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, a.unstable_next = function(L) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var it = 3;
          break;
        default:
          it = T;
      }
      var K = T;
      T = it;
      try {
        return L();
      } finally {
        T = K;
      }
    }, a.unstable_requestPaint = function() {
      w = !0;
    }, a.unstable_runWithPriority = function(L, it) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var K = T;
      T = L;
      try {
        return it();
      } finally {
        T = K;
      }
    }, a.unstable_scheduleCallback = function(L, it, K) {
      var ot = a.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ot + K : ot) : K = ot, L) {
        case 1:
          var ft = -1;
          break;
        case 2:
          ft = 250;
          break;
        case 5:
          ft = 1073741823;
          break;
        case 4:
          ft = 1e4;
          break;
        default:
          ft = 5e3;
      }
      return ft = K + ft, L = {
        id: p++,
        callback: it,
        priorityLevel: L,
        startTime: K,
        expirationTime: ft,
        sortIndex: -1
      }, K > ot ? (L.sortIndex = K, l(S, L), r(v) === null && L === r(S) && (U ? (j(Z), Z = -1) : U = !0, Nt(et, K - ot))) : (L.sortIndex = ft, l(v, L), N || z || (N = !0, ct || (ct = !0, Rt()))), L;
    }, a.unstable_shouldYield = W, a.unstable_wrapCallback = function(L) {
      var it = T;
      return function() {
        var K = T;
        T = it;
        try {
          return L.apply(this, arguments);
        } finally {
          T = K;
        }
      };
    };
  })(sf)), sf;
}
var l0;
function _b() {
  return l0 || (l0 = 1, lf.exports = Nb()), lf.exports;
}
var uf = { exports: {} }, lt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var s0;
function Vb() {
  if (s0) return lt;
  s0 = 1;
  var a = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), h = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), T = Symbol.for("react.view_transition"), z = Symbol.iterator;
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
  }, w = Object.assign, H = {};
  function j(A, B, I) {
    this.props = A, this.context = B, this.refs = H, this.updater = I || U;
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(A, B) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, B, "setState");
  }, j.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function G() {
  }
  G.prototype = j.prototype;
  function X(A, B, I) {
    this.props = A, this.context = B, this.refs = H, this.updater = I || U;
  }
  var et = X.prototype = new G();
  et.constructor = X, w(et, j.prototype), et.isPureReactComponent = !0;
  var ct = Array.isArray;
  function Z() {
  }
  var q = { H: null, A: null, T: null, S: null }, zt = Object.prototype.hasOwnProperty;
  function W(A, B, I) {
    var $ = I.ref;
    return {
      $$typeof: a,
      type: A,
      key: B,
      ref: $ !== void 0 ? $ : null,
      props: I
    };
  }
  function St(A, B) {
    return W(A.type, B, A.props);
  }
  function Rt(A) {
    return typeof A == "object" && A !== null && A.$$typeof === a;
  }
  function de(A) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(I) {
      return B[I];
    });
  }
  var It = /\/+/g;
  function Nt(A, B) {
    return typeof A == "object" && A !== null && A.key != null ? de("" + A.key) : B.toString(36);
  }
  function L(A) {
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
  function it(A, B, I, $, Tt) {
    var bt = typeof A;
    (bt === "undefined" || bt === "boolean") && (A = null);
    var At = !1;
    if (A === null) At = !0;
    else
      switch (bt) {
        case "bigint":
        case "string":
        case "number":
          At = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case a:
            case l:
              At = !0;
              break;
            case p:
              return At = A._init, it(
                At(A._payload),
                B,
                I,
                $,
                Tt
              );
          }
      }
    if (At)
      return Tt = Tt(A), At = $ === "" ? "." + Nt(A, 0) : $, ct(Tt) ? (I = "", At != null && (I = At.replace(It, "$&/") + "/"), it(Tt, B, I, "", function(Cn) {
        return Cn;
      })) : Tt != null && (Rt(Tt) && (Tt = St(
        Tt,
        I + (Tt.key == null || A && A.key === Tt.key ? "" : ("" + Tt.key).replace(
          It,
          "$&/"
        ) + "/") + At
      )), B.push(Tt)), 1;
    At = 0;
    var P = $ === "" ? "." : $ + ":";
    if (ct(A))
      for (var at = 0; at < A.length; at++)
        $ = A[at], bt = P + Nt($, at), At += it(
          $,
          B,
          I,
          bt,
          Tt
        );
    else if (at = N(A), typeof at == "function")
      for (A = at.call(A), at = 0; !($ = A.next()).done; )
        $ = $.value, bt = P + Nt($, at++), At += it(
          $,
          B,
          I,
          bt,
          Tt
        );
    else if (bt === "object") {
      if (typeof A.then == "function")
        return it(
          L(A),
          B,
          I,
          $,
          Tt
        );
      throw B = String(A), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return At;
  }
  function K(A, B, I) {
    if (A == null) return A;
    var $ = [], Tt = 0;
    return it(A, $, "", "", function(bt) {
      return B.call(I, bt, Tt++);
    }), $;
  }
  function ot(A) {
    if (A._status === -1) {
      var B = A._result, I = B();
      I.then(
        function($) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = $, I.status === void 0 && (I.status = "fulfilled", I.value = $));
        },
        function($) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = $, I.status === void 0 && (I.status = "rejected", I.reason = $));
        }
      ), A._status === -1 && (A._status = 0, A._result = I);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var ft = typeof reportError == "function" ? reportError : function(A) {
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
  function $t(A) {
    var B = q.T, I = {};
    I.types = B !== null ? B.types : null, q.T = I;
    try {
      var $ = A(), Tt = q.S;
      Tt !== null && Tt(I, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(Z, ft);
    } catch (bt) {
      ft(bt);
    } finally {
      B !== null && I.types !== null && (B.types = I.types), q.T = B;
    }
  }
  function We(A) {
    var B = q.T;
    if (B !== null) {
      var I = B.types;
      I === null ? B.types = [A] : I.indexOf(A) === -1 && I.push(A);
    } else $t(We.bind(null, A));
  }
  var Ai = {
    map: K,
    forEach: function(A, B, I) {
      K(
        A,
        function() {
          B.apply(this, arguments);
        },
        I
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
  return lt.Activity = g, lt.Children = Ai, lt.Component = j, lt.Fragment = r, lt.Profiler = c, lt.PureComponent = X, lt.StrictMode = o, lt.Suspense = v, lt.ViewTransition = T, lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, lt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return q.H.useMemoCache(A);
    }
  }, lt.addTransitionType = We, lt.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, lt.cacheSignal = function() {
    return null;
  }, lt.cloneElement = function(A, B, I) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var $ = w({}, A.props), Tt = A.key;
    if (B != null)
      for (bt in B.key !== void 0 && (Tt = "" + B.key), B)
        !zt.call(B, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && B.ref === void 0 || ($[bt] = B[bt]);
    var bt = arguments.length - 2;
    if (bt === 1) $.children = I;
    else if (1 < bt) {
      for (var At = Array(bt), P = 0; P < bt; P++)
        At[P] = arguments[P + 2];
      $.children = At;
    }
    return W(A.type, Tt, $);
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
  }, lt.createElement = function(A, B, I) {
    var $, Tt = {}, bt = null;
    if (B != null)
      for ($ in B.key !== void 0 && (bt = "" + B.key), B)
        zt.call(B, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (Tt[$] = B[$]);
    var At = arguments.length - 2;
    if (At === 1) Tt.children = I;
    else if (1 < At) {
      for (var P = Array(At), at = 0; at < At; at++)
        P[at] = arguments[at + 2];
      Tt.children = P;
    }
    if (A && A.defaultProps)
      for ($ in At = A.defaultProps, At)
        Tt[$] === void 0 && (Tt[$] = At[$]);
    return W(A, bt, Tt);
  }, lt.createRef = function() {
    return { current: null };
  }, lt.forwardRef = function(A) {
    return { $$typeof: m, render: A };
  }, lt.isValidElement = Rt, lt.lazy = function(A) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: A },
      _init: ot
    };
  }, lt.memo = function(A, B) {
    return {
      $$typeof: S,
      type: A,
      compare: B === void 0 ? null : B
    };
  }, lt.startTransition = $t, lt.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, lt.use = function(A) {
    return q.H.use(A);
  }, lt.useActionState = function(A, B, I) {
    return q.H.useActionState(A, B, I);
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
  }, lt.useImperativeHandle = function(A, B, I) {
    return q.H.useImperativeHandle(A, B, I);
  }, lt.useInsertionEffect = function(A, B) {
    return q.H.useInsertionEffect(A, B);
  }, lt.useLayoutEffect = function(A, B) {
    return q.H.useLayoutEffect(A, B);
  }, lt.useMemo = function(A, B) {
    return q.H.useMemo(A, B);
  }, lt.useOptimistic = function(A, B) {
    return q.H.useOptimistic(A, B);
  }, lt.useReducer = function(A, B, I) {
    return q.H.useReducer(A, B, I);
  }, lt.useRef = function(A) {
    return q.H.useRef(A);
  }, lt.useState = function(A) {
    return q.H.useState(A);
  }, lt.useSyncExternalStore = function(A, B, I) {
    return q.H.useSyncExternalStore(
      A,
      B,
      I
    );
  }, lt.useTransition = function() {
    return q.H.useTransition();
  }, lt.version = "19.3.1", lt;
}
var u0;
function th() {
  return u0 || (u0 = 1, uf.exports = Vb()), uf.exports;
}
var of = { exports: {} }, he = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var o0;
function wb() {
  if (o0) return he;
  o0 = 1;
  var a = th();
  function l(p) {
    var g = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        g += "&args[]=" + encodeURIComponent(arguments[T]);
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
  function m(p, g, T) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: z == null ? null : z === h ? h : "" + z,
      children: p,
      containerInfo: g,
      implementation: T
    };
  }
  var v = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function S(p, g) {
    if (p === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return he.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, he.browser = function(p) {
    return { $$typeof: d, _reason: p };
  }, he.createPortal = function(p, g) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(l(299));
    return m(p, g, null, T);
  }, he.flushSync = function(p) {
    var g = v.T, T = o.p;
    try {
      if (v.T = null, o.p = 2, p) return p();
    } finally {
      v.T = g, o.p = T, o.d.f();
    }
  }, he.preconnect = function(p, g) {
    typeof p == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(p, g));
  }, he.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, he.preinit = function(p, g) {
    if (typeof p == "string" && g && typeof g.as == "string") {
      var T = g.as, z = S(T, g.crossOrigin), N = typeof g.integrity == "string" ? g.integrity : void 0, U = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      T === "style" ? o.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: z,
          integrity: N,
          fetchPriority: U
        }
      ) : T === "script" && o.d.X(p, {
        crossOrigin: z,
        integrity: N,
        fetchPriority: U,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, he.preinitModule = function(p, g) {
    if (typeof p == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var T = S(
            g.as,
            g.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: T,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && o.d.M(p);
  }, he.preload = function(p, g) {
    if (typeof p == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var T = g.as, z = S(T, g.crossOrigin);
      o.d.L(p, T, {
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
  }, he.preloadModule = function(p, g) {
    if (typeof p == "string")
      if (g) {
        var T = S(g.as, g.crossOrigin);
        o.d.m(p, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: T,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else o.d.m(p);
  }, he.requestFormReset = function(p) {
    o.d.r(p);
  }, he.unstable_batchedUpdates = function(p, g) {
    return p(g);
  }, he.useFormState = function(p, g, T) {
    return v.H.useFormState(p, g, T);
  }, he.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, he.version = "19.3.1", he;
}
var r0;
function Ub() {
  if (r0) return of.exports;
  r0 = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), of.exports = wb(), of.exports;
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
var c0;
function Bb() {
  if (c0) return Wl;
  c0 = 1;
  var a = _b(), l = th(), r = Ub();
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
  function m(t) {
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
    for (var n = t, i = e; ; ) {
      var s = n.return;
      if (s === null) break;
      var u = s.alternate;
      if (u === null) {
        if (i = s.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (s.child === u.child) {
        for (u = s.child; u; ) {
          if (u === n) return v(s), t;
          if (u === i) return v(s), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = s, i = u;
      else {
        for (var f = !1, y = s.child; y; ) {
          if (y === n) {
            f = !0, n = s, i = u;
            break;
          }
          if (y === i) {
            f = !0, i = s, n = u;
            break;
          }
          y = y.sibling;
        }
        if (!f) {
          for (y = u.child; y; ) {
            if (y === n) {
              f = !0, n = u, i = s;
              break;
            }
            if (y === i) {
              f = !0, i = u, n = s;
              break;
            }
            y = y.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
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
  function g(t, e, n, i, s, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, i, s, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        n,
        i,
        s,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function T(t) {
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
    var e = [null, null], n = T(t);
    return n === null || U(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function U(t, e, n, i) {
    for (; n !== null; ) {
      if (n === e) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && U(
        t,
        e,
        n.child,
        i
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
  var H = null, j = null;
  function G(t, e, n) {
    return t === n ? !0 : t === e ? (H = t, !0) : !1;
  }
  function X(t, e, n) {
    return t === n ? (j = t, !1) : t === e ? (j !== null && (H = t), !0) : !1;
  }
  function et(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ct(t, e, n) {
    for (var i = 0, s = t; s; s = n(s)) i++;
    s = 0;
    for (var u = e; u; u = n(u)) s++;
    for (; 0 < i - s; ) t = n(t), i--;
    for (; 0 < s - i; ) e = n(e), s--;
    for (; i--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var Z = Object.assign, q = Symbol.for("react.element"), zt = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), St = Symbol.for("react.fragment"), Rt = Symbol.for("react.strict_mode"), de = Symbol.for("react.profiler"), It = Symbol.for("react.consumer"), Nt = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), it = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), ot = Symbol.for("react.memo"), ft = Symbol.for("react.lazy"), $t = Symbol.for("react.activity"), We = Symbol.for("react.legacy_hidden"), Ai = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), I = Symbol.iterator;
  function $(t) {
    return t === null || typeof t != "object" ? null : (t = I && t[I] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Tt = Symbol.for("react.client.reference");
  function bt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case St:
        return "Fragment";
      case de:
        return "Profiler";
      case Rt:
        return "StrictMode";
      case it:
        return "Suspense";
      case K:
        return "SuspenseList";
      case $t:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case W:
          return "Portal";
        case Nt:
          return t.displayName || "Context";
        case It:
          return (t._context.displayName || "Context") + ".Consumer";
        case L:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ot:
          return e = t.displayName || null, e !== null ? e : bt(t.type) || "Memo";
        case ft:
          e = t._payload, t = t._init;
          try {
            return bt(t(e));
          } catch {
          }
      }
    return null;
  }
  var At = Array.isArray, P = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Cn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, bo = [], $i = -1;
  function cn(t) {
    return { current: t };
  }
  function le(t) {
    0 > $i || (t.current = bo[$i], bo[$i] = null, $i--);
  }
  function Ut(t, e) {
    $i++, bo[$i] = t.current, t.current = e;
  }
  var fn = cn(null), nl = cn(null), Qn = cn(null), ys = cn(null);
  function gs(t, e) {
    switch (Ut(Qn, e), Ut(nl, t), Ut(fn, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? fg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = fg(e), t = hg(e, t);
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
    le(fn), Ut(fn, t);
  }
  function ta() {
    le(fn), le(nl), le(Qn);
  }
  function Eo(t) {
    var e = t.memoizedState;
    e !== null && (Ga._currentValue = e.memoizedState, Ut(ys, t)), e = fn.current;
    var n = hg(e, t.type);
    e !== n && (Ut(nl, t), Ut(fn, n));
  }
  function ps(t) {
    nl.current === t && (le(fn), le(nl)), ys.current === t && (le(ys), Ga._currentValue = Cn);
  }
  var Ao, _h;
  function Zn(t) {
    if (Ao === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        Ao = e && e[1] || "", _h = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ao + t + _h;
  }
  var xo = !1;
  function Mo(t, e) {
    if (!t || xo) return "";
    xo = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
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
                } catch (Y) {
                  var x = Y;
                }
                Reflect.construct(t, [], V);
              } else {
                try {
                  V.call();
                } catch (Y) {
                  x = Y;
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
              } catch (Y) {
                x = Y;
              }
              (V = t()) && typeof V.catch == "function" && V.catch(function() {
              });
            }
          } catch (Y) {
            if (Y && x && typeof Y.stack == "string")
              return [Y.stack, x.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = i.DetermineComponentFrameRoot(), f = u[0], y = u[1];
      if (f && y) {
        var b = f.split(`
`), D = y.split(`
`);
        for (s = i = 0; i < b.length && !b[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; s < D.length && !D[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (i === b.length || s === D.length)
          for (i = b.length - 1, s = D.length - 1; 1 <= i && 0 <= s && b[i] !== D[s]; )
            s--;
        for (; 1 <= i && 0 <= s; i--, s--)
          if (b[i] !== D[s]) {
            if (i !== 1 || s !== 1)
              do
                if (i--, s--, 0 > s || b[i] !== D[s]) {
                  var R = `
` + b[i].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= i && 0 <= s);
            break;
          }
      }
    } finally {
      xo = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Zn(n) : "";
  }
  function V1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Zn(t.type);
      case 16:
        return Zn("Lazy");
      case 13:
        return t.child !== e && e !== null ? Zn("Suspense Fallback") : Zn("Suspense");
      case 19:
        return Zn("SuspenseList");
      case 0:
      case 15:
        return Mo(t.type, !1);
      case 11:
        return Mo(t.type.render, !1);
      case 1:
        return Mo(t.type, !0);
      case 31:
        return Zn("Activity");
      case 30:
        return Zn("ViewTransition");
      default:
        return "";
    }
  }
  function Vh(t) {
    try {
      var e = "", n = null;
      do
        e += V1(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var Do = Object.prototype.hasOwnProperty, Co = a.unstable_scheduleCallback, Oo = a.unstable_cancelCallback, w1 = a.unstable_shouldYield, U1 = a.unstable_requestPaint, ze = a.unstable_now, B1 = a.unstable_getCurrentPriorityLevel, wh = a.unstable_ImmediatePriority, Uh = a.unstable_UserBlockingPriority, vs = a.unstable_NormalPriority, H1 = a.unstable_LowPriority, Bh = a.unstable_IdlePriority, L1 = a.log, j1 = a.unstable_setDisableYieldValue, il = null, Re = null;
  function Kn(t) {
    if (typeof L1 == "function" && j1(t), Re && typeof Re.setStrictMode == "function")
      try {
        Re.setStrictMode(il, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : q1, Y1 = Math.log, G1 = Math.LN2;
  function q1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Y1(t) / G1 | 0) | 0;
  }
  var Ss = 256, Ts = 262144, bs = 4194304;
  function xi(t) {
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
  function Es(t, e, n) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var s = 0, u = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var y = i & 134217727;
    return y !== 0 ? (i = y & ~u, i !== 0 ? s = xi(i) : (f &= y, f !== 0 ? s = xi(f) : n || (n = y & ~t, n !== 0 && (s = xi(n))))) : (y = i & ~u, y !== 0 ? s = xi(y) : f !== 0 ? s = xi(f) : n || (n = i & ~t, n !== 0 && (s = xi(n)))), s === 0 ? 0 : e !== 0 && e !== s && (e & u) === 0 && (u = s & -s, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : s;
  }
  function al(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Hh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var i = 31 - Ne(n), s = 1 << i;
        e |= t[i], n &= ~s;
      }
    return e;
  }
  function X1(t, e) {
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
  function Lh() {
    var t = bs;
    return bs <<= 1, (bs & 62914560) === 0 && (bs = 4194304), t;
  }
  function zo(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function ll(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Q1(t, e, n, i, s, u) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var y = t.entanglements, b = t.expirationTimes, D = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var R = 31 - Ne(n), V = 1 << R;
      y[R] = 0, b[R] = -1;
      var x = D[R];
      if (x !== null)
        for (D[R] = null, R = 0; R < x.length; R++) {
          var O = x[R];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~V;
    }
    i !== 0 && jh(t, i, 0), u !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(f & ~e));
  }
  function jh(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var i = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[i] = t.entanglements[i] | 1073741824 | n & 261930;
  }
  function Yh(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var i = 31 - Ne(n), s = 1 << i;
      s & e | t[i] & e && (t[i] |= e), n &= ~s;
    }
  }
  function Gh(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : Ro(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function Ro(t) {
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
  function No(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qh() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Pg(t.type));
  }
  function Xh(t, e) {
    var n = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = n;
    }
  }
  var On = Math.random().toString(36).slice(2), se = "__reactFiber$" + On, be = "__reactProps$" + On, ea = "__reactContainer$" + On, Qh = "__reactEvents$" + On, Z1 = "__reactListeners$" + On, K1 = "__reactHandles$" + On, Zh = "__reactResources$" + On, sl = "__reactMarker$" + On, As = "__reactLoad$" + On;
  function xs(t) {
    delete t[se], delete t[be], delete t[Z1], delete t[K1];
  }
  function Mi(t) {
    var e;
    if (e = t[se]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[ea] || n[se]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = zg(t); t !== null; ) {
            if (n = t[se]) return n;
            t = zg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function na(t) {
    if (t = t[se] || t[ea]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function ul(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function ia(t) {
    var e = t[Zh];
    return e || (e = t[Zh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function te(t) {
    t[sl] = !0;
  }
  function Kh(t) {
    t[As] = void 0;
  }
  var Jh = /* @__PURE__ */ new Set(), Fh = {};
  function Di(t, e) {
    aa(t, e), aa(t + "Capture", e);
  }
  function aa(t, e) {
    for (Fh[t] = e, t = 0; t < e.length; t++)
      Jh.add(e[t]);
  }
  var J1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ph = {}, kh = {};
  function F1(t) {
    return Do.call(kh, t) ? !0 : Do.call(Ph, t) ? !1 : J1.test(t) ? kh[t] = !0 : (Ph[t] = !0, !1);
  }
  var Et = !1;
  function Wh() {
    var t = Et;
    return Et = !1, t;
  }
  function Ms(t, e, n) {
    if (F1(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var i = e.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, n);
      }
  }
  function Ds(t, e, n) {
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
  function zn(t, e, n, i) {
    if (i === null) t.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, i);
    }
  }
  function _e(t) {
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
  function Ih(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function P1(t, e, n) {
    var i = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var s = i.get, u = i.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(f) {
          n = "" + f, u.call(this, f);
        }
      }), Object.defineProperty(t, e, {
        enumerable: i.enumerable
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
  function _o(t) {
    if (!t._valueTracker) {
      var e = Ih(t) ? "checked" : "value";
      t._valueTracker = P1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function $h(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), i = "";
    return t && (i = Ih(t) ? t.checked ? "true" : "false" : t.value), t = i, t !== n ? (e.setValue(t), !0) : !1;
  }
  var k1 = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(
      k1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Vo(t, e, n, i, s, u, f, y) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? wo(t, _e(t.value)) : wo(t, _e(e)) : n != null ? wo(t, _e(n)) : i != null && t.removeAttribute("value"), s == null && u != null && (t.defaultChecked = !!u), s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? t.name = "" + _e(y) : t.removeAttribute("name");
  }
  function td(t, e, n, i, s, u, f, y) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        _o(t);
        return;
      }
      n = n != null ? "" + _e(n) : "", e = e != null ? "" + _e(e) : n, y || e === t.value || (t.value = e), t.defaultValue = e;
    }
    i = i ?? s, i = typeof i != "function" && typeof i != "symbol" && !!i, t.checked = y ? t.checked : !!i, t.defaultChecked = !!i, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), _o(t);
  }
  function wo(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function la(t, e, n, i) {
    if (t = t.options, e) {
      e = {};
      for (var s = 0; s < n.length; s++)
        e["$" + n[s]] = !0;
      for (n = 0; n < t.length; n++)
        s = e.hasOwnProperty("$" + t[n].value), t[n].selected !== s && (t[n].selected = s), s && i && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + _e(n), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === n) {
          t[s].selected = !0, i && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function ed(t, e, n) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + _e(n) : "";
  }
  function nd(t, e, n, i) {
    if (e == null) {
      if (i != null) {
        if (n != null) throw Error(o(92));
        if (At(i)) {
          if (1 < i.length) throw Error(o(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), e = n;
    }
    n = _e(e), t.defaultValue = n, i = t.textContent, i === n && i !== "" && i !== null && (t.value = i), _o(t);
  }
  function sa(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var W1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function id(t, e, n) {
    var i = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : i ? t.setProperty(e, n) : typeof n != "number" || n === 0 || W1.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function ad(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || e != null && e.hasOwnProperty(i) || (i.indexOf("--") === 0 ? t.setProperty(i, "") : i === "float" ? t.cssFloat = "" : t[i] = "", Et = !0);
      for (var s in e)
        i = e[s], e.hasOwnProperty(s) && n[s] !== i && (id(t, s, i), Et = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && id(t, u, e[u]);
  }
  function Uo(t) {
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
  var I1 = /* @__PURE__ */ new Map([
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
  ]), $1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Cs(t) {
    return $1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function hn() {
  }
  var Bo = null;
  function Ho(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ua = null, oa = null;
  function ld(t) {
    var e = na(t);
    if (e && (t = e.stateNode)) {
      var n = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Vo(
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
              'input[name="' + Ye(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var i = n[e];
              if (i !== t && i.form === t.form) {
                var s = i[be] || null;
                if (!s) throw Error(o(90));
                Vo(
                  i,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              i = n[e], i.form === t.form && $h(i);
          }
          break t;
        case "textarea":
          ed(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && la(t, !!n.multiple, e, !1);
      }
    }
  }
  var Lo = !1;
  function sd(t, e, n) {
    if (Lo) return t(e, n);
    Lo = !0;
    try {
      var i = t(e);
      return i;
    } finally {
      if (Lo = !1, (ua !== null || oa !== null) && (Cu(), ua && (e = ua, t = oa, oa = ua = null, ld(e), t)))
        for (e = 0; e < t.length; e++) ld(t[e]);
    }
  }
  function ol(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var i = n[be] || null;
    if (i === null) return null;
    n = i[e];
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
        (i = !i.disabled) || (t = t.type, i = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !i;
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
  var Rn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), jo = !1;
  if (Rn)
    try {
      var rl = {};
      Object.defineProperty(rl, "passive", {
        get: function() {
          jo = !0;
        }
      }), window.addEventListener("test", rl, rl), window.removeEventListener("test", rl, rl);
    } catch {
      jo = !1;
    }
  var Jn = null, Yo = null, Os = null;
  function ud() {
    if (Os) return Os;
    var t, e = Yo, n = e.length, i, s = "value" in Jn ? Jn.value : Jn.textContent, u = s.length;
    for (t = 0; t < n && e[t] === s[t]; t++) ;
    var f = n - t;
    for (i = 1; i <= f && e[n - i] === s[u - i]; i++) ;
    return Os = s.slice(t, 1 < i ? 1 - i : void 0);
  }
  function zs(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Rs() {
    return !0;
  }
  function od() {
    return !1;
  }
  function ye(t) {
    function e(n, i, s, u, f) {
      this._reactName = n, this._targetInst = s, this.type = i, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var y in t)
        t.hasOwnProperty(y) && (n = t[y], this[y] = n ? n(u) : u[y]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Rs : od, this.isPropagationStopped = od, this;
    }
    return Z(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Rs);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Rs);
      },
      persist: function() {
      },
      isPersistent: Rs
    }), e;
  }
  var Fn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ns = ye(Fn), cl = Z({}, Fn, { view: 0, detail: 0 }), tS = ye(cl), Go, qo, fl, _s = Z({}, cl, {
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
    getModifierState: Qo,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== fl && (fl && t.type === "mousemove" ? (Go = t.screenX - fl.screenX, qo = t.screenY - fl.screenY) : qo = Go = 0, fl = t), Go);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : qo;
    }
  }), rd = ye(_s), eS = Z({}, _s, { dataTransfer: 0 }), nS = ye(eS), iS = Z({}, cl, { relatedTarget: 0 }), Xo = ye(iS), aS = Z({}, Fn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), lS = ye(aS), sS = Z({}, Fn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), uS = ye(sS), oS = Z({}, Fn, { data: 0 }), cd = ye(oS), rS = {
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
  }, cS = {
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
  }, fS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function hS(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = fS[t]) ? !!e[t] : !1;
  }
  function Qo() {
    return hS;
  }
  var dS = Z({}, cl, {
    key: function(t) {
      if (t.key) {
        var e = rS[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = zs(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? cS[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qo,
    charCode: function(t) {
      return t.type === "keypress" ? zs(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? zs(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), mS = ye(dS), yS = Z({}, _s, {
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
  }), fd = ye(yS), gS = Z({}, Fn, { submitter: 0 }), pS = ye(gS), vS = Z({}, cl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Qo
  }), SS = ye(vS), TS = Z({}, Fn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), bS = ye(TS), ES = Z({}, _s, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), AS = ye(ES), xS = Z({}, Fn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), MS = ye(xS), DS = [9, 13, 27, 32], Zo = Rn && "CompositionEvent" in window, hl = null;
  Rn && "documentMode" in document && (hl = document.documentMode);
  var CS = Rn && "TextEvent" in window && !hl, hd = Rn && (!Zo || hl && 8 < hl && 11 >= hl), dd = " ", md = !1;
  function yd(t, e) {
    switch (t) {
      case "keyup":
        return DS.indexOf(e.keyCode) !== -1;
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
  function gd(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ra = !1;
  function OS(t, e) {
    switch (t) {
      case "compositionend":
        return gd(e);
      case "keypress":
        return e.which !== 32 ? null : (md = !0, dd);
      case "textInput":
        return t = e.data, t === dd && md ? null : t;
      default:
        return null;
    }
  }
  function zS(t, e) {
    if (ra)
      return t === "compositionend" || !Zo && yd(t, e) ? (t = ud(), Os = Yo = Jn = null, ra = !1, t) : null;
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
        return hd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var RS = {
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
  function pd(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!RS[t.type] : e === "textarea";
  }
  function vd(t, e, n, i) {
    ua ? oa ? oa.push(i) : oa = [i] : ua = i, e = Vu(e, "onChange"), 0 < e.length && (n = new Ns(
      "onChange",
      "change",
      null,
      n,
      i
    ), t.push({ event: n, listeners: e }));
  }
  var dl = null, ml = null;
  function NS(t) {
    lg(t, 0);
  }
  function Vs(t) {
    var e = ul(t);
    if ($h(e)) return t;
  }
  function Sd(t, e) {
    if (t === "change") return e;
  }
  var Td = !1;
  if (Rn) {
    var Ko;
    if (Rn) {
      var Jo = "oninput" in document;
      if (!Jo) {
        var bd = document.createElement("div");
        bd.setAttribute("oninput", "return;"), Jo = typeof bd.oninput == "function";
      }
      Ko = Jo;
    } else Ko = !1;
    Td = Ko && (!document.documentMode || 9 < document.documentMode);
  }
  function Ed() {
    dl && (dl.detachEvent("onpropertychange", Ad), ml = dl = null);
  }
  function Ad(t) {
    if (t.propertyName === "value" && Vs(ml)) {
      var e = [];
      vd(
        e,
        ml,
        t,
        Ho(t)
      ), sd(NS, e);
    }
  }
  function _S(t, e, n) {
    t === "focusin" ? (Ed(), dl = e, ml = n, dl.attachEvent("onpropertychange", Ad)) : t === "focusout" && Ed();
  }
  function VS(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Vs(ml);
  }
  function wS(t, e) {
    if (t === "click") return Vs(e);
  }
  function US(t, e) {
    if (t === "input" || t === "change")
      return Vs(e);
  }
  function BS(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ve = typeof Object.is == "function" ? Object.is : BS;
  function yl(t, e) {
    if (Ve(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), i = Object.keys(e);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var s = n[i];
      if (!Do.call(e, s) || !Ve(t[s], e[s]))
        return !1;
    }
    return !0;
  }
  function Fo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function xd(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Md(t, e) {
    var n = xd(t);
    t = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = t + n.textContent.length, t <= e && i >= e)
          return { node: n, offset: e - t };
        t = i;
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
      n = xd(n);
    }
  }
  function Dd(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Dd(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Cd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Fo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Fo(t.document);
    }
    return e;
  }
  function Po(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var HS = Rn && "documentMode" in document && 11 >= document.documentMode, ca = null, ko = null, gl = null, Wo = !1;
  function Od(t, e, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Wo || ca == null || ca !== Fo(i) || (i = ca, "selectionStart" in i && Po(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), gl && yl(gl, i) || (gl = i, i = Vu(ko, "onSelect"), 0 < i.length && (e = new Ns(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: i }), e.target = ca)));
  }
  function Ci(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var fa = {
    animationend: Ci("Animation", "AnimationEnd"),
    animationiteration: Ci("Animation", "AnimationIteration"),
    animationstart: Ci("Animation", "AnimationStart"),
    transitionrun: Ci("Transition", "TransitionRun"),
    transitionstart: Ci("Transition", "TransitionStart"),
    transitioncancel: Ci("Transition", "TransitionCancel"),
    transitionend: Ci("Transition", "TransitionEnd")
  }, Io = {}, zd = {};
  Rn && (zd = document.createElement("div").style, "AnimationEvent" in window || (delete fa.animationend.animation, delete fa.animationiteration.animation, delete fa.animationstart.animation), "TransitionEvent" in window || delete fa.transitionend.transition);
  function Oi(t) {
    if (Io[t]) return Io[t];
    if (!fa[t]) return t;
    var e = fa[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in zd)
        return Io[t] = e[n];
    return t;
  }
  var Rd = Oi("animationend"), Nd = Oi("animationiteration"), _d = Oi("animationstart"), LS = Oi("transitionrun"), jS = Oi("transitionstart"), YS = Oi("transitioncancel"), Vd = Oi("transitionend"), wd = /* @__PURE__ */ new Map(), $o = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  $o.push("scrollEnd");
  function Ie(t, e) {
    wd.set(t, e), Di(e, [t]);
  }
  var GS = 0;
  function Nn(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = nn.identifierPrefix;
    var n = GS++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Ud(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = Na;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = t[n[i]];
        if (s != null) {
          if (s === "none") return "none";
          e = e == null ? s : e + (" " + s);
        }
      }
    return e ?? t.default;
  }
  function _n(t, e) {
    return t = Ud(t), e = Ud(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ws = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ge = [], ha = 0, tr = 0;
  function Us() {
    for (var t = ha, e = tr = ha = 0; e < t; ) {
      var n = Ge[e];
      Ge[e++] = null;
      var i = Ge[e];
      Ge[e++] = null;
      var s = Ge[e];
      Ge[e++] = null;
      var u = Ge[e];
      if (Ge[e++] = null, i !== null && s !== null) {
        var f = i.pending;
        f === null ? s.next = s : (s.next = f.next, f.next = s), i.pending = s;
      }
      u !== 0 && Bd(n, s, u);
    }
  }
  function Bs(t, e, n, i) {
    Ge[ha++] = t, Ge[ha++] = e, Ge[ha++] = n, Ge[ha++] = i, tr |= i, t.lanes |= i, t = t.alternate, t !== null && (t.lanes |= i);
  }
  function er(t, e, n, i) {
    return Bs(t, e, n, i), Hs(t);
  }
  function zi(t, e) {
    return Bs(t, null, null, e), Hs(t);
  }
  function Bd(t, e, n) {
    t.lanes |= n;
    var i = t.alternate;
    i !== null && (i.lanes |= n);
    for (var s = !1, u = t.return; u !== null; )
      u.childLanes |= n, i = u.alternate, i !== null && (i.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (s = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, s && e !== null && (s = 31 - Ne(n), t = u.hiddenUpdates, i = t[s], i === null ? t[s] = [e] : i.push(e), e.lane = n | 536870912), u) : null;
  }
  function Hs(t) {
    if (50 < Ll)
      throw Ll = 0, Du = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var da = {};
  function qS(t, e, n, i) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ee(t, e, n, i) {
    return new qS(t, e, n, i);
  }
  function nr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Vn(t, e) {
    var n = t.alternate;
    return n === null ? (n = Ee(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Hd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Ls(t, e, n, i, s, u) {
    var f = 0;
    if (i = t, typeof i == "function") nr(i) && (f = 1);
    else if (typeof i == "string")
      f = gb(
        t,
        n,
        fn.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (i) {
        case $t:
          return t = Ee(31, n, e, s), t.elementType = $t, t.lanes = u, t;
        case St:
          return Ri(n.children, s, u, e);
        case Rt:
          f = 8, s |= 24;
          break;
        case de:
          return t = Ee(12, n, e, s | 2), t.elementType = de, t.lanes = u, t;
        case it:
          return t = Ee(13, n, e, s), t.elementType = it, t.lanes = u, t;
        case K:
          return t = Ee(19, n, e, s), t.elementType = K, t.lanes = u, t;
        case We:
        case A:
          return t = s | 32, t = Ee(30, n, e, t), t.elementType = A, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Nt:
                f = 10;
                break t;
              case It:
                f = 9;
                break t;
              case L:
                f = 11;
                break t;
              case ot:
                f = 14;
                break t;
              case ft:
                f = 16, i = null;
                break t;
            }
          f = 29, n = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), i = null;
      }
    return e = Ee(f, n, e, s), e.elementType = t, e.type = i, e.lanes = u, e;
  }
  function Ri(t, e, n, i) {
    return t = Ee(7, t, i, e), t.lanes = n, t;
  }
  function ir(t, e, n) {
    return t = Ee(6, t, null, e), t.lanes = n, t;
  }
  function Ld(t) {
    var e = Ee(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ar(t, e, n) {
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
  var jd = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = jd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: Vh(e)
      }, jd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Vh(e)
    };
  }
  var ma = [], ya = 0, js = null, pl = 0, Xe = [], Qe = 0, Pn = null, dn = 1, mn = "";
  function wn(t, e) {
    ma[ya++] = pl, ma[ya++] = js, js = t, pl = e;
  }
  function Yd(t, e, n) {
    Xe[Qe++] = dn, Xe[Qe++] = mn, Xe[Qe++] = Pn, Pn = t;
    var i = dn;
    t = mn;
    var s = 32 - Ne(i) - 1;
    i &= ~(1 << s), n += 1;
    var u = 32 - Ne(e) + s;
    if (30 < u) {
      var f = s - s % 5;
      u = (i & (1 << f) - 1).toString(32), i >>= f, s -= f, dn = 1 << 32 - Ne(e) + s | n << s | i, mn = u + t;
    } else
      dn = 1 << u | n << s | i, mn = t;
  }
  function Ys(t) {
    t.return !== null && (wn(t, 1), Yd(t, 1, 0));
  }
  function lr(t) {
    for (; t === js; )
      js = ma[--ya], ma[ya] = null, pl = ma[--ya], ma[ya] = null;
    for (; t === Pn; )
      Pn = Xe[--Qe], Xe[Qe] = null, mn = Xe[--Qe], Xe[Qe] = null, dn = Xe[--Qe], Xe[Qe] = null;
  }
  function Gd(t, e) {
    Xe[Qe++] = dn, Xe[Qe++] = mn, Xe[Qe++] = Pn, dn = e.id, mn = e.overflow, Pn = t;
  }
  var ee = null, Bt = null, rt = !1, kn = null, Ze = !1, sr = Error(o(519));
  function Wn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw vl(qe(e, t)), sr;
  }
  function qd(t) {
    var e = t.stateNode, n = t.type, i = t.memoizedProps;
    switch (e[se] = t, e[be] = i, n) {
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
        for (n = 0; n < Yl.length; n++)
          mt(Yl[n], e);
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
        mt("invalid", e), td(
          e,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), nd(e, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || i.suppressHydrationWarning === !0 || rg(e.textContent, n) ? (i.popover != null && (mt("beforetoggle", e), mt("toggle", e)), i.onScroll != null && mt("scroll", e), i.onScrollEnd != null && mt("scrollend", e), i.onClick != null && (e.onclick = hn), e = !0) : e = !1, e || Wn(t, !0);
  }
  function Gs(t) {
    for (ee = t.return; ee; )
      switch (ee.tag) {
        case 5:
        case 31:
        case 13:
          Ze = !1;
          return;
        case 27:
        case 3:
          Ze = !0;
          return;
        default:
          ee = ee.return;
      }
  }
  function ga(t) {
    if (t !== ee) return !1;
    if (!rt) return Gs(t), rt = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Bc(t.type, t.memoizedProps)), n = !n), n && Bt && Wn(t), Gs(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = Og(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = Og(t);
    } else
      e === 27 ? (e = Bt, di(t.type) ? (t = Zc, Zc = null, Bt = t) : Bt = e) : Bt = ee ? Je(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ni() {
    Bt = ee = null, rt = !1;
  }
  function ur() {
    var t = kn;
    return t !== null && (Me === null ? Me = t : Me.push.apply(
      Me,
      t
    ), kn = null), t;
  }
  function vl(t) {
    kn === null ? kn = [t] : kn.push(t);
  }
  var or = cn(null), _i = null, Un = null;
  function In(t, e, n) {
    Ut(or, e._currentValue), e._currentValue = n;
  }
  function Bn(t) {
    t._currentValue = or.current, le(or);
  }
  function qs(t, e, n) {
    for (; t !== null; ) {
      var i = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, i !== null && (i.childLanes |= e)) : i !== null && (i.childLanes & e) !== e && (i.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function rr(t, e, n, i) {
    var s = t.child;
    for (s !== null && (s.return = t); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var f = s.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var y = u;
          u = s;
          for (var b = 0; b < e.length; b++)
            if (y.context === e[b]) {
              u.lanes |= n, y = u.alternate, y !== null && (y.lanes |= n), qs(
                u.return,
                n,
                t
              ), i || (f = null);
              break t;
            }
          u = y.next;
        }
      } else if (s.tag === 18) {
        if (f = s.return, f === null) throw Error(o(341));
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), qs(f, n, t), f = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= n, f = s.alternate, f !== null && (f.lanes |= n), qs(
          s.return,
          n,
          t
        ), f = s.child, f = f !== null ? f.sibling : null) : f = s.child;
      if (f !== null) f.return = s;
      else
        for (f = s; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (s = f.sibling, s !== null) {
            s.return = f.return, f = s;
            break;
          }
          f = f.return;
        }
      s = f;
    }
  }
  function Vi(t, e, n, i) {
    t = null;
    for (var s = e, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var f = s.alternate;
        if (f === null) throw Error(o(387));
        if (f = f.memoizedProps, f !== null) {
          var y = s.type;
          Ve(s.pendingProps.value, f.value) || (t !== null ? t.push(y) : t = [y]);
        }
      } else if (s === ys.current) {
        if (f = s.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(Ga) : t = [Ga]);
      }
      s = s.return;
    }
    return t !== null && rr(
      e,
      t,
      n,
      i
    ), e.flags |= 262144, t !== null;
  }
  function Xs(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ve(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function wi(t) {
    _i = t, Un = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ue(t) {
    return Xd(_i, t);
  }
  function Qs(t, e) {
    return _i === null && wi(t), Xd(t, e);
  }
  function Xd(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, Un === null) {
      if (t === null) throw Error(o(308));
      Un = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Un = Un.next = e;
    return n;
  }
  var XS = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        t.push(i);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(n) {
        return n();
      });
    };
  }, QS = a.unstable_scheduleCallback, ZS = a.unstable_NormalPriority, Qt = {
    $$typeof: Nt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function cr() {
    return {
      controller: new XS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Sl(t) {
    t.refCount--, t.refCount === 0 && QS(ZS, function() {
      t.controller.abort();
    });
  }
  function Qd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var i = e[t];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var Tl = null;
  function KS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var bl = null, fr = 0, Ui = 0, pa = null;
  function JS(t, e) {
    if (bl === null) {
      var n = bl = [];
      fr = 0, Ui = Cc(), pa = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return fr++, e.then(Zd, Zd), e;
  }
  function Zd() {
    if (--fr === 0 && (Tl = null, bl !== null)) {
      pa !== null && (pa.status = "fulfilled");
      var t = bl;
      bl = null, Ui = 0, pa = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function FS(t, e) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return t.then(
      function() {
        i.status = "fulfilled", i.value = e;
        for (var s = 0; s < n.length; s++) (0, n[s])(e);
      },
      function(s) {
        for (i.status = "rejected", i.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), i;
  }
  var Kd = P.S;
  P.S = function(t, e) {
    if (Ly = ze(), typeof e == "object" && e !== null && typeof e.then == "function" && JS(t, e), Tl !== null)
      for (var n = Ua; n !== null; )
        Qd(n, Tl), n = n.next;
    if (n = t.types, n !== null) {
      for (var i = Ua; i !== null; )
        Qd(i, n), i = i.next;
      if (Ui !== 0) {
        i = Tl, i === null && (i = Tl = []);
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          i.indexOf(u) === -1 && i.push(u);
        }
      }
    }
    Kd !== null && Kd(t, e);
  };
  var Bi = cn(null);
  function hr() {
    var t = Bi.current;
    return t !== null ? t : Vt.pooledCache;
  }
  function Zs(t, e) {
    e === null ? Ut(Bi, Bi.current) : Ut(Bi, e.pool);
  }
  function Jd() {
    var t = hr();
    return t === null ? null : { parent: Qt._currentValue, pool: t };
  }
  var va = Error(o(460)), dr = Error(o(474)), Ks = Error(o(542)), Js = { then: function() {
  } };
  function Fd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Pd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(hn, hn), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Wd(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(hn, hn);
        else {
          if (t = Vt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(i) {
              if (e.status === "pending") {
                var s = e;
                s.status = "fulfilled", s.value = i;
              }
            },
            function(i) {
              if (e.status === "pending") {
                var s = e;
                s.status = "rejected", s.reason = i;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Wd(t), t;
        }
        throw Li = e, va;
    }
  }
  function Hi(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Li = n, va) : n;
    }
  }
  var Li = null;
  function kd() {
    if (Li === null) throw Error(o(459));
    var t = Li;
    return Li = null, t;
  }
  function Wd(t) {
    if (t === va || t === Ks)
      throw Error(o(483));
  }
  var Sa = null, El = 0;
  function Fs(t) {
    var e = El;
    return El += 1, Sa === null && (Sa = []), Pd(Sa, t, e);
  }
  function $n(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ps(t, e) {
    throw e.$$typeof === q ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Id(t) {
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
    function i(M) {
      for (var E = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? E.set(M.index, M) : E.set(M.key, M), M = M.sibling;
      return E;
    }
    function s(M, E) {
      return M = Vn(M, E), M.index = 0, M.sibling = null, M;
    }
    function u(M, E, C) {
      return M.index = C, t ? (C = M.alternate, C !== null ? (C = C.index, C < E ? (M.flags |= 2, E) : C) : (M.flags |= 134217730, E)) : (M.flags |= 1048576, E);
    }
    function f(M) {
      return t && M.alternate === null && (M.flags |= 134217730), M;
    }
    function y(M, E, C, _) {
      return E === null || E.tag !== 6 ? (E = ir(C, M.mode, _), E.return = M, E) : (E = s(E, C), E.return = M, E);
    }
    function b(M, E, C, _) {
      var Q = C.type;
      return Q === St ? (M = R(
        M,
        E,
        C.props.children,
        _,
        C.key
      ), $n(M, C), M) : E !== null && (E.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ft && Hi(Q) === E.type) ? (E = s(E, C.props), $n(E, C), E.return = M, E) : (E = Ls(
        C.type,
        C.key,
        C.props,
        null,
        M.mode,
        _
      ), $n(E, C), E.return = M, E);
    }
    function D(M, E, C, _) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== C.containerInfo || E.stateNode.implementation !== C.implementation ? (E = ar(C, M.mode, _), E.return = M, E) : (E = s(E, C.children || []), E.return = M, E);
    }
    function R(M, E, C, _, Q) {
      return E === null || E.tag !== 7 ? (E = Ri(
        C,
        M.mode,
        _,
        Q
      ), E.return = M, E) : (E = s(E, C), E.return = M, E);
    }
    function V(M, E, C) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = ir(
          "" + E,
          M.mode,
          C
        ), E.return = M, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case zt:
            return C = Ls(
              E.type,
              E.key,
              E.props,
              null,
              M.mode,
              C
            ), $n(C, E), C.return = M, C;
          case W:
            return E = ar(
              E,
              M.mode,
              C
            ), E.return = M, E;
          case ft:
            return E = Hi(E), V(M, E, C);
        }
        if (At(E) || $(E))
          return E = Ri(
            E,
            M.mode,
            C,
            null
          ), E.return = M, E;
        if (typeof E.then == "function")
          return V(M, Fs(E), C);
        if (E.$$typeof === Nt)
          return V(
            M,
            Qs(M, E),
            C
          );
        Ps(M, E);
      }
      return null;
    }
    function x(M, E, C, _) {
      var Q = E !== null ? E.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return Q !== null ? null : y(M, E, "" + C, _);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case zt:
            return C.key === Q ? b(M, E, C, _) : null;
          case W:
            return C.key === Q ? D(M, E, C, _) : null;
          case ft:
            return C = Hi(C), x(M, E, C, _);
        }
        if (At(C) || $(C))
          return Q !== null ? null : R(M, E, C, _, null);
        if (typeof C.then == "function")
          return x(
            M,
            E,
            Fs(C),
            _
          );
        if (C.$$typeof === Nt)
          return x(
            M,
            E,
            Qs(M, C),
            _
          );
        Ps(M, C);
      }
      return null;
    }
    function O(M, E, C, _, Q) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return M = M.get(C) || null, y(E, M, "" + _, Q);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case zt:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, b(E, M, _, Q);
          case W:
            return M = M.get(
              _.key === null ? C : _.key
            ) || null, D(E, M, _, Q);
          case ft:
            return _ = Hi(_), O(
              M,
              E,
              C,
              _,
              Q
            );
        }
        if (At(_) || $(_))
          return M = M.get(C) || null, R(E, M, _, Q, null);
        if (typeof _.then == "function")
          return O(
            M,
            E,
            C,
            Fs(_),
            Q
          );
        if (_.$$typeof === Nt)
          return O(
            M,
            E,
            C,
            Qs(E, _),
            Q
          );
        Ps(E, _);
      }
      return null;
    }
    function Y(M, E, C, _) {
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
        t && k && pt.alternate === null && e(M, k), E = u(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt, k = Jt;
      }
      if (nt === C.length)
        return n(M, k), rt && wn(M, nt), Q;
      if (k === null) {
        for (; nt < C.length; nt++)
          k = V(M, C[nt], _), k !== null && (E = u(
            k,
            E,
            nt
          ), gt === null ? Q = k : gt.sibling = k, gt = k);
        return rt && wn(M, nt), Q;
      }
      for (k = i(k); nt < C.length; nt++)
        Jt = O(
          k,
          M,
          nt,
          C[nt],
          _
        ), Jt !== null && (t && (pt = Jt.alternate, pt !== null && k.delete(pt.key === null ? nt : pt.key)), E = u(
          Jt,
          E,
          nt
        ), gt === null ? Q = Jt : gt.sibling = Jt, gt = Jt);
      return t && k.forEach(function(vi) {
        return e(M, vi);
      }), rt && wn(M, nt), Q;
    }
    function J(M, E, C, _) {
      if (C == null) throw Error(o(151));
      for (var Q = null, gt = null, k = E, nt = E = 0, Jt = null, pt = C.next(); k !== null && !pt.done; nt++, pt = C.next()) {
        k.index > nt ? (Jt = k, k = null) : Jt = k.sibling;
        var vi = x(M, k, pt.value, _);
        if (vi === null) {
          k === null && (k = Jt);
          break;
        }
        t && k && vi.alternate === null && e(M, k), E = u(vi, E, nt), gt === null ? Q = vi : gt.sibling = vi, gt = vi, k = Jt;
      }
      if (pt.done)
        return n(M, k), rt && wn(M, nt), Q;
      if (k === null) {
        for (; !pt.done; nt++, pt = C.next())
          pt = V(M, pt.value, _), pt !== null && (E = u(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt);
        return rt && wn(M, nt), Q;
      }
      for (k = i(k); !pt.done; nt++, pt = C.next())
        pt = O(k, M, nt, pt.value, _), pt !== null && (t && (Jt = pt.alternate, Jt !== null && k.delete(
          Jt.key === null ? nt : Jt.key
        )), E = u(pt, E, nt), gt === null ? Q = pt : gt.sibling = pt, gt = pt);
      return t && k.forEach(function(Ob) {
        return e(M, Ob);
      }), rt && wn(M, nt), Q;
    }
    function ut(M, E, C, _) {
      if (typeof C == "object" && C !== null && C.type === St && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case zt:
            t: {
              for (var Q = C.key; E !== null; ) {
                if (E.key === Q) {
                  if (Q = C.type, Q === St) {
                    if (E.tag === 7) {
                      n(
                        M,
                        E.sibling
                      ), _ = s(
                        E,
                        C.props.children
                      ), $n(_, C), _.return = M, M = _;
                      break t;
                    }
                  } else if (E.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ft && Hi(Q) === E.type) {
                    n(
                      M,
                      E.sibling
                    ), _ = s(E, C.props), $n(_, C), _.return = M, M = _;
                    break t;
                  }
                  n(M, E);
                  break;
                } else e(M, E);
                E = E.sibling;
              }
              C.type === St ? (_ = Ri(
                C.props.children,
                M.mode,
                _,
                C.key
              ), $n(_, C), _.return = M, M = _) : (_ = Ls(
                C.type,
                C.key,
                C.props,
                null,
                M.mode,
                _
              ), $n(_, C), _.return = M, M = _);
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
                    ), _ = s(E, C.children || []), _.return = M, M = _;
                    break t;
                  } else {
                    n(M, E);
                    break;
                  }
                else e(M, E);
                E = E.sibling;
              }
              _ = ar(C, M.mode, _), _.return = M, M = _;
            }
            return f(M);
          case ft:
            return C = Hi(C), ut(
              M,
              E,
              C,
              _
            );
        }
        if (At(C))
          return Y(
            M,
            E,
            C,
            _
          );
        if ($(C)) {
          if (Q = $(C), typeof Q != "function") throw Error(o(150));
          return C = Q.call(C), J(
            M,
            E,
            C,
            _
          );
        }
        if (typeof C.then == "function")
          return ut(
            M,
            E,
            Fs(C),
            _
          );
        if (C.$$typeof === Nt)
          return ut(
            M,
            E,
            Qs(M, C),
            _
          );
        Ps(M, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, E !== null && E.tag === 6 ? (n(M, E.sibling), _ = s(E, C), _.return = M, M = _) : (n(M, E), _ = ir(C, M.mode, _), _.return = M, M = _), f(M)) : n(M, E);
    }
    return function(M, E, C, _) {
      try {
        El = 0;
        var Q = ut(
          M,
          E,
          C,
          _
        );
        return Sa = null, Q;
      } catch (k) {
        if (k === va || k === Ks) throw k;
        var gt = Ee(29, k, null, M.mode);
        return gt.lanes = _, gt.return = M, gt;
      } finally {
      }
    };
  }
  var ji = Id(!0), $d = Id(!1), ti = !1;
  function mr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function yr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ei(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ni(t, e, n) {
    var i = t.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (xt & 2) !== 0) {
      var s = i.pending;
      return s === null ? e.next = e : (e.next = s.next, s.next = e), i.pending = e, e = Hs(t), Bd(t, null, n), e;
    }
    return Bs(t, i, e, n), Hs(t);
  }
  function Al(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Yh(t, n);
    }
  }
  function gr(t, e) {
    var n = t.updateQueue, i = t.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var s = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = f : u = u.next = f, n = n.next;
        } while (n !== null);
        u === null ? s = u = e : u = u.next = e;
      } else s = u = e;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: u,
        shared: i.shared,
        callbacks: i.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var pr = !1;
  function xl() {
    if (pr) {
      var t = pa;
      if (t !== null) throw t;
    }
  }
  function Ml(t, e, n, i) {
    pr = !1;
    var s = t.updateQueue;
    ti = !1;
    var u = s.firstBaseUpdate, f = s.lastBaseUpdate, y = s.shared.pending;
    if (y !== null) {
      s.shared.pending = null;
      var b = y, D = b.next;
      b.next = null, f === null ? u = D : f.next = D, f = b;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, y = R.lastBaseUpdate, y !== f && (y === null ? R.firstBaseUpdate = D : y.next = D, R.lastBaseUpdate = b));
    }
    if (u !== null) {
      var V = s.baseState;
      f = 0, R = D = b = null, y = u;
      do {
        var x = y.lane & -536870913, O = x !== y.lane;
        if (O ? (yt & x) === x : (i & x) === x) {
          x !== 0 && x === Ui && (pr = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          t: {
            var Y = t, J = y;
            x = e;
            var ut = n;
            switch (J.tag) {
              case 1:
                if (Y = J.payload, typeof Y == "function") {
                  V = Y.call(ut, V, x);
                  break t;
                }
                V = Y;
                break t;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = J.payload, x = typeof Y == "function" ? Y.call(ut, V, x) : Y, x == null) break t;
                V = Z({}, V, x);
                break t;
              case 2:
                ti = !0;
            }
          }
          x = y.callback, x !== null && (t.flags |= 64, O && (t.flags |= 8192), O = s.callbacks, O === null ? s.callbacks = [x] : O.push(x));
        } else
          O = {
            lane: x,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, R === null ? (D = R = O, b = V) : R = R.next = O, f |= x;
        if (y = y.next, y === null) {
          if (y = s.shared.pending, y === null)
            break;
          O = y, y = O.next, O.next = null, s.lastBaseUpdate = O, s.shared.pending = null;
        }
      } while (!0);
      R === null && (b = V), s.baseState = b, s.firstBaseUpdate = D, s.lastBaseUpdate = R, u === null && (s.shared.lanes = 0), ri |= f, t.lanes = f, t.memoizedState = V;
    }
  }
  function tm(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function em(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        tm(n[t], e);
  }
  var ii = cn(null), ks = cn(0);
  function nm(t, e) {
    t = Gn, Ut(ks, t), Ut(ii, e), Gn = t | e.baseLanes;
  }
  function vr() {
    Ut(ks, Gn), Ut(ii, ii.current);
  }
  function Sr() {
    Gn = ks.current, le(ii), le(ks);
  }
  var oe = cn(null), me = null;
  function ai(t) {
    var e = t.alternate;
    Ut(re, re.current & 1), Ut(oe, t), me === null && (e === null || ii.current !== null || e.memoizedState !== null) && (me = t);
  }
  function Tr(t) {
    Ut(re, re.current), Ut(oe, t), me === null && (me = t);
  }
  function im(t) {
    t.tag === 22 ? (Ut(re, re.current), Ut(oe, t), me === null && (me = t)) : li();
  }
  function li() {
    Ut(re, re.current), Ut(oe, oe.current);
  }
  function we(t) {
    le(oe), me === t && (me = null), le(re);
  }
  var re = cn(0);
  function Dl(t, e) {
    Ut(oe, oe.current), Ut(re, e);
  }
  function br(t) {
    le(re), le(oe), me === t && (me = null);
  }
  function Ws(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Xc(n) || Qc(n)))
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
  var Hn = 0, st = null, _t = null, Zt = null, Is = !1, Ta = !1, Yi = !1, $s = 0, Cl = 0, ba = null, PS = 0;
  function Gt() {
    throw Error(o(321));
  }
  function Er(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ve(t[n], e[n])) return !1;
    return !0;
  }
  function Ar(t, e, n, i, s, u) {
    return Hn = u, st = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? Ym : Gm, Yi = !1, u = n(i, s), Yi = !1, Ta && (u = lm(
      e,
      n,
      i,
      s
    )), am(t), u;
  }
  function am(t) {
    P.H = su;
    var e = _t !== null && _t.next !== null;
    if (Hn = 0, Zt = _t = st = null, Is = !1, Cl = 0, ba = null, e) throw Error(o(300));
    t === null || Kt || (t = t.dependencies, t !== null && Xs(t) && (Kt = !0));
  }
  function lm(t, e, n, i) {
    st = t;
    var s = 0;
    do {
      if (Ta && (ba = null), Cl = 0, Ta = !1, 25 <= s) throw Error(o(301));
      if (s += 1, Zt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      P.H = iT, u = e(n, i);
    } while (Ta);
    return u;
  }
  function kS() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Ol(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (st.flags |= 1024), e;
  }
  function xr() {
    var t = $s !== 0;
    return $s = 0, t;
  }
  function Mr(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function Dr(t) {
    if (Is) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Is = !1;
    }
    Hn = 0, Zt = _t = st = null, Ta = !1, Cl = $s = 0, ba = null;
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
    if (_t === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Zt === null ? st.memoizedState : Zt.next;
    if (e !== null)
      Zt = e, _t = t;
    else {
      if (t === null)
        throw st.alternate === null ? Error(o(467)) : Error(o(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
        next: null
      }, Zt === null ? st.memoizedState = Zt = t : Zt = Zt.next = t;
    }
    return Zt;
  }
  function tu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ol(t) {
    var e = Cl;
    return Cl += 1, ba === null && (ba = []), t = Pd(ba, t, e), e = st, (Zt === null ? e.memoizedState : Zt.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? Ym : Gm), t;
  }
  function eu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ol(t);
      if (t.$$typeof === B) return;
      if (t.$$typeof === Nt) return ue(t);
    }
    throw Error(o(438, String(t)));
  }
  function Cr(t) {
    var e = null, n = st.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var i = st.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (e = {
        data: i.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = tu(), st.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), i = 0; i < t; i++)
        n[i] = Ai;
    return e.index++, n;
  }
  function Ln(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function nu(t) {
    var e = Xt();
    return Or(e, _t, t);
  }
  function Or(t, e, n) {
    var i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = n;
    var s = t.baseQueue, u = i.pending;
    if (u !== null) {
      if (s !== null) {
        var f = s.next;
        s.next = u.next, u.next = f;
      }
      e.baseQueue = s = u, i.pending = null;
    }
    if (u = t.baseState, s === null) t.memoizedState = u;
    else {
      e = s.next;
      var y = f = null, b = null, D = e, R = !1;
      do {
        var V = D.lane & -536870913;
        if (V !== D.lane ? (yt & V) === V : (Hn & V) === V) {
          var x = D.revertLane;
          if (x === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), V === Ui && (R = !0);
          else if ((Hn & x) === x) {
            D = D.next, x === Ui && (R = !0);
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
            }, b === null ? (y = b = V, f = u) : b = b.next = V, st.lanes |= x, ri |= x;
          V = D.action, Yi && n(u, V), u = D.hasEagerState ? D.eagerState : n(u, V);
        } else
          x = {
            lane: V,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, b === null ? (y = b = x, f = u) : b = b.next = x, st.lanes |= V, ri |= V;
        D = D.next;
      } while (D !== null && D !== e);
      if (b === null ? f = u : b.next = y, !Ve(u, t.memoizedState) && (Kt = !0, R && (n = pa, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = f, t.baseQueue = b, i.lastRenderedState = u;
    }
    return s === null && (i.lanes = 0), [t.memoizedState, i.dispatch];
  }
  function zr(t) {
    var e = Xt(), n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var i = n.dispatch, s = n.pending, u = e.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = s = s.next;
      do
        u = t(u, f.action), f = f.next;
      while (f !== s);
      Ve(u, e.memoizedState) || (Kt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function sm(t, e, n) {
    var i = st, s = Xt(), u = rt;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var f = !Ve(
      (_t || s).memoizedState,
      n
    );
    if (f && (s.memoizedState = n, Kt = !0), s = s.queue, _r(rm.bind(null, i, s, t), [
      t
    ]), t = s.getSnapshot !== e || f || Zt !== null && (Zt.memoizedState.tag & 1) !== 0, Ea(
      t ? 9 : 8,
      { destroy: void 0 },
      om.bind(null, i, s, n, e),
      null
    ), t) {
      if (i.flags |= 2048, Vt === null) throw Error(o(349));
      u || (Hn & 127) !== 0 || um(i, e, n);
    }
    return n;
  }
  function um(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = st.updateQueue, e === null ? (e = tu(), st.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function om(t, e, n, i) {
    e.value = n, e.getSnapshot = i, cm(e) && fm(t);
  }
  function rm(t, e, n) {
    return n(function() {
      cm(e) && fm(t);
    });
  }
  function cm(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ve(t, n);
    } catch {
      return !0;
    }
  }
  function fm(t) {
    var e = zi(t, 2);
    e !== null && De(e, t, 2);
  }
  function Rr(t) {
    var e = ge();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Yi) {
        Kn(!0);
        try {
          n();
        } finally {
          Kn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ln,
      lastRenderedState: t
    }, e;
  }
  function hm(t, e, n, i) {
    return t.baseState = n, Or(
      t,
      _t,
      typeof i == "function" ? i : Ln
    );
  }
  function WS(t, e, n, i, s) {
    if (lu(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: s,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          u.listeners.push(f);
        }
      };
      P.T !== null ? n(!0) : u.isTransition = !1, i(u), n = e.pending, n === null ? (u.next = e.pending = u, dm(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function dm(t, e) {
    var n = e.action, i = e.payload, s = t.state;
    if (e.isTransition) {
      var u = P.T, f = {};
      f.types = u !== null ? u.types : null, P.T = f;
      try {
        var y = n(s, i), b = P.S;
        b !== null && b(f, y), mm(t, e, y);
      } catch (D) {
        Nr(t, e, D);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), P.T = u;
      }
    } else
      try {
        u = n(s, i), mm(t, e, u);
      } catch (D) {
        Nr(t, e, D);
      }
  }
  function mm(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        ym(t, e, i);
      },
      function(i) {
        return Nr(t, e, i);
      }
    ) : ym(t, e, n);
  }
  function ym(t, e, n) {
    e.status = "fulfilled", e.value = n, gm(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, dm(t, n)));
  }
  function Nr(t, e, n) {
    var i = t.pending;
    if (t.pending = null, i !== null) {
      i = i.next;
      do
        e.status = "rejected", e.reason = n, gm(e), e = e.next;
      while (e !== i);
    }
    t.action = null;
  }
  function gm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function pm(t, e) {
    return e;
  }
  function vm(t, e) {
    if (rt) {
      var n = Vt.formState;
      if (n !== null) {
        t: {
          var i = st;
          if (rt) {
            if (Bt) {
              e: {
                for (var s = Bt, u = Ze; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break e;
                  }
                  if (s = Je(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break e;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                Bt = Je(
                  s.nextSibling
                ), i = s.data === "F!";
                break t;
              }
            }
            Wn(i);
          }
          i = !1;
        }
        i && (e = n[0]);
      }
    }
    return n = ge(), n.memoizedState = n.baseState = e, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pm,
      lastRenderedState: e
    }, n.queue = i, n = Hm.bind(
      null,
      st,
      i
    ), i.dispatch = n, i = Rr(!1), u = Hr.bind(
      null,
      st,
      !1,
      i.queue
    ), i = ge(), s = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, i.queue = s, n = WS.bind(
      null,
      st,
      s,
      u,
      n
    ), s.dispatch = n, i.memoizedState = t, [e, n, !1];
  }
  function Sm(t) {
    var e = Xt();
    return Tm(e, _t, t);
  }
  function Tm(t, e, n) {
    if (e = Or(
      t,
      e,
      pm
    )[0], t = nu(Ln)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var i = Ol(e);
      } catch (f) {
        throw f === va ? Ks : f;
      }
    else i = e;
    e = Xt();
    var s = e.queue, u = s.dispatch;
    return n !== e.memoizedState && (st.flags |= 2048, Ea(
      9,
      { destroy: void 0 },
      IS.bind(null, s, n),
      null
    )), [i, u, t];
  }
  function IS(t, e) {
    t.action = e;
  }
  function bm(t) {
    var e = Xt(), n = _t;
    if (n !== null)
      return Tm(e, n, t);
    Xt(), e = e.memoizedState, n = Xt();
    var i = n.queue.dispatch;
    return n.memoizedState = t, [e, i, !1];
  }
  function Ea(t, e, n, i) {
    return t = { tag: t, create: n, deps: i, inst: e, next: null }, e = st.updateQueue, e === null && (e = tu(), st.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (i = n.next, n.next = t, t.next = i, e.lastEffect = t), t;
  }
  function Em() {
    return Xt().memoizedState;
  }
  function iu(t, e, n, i) {
    var s = ge();
    st.flags |= t, s.memoizedState = Ea(
      1 | e,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function au(t, e, n, i) {
    var s = Xt();
    i = i === void 0 ? null : i;
    var u = s.memoizedState.inst;
    _t !== null && i !== null && Er(i, _t.memoizedState.deps) ? s.memoizedState = Ea(e, u, n, i) : (st.flags |= t, s.memoizedState = Ea(
      1 | e,
      u,
      n,
      i
    ));
  }
  function Am(t, e) {
    iu(8390656, 8, t, e);
  }
  function _r(t, e) {
    au(2048, 8, t, e);
  }
  function $S(t) {
    st.flags |= 4;
    var e = st.updateQueue;
    if (e === null)
      e = tu(), st.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function xm(t) {
    var e = Xt().memoizedState;
    return $S({ ref: e, nextImpl: t }), function() {
      if ((xt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Mm(t, e) {
    return au(4, 2, t, e);
  }
  function Dm(t, e) {
    return au(4, 4, t, e);
  }
  function Cm(t, e) {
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
  function Om(t, e, n) {
    n = n != null ? n.concat([t]) : null, au(4, 4, Cm.bind(null, e, t), n);
  }
  function Vr() {
  }
  function zm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    return e !== null && Er(e, i[1]) ? i[0] : (n.memoizedState = [t, e], t);
  }
  function Rm(t, e) {
    var n = Xt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    if (e !== null && Er(e, i[1]))
      return i[0];
    if (i = t(), Yi) {
      Kn(!0);
      try {
        t();
      } finally {
        Kn(!1);
      }
    }
    return n.memoizedState = [i, e], i;
  }
  function wr(t, e, n) {
    return n === void 0 || (Hn & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Yy(), st.lanes |= t, ri |= t, n);
  }
  function Nm(t, e, n, i) {
    return Ve(n, e) ? n : ii.current !== null ? (t = wr(t, n, i), Ve(t, e) || (Kt = !0), t) : (Hn & 106) === 0 || (Hn & 1073741824) !== 0 && (yt & 261930) === 0 ? (Kt = !0, t.memoizedState = n) : (t = Yy(), st.lanes |= t, ri |= t, e);
  }
  function _m(t, e, n, i, s) {
    var u = at.p;
    at.p = u !== 0 && 8 > u ? u : 8;
    var f = P.T, y = {};
    y.types = f !== null ? f.types : null, P.T = y, Hr(t, !1, e, n);
    try {
      var b = s(), D = P.S;
      if (D !== null && D(y, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var R = FS(
          b,
          i
        );
        zl(
          t,
          e,
          R,
          Le(t)
        );
      } else
        zl(
          t,
          e,
          i,
          Le(t)
        );
    } catch (V) {
      zl(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: V },
        Le()
      );
    } finally {
      at.p = u, f !== null && y.types !== null && (f.types = y.types), P.T = f;
    }
  }
  function tT() {
  }
  function Ur(t, e, n, i) {
    if (t.tag !== 5) throw Error(o(476));
    var s = Vm(t).queue;
    _m(
      t,
      s,
      e,
      Cn,
      n === null ? tT : function() {
        return wm(t), n(i);
      }
    );
  }
  function Vm(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Cn,
      baseState: Cn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ln,
        lastRenderedState: Cn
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
        lastRenderedReducer: Ln,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function wm(t) {
    var e = Vm(t);
    e.next === null && (e = t.alternate.memoizedState), zl(
      t,
      e.next.queue,
      {},
      Le()
    );
  }
  function Br() {
    return ue(Ga);
  }
  function Um() {
    return Xt().memoizedState;
  }
  function Bm() {
    return Xt().memoizedState;
  }
  function eT(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Le();
          t = ei(n);
          var i = ni(e, t, n);
          i !== null && (De(i, e, n), Al(i, e, n)), e = { cache: cr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function nT(t, e, n) {
    var i = Le();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(t) ? Lm(e, n) : (n = er(t, e, n, i), n !== null && (De(n, t, i), jm(n, e, i)));
  }
  function Hm(t, e, n) {
    var i = Le();
    zl(t, e, n, i);
  }
  function zl(t, e, n, i) {
    var s = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (lu(t)) Lm(e, s);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var f = e.lastRenderedState, y = u(f, n);
          if (s.hasEagerState = !0, s.eagerState = y, Ve(y, f))
            return Bs(t, e, s, 0), Vt === null && Us(), !1;
        } catch {
        } finally {
        }
      if (n = er(t, e, s, i), n !== null)
        return De(n, t, i), jm(n, e, i), !0;
    }
    return !1;
  }
  function Hr(t, e, n, i) {
    if (i = {
      lane: 2,
      revertLane: Cc(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(t)) {
      if (e) throw Error(o(479));
    } else
      e = er(
        t,
        n,
        i,
        2
      ), e !== null && De(e, t, 2);
  }
  function lu(t) {
    var e = t.alternate;
    return t === st || e !== null && e === st;
  }
  function Lm(t, e) {
    Ta = Is = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function jm(t, e, n) {
    if ((n & 4194048) !== 0) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, Yh(t, n);
    }
  }
  var su = {
    readContext: ue,
    use: eu,
    useCallback: Gt,
    useContext: Gt,
    useEffect: Gt,
    useImperativeHandle: Gt,
    useLayoutEffect: Gt,
    useInsertionEffect: Gt,
    useMemo: Gt,
    useReducer: Gt,
    useRef: Gt,
    useState: Gt,
    useDebugValue: Gt,
    useDeferredValue: Gt,
    useTransition: Gt,
    useSyncExternalStore: Gt,
    useId: Gt,
    useHostTransitionStatus: Gt,
    useFormState: Gt,
    useActionState: Gt,
    useOptimistic: Gt,
    useMemoCache: Gt,
    useCacheRefresh: Gt,
    useEffectEvent: Gt
  }, Ym = {
    readContext: ue,
    use: eu,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Am,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, iu(
        4194308,
        4,
        Cm.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return iu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      iu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ge();
      e = e === void 0 ? null : e;
      var i = t();
      if (Yi) {
        Kn(!0);
        try {
          t();
        } finally {
          Kn(!1);
        }
      }
      return n.memoizedState = [i, e], i;
    },
    useReducer: function(t, e, n) {
      var i = ge();
      if (n !== void 0) {
        var s = n(e);
        if (Yi) {
          Kn(!0);
          try {
            n(e);
          } finally {
            Kn(!1);
          }
        }
      } else s = e;
      return i.memoizedState = i.baseState = s, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: s
      }, i.queue = t, t = t.dispatch = nT.bind(
        null,
        st,
        t
      ), [i.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Rr(t);
      var e = t.queue, n = Hm.bind(null, st, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var n = ge();
      return wr(n, t, e);
    },
    useTransition: function() {
      var t = Rr(!1);
      return t = _m.bind(
        null,
        st,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var i = st, s = ge();
      if (rt) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = e(), Vt === null)
          throw Error(o(349));
        (yt & 127) !== 0 || um(i, e, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return s.queue = u, Am(rm.bind(null, i, u, t), [
        t
      ]), i.flags |= 2048, Ea(
        9,
        { destroy: void 0 },
        om.bind(
          null,
          i,
          u,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ge(), e = Vt.identifierPrefix;
      if (rt) {
        var n = mn, i = dn;
        n = (i & ~(1 << 32 - Ne(i) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = $s++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = PS++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Br,
    useFormState: vm,
    useActionState: vm,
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
      return e.queue = n, e = Hr.bind(
        null,
        st,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: Cr,
    useCacheRefresh: function() {
      return ge().memoizedState = eT.bind(
        null,
        st
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((xt & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Gm = {
    readContext: ue,
    use: eu,
    useCallback: zm,
    useContext: ue,
    useEffect: _r,
    useImperativeHandle: Om,
    useInsertionEffect: Mm,
    useLayoutEffect: Dm,
    useMemo: Rm,
    useReducer: nu,
    useRef: Em,
    useState: function() {
      return nu(Ln);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return Nm(
        n,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = nu(Ln)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ol(t),
        e
      ];
    },
    useSyncExternalStore: sm,
    useId: Um,
    useHostTransitionStatus: Br,
    useFormState: Sm,
    useActionState: Sm,
    useOptimistic: function(t, e) {
      var n = Xt();
      return hm(n, _t, t, e);
    },
    useMemoCache: Cr,
    useCacheRefresh: Bm,
    useEffectEvent: xm
  }, iT = {
    readContext: ue,
    use: eu,
    useCallback: zm,
    useContext: ue,
    useEffect: _r,
    useImperativeHandle: Om,
    useInsertionEffect: Mm,
    useLayoutEffect: Dm,
    useMemo: Rm,
    useReducer: zr,
    useRef: Em,
    useState: function() {
      return zr(Ln);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var n = Xt();
      return _t === null ? wr(n, t, e) : Nm(
        n,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = zr(Ln)[0], e = Xt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ol(t),
        e
      ];
    },
    useSyncExternalStore: sm,
    useId: Um,
    useHostTransitionStatus: Br,
    useFormState: bm,
    useActionState: bm,
    useOptimistic: function(t, e) {
      var n = Xt();
      return _t !== null ? hm(n, _t, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: Cr,
    useCacheRefresh: Bm,
    useEffectEvent: xm
  };
  function Lr(t, e, n, i) {
    e = t.memoizedState, n = n(i, e), n = n == null ? e : Z({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var jr = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var i = Le(), s = ei(i);
      s.payload = e, n != null && (s.callback = n), e = ni(t, s, i), e !== null && (De(e, t, i), Al(e, t, i));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var i = Le(), s = ei(i);
      s.tag = 1, s.payload = e, n != null && (s.callback = n), e = ni(t, s, i), e !== null && (De(e, t, i), Al(e, t, i));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Le(), i = ei(n);
      i.tag = 2, e != null && (i.callback = e), e = ni(t, i, n), e !== null && (De(e, t, n), Al(e, t, n));
    }
  };
  function qm(t, e, n, i, s, u, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(i, u, f) : e.prototype && e.prototype.isPureReactComponent ? !yl(n, i) || !yl(s, u) : !0;
  }
  function Xm(t, e, n, i) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, i), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, i), e.state !== t && jr.enqueueReplaceState(e, e.state, null);
  }
  function Gi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var i in e)
        i !== "ref" && (n[i] = e[i]);
    }
    if (t = t.defaultProps) {
      n === e && (n = Z({}, n));
      for (var s in t)
        n[s] === void 0 && (n[s] = t[s]);
    }
    return n;
  }
  function Qm(t) {
    ws(t);
  }
  function Zm(t) {
    console.error(t);
  }
  function Km(t) {
    ws(t);
  }
  function uu(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Jm(t, e, n) {
    try {
      var i = t.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function Yr(t, e, n) {
    return n = ei(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      uu(t, e);
    }, n;
  }
  function Fm(t) {
    return t = ei(t), t.tag = 3, t;
  }
  function Pm(t, e, n, i) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = i.value;
      t.payload = function() {
        return s(u);
      }, t.callback = function() {
        Jm(e, n, i);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Jm(e, n, i), typeof s != "function" && (ci === null ? ci = /* @__PURE__ */ new Set([this]) : ci.add(this));
      var y = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function aT(t, e, n, i, s) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (e = n.alternate, e !== null && Vi(
        e,
        n,
        s,
        !0
      ), n = oe.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Ou() : n.alternate === null && qt === 0 && (qt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, i === Js ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : e.add(i), xc(t, i, s)), !1;
          case 22:
            return n.flags |= 65536, i === Js ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), xc(t, i, s)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return xc(t, i, s), Ou(), !1;
    }
    if (rt)
      return e = oe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = s, i !== sr && (t = Error(o(422), { cause: i }), vl(qe(t, n)))) : (i !== sr && (e = Error(o(423), {
        cause: i
      }), vl(
        qe(e, n)
      )), t = t.current.alternate, t.flags |= 65536, s &= -s, t.lanes |= s, i = qe(i, n), s = Yr(
        t.stateNode,
        i,
        s
      ), gr(t, s), qt !== 4 && (qt = 2)), !1;
    var u = Error(o(520), { cause: i });
    if (u = qe(u, n), Hl === null ? Hl = [u] : Hl.push(u), qt !== 4 && (qt = 2), e === null) return !0;
    i = qe(i, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = s & -s, n.lanes |= t, t = Yr(n.stateNode, i, t), gr(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ci === null || !ci.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = Fm(s), Pm(
              s,
              t,
              n,
              i
            ), gr(n, s), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Gr = Error(o(461)), Kt = !1;
  function Pt(t, e, n, i) {
    e.child = t === null ? $d(e, null, n, i) : ji(
      e,
      t.child,
      n,
      i
    );
  }
  function km(t, e, n, i, s) {
    n = n.render;
    var u = e.ref;
    if ("ref" in i) {
      var f = {};
      for (var y in i)
        y !== "ref" && (f[y] = i[y]);
    } else f = i;
    return wi(e), i = Ar(
      t,
      e,
      n,
      f,
      u,
      s
    ), y = xr(), t !== null && !Kt ? (Mr(t, e, s), jn(t, e, s)) : (rt && y && Ys(e), e.flags |= 1, Pt(t, e, i, s), e.child);
  }
  function Wm(t, e, n, i, s) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !nr(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, Im(
        t,
        e,
        u,
        i,
        s
      )) : (t = Ls(
        n.type,
        null,
        i,
        e,
        e.mode,
        s
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Pr(t, s)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : yl, n(f, i) && t.ref === e.ref)
        return jn(t, e, s);
    }
    return e.flags |= 1, t = Vn(u, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Im(t, e, n, i, s) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (yl(u, i) && t.ref === e.ref)
        if (Kt = !1, e.pendingProps = i = u, Pr(t, s))
          (t.flags & 131072) !== 0 && (Kt = !0);
        else
          return e.lanes = t.lanes, jn(t, e, s);
    }
    return qr(
      t,
      e,
      n,
      i,
      s
    );
  }
  function $m(t, e, n, i) {
    var s = i.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, t !== null) {
          for (i = e.child = t.child, s = 0; i !== null; )
            s = s | i.lanes | i.childLanes, i = i.sibling;
          i = s & ~u;
        } else i = 0, e.child = null;
        return ty(
          t,
          e,
          u,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Zs(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? nm(e, u) : vr(), im(e);
      else
        return i = e.lanes = 536870912, ty(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          i
        );
    } else
      u !== null ? (Zs(e, u.cachePool), nm(e, u), li(), e.memoizedState = null) : (t !== null && Zs(e, null), vr(), li());
    return Pt(t, e, s, n), e.child;
  }
  function Rl(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function ty(t, e, n, i, s) {
    var u = hr();
    return u = u === null ? null : { parent: Qt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && Zs(e, null), vr(), im(e), t !== null && Vi(t, e, i, !0), e.childLanes = s, null;
  }
  function ou(t, e) {
    return e = ru(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ey(t, e, n) {
    return ji(e, t.child, null, n), t = ou(e, e.pendingProps), t.flags |= 2, we(e), e.memoizedState = null, t;
  }
  function lT(t, e, n) {
    var i = e.pendingProps, s = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (rt) {
        if (i.mode === "hidden")
          return t = ou(e, i), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Rl(null, t);
        if (Tr(e), (t = Bt) ? (t = Cg(
          t,
          Ze
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Pn !== null ? { id: dn, overflow: mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Ld(t), n.return = e, e.child = n, ee = e, Bt = null)) : t = null, t === null) throw Wn(e);
        return e.lanes = 536870912, null;
      }
      return ou(e, i);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Tr(e), s)
        if (e.flags & 256)
          e.flags &= -257, e = ey(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Kt || Vi(t, e, n, !1), s = (n & t.childLanes) !== 0, Kt || s) {
        if (ii.current === null) {
          if (i = Vt, i !== null && (f = Gh(i, n), f !== 0 && f !== u.retryLane))
            throw u.retryLane = f, zi(t, f), De(i, t, f), Gr;
          Ou();
        }
        e = ey(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, Bt = Je(f.nextSibling), ee = e, rt = !0, kn = null, Ze = !1, t !== null && Gd(e, t), e = ou(e, i), e.flags |= 134221824;
      return e;
    }
    return t = Vn(t.child, {
      mode: i.mode,
      children: i.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Aa(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function qr(t, e, n, i, s) {
    return wi(e), n = Ar(
      t,
      e,
      n,
      i,
      void 0,
      s
    ), i = xr(), t !== null && !Kt ? (Mr(t, e, s), jn(t, e, s)) : (rt && i && Ys(e), e.flags |= 1, Pt(t, e, n, s), e.child);
  }
  function ny(t, e, n, i, s, u) {
    return wi(e), e.updateQueue = null, n = lm(
      e,
      i,
      n,
      s
    ), am(t), i = xr(), t !== null && !Kt ? (Mr(t, e, u), jn(t, e, u)) : (rt && i && Ys(e), e.flags |= 1, Pt(t, e, n, u), e.child);
  }
  function iy(t, e, n, i, s) {
    if (wi(e), e.stateNode === null) {
      var u = da, f = n.contextType;
      typeof f == "object" && f !== null && (u = ue(f)), u = new n(i, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = jr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = i, u.state = e.memoizedState, u.refs = {}, mr(e), f = n.contextType, u.context = typeof f == "object" && f !== null ? ue(f) : da, u.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Lr(
        e,
        n,
        f,
        i
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && jr.enqueueReplaceState(u, u.state, null), Ml(e, i, u, s), xl(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !0;
    } else if (t === null) {
      u = e.stateNode;
      var y = e.memoizedProps, b = Gi(n, y);
      u.props = b;
      var D = u.context, R = n.contextType;
      f = da, typeof R == "object" && R !== null && (f = ue(R));
      var V = n.getDerivedStateFromProps;
      R = typeof V == "function" || typeof u.getSnapshotBeforeUpdate == "function", y = e.pendingProps !== y, R || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (y || D !== f) && Xm(
        e,
        u,
        i,
        f
      ), ti = !1;
      var x = e.memoizedState;
      u.state = x, Ml(e, i, u, s), xl(), D = e.memoizedState, y || x !== D || ti ? (typeof V == "function" && (Lr(
        e,
        n,
        V,
        i
      ), D = e.memoizedState), (b = ti || qm(
        e,
        n,
        b,
        i,
        x,
        D,
        f
      )) ? (R || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = i, e.memoizedState = D), u.props = i, u.state = D, u.context = f, i = b) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), i = !1);
    } else {
      u = e.stateNode, yr(t, e), f = e.memoizedProps, R = Gi(n, f), u.props = R, V = e.pendingProps, x = u.context, D = n.contextType, b = da, typeof D == "object" && D !== null && (b = ue(D)), y = n.getDerivedStateFromProps, (D = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== V || x !== b) && Xm(
        e,
        u,
        i,
        b
      ), ti = !1, x = e.memoizedState, u.state = x, Ml(e, i, u, s), xl();
      var O = e.memoizedState;
      f !== V || x !== O || ti || t !== null && t.dependencies !== null && Xs(t.dependencies) ? (typeof y == "function" && (Lr(
        e,
        n,
        y,
        i
      ), O = e.memoizedState), (R = ti || qm(
        e,
        n,
        R,
        i,
        x,
        O,
        b
      ) || t !== null && t.dependencies !== null && Xs(t.dependencies)) ? (D || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(i, O, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        i,
        O,
        b
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), e.memoizedProps = i, e.memoizedState = O), u.props = i, u.state = O, u.context = b, i = R) : (typeof u.componentDidUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && x === t.memoizedState || (e.flags |= 1024), i = !1);
    }
    return u = i, Aa(t, e), i = (e.flags & 128) !== 0, u || i ? (u = e.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && i ? (e.child = ji(
      e,
      t.child,
      null,
      s
    ), e.child = ji(
      e,
      null,
      n,
      s
    )) : Pt(t, e, n, s), e.memoizedState = u.state, t = e.child) : t = jn(
      t,
      e,
      s
    ), t;
  }
  function ay(t, e, n, i) {
    return Ni(), e.flags |= 256, Pt(t, e, n, i), e.child;
  }
  var Xr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Qr(t) {
    return { baseLanes: t, cachePool: Jd() };
  }
  function Zr(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= He), t;
  }
  function ly(t, e, n) {
    var i = e.pendingProps, s = !1, u = (e.flags & 128) !== 0, f;
    if ((f = u) || (f = t !== null && t.memoizedState === null ? !1 : (re.current & 2) !== 0), f && (s = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (rt) {
        if (s ? ai(e) : li(), (t = Bt) ? (t = Cg(
          t,
          Ze
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Pn !== null ? { id: dn, overflow: mn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Ld(t), n.return = e, e.child = n, ee = e, Bt = null)) : t = null, t === null) throw Wn(e);
        return Qc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = i.children, i = i.fallback, s ? (li(), s = e.mode, u = ru(
        { mode: "hidden", children: u },
        s
      ), i = Ri(
        i,
        s,
        n,
        null
      ), u.return = e, i.return = e, u.sibling = i, e.child = u, i = e.child, i.memoizedState = Qr(n), i.childLanes = Zr(
        t,
        f,
        n
      ), e.memoizedState = Xr, Rl(null, i)) : (ai(e), Kr(e, u));
    }
    var y = t.memoizedState;
    if (y !== null) {
      var b = y.dehydrated;
      if (b !== null)
        return sT(
          t,
          e,
          u,
          f,
          i,
          b,
          y,
          n
        );
    }
    return s ? (li(), s = i.fallback, u = e.mode, y = t.child, b = y.sibling, i = Vn(y, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = y.subtreeFlags & 1206910976, b !== null ? s = Vn(b, s) : (s = Ri(
      s,
      u,
      n,
      null
    ), s.flags |= 2), s.return = e, i.return = e, i.sibling = s, e.child = i, Rl(null, i), i = e.child, s = t.child.memoizedState, s === null ? s = Qr(n) : (u = s.cachePool, u !== null ? (y = Qt._currentValue, u = u.parent !== y ? { parent: y, pool: y } : u) : u = Jd(), s = {
      baseLanes: s.baseLanes | n,
      cachePool: u
    }), i.memoizedState = s, i.childLanes = Zr(
      t,
      f,
      n
    ), e.memoizedState = Xr, Rl(t.child, i)) : (ai(e), n = t.child, t = n.sibling, n = Vn(n, {
      mode: "visible",
      children: i.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Kr(t, e) {
    return e = ru(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ru(t, e) {
    return t = Ee(22, t, null, e), t.lanes = 0, t;
  }
  function cu(t, e, n) {
    return ji(e, t.child, null, n), t = Kr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function sT(t, e, n, i, s, u, f, y) {
    if (n)
      return e.flags & 256 ? (ai(e), e.flags &= -257, cu(
        t,
        e,
        y
      )) : e.memoizedState !== null ? (li(), e.child = t.child, e.flags |= 128, null) : (li(), u = s.fallback, f = e.mode, s = ru(
        { mode: "visible", children: s.children },
        f
      ), u = Ri(
        u,
        f,
        y,
        null
      ), u.flags |= 2, s.return = e, u.return = e, s.sibling = u, e.child = s, ji(e, t.child, null, y), s = e.child, s.memoizedState = Qr(y), s.childLanes = Zr(
        t,
        i,
        y
      ), e.memoizedState = Xr, Rl(null, s));
    if (ai(e), Qc(u)) {
      if (i = u.nextSibling && u.nextSibling.dataset, i) var b = i.dgst;
      return i = b, i !== "" && (s = Error(o(419)), s.stack = "", s.digest = i, vl({ value: s, source: null, stack: null })), cu(
        t,
        e,
        y
      );
    }
    if (Kt || Vi(t, e, y, !1), i = (y & t.childLanes) !== 0, Kt || i) {
      if (ii.current !== null)
        return cu(
          t,
          e,
          y
        );
      if (i = Vt, i !== null && (s = Gh(
        i,
        y
      ), s !== 0 && s !== f.retryLane))
        throw f.retryLane = s, zi(t, s), De(i, t, s), Gr;
      return Xc(u) || Ou(), cu(
        t,
        e,
        y
      );
    }
    return Xc(u) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, Bt = Je(u.nextSibling), ee = e, rt = !0, kn = null, Ze = !1, t !== null && Gd(e, t), e = Kr(
      e,
      s.children
    ), e.flags |= 134221824, e);
  }
  function sy(t, e, n) {
    t.lanes |= e;
    var i = t.alternate;
    i !== null && (i.lanes |= e), qs(t.return, e, n);
  }
  function uy(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && Ws(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function fu(t, e, n, i, s, u) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: s,
      treeForkCount: u
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = i, f.tail = n, f.tailMode = s, f.treeForkCount = u);
  }
  function Jr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Fr(t, e, n) {
    var i = e.pendingProps, s = i.revealOrder, u = i.tail;
    i = i.children;
    var f = re.current;
    if (e.flags & 128)
      return Dl(e, f), null;
    var y = (f & 2) !== 0;
    if (y ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Dl(e, f), s === "backwards" && t !== null ? (Jr(t), Pt(t, e, i, n), Jr(t)) : Pt(t, e, i, n), i = rt ? pl : 0, !y && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && sy(t, n, e);
        else if (t.tag === 19)
          sy(t, n, e);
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
    switch (s) {
      case "backwards":
        n = uy(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null, Jr(e)), fu(
          e,
          !0,
          s,
          null,
          u,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, s = e.child, e.child = null; s !== null; ) {
          if (t = s.alternate, t !== null && Ws(t) === null) {
            e.child = s;
            break;
          }
          t = s.sibling, s.sibling = n, n = s, s = t;
        }
        fu(
          e,
          !0,
          n,
          null,
          u,
          i
        );
        break;
      case "together":
        fu(
          e,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        n = uy(e.child), n === null ? (s = e.child, e.child = null) : (s = n.sibling, n.sibling = null), fu(
          e,
          !1,
          s,
          n,
          u,
          i
        );
    }
    return e.child;
  }
  function oy(t, e, n) {
    var i = e.pendingProps;
    return In(e, e.type, i.value), Pt(t, e, i.children, n), e.child;
  }
  function jn(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), ri |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (Vi(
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
      for (t = e.child, n = Vn(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = Vn(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Pr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Xs(t)));
  }
  function uT(t, e, n) {
    switch (e.tag) {
      case 3:
        gs(e, e.stateNode.containerInfo), In(e, Qt, t.memoizedState.cache), Ni();
        break;
      case 27:
      case 5:
        Eo(e);
        break;
      case 4:
        gs(e, e.stateNode.containerInfo);
        break;
      case 10:
        In(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Tr(e), null;
        break;
      case 13:
        var i = e.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return ai(e), e.flags |= 128, null;
          i = Vi(
            t,
            e,
            n,
            !1
          );
          var s = e.child.childLanes;
          return i || (n & s) !== 0 ? ly(t, e, n) : (ai(e), t = jn(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        ai(e);
        break;
      case 19:
        if (e.flags & 128)
          return Fr(
            t,
            e,
            n
          );
        if (s = (t.flags & 128) !== 0, i = (n & e.childLanes) !== 0, i || (Vi(
          t,
          e,
          n,
          !1
        ), i = (n & e.childLanes) !== 0), s) {
          if (i)
            return Fr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (s = e.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Dl(e, re.current), i) break;
        return null;
      case 22:
        return e.lanes = 0, $m(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        In(e, Qt, t.memoizedState.cache);
    }
    return jn(t, e, n);
  }
  function ry(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Kt = !0;
      else {
        if (!Pr(t, n) && (e.flags & 128) === 0)
          return Kt = !1, uT(
            t,
            e,
            n
          );
        Kt = (t.flags & 131072) !== 0;
      }
    else
      Kt = !1, rt && (e.flags & 1048576) !== 0 && Yd(e, pl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var i = e.pendingProps;
          if (t = Hi(e.elementType), e.type = t, typeof t == "function")
            nr(t) ? (i = Gi(t, i), e.tag = 1, e = iy(
              null,
              e,
              t,
              i,
              n
            )) : (e.tag = 0, e = qr(
              null,
              e,
              t,
              i,
              n
            ));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === L) {
                e.tag = 11, e = km(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === ot) {
                e.tag = 14, e = Wm(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (s === Nt) {
                e.tag = 10, e.type = t, e = oy(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = bt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return qr(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return i = e.type, s = Gi(
          i,
          e.pendingProps
        ), iy(
          t,
          e,
          i,
          s,
          n
        );
      case 3:
        t: {
          if (gs(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          i = e.pendingProps;
          var u = e.memoizedState;
          s = u.element, yr(t, e), Ml(e, i, null, n);
          var f = e.memoizedState;
          if (i = f.cache, In(e, Qt, i), i !== u.cache && rr(
            e,
            [Qt],
            n,
            !0
          ), xl(), i = f.element, u.isDehydrated)
            if (u = {
              element: i,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = ay(
                t,
                e,
                i,
                n
              );
              break t;
            } else if (i !== s) {
              s = qe(
                Error(o(424)),
                e
              ), vl(s), e = ay(
                t,
                e,
                i,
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
              for (Bt = Je(t.firstChild), ee = e, rt = !0, kn = null, Ze = !0, n = $d(
                e,
                null,
                i,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Ni(), i === s) {
              e = jn(
                t,
                e,
                n
              );
              break t;
            }
            Pt(t, e, i, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Aa(t, e), t === null ? (n = wg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : rt || (e.stateNode = dg(
          e.type,
          e.pendingProps,
          Qn.current,
          e
        )) : e.memoizedState = wg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Eo(e), t === null && rt && (i = e.stateNode = Rg(
          e.type,
          e.pendingProps,
          Qn.current
        ), ee = e, Ze = !0, s = Bt, di(e.type) ? (Zc = s, Bt = Je(i.firstChild)) : Bt = s), Pt(
          t,
          e,
          e.pendingProps.children,
          n
        ), Aa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && rt && ((s = i = Bt) && (i = eb(
          i,
          e.type,
          e.pendingProps,
          Ze
        ), i !== null ? (e.stateNode = i, ee = e, Bt = Je(i.firstChild), Ze = !1, s = !0) : s = !1), s || Wn(e)), Eo(e), s = e.type, u = e.pendingProps, f = t !== null ? t.memoizedProps : null, i = u.children, Bc(s, u) ? i = null : f !== null && Bc(s, f) && (e.flags |= 32), e.memoizedState !== null && (s = Ar(
          t,
          e,
          kS,
          null,
          null,
          n
        ), Ga._currentValue = s), Aa(t, e), Pt(t, e, i, n), e.child;
      case 6:
        return t === null && rt && ((t = n = Bt) && (n = nb(
          n,
          e.pendingProps,
          Ze
        ), n !== null ? (e.stateNode = n, ee = e, Bt = null, t = !0) : t = !1), t || Wn(e)), null;
      case 13:
        return ly(t, e, n);
      case 4:
        return gs(
          e,
          e.stateNode.containerInfo
        ), i = e.pendingProps, t === null ? e.child = ji(
          e,
          null,
          i,
          n
        ) : Pt(t, e, i, n), e.child;
      case 11:
        return km(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return i = e.pendingProps, Aa(t, e), Pt(t, e, i, n), e.child;
      case 8:
        return Pt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Pt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return oy(t, e, n);
      case 9:
        return s = e.type._context, i = e.pendingProps.children, wi(e), s = ue(s), i = i(s), e.flags |= 1, Pt(t, e, i, n), e.child;
      case 14:
        return Wm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return Im(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Fr(t, e, n);
      case 31:
        return lT(t, e, n);
      case 22:
        return $m(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return wi(e), i = ue(Qt), t === null ? (s = hr(), s === null && (s = Vt, u = cr(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), e.memoizedState = { parent: i, cache: s }, mr(e), In(e, Qt, s)) : ((t.lanes & n) !== 0 && (yr(t, e), Ml(e, null, null, n), xl()), s = t.memoizedState, u = e.memoizedState, s.parent !== i ? (s = { parent: i, cache: i }, e.memoizedState = s, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s), In(e, Qt, i)) : (i = u.cache, In(e, Qt, i), i !== s.cache && rr(
          e,
          [Qt],
          n,
          !0
        ))), Pt(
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
        }), i = e.pendingProps, i.name != null && i.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : rt && Ys(e), t !== null && t.memoizedProps.name !== i.name ? e.flags |= 4194816 : Aa(t, e), Pt(t, e, i.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Yn(t) {
    t.flags |= 4;
  }
  function kr(t, e, n, i, s) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? Lg(e, i) : Lg(e, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (s & 335544128) === s)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Qy()) t.flags |= 8192;
        else
          throw Li = Js, dr;
    } else t.flags &= -16777217;
  }
  function cy(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !jg(e))
      if (Qy()) t.flags |= 8192;
      else
        throw Li = Js, dr;
  }
  function hu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Lh() : 536870912, t.lanes |= e, Oa |= e);
  }
  function Nl(t, e) {
    if (!rt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = t.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? t.tail = null : n.sibling = null;
      }
  }
  function Ht(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, i = 0;
    if (e)
      for (var s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags & 1206910976, i |= s.flags & 1206910976, s.return = t, s = s.sibling;
    else
      for (s = t.child; s !== null; )
        n |= s.lanes | s.childLanes, i |= s.subtreeFlags, i |= s.flags, s.return = t, s = s.sibling;
    return t.subtreeFlags |= i, t.childLanes = n, e;
  }
  function oT(t, e, n) {
    var i = e.pendingProps;
    switch (lr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ht(e), null;
      case 1:
        return Ht(e), null;
      case 3:
        return n = e.stateNode, i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Bn(Qt), ta(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (ga(e) ? Yn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ur())), Ht(e), null;
      case 26:
        var s = e.type, u = e.memoizedState;
        return t === null ? (Yn(e), u !== null ? (Ht(e), cy(e, u)) : (Ht(e), kr(
          e,
          s,
          null,
          i,
          n
        ))) : u ? u !== t.memoizedState ? (Yn(e), Ht(e), cy(e, u)) : (Ht(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== i && Yn(e), Ht(e), kr(
          e,
          s,
          t,
          i,
          n
        )), null;
      case 27:
        if (ps(e), n = Qn.current, s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Yn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Ht(e), e.subtreeFlags &= -33554433, null;
          }
          t = fn.current, ga(e) ? qd(e) : (t = Rg(s, i, n), e.stateNode = t, Yn(e));
        }
        return Ht(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ps(e), s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Yn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Ht(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = fn.current, ga(e))
            qd(e);
          else {
            var f = ql(
              Qn.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    u = f.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof i.is == "string" ? f.createElement("select", {
                      is: i.is
                    }) : f.createElement("select"), i.multiple ? u.multiple = !0 : i.size && (u.size = i.size);
                    break;
                  default:
                    u = typeof i.is == "string" ? f.createElement(s, { is: i.is }) : f.createElement(s);
                }
            }
            u[se] = e, u[be] = i;
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                u.appendChild(f.stateNode);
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
            e.stateNode = u;
            t: switch (fe(u, s, i), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break t;
              case "img":
                i = !0;
                break t;
              default:
                i = !1;
            }
            i && Yn(e);
          }
        }
        return Ht(e), e.subtreeFlags &= -33554433, kr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== i && Yn(e);
        else {
          if (typeof i != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Qn.current, ga(e)) {
            if (t = e.stateNode, n = e.memoizedProps, i = null, s = ee, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  i = s.memoizedProps;
              }
            t[se] = e, t = !!(t.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || rg(t.nodeValue, n)), t || Wn(e, !0);
          } else
            t = ql(t).createTextNode(
              i
            ), t[se] = e, e.stateNode = t;
        }
        return Ht(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (i = ga(e), n !== null) {
            if (t === null) {
              if (!i) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[se] = e;
            } else
              Ni(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ht(e), t = !1;
          } else
            n = ur(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (we(e), e) : (we(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ht(e), null;
      case 13:
        if (i = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (s = ga(e), i !== null && i.dehydrated !== null) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (s = e.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[se] = e;
            } else
              Ni(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ht(e), s = !1;
          } else
            s = ur(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return e.flags & 256 ? (we(e), e) : (we(e), null);
        }
        return we(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = i !== null, t = t !== null && t.memoizedState !== null, n && (i = e.child, s = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (s = i.alternate.memoizedState.cachePool.pool), u = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (u = i.memoizedState.cachePool.pool), u !== s && (i.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), hu(e, e.updateQueue), Ht(e), null);
      case 4:
        return ta(), t === null && Nc(e.stateNode.containerInfo), e.flags |= 67108864, Ht(e), null;
      case 10:
        return Bn(e.type), Ht(e), null;
      case 19:
        if (br(e), i = e.memoizedState, i === null) return Ht(e), null;
        if (s = (e.flags & 128) !== 0, u = i.rendering, u === null)
          if (s) Nl(i, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Ws(t), u !== null) {
                  for (e.flags |= 128, Nl(i, !1), t = u.updateQueue, e.updateQueue = t, hu(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Hd(n, t), n = n.sibling;
                  return Dl(
                    e,
                    re.current & 1 | 2
                  ), rt && wn(e, i.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            i.tail !== null && ze() > xu && (e.flags |= 128, s = !0, Nl(i, !1), e.lanes = 4194304);
          }
        else {
          if (!s)
            if (t = Ws(u), t !== null) {
              if (e.flags |= 128, s = !0, t = t.updateQueue, e.updateQueue = t, hu(e, t), Nl(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !u.alternate && !rt)
                return Ht(e), null;
            } else
              2 * ze() - i.renderingStartTime > xu && n !== 536870912 && (e.flags |= 128, s = !0, Nl(i, !1), e.lanes = 4194304);
          i.isBackwards ? (u.sibling = e.child, e.child = u) : (t = i.last, t !== null ? t.sibling = u : e.child = u, i.last = u);
        }
        if (i.tail !== null) {
          t = i.tail;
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
          return i.rendering = t, i.tail = t.sibling, i.renderingStartTime = ze(), t.sibling = null, u = re.current, u = s ? u & 1 | 2 : u & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || rt ? Dl(e, u) : (n = u, Ut(oe, e), Ut(re, n), me === null && (me = e)), rt && wn(e, i.treeForkCount), t;
        }
        return Ht(e), null;
      case 22:
      case 23:
        return we(e), Sr(), i = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== i && (e.flags |= 8192) : i && (e.flags |= 8192), i ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Ht(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ht(e), n = e.updateQueue, n !== null && hu(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), i = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), i !== n && (e.flags |= 2048), t !== null && le(Bi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Bn(Qt), Ht(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Ht(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function rT(t, e) {
    switch (lr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Bn(Qt), ta(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ps(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (we(e), e.alternate === null)
            throw Error(o(340));
          Ni();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (we(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Ni();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return br(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return ta(), null;
      case 10:
        return Bn(e.type), null;
      case 22:
      case 23:
        return we(e), Sr(), t !== null && le(Bi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Bn(Qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fy(t, e) {
    switch (lr(e), e.tag) {
      case 3:
        Bn(Qt), ta();
        break;
      case 26:
      case 27:
      case 5:
        ps(e);
        break;
      case 4:
        ta();
        break;
      case 31:
        e.memoizedState !== null && we(e);
        break;
      case 13:
        we(e);
        break;
      case 19:
        br(e);
        break;
      case 10:
        Bn(e.type);
        break;
      case 22:
      case 23:
        we(e), Sr(), t !== null && le(Bi);
        break;
      case 24:
        Bn(Qt);
    }
  }
  function _l(t, e) {
    try {
      var n = e.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var s = i.next;
        n = s;
        do {
          if ((n.tag & t) === t) {
            i = void 0;
            var u = n.create, f = n.inst;
            i = u(), f.destroy = i;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (y) {
      Ct(e, e.return, y);
    }
  }
  function si(t, e, n) {
    try {
      var i = e.updateQueue, s = i !== null ? i.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        i = u;
        do {
          if ((i.tag & t) === t) {
            var f = i.inst, y = f.destroy;
            if (y !== void 0) {
              f.destroy = void 0, s = e;
              var b = n, D = y;
              try {
                D();
              } catch (R) {
                Ct(
                  s,
                  b,
                  R
                );
              }
            }
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (R) {
      Ct(e, e.return, R);
    }
  }
  function hy(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        em(e, n);
      } catch (i) {
        Ct(t, t.return, i);
      }
    }
  }
  function dy(t, e, n) {
    n.props = Gi(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Ct(t, e, i);
    }
  }
  function yn(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var i = t.stateNode;
            break;
          case 30:
            var s = t.stateNode, u = Nn(t.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = Tg(u)), i = s.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new je(t);
              g(
                t.child,
                !1,
                $T,
                f,
                void 0,
                void 0
              ), t.stateNode = f;
            }
            i = t.stateNode;
            break;
          default:
            i = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(i) : n.current = i;
      }
    } catch (y) {
      Ct(t, e, y);
    }
  }
  function ce(t, e) {
    var n = t.ref, i = t.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (s) {
          Ct(t, e, s);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Ct(t, e, s);
        }
      else n.current = null;
  }
  function du(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        Dg(
          t.stateNode,
          e[n]
        );
  }
  function my(t) {
    for (var e = t.return; e !== null && (Ir(e) && Dg(t.stateNode, e.stateNode), !Wr(e)); )
      e = e.return;
  }
  function Vl(t) {
    for (var e = t.return; e !== null && (Ir(e) && tb(t.stateNode, e.stateNode), !Wr(e)); )
      e = e.return;
  }
  function Wr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ir(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function $r(t) {
    var e = t.type, n = t.memoizedProps, i = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break t;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (s) {
      Ct(t, t.return, s);
    }
  }
  function tc(t, e, n) {
    try {
      var i = t.stateNode;
      UT(i, t.type, n, e), i[be] = e;
    } catch (s) {
      Ct(t, t.return, s);
    }
  }
  function yy(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && di(t.type) || t.tag === 4;
  }
  function ec(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || yy(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && di(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function nc(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(s, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(s), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = hn)), du(t, i), Et = !0;
    else if (s !== 4 && (s === 27 && (du(t, i), i = null, di(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (nc(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        nc(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function mu(t, e, n, i) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? n.insertBefore(s, e) : n.appendChild(s), du(t, i), Et = !0;
    else if (s !== 4 && (s === 27 && (du(t, i), i = null, di(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (mu(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        mu(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function gy(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var i = t.type, s = e.attributes; s.length; )
        e.removeAttributeNode(s[0]);
      fe(e, i, n), e[se] = t, e[be] = n;
    } catch (u) {
      Ct(t, t.return, u);
    }
  }
  var yu = !1, Ue = null;
  function py(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yu = !0);
  }
  var gn = null;
  function vy() {
    var t = gn;
    return gn = null, t;
  }
  var Ae = 0;
  function xa(t, e, n, i, s) {
    return Ae = 0, Sy(
      t.child,
      e,
      n,
      i,
      s
    );
  }
  function Sy(t, e, n, i, s) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (i !== null) {
          var y = jc(f);
          i.push(y), y.view && (u = !0);
        } else
          u || jc(f).view && (u = !0);
        yu = !0, vg(
          f,
          Ae === 0 ? e : e + "_" + Ae,
          n
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s || Sy(
        t.child,
        e,
        n,
        i,
        s
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function pn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Sg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || pn(
        t.child,
        e
      )), t = t.sibling;
  }
  function gu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (gu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var n = e.name;
          e = _n(e.default, e.share), e !== "none" && (xa(
            t,
            n,
            e,
            null,
            !1
          ) || pn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function ic(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, i = t.memoizedProps, s = Nn(i, n), u = _n(
        i.default,
        n.paired ? i.share : i.enter
      );
      u !== "none" ? xa(t, s, u, null, !1) ? (gu(t), n.paired || e || _a(t, i.onEnter)) : pn(t.child, !1) : gu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ic(t, e), t = t.sibling;
    else gu(t);
  }
  function ac(t) {
    if (Ue !== null && Ue.size !== 0) {
      var e = Ue;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var s = e.get(i);
                if (s !== void 0) {
                  var u = _n(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (xa(
                    t,
                    i,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, s.paired = u, u.paired = s, _a(t, n.onShare)) : pn(t.child, !1)), e.delete(i), e.size === 0) break;
                }
              }
            }
            ac(t);
          }
          t = t.sibling;
        }
    }
  }
  function lc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = Nn(e, t.stateNode), i = Ue !== null ? Ue.get(n) : void 0, s = _n(
        e.default,
        i !== void 0 ? e.share : e.exit
      );
      s !== "none" && (xa(t, n, s, null, !1) ? i !== void 0 ? (s = t.stateNode, i.paired = s, s.paired = i, Ue.delete(n), _a(t, e.onShare)) : _a(t, e.onExit) : pn(t.child, !1)), Ue !== null && ac(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        lc(t), t = t.sibling;
    else
      Ue !== null && ac(t);
  }
  function Ty(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = Nn(e, t.stateNode);
        e = _n(e.default, e.update), t.flags &= -5, e !== "none" && xa(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ty(t);
      t = t.sibling;
    }
  }
  function sc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, pn(t.child, !1));
          }
          sc(t);
        }
        t = t.sibling;
      }
  }
  function pu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, pn(t.child, !1), sc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        pu(t), t = t.sibling;
    else sc(t);
  }
  function by(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? pn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && by(t), t = t.sibling;
  }
  function uc(t, e, n, i, s, u, f) {
    for (var y = !1; e !== null; ) {
      if (e.tag === 5) {
        var b = e.stateNode;
        if (u !== null && Ae < u.length) {
          var D = u[Ae], R = jc(b);
          (D.view || R.view) && (y = !0);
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
        (t.flags & 4) !== 0 && vg(
          b,
          Ae === 0 ? n : n + "_" + Ae,
          s
        ), y && (t.flags & 4) !== 0 || (gn === null && (gn = []), gn.push(
          b,
          Ae === 0 ? i : i + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : uc(
        t,
        e.child,
        n,
        i,
        s,
        u,
        f
      ) && (y = !0));
      e = e.sibling;
    }
    return y;
  }
  function Ey(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, i = t.stateNode, s = Nn(n, i), u = _n(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, i = t;
        var y = t.child;
        Ae = 0, s = uc(
          i,
          y,
          s,
          s,
          u,
          f,
          !1
        ), (t.flags & 4) !== 0 && s && _a(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ey(t);
      t = t.sibling;
    }
  }
  var ne = !1, Mt = !1, vn = !1, oc = !1, Ay = typeof WeakSet == "function" ? WeakSet : Set, ie = null, Sn = !1, wl = !1, vu = !1, rc = !1;
  function cT(t, e, n) {
    if (t = t.containerInfo, wc = qa, t = Cd(t), Po(t)) {
      if ("selectionStart" in t)
        var i = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          i = (i = t.ownerDocument) && i.defaultView || window;
          var s = i.getSelection && i.getSelection();
          if (s && s.rangeCount !== 0) {
            i = s.anchorNode;
            var u = s.anchorOffset, f = s.focusNode;
            s = s.focusOffset;
            try {
              i.nodeType, f.nodeType;
            } catch {
              i = null;
              break t;
            }
            var y = 0, b = -1, D = -1, R = 0, V = 0, x = t, O = null;
            e: for (; ; ) {
              for (var Y; x !== i || u !== 0 && x.nodeType !== 3 || (b = y + u), x !== f || s !== 0 && x.nodeType !== 3 || (D = y + s), x.nodeType === 3 && (y += x.nodeValue.length), (Y = x.firstChild) !== null; )
                O = x, x = Y;
              for (; ; ) {
                if (x === t) break e;
                if (O === i && ++R === u && (b = y), O === f && ++V === s && (D = y), (Y = x.nextSibling) !== null) break;
                x = O, O = x.parentNode;
              }
              x = Y;
            }
            i = b === -1 || D === -1 ? null : { start: b, end: D };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Uc = { focusedElem: t, selectionRange: i }, qa = !1, n = (n & 335544064) === n, ie = e, e = n ? 9270 : 1024; ie !== null; ) {
      if (t = ie, n && (i = t.deletions, i !== null))
        for (u = 0; u < i.length; u++)
          n && lc(i[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && py(t), Su(n);
      else {
        if (t.tag === 22) {
          if (i = t.alternate, t.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && lc(i), Su(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && py(t), Su(n);
            continue;
          }
        }
        i = t.child, (t.subtreeFlags & e) !== 0 && i !== null ? (i.return = t, ie = i) : (n && Ty(t), Su(n));
      }
    }
    Ue = null;
  }
  function Su(t) {
    for (; ie !== null; ) {
      var e = ie, n = t, i = e.alternate, s = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && i !== null) {
            n = void 0, s = i.memoizedProps, i = i.memoizedState;
            var u = e.stateNode;
            try {
              var f = Gi(
                e.type,
                s
              );
              n = u.getSnapshotBeforeUpdate(
                f,
                i
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (y) {
              Ct(e, e.return, y);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (i = e.stateNode.containerInfo, n = i.nodeType, n === 9)
              qc(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  qc(i);
                  break;
                default:
                  i.textContent = "";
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
          n && i !== null && (n = Nn(
            i.memoizedProps,
            i.stateNode
          ), s = e.memoizedProps, s = _n(s.default, s.update), s !== "none" && xa(
            i,
            n,
            s,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(o(163));
      }
      if (i = e.sibling, i !== null) {
        i.return = e.return, ie = i;
        break;
      }
      ie = e.return;
    }
  }
  function xy(t, e, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Tn(t, n), i & 4 && _l(5, n);
        break;
      case 1:
        if (Tn(t, n), i & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              Ct(n, n.return, f);
            }
          else {
            var s = Gi(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                s,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Ct(
                n,
                n.return,
                f
              );
            }
          }
        i & 64 && hy(n), i & 512 && yn(n, n.return);
        break;
      case 3:
        if (Tn(t, n), i & 64 && (t = n.updateQueue, t !== null)) {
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
            em(t, e);
          } catch (f) {
            Ct(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && i & 4 && gy(n);
      case 26:
      case 5:
        Tn(t, n), e === null && i & 4 && $r(n), i & 512 && yn(n, n.return);
        break;
      case 12:
        Tn(t, n);
        break;
      case 31:
        Tn(t, n), i & 4 && Oy(t, n);
        break;
      case 13:
        Tn(t, n), i & 4 && zy(t, n), i & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = ET.bind(
          null,
          n
        ), ib(t, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || ne, !i) {
          var u = e !== null && e.memoizedState !== null || Mt;
          e = ne, s = Mt, ne = i, (Mt = u) && !s ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), en(
            t,
            n,
            i
          )) : Tn(t, n), ne = e, Mt = s;
        }
        break;
      case 30:
        Tn(t, n), i & 512 && yn(n, n.return);
        break;
      case 7:
        i & 512 && yn(n, n.return);
      default:
        Tn(t, n);
    }
  }
  function cc(t, e) {
    for (t = t.child; t !== null; )
      My(t, e), t = t.sibling;
  }
  function My(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var s = t.stateNode, u = t.memoizedProps.style, f = u != null && u.hasOwnProperty("display") ? u.display : null;
            s.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (b) {
          Ct(t, t.return, b);
        }
        fc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Et = !0;
        } catch (b) {
          Ct(t, t.return, b);
        }
        break;
      case 18:
        try {
          var y = t.stateNode;
          e ? pg(y, !0) : pg(t.stateNode, !1);
        } catch (b) {
          Ct(t, t.return, b);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && cc(t, e);
        break;
      default:
        cc(t, e);
    }
  }
  function fc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, i = e;
          switch (n.tag) {
            case 4:
              My(n, i);
              break t;
            case 22:
              n.memoizedState === null && fc(n, i);
              break t;
            default:
              fc(n, i);
          }
        }
        t = t.sibling;
      }
  }
  function Dy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Dy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && xs(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Lt = null, xe = !1;
  function $e(t, e, n) {
    for (n = n.child; n !== null; )
      Cy(t, e, n), n = n.sibling;
  }
  function Cy(t, e, n) {
    if (Re && typeof Re.onCommitFiberUnmount == "function")
      try {
        Re.onCommitFiberUnmount(il, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Mt || ce(n, e), $e(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Mt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Mt || ce(n, e), Vl(n);
        var i = Lt, s = xe;
        di(n.type) && (Lt = n.stateNode, xe = !1), $e(
          t,
          e,
          n
        ), Ng(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Lt = i, xe = s;
        break;
      case 5:
        Mt || ce(n, e), Vl(n);
      case 6:
        if (n.tag === 6 && Vl(n), i = Lt, s = xe, Lt = null, $e(
          t,
          e,
          n
        ), Lt = i, xe = s, Lt !== null)
          if (xe)
            try {
              (Lt.nodeType === 9 ? Lt.body : Lt.nodeName === "HTML" ? Lt.ownerDocument.body : Lt).removeChild(n.stateNode), Et = !0;
            } catch (u) {
              Ct(
                n,
                e,
                u
              );
            }
          else
            try {
              Lt.removeChild(n.stateNode), Et = !0;
            } catch (u) {
              Ct(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        Lt !== null && (xe ? (t = Lt, gg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), Xa(t)) : gg(Lt, n.stateNode));
        break;
      case 4:
        i = Lt, s = xe, Lt = n.stateNode.containerInfo, xe = !0, $e(
          t,
          e,
          n
        ), Lt = i, xe = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        si(2, n, e), Mt || si(4, n, e), $e(
          t,
          e,
          n
        );
        break;
      case 1:
        Mt || (ce(n, e), i = n.stateNode, typeof i.componentWillUnmount == "function" && dy(
          n,
          e,
          i
        )), $e(
          t,
          e,
          n
        );
        break;
      case 21:
        $e(
          t,
          e,
          n
        );
        break;
      case 22:
        Mt = (i = Mt) || n.memoizedState !== null, $e(
          t,
          e,
          n
        ), Mt = i;
        break;
      case 30:
        ce(n, e), $e(
          t,
          e,
          n
        );
        break;
      case 7:
        Mt || ce(n, e), $e(
          t,
          e,
          n
        );
        break;
      default:
        $e(
          t,
          e,
          n
        );
    }
  }
  function Oy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Xa(t);
      } catch (n) {
        Ct(e, e.return, n);
      }
    }
  }
  function zy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Xa(t);
      } catch (n) {
        Ct(e, e.return, n);
      }
  }
  function fT(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Ay()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Ay()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Tu(t, e) {
    var n = fT(t);
    e.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var s = AT.bind(null, t, i);
        i.then(s, s);
      }
    });
  }
  function pe(t, e, n) {
    var i = e.deletions;
    if (i !== null)
      for (var s = 0; s < i.length; s++) {
        var u = i[s], f = t, y = e, b = y;
        t: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (di(b.type)) {
                Lt = b.stateNode, xe = !1;
                break t;
              }
              break;
            case 5:
              Lt = b.stateNode, xe = !1;
              break t;
            case 3:
            case 4:
              Lt = b.stateNode.containerInfo, xe = !0;
              break t;
          }
          b = b.return;
        }
        if (Lt === null) throw Error(o(160));
        Cy(f, y, u), Lt = null, xe = !1, f = u.alternate, f !== null && (f.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Ry(e, t, n), e = e.sibling;
  }
  var tn = null;
  function Ry(t, e, n) {
    var i = t.alternate, s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (i = t.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var u = 0; u < i.length; u++) {
            var f = i[u];
            f.ref.impl = f.nextImpl;
          }
        pe(e, t, n), ve(t), s & 4 && (si(3, t, t.return), _l(3, t), si(5, t, t.return));
        break;
      case 1:
        pe(e, t, n), ve(t), s & 512 && (Mt || i === null || ce(i, i.return)), s & 64 && ne && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = tn, pe(e, t, n), ve(t), s & 512 && (Mt || i === null || ce(i, i.return)), s & 4)
          if (s = i !== null ? i.memoizedState : null, n = t.memoizedState, i === null)
            if (n === null)
              if (t.stateNode === null)
                if (ne)
                  t.stateNode = dg(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, s = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        i = s.getElementsByTagName("title")[0], (!i || i[sl] || i[se] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = s.createElement(e), s.head.insertBefore(
                          i,
                          s.querySelector("head > title")
                        )), fe(i, e, n), i[se] = t, te(i), e = i;
                        break t;
                      case "link":
                        if (u = Hg(
                          "link",
                          "href",
                          s
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (i = u[f], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(f, 1);
                              break e;
                            }
                        }
                        i = s.createElement(e), fe(i, e, n), s.head.appendChild(i);
                        break;
                      case "meta":
                        if (u = Hg(
                          "meta",
                          "content",
                          s
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (i = u[f], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(f, 1);
                              break e;
                            }
                        }
                        i = s.createElement(e), fe(i, e, n), s.head.appendChild(i);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    i[se] = t, te(i), e = i;
                  }
                  t.stateNode = e;
                }
              else
                ne || Pc(u, t.type, t.stateNode);
            else
              t.stateNode = Bg(
                u,
                n,
                t.memoizedProps
              );
          else
            s !== n ? (s === null ? (e = i.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : s.count--, n === null ? ne || Pc(u, t.type, t.stateNode) : Bg(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && tc(
              t,
              t.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        pe(e, t, n), ve(t), s & 512 && (Mt || i === null || ce(i, i.return)), i !== null && s & 4 && tc(
          t,
          t.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (u = vn, vn = !1, pe(e, t, n), vn = u, ve(t), s & 512 && (Mt || i === null || ce(i, i.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            sa(e, ""), Et = !0;
          } catch (R) {
            Ct(t, t.return, R);
          }
        }
        s & 4 && t.stateNode != null && (e = t.memoizedProps, tc(
          t,
          e,
          i !== null ? i.memoizedProps : e
        )), s & 1024 && (oc = !0);
        break;
      case 6:
        if (pe(e, t, n), ve(t), s & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, Et = !0;
          } catch (R) {
            Ct(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Et = !1, Uu = null, u = tn, tn = Xl(e.containerInfo), pe(e, t, n), tn = u, ve(t), s & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Xa(e.containerInfo);
          } catch (R) {
            Ct(t, t.return, R);
          }
        oc && (oc = !1, Ny(t)), Et = !1;
        break;
      case 4:
        s = vn, vn = ne, i = Wh(), u = tn, tn = Xl(
          t.stateNode.containerInfo
        ), pe(e, t, n), ve(t), tn = u, Et && wl && (vu = !0), Et = i, vn = s;
        break;
      case 12:
        pe(e, t, n), ve(t);
        break;
      case 31:
        pe(e, t, n), ve(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 13:
        pe(e, t, n), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (i !== null && i.memoizedState !== null) && (Au = ze()), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, f = i !== null && i.memoizedState !== null;
        var y = ne, b = Mt, D = vn;
        ne = y || u, vn = D || u, Mt = b || f, pe(e, t, n), Mt = b, vn = D, ne = y, ve(t), s & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || i === null || f || ne || Mt || (e = f || Mt, n = ne, i = Mt, ne = u || ne, Mt = e, ui(t, 2), ne = n, Mt = i), !u && vn || cc(t, u)), s & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, Tu(t, n))));
        break;
      case 19:
        pe(e, t, n), ve(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 30:
        s & 512 && (Mt || i === null || ce(i, i.return)), s = Wh(), u = wl, f = (n & 335544064) === n, y = t.memoizedProps, wl = f && _n(
          y.default,
          y.update
        ) !== "none", pe(e, t, n), ve(t), f && i !== null && Et && (t.flags |= 4), wl = u, Et = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Mt || i === null || ce(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = t);
      default:
        pe(e, t, n), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, i = t.return; i !== null; ) {
          if (yy(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var s = t.return; s !== null; ) {
          if (Ir(s)) {
            var u = s.stateNode;
            i === null ? i = [u] : i.push(u);
          }
          if (Wr(s)) break;
          s = s.return;
        }
        var f = i;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var y = n.stateNode, b = ec(t);
            mu(
              t,
              b,
              y,
              f
            );
            break;
          case 5:
            var D = n.stateNode;
            n.flags & 32 && (sa(D, ""), n.flags &= -33);
            var R = ec(t);
            mu(
              t,
              R,
              D,
              f
            );
            break;
          case 3:
          case 4:
            var V = n.stateNode.containerInfo, x = ec(t);
            nc(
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
        Ct(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ny(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Ny(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, qa = !0, e.reset(), qa = !1), t = t.sibling;
      }
  }
  function Ma(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        _y(e, t), e = e.sibling;
    else Ey(e);
  }
  function _y(t, e) {
    var n = t.alternate;
    if (n === null) ic(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (rc = Sn = !1, vy(), Ma(e, t), !Sn && !vu) {
            if (t = gn, t !== null)
              for (var i = 0; i < t.length; i += 3) {
                n = t[i];
                var s = t[i + 1];
                Sg(n, t[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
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
            )), rc = !0;
          }
          gn = null;
          break;
        case 5:
          Ma(e, t);
          break;
        case 4:
          i = Sn, Sn = !1, Ma(e, t), Sn && (vu = !0), Sn = i;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? ic(t, !1) : Ma(e, t));
          break;
        case 30:
          i = Sn, s = vy(), Sn = !1, Ma(e, t), Sn && (t.flags |= 4);
          var u = t.memoizedProps, f = t.stateNode;
          e = Nn(u, f), f = Nn(n.memoizedProps, f);
          var y = _n(u.default, u.update);
          y === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, Ae = 0, e = uc(
            t,
            n,
            e,
            f,
            y,
            u,
            !0
          ), Ae !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (_a(
            t,
            t.memoizedProps.onUpdate
          ), gn = s) : s !== null && (s.push.apply(s, gn), gn = s), Sn = (t.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Ma(e, t);
      }
  }
  function Tn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        xy(t, e.alternate, e), e = e.sibling;
  }
  function ui(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, i = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          si(4, n, n.return), ui(
            n,
            i
          );
          break;
        case 1:
          ce(n, n.return);
          var s = n.stateNode;
          typeof s.componentWillUnmount == "function" && dy(
            n,
            n.return,
            s
          ), ui(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && Ng(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          ce(n, n.return), n.tag !== 5 && n.tag !== 27 || Vl(n), ui(
            n,
            i
          );
          break;
        case 6:
          Vl(n);
          break;
        case 26:
          ce(n, n.return), s = n.stateNode, n.memoizedState !== null || s === null || Mt || s.parentNode.removeChild(s), ui(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && ui(
            n,
            i
          );
          break;
        case 30:
          ce(n, n.return), ui(
            n,
            i
          );
          break;
        case 7:
          ce(n, n.return);
        default:
          ui(
            n,
            i
          );
      }
      t = t.sibling;
    }
  }
  function en(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var i = e.alternate, s = t, u = e, f = u.flags, y = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          en(
            s,
            u,
            n
          ), _l(4, u);
          break;
        case 1:
          if (en(
            s,
            u,
            n
          ), i = u, s = i.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (R) {
              Ct(i, i.return, R);
            }
          if (i = u, s = i.updateQueue, s !== null) {
            var b = i.stateNode;
            try {
              var D = s.shared.hiddenCallbacks;
              if (D !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < D.length; s++)
                  tm(D[s], b);
            } catch (R) {
              Ct(i, i.return, R);
            }
          }
          y && f & 64 && hy(u), yn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && gy(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || my(u), en(
            s,
            u,
            n
          ), y && i === null && f & 4 && $r(u), yn(u, u.return);
          break;
        case 6:
          my(u);
          break;
        case 26:
          b = u.stateNode, u.memoizedState !== null || b === null || ne || Pc(
            Xl(b.ownerDocument),
            u.type,
            b
          ), en(
            s,
            u,
            n
          ), y && i === null && f & 4 && $r(u), yn(u, u.return);
          break;
        case 12:
          en(
            s,
            u,
            n
          );
          break;
        case 31:
          en(
            s,
            u,
            n
          ), y && f & 4 && Oy(s, u);
          break;
        case 13:
          en(
            s,
            u,
            n
          ), y && f & 4 && zy(s, u);
          break;
        case 22:
          u.memoizedState === null && en(
            s,
            u,
            n
          ), yn(u, u.return);
          break;
        case 30:
          en(
            s,
            u,
            n
          ), yn(u, u.return);
          break;
        case 7:
          yn(u, u.return);
        default:
          en(
            s,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function hc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Sl(n));
  }
  function dc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Sl(t));
  }
  function Ke(t, e, n, i) {
    var s = (n & 335544064) === n;
    if (e.subtreeFlags & (s ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Vy(
          t,
          e,
          n,
          i
        ), e = e.sibling;
    else s && by(e);
  }
  function Vy(t, e, n, i) {
    var s = (n & 335544064) === n;
    s && e.alternate === null && e.return !== null && e.return.alternate !== null && pu(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ke(
          t,
          e,
          n,
          i
        ), u & 2048 && _l(9, e);
        break;
      case 1:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 3:
        Ke(
          t,
          e,
          n,
          i
        ), s && rc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Sl(u)));
        break;
      case 12:
        if (u & 2048) {
          Ke(
            t,
            e,
            n,
            i
          ), u = e.stateNode;
          try {
            var f = e.memoizedProps, y = f.id, b = f.onPostCommit;
            typeof b == "function" && b(
              y,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Ct(e, e.return, D);
          }
        } else
          Ke(
            t,
            e,
            n,
            i
          );
        break;
      case 31:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 13:
        Ke(
          t,
          e,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, y = e.alternate, e.memoizedState !== null ? (s && y !== null && y.memoizedState === null && pu(y), f._visibility & 2 ? Ke(
          t,
          e,
          n,
          i
        ) : Ul(
          t,
          e
        )) : (s && y !== null && y.memoizedState !== null && pu(e), f._visibility & 2 ? Ke(
          t,
          e,
          n,
          i
        ) : (f._visibility |= 2, Da(
          t,
          e,
          n,
          i,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && hc(y, e);
        break;
      case 24:
        Ke(
          t,
          e,
          n,
          i
        ), u & 2048 && dc(e.alternate, e);
        break;
      case 30:
        s && (u = e.alternate, u !== null && (pn(u.child, !0), pn(e.child, !0))), Ke(
          t,
          e,
          n,
          i
        );
        break;
      default:
        Ke(
          t,
          e,
          n,
          i
        );
    }
  }
  function Da(t, e, n, i, s) {
    for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, f = e, y = n, b = i, D = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Da(
            u,
            f,
            y,
            b,
            s
          ), _l(8, f);
          break;
        case 23:
          break;
        case 22:
          var R = f.stateNode;
          f.memoizedState !== null ? R._visibility & 2 ? Da(
            u,
            f,
            y,
            b,
            s
          ) : Ul(
            u,
            f
          ) : (R._visibility |= 2, Da(
            u,
            f,
            y,
            b,
            s
          )), s && D & 2048 && hc(
            f.alternate,
            f
          );
          break;
        case 24:
          Da(
            u,
            f,
            y,
            b,
            s
          ), s && D & 2048 && dc(f.alternate, f);
          break;
        default:
          Da(
            u,
            f,
            y,
            b,
            s
          );
      }
      e = e.sibling;
    }
  }
  function Ul(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, i = e, s = i.flags;
        switch (i.tag) {
          case 22:
            Ul(n, i), s & 2048 && hc(
              i.alternate,
              i
            );
            break;
          case 24:
            Ul(n, i), s & 2048 && dc(i.alternate, i);
            break;
          default:
            Ul(n, i);
        }
        e = e.sibling;
      }
  }
  var qi = 8192;
  function Xi(t, e, n) {
    if (t.subtreeFlags & qi)
      for (t = t.child; t !== null; )
        wy(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function wy(t, e, n) {
    switch (t.tag) {
      case 26:
        Xi(
          t,
          e,
          n
        ), t.flags & qi && (t.memoizedState !== null ? pb(
          n,
          tn,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Gg(n, t)));
        break;
      case 5:
        Xi(
          t,
          e,
          n
        ), t.flags & qi && (t = t.stateNode, (e & 335544128) === e && Gg(n, t));
        break;
      case 3:
      case 4:
        var i = tn;
        tn = Xl(t.stateNode.containerInfo), Xi(
          t,
          e,
          n
        ), tn = i;
        break;
      case 22:
        t.memoizedState === null && (i = t.alternate, i !== null && i.memoizedState !== null ? (i = qi, qi = 16777216, Xi(
          t,
          e,
          n
        ), qi = i) : Xi(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & qi) !== 0 && (i = t.memoizedProps.name, i != null && i !== "auto")) {
          var s = t.stateNode;
          s.paired = null, Ue === null && (Ue = /* @__PURE__ */ new Map()), Ue.set(i, s);
        }
        Xi(
          t,
          e,
          n
        );
        break;
      default:
        Xi(
          t,
          e,
          n
        );
    }
  }
  function Uy(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Bl(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ie = i, Hy(
            i,
            t
          );
        }
      Uy(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        By(t), t = t.sibling;
  }
  function By(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Bl(t), t.flags & 2048 && si(9, t, t.return);
        break;
      case 3:
        Bl(t);
        break;
      case 12:
        Bl(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, bu(t)) : Bl(t);
        break;
      default:
        Bl(t);
    }
  }
  function bu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ie = i, Hy(
            i,
            t
          );
        }
      Uy(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          si(8, e, e.return), bu(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, bu(e));
          break;
        default:
          bu(e);
      }
      t = t.sibling;
    }
  }
  function Hy(t, e) {
    for (; ie !== null; ) {
      var n = ie;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          si(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          Sl(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, ie = i;
      else
        t: for (n = t; ie !== null; ) {
          i = ie;
          var s = i.sibling, u = i.return;
          if (Dy(i), i === n) {
            ie = null;
            break t;
          }
          if (s !== null) {
            s.return = u, ie = s;
            break t;
          }
          ie = u;
        }
    }
  }
  var hT = {
    getCacheForType: function(t) {
      var e = ue(Qt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return ue(Qt).controller.signal;
    }
  }, dT = typeof WeakMap == "function" ? WeakMap : Map, xt = 0, Vt = null, dt = null, yt = 0, Dt = 0, Be = null, oi = !1, Ca = !1, mc = !1, Gn = 0, qt = 0, ri = 0, Qi = 0, Eu = 0, He = 0, Oa = 0, Hl = null, Me = null, yc = !1, Au = 0, Ly = 0, xu = 1 / 0, Mu = null, ci = null, jt = 0, nn = null, Zi = null, bn = 0, gc = 0, pc = null, jy = null, za = null, Ra = null, Na = null, Ll = 0, Du = null;
  function Le() {
    return (xt & 2) !== 0 && yt !== 0 ? yt & -yt : P.T !== null ? Cc() : qh();
  }
  function Yy() {
    if (He === 0)
      if ((yt & 536870912) === 0 || rt) {
        var t = Ts;
        Ts <<= 1, (Ts & 3932160) === 0 && (Ts = 262144), He = t;
      } else He = 536870912;
    return t = oe.current, t !== null && (t.flags |= 32), He;
  }
  function _a(t, e) {
    if (e != null) {
      var n = t.stateNode, i = n.ref;
      i === null && (i = n.ref = Tg(
        Nn(t.memoizedProps, n)
      )), Ra === null && (Ra = []), Ra.push(e.bind(null, i));
    }
  }
  function De(t, e, n) {
    (t === Vt && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (Va(t, 0), fi(
      t,
      yt,
      He,
      !1
    )), ll(t, n), ((xt & 2) === 0 || t !== Vt) && (t === Vt && ((xt & 2) === 0 && (Qi |= n), qt === 4 && fi(
      t,
      yt,
      He,
      !1
    )), En(t));
  }
  function Gy(t, e, n) {
    if ((xt & 6) !== 0) throw Error(o(327));
    var i = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || al(t, e), s = i ? gT(t, e) : Sc(t, e, !0), u = i;
    do {
      if (s === 0) {
        Ca && !i && fi(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !mT(n)) {
          s = Sc(t, e, !1), u = !1;
          continue;
        }
        if (s === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var y = t;
              s = Hl;
              var b = y.current.memoizedState.isDehydrated;
              if (b && (Va(y, f).flags |= 256), f = Sc(
                y,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (mc && !b) {
                  y.errorRecoveryDisabledLanes |= u, Qi |= u, s = 4;
                  break t;
                }
                u = Me, Me = s, u !== null && (Me === null ? Me = u : Me.push.apply(
                  Me,
                  u
                ));
              }
              s = f;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Va(t, 0), fi(t, e, 0, !0);
          break;
        }
        t: {
          switch (i = t, u = s, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              fi(
                i,
                e,
                He,
                !oi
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
          if ((e & 62914560) === e && (s = Au + 300 - ze(), 10 < s)) {
            if (fi(
              i,
              e,
              He,
              !oi
            ), Es(i, 0, !0) !== 0) break t;
            bn = e, i.timeoutHandle = Lc(
              qy.bind(
                null,
                i,
                n,
                Me,
                Mu,
                yc,
                e,
                He,
                Qi,
                Oa,
                oi,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break t;
          }
          qy(
            i,
            n,
            Me,
            Mu,
            yc,
            e,
            He,
            Qi,
            Oa,
            oi,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    En(t);
  }
  function qy(t, e, n, i, s, u, f, y, b, D, R, V, x, O) {
    t.timeoutHandle = -1;
    var Y = e.subtreeFlags, J = (u & 335544064) === u;
    if (V = null, (J || Y & 8192 || (Y & 16785408) === 16785408) && (V = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: hn
    }, Ue = null, wy(
      e,
      u,
      V
    ), J && (Y = V, J = t.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (Y.count++, Y.waitingForViewTransition = !0, Y = Kl.bind(Y), J.finished.then(Y, Y))), Y = (u & 62914560) === u ? Au - ze() : (u & 4194048) === u ? Ly - ze() : 0, Y = vb(
      V,
      Y
    ), Y !== null)) {
      bn = u, t.cancelPendingCommit = Y(
        ky.bind(
          null,
          t,
          e,
          u,
          n,
          i,
          s,
          f,
          y,
          b,
          D,
          R,
          V,
          null,
          x,
          O
        )
      ), fi(t, u, f, !D);
      return;
    }
    ky(
      t,
      e,
      u,
      n,
      i,
      s,
      f,
      y,
      b,
      D,
      R,
      V
    );
  }
  function mT(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var s = n[i], u = s.getSnapshot;
          s = s.value;
          try {
            if (!Ve(u(), s)) return !1;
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
  function fi(t, e, n, i) {
    e = Hh(t, e), e &= ~Eu, e &= ~Qi, t.suspendedLanes |= e, t.pingedLanes &= ~e, i && (t.warmLanes |= e), i = t.expirationTimes;
    for (var s = e; 0 < s; ) {
      var u = 31 - Ne(s), f = 1 << u;
      i[u] = -1, s &= ~f;
    }
    n !== 0 && jh(t, n, e);
  }
  function Cu() {
    return (xt & 6) === 0 ? (jl(0), !1) : !0;
  }
  function vc() {
    if (dt !== null) {
      if (Dt === 0)
        var t = dt.return;
      else
        t = dt, Un = _i = null, Dr(t), Sa = null, El = 0, t = dt;
      for (; t !== null; )
        fy(t.alternate, t), t = t.return;
      dt = null;
    }
  }
  function Va(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, LT(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), bn = 0, vc(), Vt = t, dt = n = Vn(t.current, null), yt = e, Dt = 0, Be = null, oi = !1, Ca = al(t, e), mc = !1, Oa = He = Eu = Qi = ri = qt = 0, Me = Hl = null, yc = !1, Gn = Hh(t, e), Us(), n;
  }
  function Xy(t, e) {
    st = null, P.H = su, e === va || e === Ks ? (e = kd(), Dt = 3) : e === dr ? (e = kd(), Dt = 4) : Dt = e === Gr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Be = e, dt === null && (qt = 1, uu(
      t,
      qe(e, t.current)
    ));
  }
  function Qy() {
    var t = oe.current;
    return t === null ? !0 : (yt & 4194048) === yt ? me === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === me : !1;
  }
  function Zy() {
    var t = P.H;
    return P.H = su, t === null ? su : t;
  }
  function Ky() {
    var t = P.A;
    return P.A = hT, t;
  }
  function Ou() {
    qt = 4, oi || (yt & 4194048) !== yt && oe.current !== null || (Ca = !0), (ri & 134217727) === 0 && (Qi & 134217727) === 0 || Vt === null || fi(
      Vt,
      yt,
      He,
      !1
    );
  }
  function Sc(t, e, n) {
    var i = xt;
    xt |= 2;
    var s = Zy(), u = Ky();
    (Vt !== t || yt !== e) && (Mu = null, Va(t, e)), e = !1;
    var f = qt;
    t: do
      try {
        if (Dt !== 0 && dt !== null) {
          var y = dt, b = Be;
          switch (Dt) {
            case 8:
              vc(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              oe.current === null && (e = !0);
              var D = Dt;
              if (Dt = 0, Be = null, wa(t, y, b, D), n && Ca) {
                f = 0;
                break t;
              }
              break;
            default:
              D = Dt, Dt = 0, Be = null, wa(t, y, b, D);
          }
        }
        yT(), f = qt;
        break;
      } catch (R) {
        Xy(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Un = _i = null, xt = i, P.H = s, P.A = u, dt === null && (Vt = null, yt = 0, Us()), f;
  }
  function yT() {
    for (; dt !== null; ) Jy(dt);
  }
  function gT(t, e) {
    var n = xt;
    xt |= 2;
    var i = Zy(), s = Ky();
    Vt !== t || yt !== e ? (Mu = null, xu = ze() + 500, Va(t, e)) : Ca = al(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && dt !== null) {
          e = dt;
          var u = Be;
          e: switch (Dt) {
            case 1:
              Dt = 0, Be = null, wa(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Fd(u)) {
                Dt = 0, Be = null, Fy(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || Vt !== t || (Dt = 7), En(t);
              }, u.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              Fd(u) ? (Dt = 0, Be = null, Fy(e)) : (Dt = 0, Be = null, wa(t, e, u, 7));
              break;
            case 5:
              var f = null;
              switch (dt.tag) {
                case 26:
                  f = dt.memoizedState;
                case 5:
                case 27:
                  var y = dt;
                  if (f ? jg(f) : y.stateNode.complete) {
                    Dt = 0, Be = null;
                    var b = y.sibling;
                    if (b !== null) dt = b;
                    else {
                      var D = y.return;
                      D !== null ? (dt = D, zu(D)) : dt = null;
                    }
                    break e;
                  }
              }
              Dt = 0, Be = null, wa(t, e, u, 5);
              break;
            case 6:
              Dt = 0, Be = null, wa(t, e, u, 6);
              break;
            case 8:
              vc(), qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        pT();
        break;
      } catch (R) {
        Xy(t, R);
      }
    while (!0);
    return Un = _i = null, P.H = i, P.A = s, xt = n, dt !== null ? 0 : (Vt = null, yt = 0, Us(), qt);
  }
  function pT() {
    for (; dt !== null && !w1(); )
      Jy(dt);
  }
  function Jy(t) {
    var e = ry(t.alternate, t, Gn);
    t.memoizedProps = t.pendingProps, e === null ? zu(t) : dt = e;
  }
  function Fy(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = ny(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = ny(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        Dr(e);
        var i = e;
        i === ee && (rt ? (Gs(i), i.tag === 5 && i.stateNode != null && (Bt = i.stateNode)) : (Gs(i), rt = !0));
      default:
        fy(n, e), e = dt = Hd(e, Gn), e = ry(n, e, Gn);
    }
    t.memoizedProps = t.pendingProps, e === null ? zu(t) : dt = e;
  }
  function wa(t, e, n, i) {
    Un = _i = null, Dr(e), Sa = null, El = 0;
    var s = e.return;
    try {
      if (aT(
        t,
        s,
        e,
        n,
        yt
      )) {
        qt = 1, uu(
          t,
          qe(n, t.current)
        ), dt = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw dt = s, u;
      qt = 1, uu(
        t,
        qe(n, t.current)
      ), dt = null;
      return;
    }
    e.flags & 32768 ? (rt || i === 1 ? t = !0 : Ca || (yt & 536870912) !== 0 ? t = !1 : (oi = t = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = oe.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Py(e, t)) : zu(e);
  }
  function zu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Py(
          e,
          oi
        );
        return;
      }
      t = e.return;
      var n = oT(
        e.alternate,
        e,
        Gn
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
  function Py(t, e) {
    do {
      var n = rT(t.alternate, t);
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
  function ky(t, e, n, i, s, u, f, y, b, D, R, V) {
    t.cancelPendingCommit = null;
    do
      Ru();
    while (jt !== 0);
    if ((xt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Vt && (dt = Vt = null, yt = 0), Zi = e, nn = t, bn = n, pc = s, jy = i, vT(
        t,
        e,
        n,
        f,
        y,
        b,
        V
      );
    }
  }
  function vT(t, e, n, i, s, u, f) {
    var y = e.lanes | e.childLanes;
    if (gc = y, y |= tr, Q1(
      t,
      n,
      y,
      i,
      s,
      u
    ), Ra = null, (n & 335544064) === n ? (Na = KS(t), i = 10262) : (Na = null, i = 10256), (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, xT(vs, function() {
      return Ac(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yu = !1, i = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || i) {
      i = P.T, P.T = null, s = at.p, at.p = 2, u = xt, xt |= 4;
      try {
        cT(t, e, n);
      } finally {
        xt = u, at.p = s, P.T = i;
      }
    }
    jt = 1, yu ? za = QT(
      f,
      t.containerInfo,
      Na,
      Tc,
      bc,
      TT,
      Ec,
      Ac,
      ST
    ) : (Tc(), bc(), Ec());
  }
  function ST(t) {
    if (jt !== 0) {
      var e = nn.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function TT() {
    jt === 3 && (jt = 0, _y(Zi, nn), jt = 4);
  }
  function Tc() {
    if (jt === 1) {
      jt = 0;
      var t = nn, e = Zi, n = bn, i = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || i) {
        i = P.T, P.T = null;
        var s = at.p;
        at.p = 2;
        var u = xt;
        xt |= 4;
        try {
          wl = vu = !1, Ry(e, t, n), n = Uc;
          var f = Cd(t.containerInfo), y = n.focusedElem, b = n.selectionRange;
          if (f !== y && y && y.ownerDocument && Dd(
            y.ownerDocument.documentElement,
            y
          )) {
            if (b !== null && Po(y)) {
              var D = b.start, R = b.end;
              if (R === void 0 && (R = D), "selectionStart" in y)
                y.selectionStart = D, y.selectionEnd = Math.min(
                  R,
                  y.value.length
                );
              else {
                var V = y.ownerDocument || document, x = V && V.defaultView || window;
                if (x.getSelection) {
                  var O = x.getSelection(), Y = y.textContent.length, J = Math.min(b.start, Y), ut = b.end === void 0 ? J : Math.min(b.end, Y);
                  !O.extend && J > ut && (f = ut, ut = J, J = f);
                  var M = Md(
                    y,
                    J
                  ), E = Md(
                    y,
                    ut
                  );
                  if (M && E && (O.rangeCount !== 1 || O.anchorNode !== M.node || O.anchorOffset !== M.offset || O.focusNode !== E.node || O.focusOffset !== E.offset)) {
                    var C = V.createRange();
                    C.setStart(M.node, M.offset), O.removeAllRanges(), J > ut ? (O.addRange(C), O.extend(E.node, E.offset)) : (C.setEnd(E.node, E.offset), O.addRange(C));
                  }
                }
              }
            }
            for (V = [], O = y; O = O.parentNode; )
              O.nodeType === 1 && V.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < V.length; y++) {
              var _ = V[y];
              _.element.scrollLeft = _.left, _.element.scrollTop = _.top;
            }
          }
          qa = !!wc, Uc = wc = null;
        } finally {
          xt = u, at.p = s, P.T = i;
        }
      }
      t.current = e, jt = 2;
    }
  }
  function bc() {
    if (jt === 2) {
      jt = 0;
      var t = nn, e = Zi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = P.T, P.T = null;
        var i = at.p;
        at.p = 2;
        var s = xt;
        xt |= 4;
        try {
          xy(t, e.alternate, e);
        } finally {
          xt = s, at.p = i, P.T = n;
        }
      }
      jt = 3;
    }
  }
  function Ec() {
    if (jt === 4 || jt === 3) {
      jt = 0;
      var t = za;
      za = null, U1();
      var e = nn, n = Zi, i = bn, s = jy, u = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? jt = 5 : (jt = 0, Zi = nn = null, Wy(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (ci = null), No(i), n = n.stateNode, Re && typeof Re.onCommitFiberRoot == "function")
        try {
          Re.onCommitFiberRoot(
            il,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        n = P.T, u = at.p, at.p = 2, P.T = null;
        try {
          for (var f = e.onRecoverableError, y = 0; y < s.length; y++) {
            var b = s[y];
            f(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          P.T = n, at.p = u;
        }
      }
      if (s = Ra, f = Na, Na = null, s !== null && (Ra = null, f === null && (f = []), t !== null))
        for (b = 0; b < s.length; b++)
          n = (0, s[b])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (bn & 3) !== 0 && Ru(), En(e), u = e.pendingLanes, (i & 261930) !== 0 && (u & 42) !== 0 ? e === Du ? Ll++ : (Ll = 0, Du = e) : (Ll = 0, Du = null), jl(0);
    }
  }
  function Wy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Sl(e)));
  }
  function Ru() {
    return za !== null && (za.skipTransition(), za = null), Tc(), bc(), Ec(), Ac();
  }
  function Ac() {
    if (jt !== 5) return !1;
    var t = nn, e = gc;
    gc = 0;
    var n = No(bn), i = P.T, s = at.p;
    try {
      at.p = 32 > n ? 32 : n, P.T = null, n = pc, pc = null;
      var u = nn, f = bn;
      if (jt = 0, Zi = nn = null, bn = 0, (xt & 6) !== 0) throw Error(o(331));
      var y = xt;
      if (xt |= 4, By(u.current), Vy(
        u,
        u.current,
        f,
        n
      ), xt = y, jl(0, !1), Re && typeof Re.onPostCommitFiberRoot == "function")
        try {
          Re.onPostCommitFiberRoot(il, u);
        } catch {
        }
      return !0;
    } finally {
      at.p = s, P.T = i, Wy(t, e);
    }
  }
  function Iy(t, e, n) {
    e = qe(n, e), e = Yr(t.stateNode, e, 2), t = ni(t, e, 2), t !== null && (ll(t, 2), En(t));
  }
  function Ct(t, e, n) {
    if (t.tag === 3)
      Iy(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Iy(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (ci === null || !ci.has(i))) {
            t = qe(n, t), n = Fm(2), i = ni(e, n, 2), i !== null && (Pm(
              n,
              i,
              e,
              t
            ), ll(i, 2), En(i));
            break;
          }
        }
        e = e.return;
      }
  }
  function xc(t, e, n) {
    var i = t.pingCache;
    if (i === null) {
      i = t.pingCache = new dT();
      var s = /* @__PURE__ */ new Set();
      i.set(e, s);
    } else
      s = i.get(e), s === void 0 && (s = /* @__PURE__ */ new Set(), i.set(e, s));
    s.has(n) || (mc = !0, s.add(n), t = bT.bind(null, t, e, n), e.then(t, t));
  }
  function bT(t, e, n) {
    var i = t.pingCache;
    i !== null && i.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, Vt === t && (yt & n) === n && ((qt === 4 || qt === 3 && (yt & 62914560) === yt && 300 > ze() - Au) && (xt & 2) === 0 ? Va(t, 0) : Eu |= n, Oa === yt && (Oa = 0)), En(t);
  }
  function $y(t, e) {
    e === 0 && (e = Lh()), t = zi(t, e), t !== null && (ll(t, e), En(t));
  }
  function ET(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), $y(t, n);
  }
  function AT(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var i = t.stateNode, s = t.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        i = t.stateNode;
        break;
      case 22:
        i = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    i !== null && i.delete(e), $y(t, n);
  }
  function xT(t, e) {
    return Co(t, e);
  }
  var Ua = null, Ba = null, Mc = !1, Nu = !1, Dc = !1, hi = 0;
  function En(t) {
    t !== Ba && t.next === null && (Ba === null ? Ua = Ba = t : Ba = Ba.next = t), Nu = !0, Mc || (Mc = !0, DT());
  }
  function jl(t, e) {
    if (!Dc && Nu) {
      Dc = !0;
      do
        for (var n = !1, i = Ua; i !== null; ) {
          if (t !== 0) {
            var s = i.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var f = i.suspendedLanes, y = i.pingedLanes;
              u = (1 << 31 - Ne(42 | t) + 1) - 1, u &= s & ~(f & ~y), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, ig(i, u));
          } else
            u = yt, u = Es(
              i,
              i === Vt ? u : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (u & 3) === 0 || al(i, u) || (n = !0, ig(i, u));
          i = i.next;
        }
      while (n);
      Dc = !1;
    }
  }
  function MT() {
    tg();
  }
  function tg() {
    Nu = Mc = !1;
    var t = 0;
    hi !== 0 && HT() && (t = hi);
    for (var e = ze(), n = null, i = Ua; i !== null; ) {
      var s = i.next, u = eg(i, e);
      u === 0 ? (i.next = null, n === null ? Ua = s : n.next = s, s === null && (Ba = n)) : (n = i, (t !== 0 || (u & 3) !== 0) && (Nu = !0)), i = s;
    }
    jt !== 0 && jt !== 5 || jl(t), hi !== 0 && (hi = 0);
  }
  function eg(t, e) {
    for (var n = t.suspendedLanes, i = t.pingedLanes, s = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - Ne(u), y = 1 << f, b = s[f];
      b === -1 ? ((y & n) === 0 || (y & i) !== 0) && (s[f] = X1(y, e)) : b <= e && (t.expiredLanes |= y), u &= ~y;
    }
    if (e = Vt, n = yt, n = Es(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i = t.callbackNode, n === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return i !== null && i !== null && Oo(i), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || al(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (i !== null && Oo(i), No(n)) {
        case 2:
        case 8:
          n = Uh;
          break;
        case 32:
          n = vs;
          break;
        case 268435456:
          n = Bh;
          break;
        default:
          n = vs;
      }
      return i = ng.bind(null, t), n = Co(n, i), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return i !== null && i !== null && Oo(i), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function ng(t, e) {
    if (jt !== 0 && jt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (Ru() && t.callbackNode !== n)
      return null;
    var i = yt;
    return i = Es(
      t,
      t === Vt ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i === 0 ? null : (Gy(t, i, e), eg(t, ze()), t.callbackNode != null && t.callbackNode === n ? ng.bind(null, t) : null);
  }
  function ig(t, e) {
    if (Ru()) return null;
    Gy(t, e, !0);
  }
  function DT() {
    jT(function() {
      (xt & 6) !== 0 ? Co(
        wh,
        MT
      ) : tg();
    });
  }
  function Cc() {
    if (hi === 0) {
      var t = Ui;
      t === 0 && (t = Ss, Ss <<= 1, (Ss & 261888) === 0 && (Ss = 256)), hi = t;
    }
    return hi;
  }
  function ag(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Cs(t);
  }
  function CT(t, e, n, i, s) {
    if (e === "submit" && n && n.stateNode === s) {
      var u = ag(
        (s[be] || null).action
      ), f = i.submitter;
      f && (e = (e = f[be] || null) ? ag(e.formAction) : f.getAttribute("formAction"), e !== null && (u = e, f = null));
      var y = new Ns(
        "action",
        "action",
        null,
        i,
        s
      );
      t.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (hi !== 0) {
                  var b = new FormData(s, f);
                  Ur(
                    n,
                    {
                      pending: !0,
                      data: b,
                      method: s.method,
                      action: u
                    },
                    null,
                    b
                  );
                }
              } else
                typeof u == "function" && (y.preventDefault(), b = new FormData(s, f), Ur(
                  n,
                  {
                    pending: !0,
                    data: b,
                    method: s.method,
                    action: u
                  },
                  u,
                  b
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Oc = 0; Oc < $o.length; Oc++) {
    var zc = $o[Oc], OT = zc.toLowerCase(), zT = zc[0].toUpperCase() + zc.slice(1);
    Ie(
      OT,
      "on" + zT
    );
  }
  Ie(Rd, "onAnimationEnd"), Ie(Nd, "onAnimationIteration"), Ie(_d, "onAnimationStart"), Ie("dblclick", "onDoubleClick"), Ie("focusin", "onFocus"), Ie("focusout", "onBlur"), Ie(LS, "onTransitionRun"), Ie(jS, "onTransitionStart"), Ie(YS, "onTransitionCancel"), Ie(Vd, "onTransitionEnd"), aa("onMouseEnter", ["mouseout", "mouseover"]), aa("onMouseLeave", ["mouseout", "mouseover"]), aa("onPointerEnter", ["pointerout", "pointerover"]), aa("onPointerLeave", ["pointerout", "pointerover"]), Di(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Di(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Di("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Di(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Yl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), RT = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yl)
  );
  function lg(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var i = t[n], s = i.event;
      i = i.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var f = i.length - 1; 0 <= f; f--) {
            var y = i[f], b = y.instance, D = y.currentTarget;
            if (y = y.listener, b !== u && s.isPropagationStopped())
              break t;
            u = y, s.currentTarget = D;
            try {
              u(s);
            } catch (R) {
              ws(R);
            }
            s.currentTarget = null, u = b;
          }
        else
          for (f = 0; f < i.length; f++) {
            if (y = i[f], b = y.instance, D = y.currentTarget, y = y.listener, b !== u && s.isPropagationStopped())
              break t;
            u = y, s.currentTarget = D;
            try {
              u(s);
            } catch (R) {
              ws(R);
            }
            s.currentTarget = null, u = b;
          }
      }
    }
  }
  function mt(t, e) {
    var n = e[Qh];
    n === void 0 && (n = e[Qh] = /* @__PURE__ */ new Set());
    var i = t + "__bubble";
    n.has(i) || (sg(e, t, 2, !1), n.add(i));
  }
  function Rc(t, e, n) {
    var i = 0;
    e && (i |= 4), sg(
      n,
      t,
      i,
      e
    );
  }
  var _u = "_reactListening" + Math.random().toString(36).slice(2);
  function Nc(t) {
    if (!t[_u]) {
      t[_u] = !0, Jh.forEach(function(n) {
        n !== "selectionchange" && (RT.has(n) || Rc(n, !1, t), Rc(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[_u] || (e[_u] = !0, Rc("selectionchange", !1, e));
    }
  }
  function sg(t, e, n, i) {
    switch (Pg(e)) {
      case 2:
        var s = Eb;
        break;
      case 8:
        s = Ab;
        break;
      default:
        s = Wc;
    }
    n = s.bind(
      null,
      e,
      n,
      t
    ), s = void 0, !jo || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0), i ? s !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: s
    }) : t.addEventListener(e, n, !0) : s !== void 0 ? t.addEventListener(e, n, {
      passive: s
    }) : t.addEventListener(e, n, !1);
  }
  function _c(t, e, n, i, s) {
    var u = i;
    if ((e & 1) === 0 && (e & 2) === 0 && i !== null)
      t: for (; ; ) {
        if (i === null) return;
        var f = i.tag;
        if (f === 3 || f === 4) {
          var y = i.stateNode.containerInfo;
          if (y === s) break;
          if (f === 4)
            for (f = i.return; f !== null; ) {
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === s)
                return;
              f = f.return;
            }
          for (; y !== null; ) {
            if (f = Mi(y), f === null) return;
            if (b = f.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              i = u = f;
              continue t;
            }
            y = y.parentNode;
          }
        }
        i = i.return;
      }
    sd(function() {
      var D = u, R = Ho(n), V = [];
      t: {
        var x = wd.get(t);
        if (x !== void 0) {
          var O = Ns, Y = t;
          switch (t) {
            case "keypress":
              if (zs(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = mS;
              break;
            case "focusin":
              Y = "focus", O = Xo;
              break;
            case "focusout":
              Y = "blur", O = Xo;
              break;
            case "beforeblur":
            case "afterblur":
              O = Xo;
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
              O = rd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = nS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = SS;
              break;
            case Rd:
            case Nd:
            case _d:
              O = lS;
              break;
            case Vd:
              O = bS;
              break;
            case "scroll":
            case "scrollend":
              O = tS;
              break;
            case "wheel":
              O = AS;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = uS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = fd;
              break;
            case "submit":
              O = pS;
              break;
            case "toggle":
            case "beforetoggle":
              O = MS;
          }
          var J = (e & 4) !== 0, ut = !J && (t === "scroll" || t === "scrollend"), M = J ? x !== null ? x + "Capture" : null : x;
          J = [];
          for (var E = D, C; E !== null; ) {
            var _ = E;
            if (C = _.stateNode, _ = _.tag, _ !== 5 && _ !== 26 && _ !== 27 || C === null || M === null || (_ = ol(E, M), _ != null && J.push(
              Gl(E, _, C)
            )), ut) break;
            E = E.return;
          }
          0 < J.length && (x = new O(
            x,
            Y,
            null,
            n,
            R
          ), V.push({ event: x, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (O = t === "mouseover" || t === "pointerover", x = t === "mouseout" || t === "pointerout", O && n !== Bo && (Y = n.relatedTarget || n.fromElement) && (Mi(Y) || Y[ea]))
            break t;
          (x || O) && (Y = R.window === R ? R : (O = R.ownerDocument) ? O.defaultView || O.parentWindow : window, x ? (O = n.relatedTarget || n.toElement, x = D, O = O ? Mi(O) : null, O !== null && (ut = d(O), J = O.tag, O !== ut || J !== 5 && J !== 27 && J !== 6) && (O = null)) : (x = null, O = D), x !== O && (J = rd, _ = "onMouseLeave", M = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (J = fd, _ = "onPointerLeave", M = "onPointerEnter", E = "pointer"), ut = x == null ? Y : ul(x), C = O == null ? Y : ul(O), Y = new J(
            _,
            E + "leave",
            x,
            n,
            R
          ), Y.target = ut, Y.relatedTarget = C, _ = null, Mi(R) === D && (J = new J(
            M,
            E + "enter",
            O,
            n,
            R
          ), J.target = C, J.relatedTarget = ut, _ = J), ut = _, J = x && O ? ct(
            x,
            O,
            NT
          ) : null, x !== null && ug(
            V,
            Y,
            x,
            J,
            !1
          ), O !== null && ut !== null && ug(
            V,
            ut,
            O,
            J,
            !0
          )));
        }
        t: {
          if (x = D ? ul(D) : window, O = x.nodeName && x.nodeName.toLowerCase(), O === "select" || O === "input" && x.type === "file")
            var Q = Sd;
          else if (pd(x))
            if (Td)
              Q = US;
            else {
              Q = VS;
              var gt = _S;
            }
          else
            O = x.nodeName, !O || O.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? D && Uo(D.elementType) && (Q = Sd) : Q = wS;
          if (Q && (Q = Q(t, D))) {
            vd(
              V,
              Q,
              n,
              R
            );
            break t;
          }
          gt && gt(t, x, D);
        }
        switch (gt = D ? ul(D) : window, t) {
          case "focusin":
            (pd(gt) || gt.contentEditable === "true") && (ca = gt, ko = D, gl = null);
            break;
          case "focusout":
            gl = ko = ca = null;
            break;
          case "mousedown":
            Wo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Wo = !1, Od(V, n, R);
            break;
          case "selectionchange":
            if (HS) break;
          case "keydown":
          case "keyup":
            Od(V, n, R);
        }
        var k;
        if (Zo)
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
          ra ? yd(t, n) && (nt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (nt = "onCompositionStart");
        nt && (hd && n.locale !== "ko" && (ra || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && ra && (k = ud()) : (Jn = R, Yo = "value" in Jn ? Jn.value : Jn.textContent, ra = !0)), gt = Vu(D, nt), 0 < gt.length && (nt = new cd(
          nt,
          t,
          null,
          n,
          R
        ), V.push({ event: nt, listeners: gt }), k ? nt.data = k : (k = gd(n), k !== null && (nt.data = k)))), (k = CS ? OS(t, n) : zS(t, n)) && (nt = Vu(D, "onBeforeInput"), 0 < nt.length && (gt = new cd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          R
        ), V.push({
          event: gt,
          listeners: nt
        }), gt.data = k)), CT(
          V,
          t,
          D,
          n,
          R
        );
      }
      lg(V, e);
    });
  }
  function Gl(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Vu(t, e) {
    for (var n = e + "Capture", i = []; t !== null; ) {
      var s = t, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = ol(t, n), s != null && i.unshift(
        Gl(t, s, u)
      ), s = ol(t, e), s != null && i.push(
        Gl(t, s, u)
      )), t.tag === 3) return i;
      t = t.return;
    }
    return [];
  }
  function NT(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function ug(t, e, n, i, s) {
    for (var u = e._reactName, f = []; n !== null && n !== i; ) {
      var y = n, b = y.alternate, D = y.stateNode;
      if (y = y.tag, b !== null && b === i) break;
      y !== 5 && y !== 26 && y !== 27 || D === null || (b = D, s ? (D = ol(n, u), D != null && f.unshift(
        Gl(n, D, b)
      )) : s || (D = ol(n, u), D != null && f.push(
        Gl(n, D, b)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var _T = /\r\n?/g, VT = /\u0000|\uFFFD/g;
  function og(t) {
    return (typeof t == "string" ? t : "" + t).replace(_T, `
`).replace(VT, "");
  }
  function rg(t, e) {
    return e = og(e), og(t) === e;
  }
  function Ot(t, e, n, i, s, u) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          e === "body" || e === "textarea" && i === "" || sa(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          e !== "body" && sa(t, "" + i);
        else return;
        break;
      case "className":
        Ds(t, "class", i);
        break;
      case "tabIndex":
        Ds(t, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ds(t, n, i);
        break;
      case "style":
        ad(t, i, u);
        return;
      case "data":
        if (e !== "object") {
          Ds(t, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Cs(i), t.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (e !== "input" && Ot(t, e, "name", s.name, s, null), Ot(
            t,
            e,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Ot(
            t,
            e,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Ot(
            t,
            e,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Ot(t, e, "encType", s.encType, s, null), Ot(t, e, "method", s.method, s, null), Ot(t, e, "target", s.target, s, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Cs(i), t.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (t.onclick = hn);
        return;
      case "onScroll":
        i != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && mt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== n && (t.innerHTML = n);
          }
        }
        break;
      case "multiple":
        t.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        t.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        n = Cs(i), t.setAttributeNS(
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
        i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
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
        i && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? t.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? t.setAttribute(n, i) : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? t.setAttribute(n, i) : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? t.removeAttribute(n) : t.setAttribute(n, i);
        break;
      case "popover":
        mt("beforetoggle", t), mt("toggle", t), Ms(t, "popover", i);
        break;
      case "xlinkActuate":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        zn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        zn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        zn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        zn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        Ms(t, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = I1.get(n) || n, Ms(t, n, i);
        else return;
    }
    Et = !0;
  }
  function Vc(t, e, n, i, s, u) {
    switch (n) {
      case "style":
        ad(t, i, u);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (s.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") sa(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          sa(t, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && mt("scrollend", t);
        return;
      case "onClick":
        i != null && (t.onclick = hn);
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
        if (!Fh.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), u = n.slice(2, s ? n.length - 7 : void 0), e = t[be] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, s), typeof i == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, i, s);
              break t;
            }
            Et = !0, n in t ? t[n] = i : i === !0 ? t.setAttribute(n, "") : Ms(t, n, i);
          }
        return;
    }
    Et = !0;
  }
  function fe(t, e, n) {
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
        var i = !1, s = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var f = n[u];
            if (f != null)
              switch (u) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ot(t, e, u, f, n, null);
              }
          }
        s && Ot(t, e, "srcSet", n.srcSet, n, null), i && Ot(t, e, "src", n.src, n, null);
        return;
      case "input":
        mt("invalid", t);
        var y = u = f = s = null, b = null, D = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var R = n[i];
            if (R != null)
              switch (i) {
                case "name":
                  s = R;
                  break;
                case "type":
                  f = R;
                  break;
                case "checked":
                  b = R;
                  break;
                case "defaultChecked":
                  D = R;
                  break;
                case "value":
                  u = R;
                  break;
                case "defaultValue":
                  y = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ot(t, e, i, R, n, null);
              }
          }
        td(
          t,
          u,
          y,
          b,
          D,
          f,
          s,
          !1
        );
        return;
      case "select":
        mt("invalid", t), i = f = u = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (y = n[s], y != null))
            switch (s) {
              case "value":
                u = y;
                break;
              case "defaultValue":
                f = y;
                break;
              case "multiple":
                i = y;
              default:
                Ot(t, e, s, y, n, null);
            }
        e = u, n = f, t.multiple = !!i, e != null ? la(t, !!i, e, !1) : n != null && la(t, !!i, n, !0);
        return;
      case "textarea":
        mt("invalid", t), u = s = i = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (y = n[f], y != null))
            switch (f) {
              case "value":
                i = y;
                break;
              case "defaultValue":
                s = y;
                break;
              case "children":
                u = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(o(91));
                break;
              default:
                Ot(t, e, f, y, n, null);
            }
        nd(t, i, s, u);
        return;
      case "option":
        for (b in n)
          if (n.hasOwnProperty(b) && (i = n[b], i != null))
            switch (b) {
              case "selected":
                t.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ot(t, e, b, i, n, null);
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
        for (i = 0; i < Yl.length; i++)
          mt(Yl[i], t);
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
          if (n.hasOwnProperty(D) && (i = n[D], i != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ot(t, e, D, i, n, null);
            }
        return;
      default:
        if (Uo(e)) {
          for (R in n)
            n.hasOwnProperty(R) && (i = n[R], i !== void 0 && Vc(
              t,
              e,
              R,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (y in n)
      n.hasOwnProperty(y) && (i = n[y], i != null && Ot(t, e, y, i, n, null));
  }
  var wT = {};
  function UT(t, e, n, i) {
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
        var s = null, u = null, f = null, y = null, b = null, D = null, R = null;
        for (O in n) {
          var V = n[O];
          if (n.hasOwnProperty(O) && V != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = V;
              default:
                i.hasOwnProperty(O) || Ot(t, e, O, null, i, V);
            }
        }
        for (var x in i) {
          var O = i[x];
          if (V = n[x], i.hasOwnProperty(x) && (O != null || V != null))
            switch (x) {
              case "type":
                O !== V && (Et = !0), u = O;
                break;
              case "name":
                O !== V && (Et = !0), s = O;
                break;
              case "checked":
                O !== V && (Et = !0), D = O;
                break;
              case "defaultChecked":
                O !== V && (Et = !0), R = O;
                break;
              case "value":
                O !== V && (Et = !0), f = O;
                break;
              case "defaultValue":
                O !== V && (Et = !0), y = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, e));
                break;
              default:
                O !== V && Ot(
                  t,
                  e,
                  x,
                  O,
                  i,
                  V
                );
            }
        }
        Vo(
          t,
          f,
          y,
          b,
          D,
          R,
          u,
          s
        );
        return;
      case "select":
        O = f = y = x = null;
        for (u in n)
          if (b = n[u], n.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = b;
              default:
                i.hasOwnProperty(u) || Ot(
                  t,
                  e,
                  u,
                  null,
                  i,
                  b
                );
            }
        for (s in i)
          if (u = i[s], b = n[s], i.hasOwnProperty(s) && (u != null || b != null))
            switch (s) {
              case "value":
                u !== b && (Et = !0), x = u;
                break;
              case "defaultValue":
                u !== b && (Et = !0), y = u;
                break;
              case "multiple":
                u !== b && (Et = !0), f = u;
              default:
                u !== b && Ot(
                  t,
                  e,
                  s,
                  u,
                  i,
                  b
                );
            }
        e = y, n = f, i = O, x != null ? la(t, !!n, x, !1) : !!i != !!n && (e != null ? la(t, !!n, e, !0) : la(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = x = null;
        for (y in n)
          if (s = n[y], n.hasOwnProperty(y) && s != null && !i.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ot(t, e, y, null, i, s);
            }
        for (f in i)
          if (s = i[f], u = n[f], i.hasOwnProperty(f) && (s != null || u != null))
            switch (f) {
              case "value":
                s !== u && (Et = !0), x = s;
                break;
              case "defaultValue":
                s !== u && (Et = !0), O = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                s !== u && Ot(t, e, f, s, i, u);
            }
        ed(t, x, O);
        return;
      case "option":
        for (var Y in n)
          if (x = n[Y], n.hasOwnProperty(Y) && x != null && !i.hasOwnProperty(Y))
            switch (Y) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ot(
                  t,
                  e,
                  Y,
                  null,
                  i,
                  x
                );
            }
        for (b in i)
          if (x = i[b], O = n[b], i.hasOwnProperty(b) && x !== O && (x != null || O != null))
            switch (b) {
              case "selected":
                x !== O && (Et = !0), t.selected = x && typeof x != "function" && typeof x != "symbol";
                break;
              default:
                Ot(
                  t,
                  e,
                  b,
                  x,
                  i,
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
          x = n[J], n.hasOwnProperty(J) && x != null && !i.hasOwnProperty(J) && Ot(t, e, J, null, i, x);
        for (D in i)
          if (x = i[D], O = n[D], i.hasOwnProperty(D) && x !== O && (x != null || O != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, e));
                break;
              default:
                Ot(
                  t,
                  e,
                  D,
                  x,
                  i,
                  O
                );
            }
        return;
      default:
        if (Uo(e)) {
          for (var ut in n)
            x = n[ut], n.hasOwnProperty(ut) && x !== void 0 && !i.hasOwnProperty(ut) && Vc(
              t,
              e,
              ut,
              void 0,
              i,
              x
            );
          for (R in i)
            x = i[R], O = n[R], !i.hasOwnProperty(R) || x === O || x === void 0 && O === void 0 || Vc(
              t,
              e,
              R,
              x,
              i,
              O
            );
          return;
        }
    }
    for (var M in n)
      x = n[M], n.hasOwnProperty(M) && x != null && !i.hasOwnProperty(M) && Ot(t, e, M, null, i, x);
    for (V in i)
      x = i[V], O = n[V], !i.hasOwnProperty(V) || x === O || x == null && O == null || Ot(t, e, V, x, i, O);
  }
  function cg(t) {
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
  function BT() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var s = n[i], u = s.transferSize, f = s.initiatorType, y = s.duration;
        if (u && y && cg(f)) {
          for (f = 0, y = s.responseEnd, i += 1; i < n.length; i++) {
            var b = n[i], D = b.startTime;
            if (D > y) break;
            var R = b.transferSize, V = b.initiatorType;
            R && cg(V) && (b = b.responseEnd, f += R * (b < y ? 1 : (y - D) / (b - D)));
          }
          if (--i, e += 8 * (u + f) / (s.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var wc = null, Uc = null;
  function ql(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function fg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function hg(t, e) {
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
  function dg(t, e, n, i) {
    return n = ql(
      n
    ).createElement(t), n[se] = i, n[be] = e, fe(n, t, e), te(n), n;
  }
  function Bc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Hc = null;
  function HT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Hc ? !1 : (Hc = t, !0) : (Hc = null, !1);
  }
  var Lc = typeof setTimeout == "function" ? setTimeout : void 0, LT = typeof clearTimeout == "function" ? clearTimeout : void 0, mg = typeof Promise == "function" ? Promise : void 0, yg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Lc, jT = typeof queueMicrotask == "function" ? queueMicrotask : typeof mg < "u" ? function(t) {
    return mg.resolve(null).then(t).catch(YT);
  } : Lc;
  function YT(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function di(t) {
    return t === "head";
  }
  function gg(t, e) {
    var n = e, i = 0;
    do {
      var s = n.nextSibling;
      if (t.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (i === 0) {
            t.removeChild(s), Xa(e);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          Kc(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Kc(n);
          for (var u = n.firstChild; u; ) {
            var f = u.nextSibling, y = u.nodeName;
            u[sl] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && Kc(t.ownerDocument.body);
      n = s;
    } while (n);
    Xa(e);
  }
  function pg(t, e) {
    var n = t;
    t = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
      n = i;
    } while (n);
  }
  function vg(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var i = 1;
      else
        for (var s = i = 0; s < e.length; s++) {
          var u = e[s];
          0 < u.width && 0 < u.height && i++;
        }
      i === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Sg(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function GT(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function jc(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return GT(e, n, t);
  }
  function qT(t) {
    return t.documentElement.clientHeight;
  }
  function XT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function QT(t, e, n, i, s, u, f, y, b) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = D.startViewTransition({
        update: function() {
          var x = D.defaultView, O = x.navigation && x.navigation.transition, Y = D.fonts.status;
          i();
          var J = [];
          if (Y === "loaded" && (qT(D), D.fonts.status === "loading" && J.push(D.fonts.ready)), Y = J.length, t !== null)
            for (var ut = t.suspenseyImages, M = 0, E = 0; E < ut.length; E++) {
              var C = ut[E];
              if (!C.complete) {
                var _ = C.getBoundingClientRect();
                if (0 < _.bottom && 0 < _.right && _.top < x.innerHeight && _.left < x.innerWidth) {
                  if (M += Yg(C), M > Bu) {
                    J.length = Y;
                    break;
                  }
                  C = new Promise(
                    XT.bind(C)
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
            ]).then(s, s), (O ? Promise.allSettled([O.finished, x]) : x).then(u, u);
          if (s(), O)
            return O.finished.then(
              u,
              u
            );
          u();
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
            var Y = x[O], J = Y.effect, ut = J.pseudoElement;
            if (ut != null && ut.startsWith("::view-transition")) {
              V.push(Y), Y = J.getKeyframes();
              for (var M = ut = void 0, E = !0, C = 0; C < Y.length; C++) {
                var _ = Y[C], Q = _.width;
                if (ut === void 0) ut = Q;
                else if (ut !== Q) {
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
              E && ut !== void 0 && M !== void 0 && (J.setKeyframes(Y), E = getComputedStyle(
                J.target,
                J.pseudoElement
              ), E.width !== ut || E.height !== M) && (E = Y[0], E.width = ut, E.height = M, E = Y[Y.length - 1], E.width = ut, E.height = M, J.setKeyframes(Y));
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
            x !== null && b(x);
          } finally {
            i(), s(), f();
          }
        }
      ), R.finished.finally(function() {
        for (var x = 0; x < V.length; x++)
          V[x].cancel();
        D.__reactViewTransition === R && (D.__reactViewTransition = null), y();
      }), R;
    } catch {
      return i(), s(), f(), null;
    }
  }
  function Ki(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Ki.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Z({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Ki.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), i = [], s = 0; s < n.length; s++) {
      var u = n[s].effect;
      u !== null && u.target === t && u.pseudoElement === e && i.push(n[s]);
    }
    return i;
  }, Ki.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Tg(t) {
    return {
      name: t,
      group: new Ki("group", t),
      imagePair: new Ki("image-pair", t),
      old: new Ki("old", t),
      new: new Ki("new", t)
    };
  }
  function je(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  je.prototype.addEventListener = function(t, e, n) {
    var i = null, s = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Eg(u, t, e, n) === -1) {
        var f = this, y = e;
        n != null && typeof n != "boolean" && n.once === !0 && (y = function(b) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, b) : e.handleEvent(b);
        }), i !== null && (s = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), i.addEventListener("abort", s, { once: !0 }), s = i.removeEventListener.bind(i, "abort", s)), i = Ha(n), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: y,
          cleanup: s
        }), g(
          this._fragmentFiber.child,
          !1,
          ZT,
          t,
          y,
          i
        );
      }
      this._eventListeners = u;
    }
  };
  function ZT(t, e, n, i) {
    return w(t).addEventListener(
      e,
      n,
      i
    ), !1;
  }
  je.prototype.removeEventListener = function(t, e, n) {
    var i = this._eventListeners;
    if (i !== null && (e = Eg(
      i,
      t,
      e,
      n
    ), e !== -1)) {
      var s = i[e];
      n = s.attachedListener;
      var u = s.cleanup;
      s = Ha(s.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        KT,
        t,
        n,
        s
      ), i.splice(e, 1), u !== null && u();
    }
  };
  function KT(t, e, n, i) {
    return w(t).removeEventListener(
      e,
      n,
      i
    ), !1;
  }
  function Ha(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function bg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Eg(t, e, n, i) {
    if (t.length === 0) return -1;
    i = bg(i);
    for (var s = 0; s < t.length; s++) {
      var u = t[s];
      if (u.type === e && u.listener === n && bg(u.optionsOrUseCapture) === i)
        return s;
    }
    return -1;
  }
  je.prototype.dispatchEvent = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = w(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var i = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var s = 0; s < n.length; s++) {
          var u = n[s];
          i.addEventListener(
            u.type,
            u.attachedListener,
            Ha(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(i), t = i.dispatchEvent(t), n)
        for (s = 0; s < n.length; s++)
          u = n[s], i.removeEventListener(
            u.type,
            u.attachedListener,
            Ha(u.optionsOrUseCapture)
          );
      return e.removeChild(i), t;
    }
    return e.dispatchEvent(t);
  }, je.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      Ag,
      t,
      void 0,
      void 0
    );
  };
  function Ag(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), ab(t, e));
  }
  je.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      Yc,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !Ag(e[n], t); n--) ;
  };
  function Yc(t, e) {
    return e.push(t), !1;
  }
  je.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = w(t), t = ql(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      JT,
      t,
      void 0,
      void 0
    ));
  };
  function JT(t, e) {
    return t.tag === 6 ? !1 : (t = w(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  je.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      FT,
      t,
      void 0,
      void 0
    );
  };
  function FT(t, e) {
    return t.tag === 6 || (t = w(t), e.observe(t)), !1;
  }
  je.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        PT,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < an.length; n++) {
        var i = an[n];
        i.fragmentInstance === this && i.observer === t ? t.unobserve(i.instance) : an[e++] = i;
      }
      an.length = e;
    }
  };
  function PT(t, e) {
    return t.tag === 6 || (t = w(t), e.unobserve(t)), !1;
  }
  var an = [], Gc = !1;
  function kT(t, e, n) {
    an.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Gc || (Gc = !0, lb(function() {
      Gc = !1;
      var i = an;
      an = [];
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  je.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      WT,
      t,
      void 0,
      void 0
    ), t;
  };
  function WT(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = w(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  je.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : w(e).getRootNode(t);
  }, je.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      Yc,
      n,
      void 0,
      void 0
    );
    var i = w(e);
    if (n.length === 0) {
      if (n = i, z(this._fragmentFiber)) {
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
      var s = i = n.compareDocumentPosition(t);
      return n === t ? s = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(e)[1], n === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (t = w(n).compareDocumentPosition(
        t
      ), s = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = w(n[0]), s = w(n[n.length - 1]);
    var u = z(this._fragmentFiber) ? e.parentElement : i;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), y = s.compareDocumentPosition(t), b = f & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = i && u && f & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, e = i && e === t || u && s === t || b || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && e === t || !u && s === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || IT(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function IT(t, e, n, i, s) {
    var u = Mi(s);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              n = !0;
              break t;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = s.ownerDocument, s === u || s === u.documentElement || s === u.body;
      t: {
        for (u = e, e = T(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = ct(
      n,
      u,
      et
    ), e === null ? e = !1 : (g(
      e,
      !0,
      G,
      u,
      n
    ), u = H, H = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === i) && (e = ct(
      i,
      u,
      et
    ), e === null ? e = !1 : (g(
      e,
      !0,
      X,
      u,
      i
    ), u = H, j = H = null, e = u !== null)), e) : !1;
  }
  function xg(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  je.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      Yc,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var i = N(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || T(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        t = w(i), xg(t, n);
        return;
      }
      if (i = w(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        i.scrollIntoView(t);
      }
    }
    for (i = n ? e.length - 1 : 0; i !== (n ? -1 : e.length); ) {
      var s = e[i];
      s.tag === 6 ? (s = w(s), xg(s, n)) : w(s).scrollIntoView(t), i += n ? -1 : 1;
    }
  };
  function $T(t, e) {
    return t = w(t), Mg(t, e), !1;
  }
  function Mg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Dg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = n[i];
        t.addEventListener(
          s.type,
          s.attachedListener,
          Ha(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      for (var f = 0, y = 0; y < an.length; y++) {
        var b = an[y];
        (b.fragmentInstance !== e || b.observer !== u || b.instance !== t) && (an[f++] = b);
      }
      an.length = f, u.observe(t);
    }), Mg(t, e));
  }
  function tb(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var s = n[i];
        t.removeEventListener(
          s.type,
          s.attachedListener,
          Ha(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? kT(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function qc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          qc(n), xs(n);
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
  function eb(t, e, n, i) {
    for (; t.nodeType === 1; ) {
      var s = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (i) {
        if (!t[sl])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== s.rel || t.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || t.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (s.src == null ? null : s.src) || t.getAttribute("type") !== (s.type == null ? null : s.type) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Je(t.nextSibling), t === null) break;
    }
    return null;
  }
  function nb(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Je(t.nextSibling), t === null)) return null;
    return t;
  }
  function Cg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Je(t.nextSibling), t === null)) return null;
    return t;
  }
  function Xc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Qc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function ib(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading")
      e();
    else {
      var i = function() {
        e(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), t._reactRetry = i;
    }
  }
  function Je(t) {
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
  var Zc = null;
  function Og(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Je(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function zg(t) {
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
  function ab(t, e) {
    function n() {
      i = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var i = !1;
    try {
      t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", n, !0);
    }
    return i;
  }
  function lb(t) {
    yg(function() {
      yg(function(e) {
        return t(e);
      });
    });
  }
  function Rg(t, e, n) {
    switch (e = ql(n), t) {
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
  function Ng(t, e, n) {
    for (var i in n) {
      var s = n[i];
      n.hasOwnProperty(i) && s != null && Ot(t, e, i, null, wT, s);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === hn && (t.onclick = null), xs(t);
  }
  function Kc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    xs(t);
  }
  var Fe = /* @__PURE__ */ new Map(), _g = /* @__PURE__ */ new Set();
  function Xl(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var qn = at.d;
  at.d = {
    f: sb,
    r: ub,
    D: ob,
    C: rb,
    L: cb,
    m: fb,
    X: db,
    S: hb,
    M: mb
  };
  function sb() {
    var t = qn.f(), e = Cu();
    return t || e;
  }
  function ub(t) {
    var e = na(t);
    e !== null && e.tag === 5 && e.type === "form" ? wm(e) : qn.r(t);
  }
  var La = typeof document > "u" ? null : document;
  function Vg(t, e, n) {
    var i = La;
    if (i && typeof e == "string" && e) {
      var s = Ye(e);
      s = 'link[rel="' + t + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), _g.has(s) || (_g.add(s), t = { rel: t, crossOrigin: n, href: e }, i.querySelector(s) === null && (e = i.createElement("link"), fe(e, "link", t), te(e), i.head.appendChild(e)));
    }
  }
  function ob(t) {
    qn.D(t), Vg("dns-prefetch", t, null);
  }
  function rb(t, e) {
    qn.C(t, e), Vg("preconnect", t, e);
  }
  function cb(t, e, n) {
    qn.L(t, e, n);
    var i = La;
    if (i && t && e) {
      var s = 'link[rel="preload"][as="' + Ye(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Ye(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + Ye(
        n.imageSizes
      ) + '"]')) : s += '[href="' + Ye(t) + '"]';
      var u = s;
      switch (e) {
        case "style":
          u = ja(t);
          break;
        case "script":
          u = Ya(t);
      }
      if (!(Fe.has(u) || (t = Z(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Fe.set(u, t), i.querySelector(s) !== null || e === "style" && i.querySelector(Ql(u)) || e === "script" && i.querySelector(Zl(u))))) {
        var f = i.createElement("link");
        fe(f, "link", t), e === "style" && (f[As] = !0, f.onload = f.onerror = function() {
          Kh(f);
        }), te(f), i.head.appendChild(f);
      }
    }
  }
  function fb(t, e) {
    qn.m(t, e);
    var n = La;
    if (n && t) {
      var i = e && typeof e.as == "string" ? e.as : "script", s = 'link[rel="modulepreload"][as="' + Ye(i) + '"][href="' + Ye(t) + '"]', u = s;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ya(t);
      }
      if (!Fe.has(u) && (t = Z({ rel: "modulepreload", href: t }, e), Fe.set(u, t), n.querySelector(s) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Zl(u)))
              return;
        }
        i = n.createElement("link"), fe(i, "link", t), te(i), n.head.appendChild(i);
      }
    }
  }
  function hb(t, e, n) {
    qn.S(t, e, n);
    var i = La;
    if (i && t) {
      var s = ia(i).hoistableStyles, u = ja(t);
      e = e || "default";
      var f = s.get(u);
      if (!f) {
        var y = { loading: 0, preload: null };
        if (f = i.querySelector(
          Ql(u)
        ))
          y.loading = 5;
        else {
          t = Z(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Fe.get(u)) && Jc(t, n);
          var b = f = i.createElement("link");
          te(b), fe(b, "link", t), b._p = new Promise(function(D, R) {
            b.onload = D, b.onerror = R;
          }), b.addEventListener("load", function() {
            y.loading |= 1;
          }), b.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, wu(f, e, i);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: y
        }, s.set(u, f);
      }
    }
  }
  function db(t, e) {
    qn.X(t, e);
    var n = La;
    if (n && t) {
      var i = ia(n).hoistableScripts, s = Ya(t), u = i.get(s);
      u || (u = n.querySelector(Zl(s)), u || (t = Z({ src: t, async: !0 }, e), (e = Fe.get(s)) && Fc(t, e), u = n.createElement("script"), te(u), fe(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function mb(t, e) {
    qn.M(t, e);
    var n = La;
    if (n && t) {
      var i = ia(n).hoistableScripts, s = Ya(t), u = i.get(s);
      u || (u = n.querySelector(Zl(s)), u || (t = Z({ src: t, async: !0, type: "module" }, e), (e = Fe.get(s)) && Fc(t, e), u = n.createElement("script"), te(u), fe(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, i.set(s, u));
    }
  }
  function wg(t, e, n, i) {
    var s = (s = Qn.current) ? Xl(s) : null;
    if (!s) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = ja(n.href), e = ia(
          s
        ).hoistableStyles, i = e.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = ja(n.href);
          var u = ia(
            s
          ).hoistableStyles, f = u.get(t);
          if (f || (s = s.ownerDocument || s, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, f), (u = s.querySelector(
            Ql(t)
          )) ? u._p || (f.instance = u, f.state.loading = 5) : (u = Fe.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Fe.set(t, u)), yb(
            s,
            t,
            u,
            f.state
          ))), e && i === null)
            throw Error(o(528, ""));
          return f;
        }
        if (e && i !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = Ya(n), e = ia(
          s
        ).hoistableScripts, i = e.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function ja(t) {
    return 'href="' + Ye(t) + '"';
  }
  function Ql(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ug(t) {
    return Z({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function yb(t, e, n, i) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[As] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[As] = !0, e.onload = e.onerror = Kh.bind(null, e), fe(e, "link", n), te(e), t.head.appendChild(e);
    i.preload = e, e.addEventListener("load", function() {
      return i.loading |= 1;
    }), e.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Ya(t) {
    return '[src="' + Ye(t) + '"]';
  }
  function Zl(t) {
    return "script[async]" + t;
  }
  function Bg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var i = t.querySelector(
            'style[data-href~="' + Ye(n.href) + '"]'
          );
          if (i)
            return e.instance = i, te(i), i;
          var s = Z({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (t.ownerDocument || t).createElement(
            "style"
          ), te(i), fe(i, "style", s), wu(i, n.precedence, t), e.instance = i;
        case "stylesheet":
          s = ja(n.href);
          var u = t.querySelector(
            Ql(s)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, te(u), u;
          i = Ug(n), (s = Fe.get(s)) && Jc(i, s), u = (t.ownerDocument || t).createElement("link"), te(u);
          var f = u;
          return f._p = new Promise(function(y, b) {
            f.onload = y, f.onerror = b;
          }), fe(u, "link", i), e.state.loading |= 4, wu(u, n.precedence, t), e.instance = u;
        case "script":
          return u = Ya(n.src), (s = t.querySelector(
            Zl(u)
          )) ? (e.instance = s, te(s), s) : (i = n, (s = Fe.get(u)) && (i = Z({}, n), Fc(i, s)), t = t.ownerDocument || t, s = t.createElement("script"), te(s), fe(s, "link", i), t.head.appendChild(s), e.instance = s);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (i = e.instance, e.state.loading |= 4, wu(i, n.precedence, t));
    return e.instance;
  }
  function wu(t, e, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = i.length ? i[i.length - 1] : null, u = s, f = 0; f < i.length; f++) {
      var y = i[f];
      if (y.dataset.precedence === e) u = y;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Jc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Fc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Uu = null;
  function Hg(t, e, n) {
    if (Uu === null) {
      var i = /* @__PURE__ */ new Map(), s = Uu = /* @__PURE__ */ new Map();
      s.set(n, i);
    } else
      s = Uu, i = s.get(n), i || (i = /* @__PURE__ */ new Map(), s.set(n, i));
    if (i.has(t)) return i;
    for (i.set(t, null), n = n.getElementsByTagName(t), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[sl] || u[se] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(e) || "";
        f = t + f;
        var y = i.get(f);
        y ? y.push(u) : i.set(f, [u]);
      }
    }
    return i;
  }
  function Pc(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function gb(t, e, n) {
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
  function Lg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function jg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Yg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Yg(e), t.suspenseyImages.push(e)), t = Sb.bind(t), e.decode().then(t, t));
  }
  function pb(t, e, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = ja(i.href), u = e.querySelector(
          Ql(s)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Kl.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, te(u);
          return;
        }
        u = e.ownerDocument || e, i = Ug(i), (s = Fe.get(s)) && Jc(i, s), u = u.createElement("link"), te(u);
        var f = u;
        f._p = new Promise(function(y, b) {
          f.onload = y, f.onerror = b;
        }), fe(u, "link", i), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = Kl.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var Bu = 0;
  function vb(t, e) {
    return t.stylesheets && t.count === 0 && Lu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (t.stylesheets && Lu(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bu === 0 && (Bu = 62500 * BT());
      var s = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Lu(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Bu ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(i), clearTimeout(s);
      };
    } : null;
  }
  function qg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Lu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Kl() {
    this.count--, qg(this);
  }
  function Sb() {
    this.imgCount--, qg(this);
  }
  var Hu = null;
  function Lu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Hu = /* @__PURE__ */ new Map(), e.forEach(Tb, t), Hu = null, Kl.call(t));
  }
  function Tb(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Hu.get(t);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Hu.set(t, n);
        for (var s = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var f = s[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), i = f);
        }
        i && n.set(null, i);
      }
      s = e.instance, f = s.getAttribute("data-precedence"), u = n.get(f) || i, u === i && n.set(null, s), n.set(f, s), this.count++, i = Kl.bind(this), s.addEventListener("load", i), s.addEventListener("error", i), u ? u.parentNode.insertBefore(s, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(s, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ga = {
    $$typeof: Nt,
    Provider: null,
    Consumer: null,
    _currentValue: Cn,
    _currentValue2: Cn,
    _threadCount: 0
  };
  function bb(t, e, n, i, s, u, f, y, b) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = zo(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zo(0), this.hiddenUpdates = zo(null), this.identifierPrefix = i, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xg(t, e, n, i, s, u, f, y, b, D, R, V) {
    return t = new bb(
      t,
      e,
      n,
      f,
      b,
      D,
      R,
      V,
      y
    ), e = 1, u === !0 && (e |= 24), u = Ee(3, null, null, e), t.current = u, u.stateNode = t, e = cr(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: e
    }, mr(u), t;
  }
  function Qg(t) {
    return t ? (t = da, t) : da;
  }
  function Zg(t, e, n, i, s, u) {
    s = Qg(s), i.context === null ? i.context = s : i.pendingContext = s, i = ei(e), i.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (i.callback = u), n = ni(t, i, e), n !== null && (De(n, t, e), Al(n, t, e));
  }
  function Kg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function kc(t, e) {
    Kg(t, e), (t = t.alternate) && Kg(t, e);
  }
  function Jg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = zi(t, 67108864);
      e !== null && De(e, t, 67108864), kc(t, 67108864);
    }
  }
  function Fg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Le();
      e = Ro(e);
      var n = zi(t, e);
      n !== null && De(n, t, e), kc(t, e);
    }
  }
  var qa = !0;
  function Eb(t, e, n, i) {
    var s = P.T;
    P.T = null;
    var u = at.p;
    try {
      at.p = 2, Wc(t, e, n, i);
    } finally {
      at.p = u, P.T = s;
    }
  }
  function Ab(t, e, n, i) {
    var s = P.T;
    P.T = null;
    var u = at.p;
    try {
      at.p = 8, Wc(t, e, n, i);
    } finally {
      at.p = u, P.T = s;
    }
  }
  function Wc(t, e, n, i) {
    if (qa) {
      var s = Ic(i);
      if (s === null)
        _c(
          t,
          e,
          i,
          ju,
          n
        ), kg(t, i);
      else if (Mb(
        s,
        t,
        e,
        n,
        i
      ))
        i.stopPropagation();
      else if (kg(t, i), e & 4 && -1 < xb.indexOf(t)) {
        for (; s !== null; ) {
          var u = na(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = xi(u.pendingLanes);
                  if (f !== 0) {
                    var y = u;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; f; ) {
                      var b = 1 << 31 - Ne(f);
                      y.entanglements[1] |= b, f &= ~b;
                    }
                    En(u), (xt & 6) === 0 && (xu = ze() + 500, jl(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = zi(u, 2), y !== null && De(y, u, 2), Cu(), kc(u, 2);
            }
          if (u = Ic(i), u === null && _c(
            t,
            e,
            i,
            ju,
            n
          ), u === s) break;
          s = u;
        }
        s !== null && i.stopPropagation();
      } else
        _c(
          t,
          e,
          i,
          null,
          n
        );
    }
  }
  function Ic(t) {
    return t = Ho(t), $c(t);
  }
  var ju = null;
  function $c(t) {
    if (ju = null, t = Mi(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = m(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ju = t, null;
  }
  function Pg(t) {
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
        switch (B1()) {
          case wh:
            return 2;
          case Uh:
            return 8;
          case vs:
          case H1:
            return 32;
          case Bh:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var tf = !1, mi = null, yi = null, gi = null, Jl = /* @__PURE__ */ new Map(), Fl = /* @__PURE__ */ new Map(), pi = [], xb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function kg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        mi = null;
        break;
      case "dragenter":
      case "dragleave":
        yi = null;
        break;
      case "mouseover":
      case "mouseout":
        gi = null;
        break;
      case "pointerover":
      case "pointerout":
        Jl.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fl.delete(e.pointerId);
    }
  }
  function Pl(t, e, n, i, s, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: u,
      targetContainers: [s]
    }, e !== null && (e = na(e), e !== null && Jg(e)), t) : (t.eventSystemFlags |= i, e = t.targetContainers, s !== null && e.indexOf(s) === -1 && e.push(s), t);
  }
  function Mb(t, e, n, i, s) {
    switch (e) {
      case "focusin":
        return mi = Pl(
          mi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "dragenter":
        return yi = Pl(
          yi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "mouseover":
        return gi = Pl(
          gi,
          t,
          e,
          n,
          i,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Jl.set(
          u,
          Pl(
            Jl.get(u) || null,
            t,
            e,
            n,
            i,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Fl.set(
          u,
          Pl(
            Fl.get(u) || null,
            t,
            e,
            n,
            i,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Wg(t) {
    var e = Mi(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, Xh(t.priority, function() {
              Fg(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, Xh(t.priority, function() {
              Fg(n);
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
  function Yu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Ic(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        Bo = i, n.target.dispatchEvent(i), Bo = null;
      } else
        return e = na(n), e !== null && Jg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function Ig(t, e, n) {
    Yu(t) && n.delete(e);
  }
  function Db() {
    tf = !1, mi !== null && Yu(mi) && (mi = null), yi !== null && Yu(yi) && (yi = null), gi !== null && Yu(gi) && (gi = null), Jl.forEach(Ig), Fl.forEach(Ig);
  }
  function Gu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, tf || (tf = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      Db
    )));
  }
  var qu = null;
  function $g(t) {
    qu !== t && (qu = t, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        qu === t && (qu = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], i = t[e + 1], s = t[e + 2];
          if (typeof i != "function") {
            if ($c(i || n) === null)
              continue;
            break;
          }
          var u = na(n);
          u !== null && (t.splice(e, 3), e -= 3, Ur(
            u,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: i
            },
            i,
            s
          ));
        }
      }
    ));
  }
  function Xa(t) {
    function e(b) {
      return Gu(b, t);
    }
    mi !== null && Gu(mi, t), yi !== null && Gu(yi, t), gi !== null && Gu(gi, t), Jl.forEach(e), Fl.forEach(e);
    for (var n = 0; n < pi.length; n++) {
      var i = pi[n];
      i.blockedOn === t && (i.blockedOn = null);
    }
    for (; 0 < pi.length && (n = pi[0], n.blockedOn === null); )
      Wg(n), n.blockedOn === null && pi.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var s = n[i], u = n[i + 1], f = s[be] || null;
        if (typeof u == "function")
          f || $g(n);
        else if (f) {
          var y = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, f = u[be] || null)
              y = f.formAction;
            else if ($c(s) !== null) continue;
          } else y = f.action;
          typeof y == "function" ? n[i + 1] = y : (n.splice(i, 3), i -= 3), $g(n);
        }
      }
  }
  function t0() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(f) {
            return s = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      s !== null && (s(), s = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, s = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), s !== null && (s(), s = null);
      };
    }
  }
  function ef(t) {
    this._internalRoot = t;
  }
  Xu.prototype.render = ef.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var n = e.current, i = Le();
    Zg(n, i, t, e, null, null);
  }, Xu.prototype.unmount = ef.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Zg(t.current, 2, null, t, null, null), Cu(), e[ea] = null;
    }
  };
  function Xu(t) {
    this._internalRoot = t;
  }
  Xu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = qh();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < pi.length && e !== 0 && e < pi[n].priority; n++) ;
      pi.splice(n, 0, t), n === 0 && Wg(t);
    }
  };
  var e0 = l.version;
  if (e0 !== "19.3.1")
    throw Error(
      o(
        527,
        e0,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = S(e), t = t !== null ? p(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Cb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Qu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Qu.isDisabled && Qu.supportsFiber)
      try {
        il = Qu.inject(
          Cb
        ), Re = Qu;
      } catch {
      }
  }
  return Wl.createRoot = function(t, e) {
    if (!c(t)) throw Error(o(299));
    var n = !1, i = "", s = Qm, u = Zm, f = Km;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (i = e.identifierPrefix), e.onUncaughtError !== void 0 && (s = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Xg(
      t,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      s,
      u,
      f,
      t0
    ), t[ea] = e.current, Nc(t), new ef(e);
  }, Wl.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(o(299));
    var i = !1, s = "", u = Qm, f = Zm, y = Km, b = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.formState !== void 0 && (b = n.formState)), e = Xg(
      t,
      1,
      !0,
      e,
      n ?? null,
      i,
      s,
      b,
      u,
      f,
      y,
      t0
    ), e.context = Qg(null), n = e.current, i = Le(), i = Ro(i), s = ei(i), s.callback = null, ni(n, s, i), n = i, e.current.lanes = n, ll(e, n), En(e), t[ea] = e.current, Nc(t), new Xu(e);
  }, Wl.version = "19.3.1", Wl;
}
var f0;
function Hb() {
  if (f0) return af.exports;
  f0 = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), af.exports = Bb(), af.exports;
}
var Lb = Hb(), tt = th();
const qp = tt.createContext({});
function yo(a) {
  const l = tt.useRef(null);
  return l.current === null && (l.current = a()), l.current;
}
const jb = typeof window < "u", eh = jb ? tt.useLayoutEffect : tt.useEffect, nh = /* @__PURE__ */ tt.createContext(null);
function ih(a, l) {
  a.indexOf(l) === -1 && a.push(l);
}
function ao(a, l) {
  const r = a.indexOf(l);
  r > -1 && a.splice(r, 1);
}
const rn = (a, l, r) => r > l ? l : r < a ? a : r;
function h0(a, l) {
  return l ? `${a}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${l}` : a;
}
let cs = () => {
}, Dn = () => {
};
var Gp;
typeof process < "u" && ((Gp = process.env) == null ? void 0 : Gp.NODE_ENV) !== "production" && (cs = (a, l, r) => {
  !a && typeof console < "u" && console.warn(h0(l, r));
}, Dn = (a, l, r) => {
  if (!a)
    throw new Error(h0(l, r));
});
const bi = {}, Xp = (a) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a), Qp = (a) => typeof a == "object" && a !== null, Zp = (a) => /^0[^.\s]+$/u.test(a);
// @__NO_SIDE_EFFECTS__
function Kp(a) {
  let l;
  return () => (l === void 0 && (l = a()), l);
}
const Ce = /* @__NO_SIDE_EFFECTS__ */ (a) => a, fs = (...a) => a.reduce((l, r) => (o) => r(l(o))), ka = /* @__NO_SIDE_EFFECTS__ */ (a, l, r) => {
  const o = l - a;
  return o ? (r - a) / o : 1;
};
class ah {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return ih(this.subscriptions, l), () => ao(this.subscriptions, l);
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
const Oe = /* @__NO_SIDE_EFFECTS__ */ (a) => a * 1e3, Pe = /* @__NO_SIDE_EFFECTS__ */ (a) => a / 1e3, lh = /* @__NO_SIDE_EFFECTS__ */ (a, l) => l ? a * (1e3 / l) : 0, Jp = (a, l, r) => (((1 - 3 * r + 3 * l) * a + (3 * r - 6 * l)) * a + 3 * l) * a, Yb = 1e-7, Gb = 12;
function qb(a, l, r, o, c) {
  let d, h, m = 0;
  do
    h = l + (r - l) / 2, d = Jp(h, o, c) - a, d > 0 ? r = h : l = h;
  while (Math.abs(d) > Yb && ++m < Gb);
  return h;
}
// @__NO_SIDE_EFFECTS__
function hs(a, l, r, o) {
  if (a === l && r === o)
    return Ce;
  const c = (d) => qb(d, 0, 1, a, r);
  return (d) => d === 0 || d === 1 ? d : Jp(c(d), l, o);
}
const Fp = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => l <= 0.5 ? a(2 * l) / 2 : (2 - a(2 * (1 - l))) / 2, Pp = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => 1 - a(1 - l), kp = /* @__PURE__ */ hs(0.33, 1.53, 0.69, 0.99), sh = /* @__PURE__ */ Pp(kp), Wp = /* @__PURE__ */ Fp(sh), Ip = (a) => a >= 1 ? 1 : (a *= 2) < 1 ? 0.5 * sh(a) : 0.5 * (2 - Math.pow(2, -10 * (a - 1))), uh = (a) => 1 - Math.sin(Math.acos(a)), $p = /* @__PURE__ */ Pp(uh), tv = /* @__PURE__ */ Fp(uh), Xb = /* @__PURE__ */ hs(0.42, 0, 1, 1), Qb = /* @__PURE__ */ hs(0, 0, 0.58, 1), ev = /* @__PURE__ */ hs(0.42, 0, 0.58, 1), Zb = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] != "number", nv = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] == "number", d0 = {
  linear: Ce,
  easeIn: Xb,
  easeInOut: ev,
  easeOut: Qb,
  circIn: uh,
  circInOut: tv,
  circOut: $p,
  backIn: sh,
  backInOut: Wp,
  backOut: kp,
  anticipate: Ip
}, Kb = (a) => typeof a == "string", m0 = (a) => {
  if (/* @__PURE__ */ nv(a)) {
    Dn(a.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [l, r, o, c] = a;
    return /* @__PURE__ */ hs(l, r, o, c);
  } else if (Kb(a))
    return Dn(d0[a] !== void 0, `Invalid easing type '${a}'`, "invalid-easing-type"), d0[a];
  return a;
}, Zu = [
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
function Jb(a) {
  let l = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), o = !1, c = !1;
  const d = /* @__PURE__ */ new WeakSet();
  let h = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function m(S) {
    d.has(S) && (v.schedule(S), a()), S(h);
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
      l = r, r = p, l.forEach(m), l.clear(), o = !1, c && (c = !1, v.process(S));
    }
  };
  return v;
}
const Fb = 40;
function iv(a, l) {
  let r = !1, o = !0;
  const c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => r = !0, h = Zu.reduce((G, X) => (G[X] = Jb(d), G), {}), { setup: m, read: v, resolveKeyframes: S, preUpdate: p, update: g, preRender: T, render: z, postRender: N } = h, U = () => {
    const G = bi.useManualTiming, X = G ? c.timestamp : performance.now();
    r = !1, G || (c.delta = o ? 1e3 / 60 : Math.max(Math.min(X - c.timestamp, Fb), 1)), c.timestamp = X, c.isProcessing = !0, m.process(c), v.process(c), S.process(c), p.process(c), g.process(c), T.process(c), z.process(c), N.process(c), c.isProcessing = !1, r && l && (o = !1, a(U));
  }, w = () => {
    r = !0, o = !0, c.isProcessing || a(U);
  };
  return { schedule: Zu.reduce((G, X) => {
    const et = h[X];
    return G[X] = (ct, Z = !1, q = !1) => (r || w(), et.schedule(ct, Z, q)), G;
  }, {}), cancel: (G) => {
    for (let X = 0; X < Zu.length; X++)
      h[Zu[X]].cancel(G);
  }, state: c, steps: h };
}
const { schedule: vt, cancel: ke, state: ae, steps: rf } = /* @__PURE__ */ iv(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ce, !0);
let Wu;
function Pb() {
  Wu = void 0;
}
const Se = {
  now: () => (Wu === void 0 && Se.set(ae.isProcessing || bi.useManualTiming ? ae.timestamp : performance.now()), Wu),
  set: (a) => {
    Wu = a, queueMicrotask(Pb);
  }
}, av = (a) => (l) => typeof l == "string" && l.startsWith(a), lv = /* @__PURE__ */ av("--"), kb = /* @__PURE__ */ av("var(--"), oh = (a) => kb(a) ? Wb.test(a.split("/*")[0].trim()) : !1, Wb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function y0(a) {
  return typeof a != "string" ? !1 : a.split("/*")[0].includes("var(--");
}
const $a = {
  test: (a) => typeof a == "number",
  parse: parseFloat,
  transform: (a) => a
}, ss = {
  ...$a,
  transform: (a) => rn(0, 1, a)
}, Ku = {
  ...$a,
  default: 1
}, es = (a) => Math.round(a * 1e5) / 1e5, rh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ib(a) {
  return a == null;
}
const $b = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, ch = (a, l) => (r) => !!(typeof r == "string" && $b.test(r) && r.startsWith(a) || l && !Ib(r) && Object.prototype.hasOwnProperty.call(r, l)), sv = (a, l, r) => (o) => {
  if (typeof o != "string")
    return o;
  const [c, d, h, m] = o.match(rh);
  return {
    [a]: parseFloat(c),
    [l]: parseFloat(d),
    [r]: parseFloat(h),
    alpha: m !== void 0 ? parseFloat(m) : 1
  };
}, tE = (a) => rn(0, 255, a), cf = {
  ...$a,
  transform: (a) => Math.round(tE(a))
}, Pi = {
  test: /* @__PURE__ */ ch("rgb", "red"),
  parse: /* @__PURE__ */ sv("red", "green", "blue"),
  transform: ({ red: a, green: l, blue: r, alpha: o = 1 }) => "rgba(" + cf.transform(a) + ", " + cf.transform(l) + ", " + cf.transform(r) + ", " + es(ss.transform(o)) + ")"
};
function eE(a) {
  let l = "", r = "", o = "", c = "";
  return a.length > 5 ? (l = a.substring(1, 3), r = a.substring(3, 5), o = a.substring(5, 7), c = a.substring(7, 9)) : (l = a.substring(1, 2), r = a.substring(2, 3), o = a.substring(3, 4), c = a.substring(4, 5), l += l, r += r, o += o, c += c), {
    red: parseInt(l, 16),
    green: parseInt(r, 16),
    blue: parseInt(o, 16),
    alpha: c ? parseInt(c, 16) / 255 : 1
  };
}
const Cf = {
  test: /* @__PURE__ */ ch("#"),
  parse: eE,
  transform: Pi.transform
}, ds = /* @__NO_SIDE_EFFECTS__ */ (a) => ({
  test: (l) => typeof l == "string" && l.endsWith(a) && l.split(" ").length === 1,
  parse: parseFloat,
  transform: (l) => `${l}${a}`
}), Xn = /* @__PURE__ */ ds("deg"), Mn = /* @__PURE__ */ ds("%"), F = /* @__PURE__ */ ds("px"), nE = /* @__PURE__ */ ds("vh"), iE = /* @__PURE__ */ ds("vw"), g0 = {
  ...Mn,
  parse: (a) => Mn.parse(a) / 100,
  transform: (a) => Mn.transform(a * 100)
}, Ka = {
  test: /* @__PURE__ */ ch("hsl", "hue"),
  parse: /* @__PURE__ */ sv("hue", "saturation", "lightness"),
  transform: ({ hue: a, saturation: l, lightness: r, alpha: o = 1 }) => "hsla(" + Math.round(a) + ", " + Mn.transform(es(l)) + ", " + Mn.transform(es(r)) + ", " + es(ss.transform(o)) + ")"
}, Ft = {
  test: (a) => Pi.test(a) || Cf.test(a) || Ka.test(a),
  parse: (a) => Pi.test(a) ? Pi.parse(a) : Ka.test(a) ? Ka.parse(a) : Cf.parse(a),
  transform: (a) => typeof a == "string" ? a : a.hasOwnProperty("red") ? Pi.transform(a) : Ka.transform(a),
  getAnimatableNone: (a) => {
    const l = Ft.parse(a);
    return l.alpha = 0, Ft.transform(l);
  }
}, aE = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function lE(a) {
  var l, r;
  return isNaN(a) && typeof a == "string" && (((l = a.match(rh)) == null ? void 0 : l.length) || 0) + (((r = a.match(aE)) == null ? void 0 : r.length) || 0) > 0;
}
const uv = "number", ov = "color", sE = "var", uE = "var(", p0 = "${}", oE = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Wa(a) {
  const l = a.toString(), r = [], o = {
    color: [],
    number: [],
    var: []
  }, c = [];
  let d = 0;
  const m = l.replace(oE, (v) => (Ft.test(v) ? (o.color.push(d), c.push(ov), r.push(Ft.parse(v))) : v.startsWith(uE) ? (o.var.push(d), c.push(sE), r.push(v)) : (o.number.push(d), c.push(uv), r.push(parseFloat(v))), ++d, p0)).split(p0);
  return { values: r, split: m, indexes: o, types: c };
}
function rE(a) {
  return Wa(a).values;
}
function rv({ split: a, types: l }) {
  const r = a.length;
  return (o) => {
    let c = "";
    for (let d = 0; d < r; d++)
      if (c += a[d], o[d] !== void 0) {
        const h = l[d];
        h === uv ? c += es(o[d]) : h === ov ? c += Ft.transform(o[d]) : c += o[d];
      }
    return c;
  };
}
function cE(a) {
  return rv(Wa(a));
}
const fE = (a) => typeof a == "number" ? 0 : Ft.test(a) ? Ft.getAnimatableNone(a) : a, hE = (a, l) => typeof a == "number" ? l != null && l.trim().endsWith("/") ? a : 0 : fE(a);
function dE(a) {
  const l = Wa(a);
  return rv(l)(l.values.map((o, c) => hE(o, l.split[c])));
}
const on = {
  test: lE,
  parse: rE,
  createTransformer: cE,
  getAnimatableNone: dE
};
function ff(a, l, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? a + (l - a) * 6 * r : r < 1 / 2 ? l : r < 2 / 3 ? a + (l - a) * (2 / 3 - r) * 6 : a;
}
function mE({ hue: a, saturation: l, lightness: r, alpha: o }) {
  a /= 360, l /= 100, r /= 100;
  let c = 0, d = 0, h = 0;
  if (!l)
    c = d = h = r;
  else {
    const m = r < 0.5 ? r * (1 + l) : r + l - r * l, v = 2 * r - m;
    c = ff(v, m, a + 1 / 3), d = ff(v, m, a), h = ff(v, m, a - 1 / 3);
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: o
  };
}
function lo(a, l) {
  return (r) => r > 0 ? l : a;
}
const wt = (a, l, r) => a + (l - a) * r, hf = (a, l, r) => {
  const o = a * a, c = r * (l * l - o) + o;
  return c < 0 ? 0 : Math.sqrt(c);
}, yE = [Cf, Pi, Ka], gE = (a) => yE.find((l) => l.test(a));
function v0(a) {
  const l = gE(a);
  if (cs(!!l, `'${a}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !l)
    return !1;
  let r = l.parse(a);
  return l === Ka && (r = mE(r)), r;
}
const S0 = (a, l) => {
  const r = v0(a), o = v0(l);
  if (!r || !o)
    return lo(a, l);
  const c = { ...r };
  return (d) => (c.red = hf(r.red, o.red, d), c.green = hf(r.green, o.green, d), c.blue = hf(r.blue, o.blue, d), c.alpha = wt(r.alpha, o.alpha, d), Pi.transform(c));
}, Of = /* @__PURE__ */ new Set(["none", "hidden"]);
function pE(a, l) {
  return Of.has(a) ? (r) => r <= 0 ? a : l : (r) => r >= 1 ? l : a;
}
function vE(a, l) {
  return (r) => wt(a, l, r);
}
function fh(a) {
  return typeof a == "number" ? vE : typeof a == "string" ? oh(a) ? lo : Ft.test(a) ? S0 : bE : Array.isArray(a) ? cv : typeof a == "object" ? Ft.test(a) ? S0 : SE : lo;
}
function cv(a, l) {
  const r = [...a], o = r.length, c = a.map((d, h) => fh(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < o; h++)
      r[h] = c[h](d);
    return r;
  };
}
function SE(a, l) {
  const r = { ...a, ...l }, o = {};
  for (const c in r)
    a[c] !== void 0 && l[c] !== void 0 && (o[c] = fh(a[c])(a[c], l[c]));
  return (c) => {
    for (const d in o)
      r[d] = o[d](c);
    return r;
  };
}
function TE(a, l) {
  const r = [], o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < l.values.length; c++) {
    const d = l.types[c], h = a.indexes[d][o[d]], m = a.values[h] ?? 0;
    r[c] = m, o[d]++;
  }
  return r;
}
const bE = (a, l) => {
  const r = on.createTransformer(l), o = Wa(a), c = Wa(l);
  return o.indexes.var.length === c.indexes.var.length && o.indexes.color.length === c.indexes.color.length && o.indexes.number.length >= c.indexes.number.length ? Of.has(a) && !c.values.length || Of.has(l) && !o.values.length ? pE(a, l) : fs(cv(TE(o, c), c.values), r) : (cs(!0, `Complex values '${a}' and '${l}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), lo(a, l));
};
function fv(a, l, r) {
  return typeof a == "number" && typeof l == "number" && typeof r == "number" ? wt(a, l, r) : fh(a)(a, l);
}
const EE = (a) => {
  const l = ({ timestamp: r }) => a(r);
  return {
    start: (r = !0) => vt.update(l, r),
    stop: () => ke(l),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ae.isProcessing ? ae.timestamp : Se.now()
  };
}, hv = (a, l, r = 10) => {
  let o = "";
  const c = Math.max(Math.round(l / r), 2);
  for (let d = 0; d < c; d++)
    o += Math.round(a(d / (c - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${o.substring(0, o.length - 2)})`;
}, so = 2e4;
function hh(a) {
  let l = 0;
  const r = 50;
  let o = a.next(l);
  for (; !o.done && l < so; )
    l += r, o = a.next(l);
  return l >= so ? 1 / 0 : l;
}
function AE(a, l = 100, r) {
  const o = r({ ...a, keyframes: [0, l] }), c = Math.min(hh(o), so);
  return {
    type: "keyframes",
    ease: (d) => o.next(c * d).value / l,
    duration: /* @__PURE__ */ Pe(c)
  };
}
const Yt = {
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
function zf(a, l) {
  return a * Math.sqrt(1 - l * l);
}
const xE = 12;
function ME(a, l, r) {
  let o = r;
  for (let c = 1; c < xE; c++)
    o = o - a(o) / l(o);
  return o;
}
const df = 1e-3;
function DE({ duration: a = Yt.duration, bounce: l = Yt.bounce, velocity: r = Yt.velocity, mass: o = Yt.mass }) {
  let c, d;
  cs(a <= /* @__PURE__ */ Oe(Yt.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let h = 1 - l;
  h = rn(Yt.minDamping, Yt.maxDamping, h), a = rn(Yt.minDuration, Yt.maxDuration, /* @__PURE__ */ Pe(a)), h < 1 ? (c = (S) => {
    const p = S * h, g = p * a, T = p - r, z = zf(S, h), N = Math.exp(-g);
    return df - T / z * N;
  }, d = (S) => {
    const g = S * h * a, T = g * r + r, z = Math.pow(h, 2) * Math.pow(S, 2) * a, N = Math.exp(-g), U = zf(Math.pow(S, 2), h);
    return (-c(S) + df > 0 ? -1 : 1) * ((T - z) * N) / U;
  }) : (c = (S) => {
    const p = Math.exp(-S * a), g = (S - r) * a + 1;
    return -df + p * g;
  }, d = (S) => {
    const p = Math.exp(-S * a), g = (r - S) * (a * a);
    return p * g;
  });
  const m = 5 / a, v = ME(c, d, m);
  if (a = /* @__PURE__ */ Oe(a), isNaN(v))
    return {
      stiffness: Yt.stiffness,
      damping: Yt.damping,
      duration: a
    };
  {
    const S = Math.pow(v, 2) * o;
    return {
      stiffness: S,
      damping: h * 2 * Math.sqrt(o * S),
      duration: a
    };
  }
}
const CE = ["duration", "bounce"], OE = ["stiffness", "damping", "mass"];
function T0(a, l) {
  return l.some((r) => a[r] !== void 0);
}
function zE(a) {
  let l = {
    velocity: Yt.velocity,
    stiffness: Yt.stiffness,
    damping: Yt.damping,
    mass: Yt.mass,
    isResolvedFromDuration: !1,
    ...a
  };
  if (!T0(a, OE) && T0(a, CE))
    if (l.velocity = 0, a.visualDuration) {
      const r = a.visualDuration, o = 2 * Math.PI / (r * 1.2), c = o * o, d = 2 * rn(0.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(c);
      l = {
        ...l,
        mass: Yt.mass,
        stiffness: c,
        damping: d
      };
    } else {
      const r = DE({ ...a, velocity: 0 });
      l = {
        ...l,
        ...r,
        mass: Yt.mass
      }, l.isResolvedFromDuration = !0;
    }
  return l;
}
function uo(a = Yt.visualDuration, l = Yt.bounce) {
  const r = typeof a != "object" ? {
    visualDuration: a,
    keyframes: [0, 1],
    bounce: l
  } : a;
  let { restSpeed: o, restDelta: c } = r;
  const d = r.keyframes[0], h = r.keyframes[r.keyframes.length - 1], m = { done: !1, value: d }, { stiffness: v, damping: S, mass: p, duration: g, velocity: T, isResolvedFromDuration: z } = zE({
    ...r,
    velocity: -/* @__PURE__ */ Pe(r.velocity || 0)
  }), N = T || 0, U = S / (2 * Math.sqrt(v * p)), w = h - d, H = /* @__PURE__ */ Pe(Math.sqrt(v / p)), j = Math.abs(w) < 5;
  o || (o = j ? Yt.restSpeed.granular : Yt.restSpeed.default), c || (c = j ? Yt.restDelta.granular : Yt.restDelta.default);
  let G, X, et, ct, Z, q;
  if (U < 1)
    et = zf(H, U), ct = (N + U * H * w) / et, G = (W) => {
      const St = Math.exp(-U * H * W);
      return h - St * (ct * Math.sin(et * W) + w * Math.cos(et * W));
    }, Z = U * H * ct + w * et, q = U * H * w - ct * et, X = (W) => Math.exp(-U * H * W) * (Z * Math.sin(et * W) + q * Math.cos(et * W));
  else if (U === 1) {
    G = (St) => h - Math.exp(-H * St) * (w + (N + H * w) * St);
    const W = N + H * w;
    X = (St) => Math.exp(-H * St) * (H * W * St - N);
  } else {
    const W = H * Math.sqrt(U * U - 1);
    G = (It) => {
      const Nt = Math.exp(-U * H * It), L = Math.min(W * It, 300);
      return h - Nt * ((N + U * H * w) * Math.sinh(L) + W * w * Math.cosh(L)) / W;
    };
    const St = (N + U * H * w) / W, Rt = U * H * St - w * W, de = U * H * w - St * W;
    X = (It) => {
      const Nt = Math.exp(-U * H * It), L = Math.min(W * It, 300);
      return Nt * (Rt * Math.sinh(L) + de * Math.cosh(L));
    };
  }
  const zt = {
    calculatedDuration: z && g || null,
    velocity: (W) => /* @__PURE__ */ Oe(X(W)),
    next: (W) => {
      if (!z && U < 1) {
        const Rt = Math.exp(-U * H * W), de = Math.sin(et * W), It = Math.cos(et * W), Nt = h - Rt * (ct * de + w * It), L = /* @__PURE__ */ Oe(Rt * (Z * de + q * It));
        return m.done = Math.abs(L) <= o && Math.abs(h - Nt) <= c, m.value = m.done ? h : Nt, m;
      }
      const St = G(W);
      if (z)
        m.done = W >= g;
      else {
        const Rt = /* @__PURE__ */ Oe(X(W));
        m.done = Math.abs(Rt) <= o && Math.abs(h - St) <= c;
      }
      return m.value = m.done ? h : St, m;
    },
    toString: () => {
      const W = Math.min(hh(zt), so), St = hv((Rt) => zt.next(W * Rt).value, W, 30);
      return W + "ms " + St;
    },
    toTransition: () => {
    }
  };
  return zt;
}
uo.applyToOptions = (a) => {
  const l = AE(a, 100, uo);
  return a.ease = l.ease, a.duration = /* @__PURE__ */ Oe(l.duration), a.type = "keyframes", a;
};
const RE = 5;
function dv(a, l, r) {
  const o = Math.max(l - RE, 0);
  return /* @__PURE__ */ lh(r - a(o), l - o);
}
function Rf({ keyframes: a, velocity: l = 0, power: r = 0.8, timeConstant: o = 325, bounceDamping: c = 10, bounceStiffness: d = 500, modifyTarget: h, min: m, max: v, restDelta: S = 0.5, restSpeed: p }) {
  const g = a[0], T = {
    done: !1,
    value: g
  }, z = (q) => m !== void 0 && q < m || v !== void 0 && q > v, N = (q) => m === void 0 ? v : v === void 0 || Math.abs(m - q) < Math.abs(v - q) ? m : v;
  let U = r * l;
  const w = g + U, H = h === void 0 ? w : h(w);
  H !== w && (U = H - g);
  const j = (q) => -U * Math.exp(-q / o), G = (q) => H + j(q), X = (q) => {
    const zt = j(q), W = G(q);
    T.done = Math.abs(zt) <= S, T.value = T.done ? H : W;
  };
  let et, ct;
  const Z = (q) => {
    z(T.value) && (et = q, ct = uo({
      keyframes: [T.value, N(T.value)],
      velocity: dv(G, q, T.value),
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
      let zt = !1;
      return !ct && et === void 0 && (zt = !0, X(q), Z(q)), et !== void 0 && q >= et ? ct.next(q - et) : (!zt && X(q), T);
    }
  };
}
function NE(a, l, r) {
  const o = [], c = r || bi.mix || fv, d = a.length - 1;
  for (let h = 0; h < d; h++) {
    let m = c(a[h], a[h + 1]);
    if (l) {
      const v = Array.isArray(l) ? l[h] || Ce : l;
      m = fs(v, m);
    }
    o.push(m);
  }
  return o;
}
function dh(a, l, { clamp: r = !0, ease: o, mixer: c } = {}) {
  const d = a.length;
  if (Dn(d === l.length, "Both input and output ranges must be the same length", "range-length"), d === 1)
    return () => l[0];
  if (d === 2 && l[0] === l[1])
    return () => l[1];
  const h = a[0] === a[1];
  a[0] > a[d - 1] && (a = [...a].reverse(), l = [...l].reverse());
  const m = NE(l, o, c), v = m.length, S = (p) => {
    if (h && p < a[0])
      return l[0];
    let g = 0;
    if (v > 1)
      for (; g < a.length - 2 && !(p < a[g + 1]); g++)
        ;
    const T = /* @__PURE__ */ ka(a[g], a[g + 1], p);
    return m[g](T);
  };
  return r ? (p) => S(rn(a[0], a[d - 1], p)) : S;
}
function _E(a, l) {
  const r = a[a.length - 1];
  for (let o = 1; o <= l; o++) {
    const c = /* @__PURE__ */ ka(0, l, o);
    a.push(wt(r, 1, c));
  }
}
function mv(a) {
  const l = [0];
  return _E(l, a.length - 1), l;
}
function VE(a, l) {
  return a.map((r) => r * l);
}
function wE(a, l) {
  return a.map(() => l || ev).splice(0, a.length - 1);
}
function ns({ duration: a = 300, keyframes: l, times: r, ease: o = "easeInOut" }) {
  const c = /* @__PURE__ */ Zb(o) ? o.map(m0) : m0(o), d = {
    done: !1,
    value: l[0]
  }, h = VE(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    r && r.length === l.length ? r : mv(l),
    a
  ), m = dh(h, l, {
    ease: Array.isArray(c) ? c : wE(l, c)
  });
  return {
    calculatedDuration: a,
    next: (v) => (d.value = m(v), d.done = v >= a, d)
  };
}
const UE = (a) => a !== null;
function go(a, { repeat: l, repeatType: r = "loop" }, o, c = 1) {
  const d = a.filter(UE), m = c < 0 || l && r !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
  return !m || o === void 0 ? d[m] : o;
}
const BE = {
  decay: Rf,
  inertia: Rf,
  tween: ns,
  keyframes: ns,
  spring: uo
};
function yv(a) {
  typeof a.type == "string" && (a.type = BE[a.type]);
}
class mh {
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
const HE = (a) => a / 100;
class us extends mh {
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
    yv(l);
    const { type: r = ns, repeat: o = 0, repeatDelay: c = 0, repeatType: d, velocity: h = 0 } = l;
    let { keyframes: m } = l;
    const v = r || ns;
    v !== ns && typeof m[0] != "number" && (this.mixKeyframes = fs(HE, fv(m[0], m[1])), m = [0, 100]);
    const S = v({ ...l, keyframes: m });
    d === "mirror" && (this.mirroredGenerator = v({
      ...l,
      keyframes: [...m].reverse(),
      velocity: -h
    })), S.calculatedDuration === null && (S.calculatedDuration = hh(S));
    const { calculatedDuration: p } = S;
    this.calculatedDuration = p, this.resolvedDuration = p + c, this.totalDuration = this.resolvedDuration * (o + 1) - c, this.generator = S;
  }
  updateTime(l) {
    const r = Math.round(l - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = r;
  }
  tick(l, r = !1) {
    const { generator: o, totalDuration: c, mixKeyframes: d, mirroredGenerator: h, resolvedDuration: m, calculatedDuration: v } = this;
    if (this.startTime === null)
      return o.next(0);
    const { delay: S = 0, keyframes: p, repeat: g, repeatType: T, repeatDelay: z, type: N, onUpdate: U, finalKeyframe: w } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - c / this.speed, this.startTime)), r ? this.currentTime = l : this.updateTime(l);
    const H = this.currentTime - S * (this.playbackSpeed >= 0 ? 1 : -1), j = this.playbackSpeed >= 0 ? H < 0 : H > c;
    this.currentTime = Math.max(H, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let G = this.currentTime, X = o;
    if (g) {
      const q = Math.min(this.currentTime, c) / m;
      let zt = Math.floor(q), W = q % 1;
      !W && q >= 1 && (W = 1), W === 1 && zt--, zt = Math.min(zt, g + 1), !!(zt % 2) && (T === "reverse" ? (W = 1 - W, z && (W -= z / m)) : T === "mirror" && (X = h)), G = rn(0, 1, W) * m;
    }
    let et;
    j ? (this.delayState.value = p[0], et = this.delayState) : et = X.next(G), d && !j && (et.value = d(et.value));
    let { done: ct } = et;
    !j && v !== null && (ct = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const Z = this.holdTime === null && (this.state === "finished" || this.state === "running" && ct);
    return Z && N !== Rf && (et.value = go(p, this.options, w, this.speed)), U && U(et.value), Z && this.finish(), et;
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
    l = /* @__PURE__ */ Oe(l), this.currentTime = l, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = l : this.driver && (this.startTime = this.driver.now() - l / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = l, this.tick(l));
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
    return dv((o) => this.generator.next(o).value, l, r);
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
    const { driver: l = EE, startTime: r } = this.options;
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
function LE(a) {
  for (let l = 1; l < a.length; l++)
    a[l] ?? (a[l] = a[l - 1]);
}
const ki = (a) => a * 180 / Math.PI, Nf = (a) => {
  const l = ki(Math.atan2(a[1], a[0]));
  return _f(l);
}, jE = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (a) => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
  rotate: Nf,
  rotateZ: Nf,
  skewX: (a) => ki(Math.atan(a[1])),
  skewY: (a) => ki(Math.atan(a[2])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[2])) / 2
}, _f = (a) => (a = a % 360, a < 0 && (a += 360), a), b0 = Nf, E0 = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1]), A0 = (a) => Math.sqrt(a[4] * a[4] + a[5] * a[5]), YE = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: E0,
  scaleY: A0,
  scale: (a) => (E0(a) + A0(a)) / 2,
  rotateX: (a) => _f(ki(Math.atan2(a[6], a[5]))),
  rotateY: (a) => _f(ki(Math.atan2(-a[2], a[0]))),
  rotateZ: b0,
  rotate: b0,
  skewX: (a) => ki(Math.atan(a[4])),
  skewY: (a) => ki(Math.atan(a[1])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[4])) / 2
};
function Vf(a) {
  return a.includes("scale") ? 1 : 0;
}
function wf(a, l) {
  if (!a || a === "none")
    return Vf(l);
  const r = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (r)
    o = YE, c = r;
  else {
    const m = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = jE, c = m;
  }
  if (!c)
    return Vf(l);
  const d = o[l], h = c[1].split(",").map(qE);
  return typeof d == "function" ? d(h) : h[d];
}
const GE = (a, l) => {
  const { transform: r = "none" } = getComputedStyle(a);
  return wf(r, l);
};
function qE(a) {
  return parseFloat(a.trim());
}
const tl = [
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
], el = /* @__PURE__ */ new Set([...tl, "pathRotation"]), x0 = (a) => a === $a || a === F, XE = /* @__PURE__ */ new Set(["x", "y", "z"]), QE = tl.filter((a) => !XE.has(a));
function ZE(a) {
  const l = [];
  return QE.forEach((r) => {
    const o = a.getValue(r);
    o !== void 0 && (l.push([r, o.get()]), o.set(r.startsWith("scale") ? 1 : 0));
  }), l;
}
const Ti = {
  // Dimensions
  width: ({ x: a }, { paddingLeft: l = "0", paddingRight: r = "0", boxSizing: o }) => {
    const c = a.max - a.min;
    return o === "border-box" ? c : c - parseFloat(l) - parseFloat(r);
  },
  height: ({ y: a }, { paddingTop: l = "0", paddingBottom: r = "0", boxSizing: o }) => {
    const c = a.max - a.min;
    return o === "border-box" ? c : c - parseFloat(l) - parseFloat(r);
  },
  top: (a, { top: l }) => parseFloat(l),
  left: (a, { left: l }) => parseFloat(l),
  bottom: ({ y: a }, { top: l }) => parseFloat(l) + (a.max - a.min),
  right: ({ x: a }, { left: l }) => parseFloat(l) + (a.max - a.min),
  // Transform
  x: (a, { transform: l }) => wf(l, "x"),
  y: (a, { transform: l }) => wf(l, "y")
};
Ti.translateX = Ti.x;
Ti.translateY = Ti.y;
const Wi = /* @__PURE__ */ new Set();
let Uf = !1, Bf = !1, Hf = !1;
function gv() {
  if (Bf) {
    const a = Array.from(Wi).filter((o) => o.needsMeasurement), l = new Set(a.map((o) => o.element)), r = /* @__PURE__ */ new Map();
    l.forEach((o) => {
      const c = ZE(o);
      c.length && (r.set(o, c), o.render());
    }), a.forEach((o) => o.measureInitialState()), l.forEach((o) => {
      o.render();
      const c = r.get(o);
      c && c.forEach(([d, h]) => {
        var m;
        (m = o.getValue(d)) == null || m.set(h);
      });
    }), a.forEach((o) => o.measureEndState()), a.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  Bf = !1, Uf = !1, Wi.forEach((a) => a.complete(Hf)), Wi.clear();
}
function pv() {
  Wi.forEach((a) => {
    a.readKeyframes(), a.needsMeasurement && (Bf = !0);
  });
}
function KE() {
  Hf = !0, pv(), gv(), Hf = !1;
}
class yh {
  constructor(l, r, o, c, d, h = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...l], this.onComplete = r, this.name = o, this.motionValue = c, this.element = d, this.isAsync = h;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Wi.add(this), Uf || (Uf = !0, vt.read(pv), vt.resolveKeyframes(gv))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, name: r, element: o, motionValue: c } = this;
    if (l[0] === null) {
      const d = c == null ? void 0 : c.get(), h = l[l.length - 1];
      if (d !== void 0)
        l[0] = d;
      else if (o && r) {
        const m = o.readValue(r, h);
        m != null && (l[0] = m);
      }
      l[0] === void 0 && (l[0] = h), c && d === void 0 && c.set(l[0]);
    }
    LE(l);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l), Wi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Wi.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const JE = (a) => a.startsWith("--");
function vv(a, l, r) {
  JE(l) ? a.style.setProperty(l, r) : a.style[l] = r;
}
const FE = {};
function gh(a, l) {
  const r = /* @__PURE__ */ Kp(a);
  return () => FE[l] ?? r();
}
const ph = /* @__PURE__ */ gh(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Sv = /* @__PURE__ */ gh(() => window.ViewTimeline !== void 0, "viewTimeline"), Tv = /* @__PURE__ */ gh(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), $l = ([a, l, r, o]) => `cubic-bezier(${a}, ${l}, ${r}, ${o})`, M0 = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ $l([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ $l([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ $l([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ $l([0.33, 1.53, 0.69, 0.99])
};
function bv(a, l) {
  if (a)
    return typeof a == "function" ? Tv() ? hv(a, l) : "ease-out" : /* @__PURE__ */ nv(a) ? $l(a) : Array.isArray(a) ? a.map((r) => bv(r, l) || M0.easeOut) : M0[a];
}
function PE(a, l, r, { delay: o = 0, duration: c = 300, repeat: d = 0, repeatType: h = "loop", ease: m = "easeOut", times: v } = {}, S = void 0) {
  const p = {
    [l]: r
  };
  v && (p.offset = v);
  const g = bv(m, c);
  Array.isArray(g) && (p.easing = g);
  const T = {
    delay: o,
    duration: c,
    easing: Array.isArray(g) ? "linear" : g,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal"
  };
  return S && (T.pseudoElement = S), a.animate(p, T);
}
function Ev(a) {
  return typeof a == "function" && "applyToOptions" in a;
}
function kE({ type: a, ...l }) {
  return Ev(a) && Tv() ? a.applyToOptions(l) : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class Av extends mh {
  constructor(l) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !l)
      return;
    const { element: r, name: o, keyframes: c, pseudoElement: d, allowFlatten: h = !1, finalKeyframe: m, onComplete: v } = l;
    this.isPseudoElement = !!d, this.allowFlatten = h, this.options = l, Dn(typeof l.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const S = kE(l);
    this.animation = PE(r, o, c, S, d), S.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const p = go(c, this.options, m, this.speed);
        this.updateMotionValue && this.updateMotionValue(p), vv(r, o, p), this.animation.cancel();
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
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Oe(l), r && this.animation.pause();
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
    return this.allowFlatten && ((d = this.animation.effect) == null || d.updateTiming({ easing: "linear" })), this.animation.onfinish = null, l && ph() ? (this.animation.timeline = l, r && (this.animation.rangeStart = r), o && (this.animation.rangeEnd = o), Ce) : c(this);
  }
}
const xv = {
  anticipate: Ip,
  backInOut: Wp,
  circInOut: tv
};
function WE(a) {
  return a in xv;
}
function IE(a) {
  typeof a.ease == "string" && WE(a.ease) && (a.ease = xv[a.ease]);
}
const mf = 10;
class $E extends Av {
  constructor(l) {
    IE(l), yv(l), super(l), l.startTime !== void 0 && l.autoplay !== !1 && (this.startTime = l.startTime), this.options = l;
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
    const m = new us({
      ...h,
      autoplay: !1
    }), v = Math.max(mf, Se.now() - this.startTime), S = rn(0, mf, v - mf), p = m.sample(v).value, { name: g } = this.options;
    d && g && vv(d, g, p), r.setWithVelocity(m.sample(Math.max(0, v - S)).value, p, S), m.stop();
  }
}
const D0 = (a, l) => l === "zIndex" ? !1 : !!(typeof a == "number" || Array.isArray(a) || typeof a == "string" && // It's animatable if we have a string
(on.test(a) || a === "0") && // And it contains numbers and/or colors
!a.startsWith("url("));
function tA(a) {
  const l = a[0];
  if (a.length === 1)
    return !0;
  for (let r = 0; r < a.length; r++)
    if (a[r] !== l)
      return !0;
}
function eA(a, l, r, o) {
  const c = a[0];
  if (c === null)
    return !1;
  if (l === "display" || l === "visibility")
    return !0;
  const d = a[a.length - 1], h = D0(c, l), m = D0(d, l);
  return cs(h === m, `You are trying to animate ${l} from "${c}" to "${d}". "${h ? d : c}" is not an animatable value.`, "value-not-animatable"), !h || !m ? !1 : tA(a) || (r === "spring" || Ev(r)) && o;
}
function Lf(a) {
  a.duration = 0, a.type = "keyframes";
}
const Mv = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), nA = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function iA(a) {
  for (let l = 0; l < a.length; l++)
    if (typeof a[l] == "string" && nA.test(a[l]))
      return !0;
  return !1;
}
const aA = /* @__PURE__ */ new Set([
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
]), lA = /* @__PURE__ */ Kp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function sA(a) {
  var g;
  const { motionValue: l, name: r, repeatDelay: o, repeatType: c, damping: d, type: h, keyframes: m } = a, v = (g = l == null ? void 0 : l.owner) == null ? void 0 : g.current;
  if (!(v instanceof HTMLElement) && !(v instanceof SVGElement))
    return !1;
  const { onUpdate: S, transformTemplate: p } = l.owner.getProps();
  return lA() && r && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Mv.has(r) || aA.has(r) && iA(m)) && (r !== "transform" || !p) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !S && !o && c !== "mirror" && d !== 0 && h !== "inertia";
}
const uA = 40;
class oA extends mh {
  constructor({ autoplay: l = !0, delay: r = 0, type: o = "keyframes", repeat: c = 0, repeatDelay: d = 0, repeatType: h = "loop", keyframes: m, name: v, motionValue: S, element: p, ...g }) {
    var N;
    super(), this.stop = () => {
      var U, w;
      this._animation && (this._animation.stop(), (U = this.stopTimeline) == null || U.call(this)), (w = this.keyframeResolver) == null || w.cancel();
    }, this.createdAt = Se.now();
    const T = {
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
    }, z = (p == null ? void 0 : p.KeyframeResolver) || yh;
    this.keyframeResolver = new z(m, (U, w, H) => this.onKeyframesResolved(U, w, T, !H), v, S, p), (N = this.keyframeResolver) == null || N.scheduleResolve();
  }
  onKeyframesResolved(l, r, o, c) {
    var H, j;
    this.keyframeResolver = void 0;
    const { name: d, type: h, velocity: m, delay: v, isHandoff: S, onUpdate: p } = o;
    this.resolvedAt = Se.now();
    let g = !0;
    eA(l, d, h, m) || (g = !1, (bi.instantAnimations || !v) && (p == null || p(go(l, o, r))), l[0] = l[l.length - 1], Lf(o), o.repeat = 0);
    const z = {
      startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > uA ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: r,
      ...o,
      keyframes: l
    }, N = g && !S && sA(z), U = (j = (H = z.motionValue) == null ? void 0 : H.owner) == null ? void 0 : j.current;
    let w;
    if (N)
      try {
        w = new $E({
          ...z,
          element: U
        });
      } catch {
        w = new us(z);
      }
    else
      w = new us(z);
    w.finished.then(() => {
      this.notifyFinished();
    }).catch(Ce), this.pendingTimeline && (this.stopTimeline = w.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = w;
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
    return this._animation || ((l = this.keyframeResolver) == null || l.resume(), KE()), this._animation;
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
function Dv(a, l, r, o = 0, c = 1) {
  const d = Array.from(a).sort((S, p) => S.sortNodePosition(p)).indexOf(l), h = a.size, m = (h - 1) * o;
  return typeof r == "function" ? r(d, h) : c === 1 ? d * o : m - d * o;
}
const C0 = 30, rA = (a) => !isNaN(parseFloat(a)), is = {
  current: void 0
};
class cA {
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
    this.current = l, this.updatedAt = Se.now(), this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = rA(this.current));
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
    this.events[l] || (this.events[l] = new ah());
    const o = this.events[l].add(r);
    return l === "change" ? () => {
      o(), vt.read(() => {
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
    return is.current && is.current.push(this), this.current;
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
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > C0)
      return 0;
    const r = Math.min(this.updatedAt - this.prevUpdatedAt, C0);
    return /* @__PURE__ */ lh(parseFloat(this.current) - parseFloat(this.prevFrameValue), r);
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
function un(a, l) {
  return new cA(a, l);
}
function Cv(a, l) {
  if (a != null && a.inherit && l) {
    const { inherit: r, ...o } = a;
    return { ...l, ...o };
  }
  return a;
}
function vh(a, l) {
  const r = (a == null ? void 0 : a[l]) ?? (a == null ? void 0 : a.default) ?? a;
  return r !== a ? Cv(r, a) : r;
}
const fA = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, hA = (a) => ({
  type: "spring",
  stiffness: 550,
  damping: a === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), dA = {
  type: "keyframes",
  duration: 0.8
}, mA = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, yA = (a, { keyframes: l }) => l.length > 2 ? dA : el.has(a) ? a.startsWith("scale") ? hA(l[1]) : fA : mA, gA = /* @__PURE__ */ new Set([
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
function pA(a) {
  for (const l in a)
    if (!gA.has(l))
      return !0;
  return !1;
}
const Sh = (a, l, r, o = {}, c, d) => (h) => {
  const m = vh(o, a) || {}, v = m.delay || o.delay || 0;
  let { elapsed: S = 0 } = o;
  S = S - /* @__PURE__ */ Oe(v);
  const p = {
    keyframes: Array.isArray(r) ? r : [null, r],
    ease: "easeOut",
    velocity: l.getVelocity(),
    ...m,
    delay: -S,
    onUpdate: (T) => {
      l.set(T), m.onUpdate && m.onUpdate(T);
    },
    onComplete: () => {
      h(), m.onComplete && m.onComplete();
    },
    name: a,
    motionValue: l,
    element: d ? void 0 : c
  };
  pA(m) || Object.assign(p, yA(a, p)), p.duration && (p.duration = /* @__PURE__ */ Oe(p.duration)), p.repeatDelay && (p.repeatDelay = /* @__PURE__ */ Oe(p.repeatDelay)), p.from !== void 0 && (p.keyframes[0] = p.from);
  let g = !1;
  if ((p.type === !1 || p.duration === 0 && !p.repeatDelay) && (Lf(p), p.delay === 0 && (g = !0)), (bi.instantAnimations || bi.skipAnimations || c != null && c.shouldSkipAnimations || m.skipAnimations) && (g = !0, Lf(p), p.delay = 0), p.allowFlatten = !m.type && !m.ease, g && !d && l.get() !== void 0) {
    const T = go(p.keyframes, m);
    if (T !== void 0) {
      vt.update(() => {
        p.onUpdate(T), p.onComplete();
      });
      return;
    }
  }
  return m.isSync ? new us(p) : new oA(p);
}, vA = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function SA(a) {
  const l = vA.exec(a);
  if (!l)
    return [,];
  const [, r, o, c] = l;
  return [`--${r ?? o}`, c];
}
const TA = 4;
function Ov(a, l, r = 1) {
  Dn(r <= TA, `Max CSS variable fallback depth detected in property "${a}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [o, c] = SA(a);
  if (!o)
    return;
  const d = window.getComputedStyle(l).getPropertyValue(o);
  if (d) {
    const h = d.trim();
    return Xp(h) ? parseFloat(h) : h;
  }
  return oh(c) ? Ov(c, l, r + 1) : c;
}
function O0(a) {
  const l = [{}, {}];
  return a == null || a.values.forEach((r, o) => {
    l[0][o] = r.get(), l[1][o] = r.getVelocity();
  }), l;
}
function Th(a, l, r, o) {
  if (typeof l == "function") {
    const [c, d] = O0(o);
    l = l(r !== void 0 ? r : a.custom, c, d);
  }
  if (typeof l == "string" && (l = a.variants && a.variants[l]), typeof l == "function") {
    const [c, d] = O0(o);
    l = l(r !== void 0 ? r : a.custom, c, d);
  }
  return l;
}
function Ii(a, l, r) {
  const o = a.getProps();
  return Th(o, l, r !== void 0 ? r : o.custom, a);
}
const zv = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...tl
]), jf = (a) => Array.isArray(a);
function bA(a, l, r) {
  a.hasValue(l) ? a.getValue(l).set(r) : a.addValue(l, un(r));
}
function EA(a) {
  return jf(a) ? a[a.length - 1] || 0 : a;
}
function AA(a, l) {
  const r = Ii(a, l);
  let { transitionEnd: o = {}, transition: c = {}, ...d } = r || {};
  d = { ...d, ...o };
  for (const h in d) {
    const m = EA(d[h]);
    bA(a, h, m);
  }
}
const Wt = (a) => !!(a && a.getVelocity);
function xA(a) {
  return !!(Wt(a) && a.add);
}
function Yf(a, l) {
  const r = a.getValue("willChange");
  if (xA(r))
    return r.add(l);
  if (!r && bi.WillChange) {
    const o = new bi.WillChange("auto");
    a.addValue("willChange", o), o.add(l);
  }
}
function bh(a) {
  return a.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const MA = "framerAppearId", Rv = "data-" + bh(MA);
function Nv(a) {
  return a.props[Rv];
}
function DA({ protectedKeys: a, needsAnimating: l }, r) {
  const o = a.hasOwnProperty(r) && l[r] !== !0;
  return l[r] = !1, o;
}
function _v(a, l, { delay: r = 0, transitionOverride: o, type: c } = {}) {
  let { transition: d, transitionEnd: h, ...m } = l;
  const v = a.getDefaultTransition();
  d = d ? Cv(d, v) : v;
  const S = d == null ? void 0 : d.reduceMotion, p = d == null ? void 0 : d.skipAnimations;
  o && (d = o);
  const g = [], T = c && a.animationState && a.animationState.getState()[c], z = d == null ? void 0 : d.path;
  z && z.animateVisualElement(a, m, d, r, g);
  for (const N in m) {
    const U = a.getValue(N, a.latestValues[N] ?? null), w = m[N];
    if (w === void 0 || T && DA(T, N))
      continue;
    const H = {
      delay: r,
      ...vh(d || {}, N)
    };
    p && (H.skipAnimations = !0);
    const j = U.get();
    if (j !== void 0 && !U.isAnimating() && !Array.isArray(w) && w === j && !H.velocity) {
      vt.update(() => U.set(w));
      continue;
    }
    let G = !1;
    if (window.MotionHandoffAnimation) {
      const ct = Nv(a);
      if (ct) {
        const Z = window.MotionHandoffAnimation(ct, N, vt);
        Z !== null && (H.startTime = Z, G = !0);
      }
    }
    Yf(a, N);
    const X = S ?? a.shouldReduceMotion;
    U.start(Sh(N, U, w, X && zv.has(N) ? { type: !1 } : H, a, G));
    const et = U.animation;
    et && g.push(et);
  }
  if (h) {
    const N = () => vt.update(() => {
      h && AA(a, h);
    });
    g.length ? Promise.all(g).then(N) : N();
  }
  return g;
}
function Gf(a, l, r = {}) {
  var v;
  const o = Ii(a, l, r.type === "exit" ? (v = a.presenceContext) == null ? void 0 : v.custom : void 0);
  let { transition: c = a.getDefaultTransition() || {} } = o || {};
  r.transitionOverride && (c = r.transitionOverride);
  const d = o ? () => Promise.all(_v(a, o, r)) : () => Promise.resolve(), h = a.variantChildren && a.variantChildren.size ? (S = 0) => {
    const { delayChildren: p = 0, staggerChildren: g, staggerDirection: T } = c;
    return CA(a, l, S, p, g, T, r);
  } : () => Promise.resolve(), { when: m } = c;
  if (m) {
    const [S, p] = m === "beforeChildren" ? [d, h] : [h, d];
    return S().then(() => p());
  } else
    return Promise.all([d(), h(r.delay)]);
}
function CA(a, l, r = 0, o = 0, c = 0, d = 1, h) {
  const m = [];
  for (const v of a.variantChildren)
    v.notify("AnimationStart", l), m.push(Gf(v, l, {
      ...h,
      delay: r + (typeof o == "function" ? 0 : o) + Dv(a.variantChildren, v, o, c, d)
    }).then(() => v.notify("AnimationComplete", l)));
  return Promise.all(m);
}
function OA(a, l, r = {}) {
  a.notify("AnimationStart", l);
  let o;
  if (Array.isArray(l)) {
    const c = l.map((d) => Gf(a, d, r));
    o = Promise.all(c);
  } else if (typeof l == "string")
    o = Gf(a, l, r);
  else {
    const c = typeof l == "function" ? Ii(a, l, r.custom) : l;
    o = Promise.all(_v(a, c, r));
  }
  return o.then(() => {
    a.notify("AnimationComplete", l);
  });
}
const zA = {
  test: (a) => a === "auto",
  parse: (a) => a
}, Vv = (a) => (l) => l.test(a), wv = [$a, F, Mn, Xn, iE, nE, zA], z0 = (a) => wv.find(Vv(a));
function RA(a) {
  return typeof a == "number" ? a === 0 : a !== null ? a === "none" || a === "0" || Zp(a) : !0;
}
const NA = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function _A(a) {
  const [l, r] = a.slice(0, -1).split("(");
  if (l === "drop-shadow")
    return a;
  const [o] = r.match(rh) || [];
  if (!o)
    return a;
  const c = r.replace(o, "");
  let d = NA.has(l) ? 1 : 0;
  return o !== r && (d *= 100), l + "(" + d + c + ")";
}
const VA = /\b([a-z-]*)\(.*?\)/gu, qf = {
  ...on,
  getAnimatableNone: (a) => {
    const l = a.match(VA);
    return l ? l.map(_A).join(" ") : a;
  }
}, Xf = {
  ...on,
  getAnimatableNone: (a) => {
    const l = on.parse(a);
    return on.createTransformer(a)(l.map((o) => typeof o == "number" ? 0 : typeof o == "object" ? { ...o, alpha: 1 } : o));
  }
}, R0 = {
  ...$a,
  transform: Math.round
}, wA = {
  rotate: Xn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Xn,
  rotateX: Xn,
  rotateY: Xn,
  rotateZ: Xn,
  scale: Ku,
  scaleX: Ku,
  scaleY: Ku,
  scaleZ: Ku,
  skew: Xn,
  skewX: Xn,
  skewY: Xn,
  distance: F,
  translateX: F,
  translateY: F,
  translateZ: F,
  x: F,
  y: F,
  z: F,
  perspective: F,
  transformPerspective: F,
  opacity: ss,
  originX: g0,
  originY: g0,
  originZ: F
}, oo = {
  // Border props
  borderWidth: F,
  borderTopWidth: F,
  borderRightWidth: F,
  borderBottomWidth: F,
  borderLeftWidth: F,
  borderRadius: F,
  borderTopLeftRadius: F,
  borderTopRightRadius: F,
  borderBottomRightRadius: F,
  borderBottomLeftRadius: F,
  // Positioning props
  width: F,
  maxWidth: F,
  height: F,
  maxHeight: F,
  top: F,
  right: F,
  bottom: F,
  left: F,
  inset: F,
  insetBlock: F,
  insetBlockStart: F,
  insetBlockEnd: F,
  insetInline: F,
  insetInlineStart: F,
  insetInlineEnd: F,
  // Spacing props
  padding: F,
  paddingTop: F,
  paddingRight: F,
  paddingBottom: F,
  paddingLeft: F,
  paddingBlock: F,
  paddingBlockStart: F,
  paddingBlockEnd: F,
  paddingInline: F,
  paddingInlineStart: F,
  paddingInlineEnd: F,
  margin: F,
  marginTop: F,
  marginRight: F,
  marginBottom: F,
  marginLeft: F,
  marginBlock: F,
  marginBlockStart: F,
  marginBlockEnd: F,
  marginInline: F,
  marginInlineStart: F,
  marginInlineEnd: F,
  // Typography
  fontSize: F,
  // Misc
  backgroundPositionX: F,
  backgroundPositionY: F,
  ...wA,
  zIndex: R0,
  // SVG
  fillOpacity: ss,
  strokeOpacity: ss,
  numOctaves: R0
}, UA = {
  ...oo,
  // Color props
  color: Ft,
  backgroundColor: Ft,
  outlineColor: Ft,
  fill: Ft,
  stroke: Ft,
  // Border props
  borderColor: Ft,
  borderTopColor: Ft,
  borderRightColor: Ft,
  borderBottomColor: Ft,
  borderLeftColor: Ft,
  filter: qf,
  WebkitFilter: qf,
  mask: Xf,
  WebkitMask: Xf
}, Uv = (a) => UA[a], BA = /* @__PURE__ */ new Set([qf, Xf]);
function Bv(a, l) {
  let r = Uv(a);
  return BA.has(r) || (r = on), r.getAnimatableNone ? r.getAnimatableNone(l) : void 0;
}
const HA = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function LA(a, l, r) {
  let o = 0, c;
  for (; o < a.length && !c; ) {
    const d = a[o];
    typeof d == "string" && !HA.has(d) && Wa(d).values.length && (c = a[o]), o++;
  }
  if (c && r)
    for (const d of l)
      a[d] = Bv(r, c);
}
class jA extends yh {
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
      if (typeof g == "string" && (g = g.trim(), oh(g))) {
        const T = Ov(g, r.current);
        T !== void 0 && (l[p] = T), p === l.length - 1 && (this.finalKeyframe = g);
      }
    }
    if (this.resolveNoneKeyframes(), !zv.has(o) || l.length !== 2)
      return;
    const [c, d] = l, h = z0(c), m = z0(d), v = y0(c), S = y0(d);
    if (v !== S && Ti[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== m)
      if (x0(h) && x0(m))
        for (let p = 0; p < l.length; p++) {
          const g = l[p];
          typeof g == "string" && (l[p] = parseFloat(g));
        }
      else Ti[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: r } = this, o = [];
    for (let c = 0; c < l.length; c++)
      (l[c] === null || RA(l[c])) && o.push(c);
    o.length && LA(l, o, r);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: r, name: o } = this;
    if (!l || !l.current)
      return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Ti[o](l.measureViewportBox(), window.getComputedStyle(l.current)), r[0] = this.measuredOrigin;
    const c = r[r.length - 1];
    c !== void 0 && l.getValue(o, c).jump(c, !1);
  }
  measureEndState() {
    var m;
    const { element: l, name: r, unresolvedKeyframes: o } = this;
    if (!l || !l.current)
      return;
    const c = l.getValue(r);
    c && c.jump(this.measuredOrigin, !1);
    const d = o.length - 1, h = o[d];
    o[d] = Ti[r](l.measureViewportBox(), window.getComputedStyle(l.current)), h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h), (m = this.removedTransforms) != null && m.length && this.removedTransforms.forEach(([v, S]) => {
      l.getValue(v).set(S);
    }), this.resolveNoneKeyframes();
  }
}
const Eh = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Hv(a, l, r) {
  if (a == null)
    return [];
  if (a instanceof EventTarget)
    return [a];
  if (typeof a == "string") {
    const c = document.querySelectorAll(a);
    return c ? Array.from(c) : [];
  }
  return Array.from(a).filter((o) => o != null);
}
const Qf = (a, l) => l && typeof a == "number" ? l.transform(a) : a;
function Lv(a) {
  return Qp(a) && "offsetHeight" in a && !("ownerSVGElement" in a);
}
const { schedule: Ia, cancel: jv } = /* @__PURE__ */ iv(queueMicrotask, !1), sn = {
  x: !1,
  y: !1
};
function Yv() {
  return sn.x || sn.y;
}
function YA(a) {
  return a === "x" || a === "y" ? sn[a] ? null : (sn[a] = !0, () => {
    sn[a] = !1;
  }) : sn.x || sn.y ? null : (sn.x = sn.y = !0, () => {
    sn.x = sn.y = !1;
  });
}
function Gv(a, l) {
  const r = Hv(a), o = new AbortController(), c = {
    passive: !0,
    ...l,
    signal: o.signal
  };
  return [r, c, () => o.abort()];
}
function GA(a) {
  return !(a.pointerType === "touch" || Yv());
}
function qA(a, l, r = {}) {
  const [o, c, d] = Gv(a, r);
  return o.forEach((h) => {
    let m = !1, v = !1, S;
    const p = () => {
      h.removeEventListener("pointerleave", N);
    }, g = (w) => {
      S && (S(w), S = void 0), p();
    }, T = (w) => {
      m = !1, window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), v && (v = !1, g(w));
    }, z = () => {
      m = !0, window.addEventListener("pointerup", T, c), window.addEventListener("pointercancel", T, c);
    }, N = (w) => {
      if (w.pointerType !== "touch") {
        if (m) {
          v = !0;
          return;
        }
        g(w);
      }
    }, U = (w) => {
      if (!GA(w))
        return;
      v = !1;
      const H = l(h, w);
      typeof H == "function" && (S = H, h.addEventListener("pointerleave", N, c));
    };
    h.addEventListener("pointerenter", U, c), h.addEventListener("pointerdown", z, c);
  }), d;
}
const qv = (a, l) => l ? a === l ? !0 : qv(a, l.parentElement) : !1, Ah = (a) => a.pointerType === "mouse" ? typeof a.button != "number" || a.button <= 0 : a.isPrimary !== !1, XA = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function QA(a) {
  return XA.has(a.tagName) || a.isContentEditable === !0;
}
const ZA = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function KA(a) {
  return ZA.has(a.tagName) || a.isContentEditable === !0;
}
const Iu = /* @__PURE__ */ new WeakSet();
function N0(a) {
  return (l) => {
    l.key === "Enter" && a(l);
  };
}
function yf(a, l) {
  a.dispatchEvent(new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 }));
}
const JA = (a, l) => {
  const r = a.currentTarget;
  if (!r)
    return;
  const o = N0(() => {
    if (Iu.has(r))
      return;
    yf(r, "down");
    const c = N0(() => {
      yf(r, "up");
    }), d = () => yf(r, "cancel");
    r.addEventListener("keyup", c, l), r.addEventListener("blur", d, l);
  });
  r.addEventListener("keydown", o, l), r.addEventListener("blur", () => r.removeEventListener("keydown", o), l);
};
function _0(a) {
  return Ah(a) && !Yv();
}
const V0 = /* @__PURE__ */ new WeakSet();
function FA(a, l, r = {}) {
  const [o, c, d] = Gv(a, r), h = (m) => {
    const v = m.currentTarget;
    if (!_0(m) || V0.has(m))
      return;
    Iu.add(v), r.stopPropagation && V0.add(m);
    const S = l(v, m), p = { ...c, capture: !0 }, g = (N, U) => {
      window.removeEventListener("pointerup", T, p), window.removeEventListener("pointercancel", z, p), Iu.has(v) && Iu.delete(v), _0(N) && typeof S == "function" && S(N, { success: U });
    }, T = (N) => {
      g(N, v === window || v === document || r.useGlobalTarget || qv(v, N.target));
    }, z = (N) => {
      g(N, !1);
    };
    window.addEventListener("pointerup", T, p), window.addEventListener("pointercancel", z, p);
  };
  return o.forEach((m) => {
    (r.useGlobalTarget ? window : m).addEventListener("pointerdown", h, c), Lv(m) && (m.addEventListener("focus", (S) => JA(S, c)), !QA(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), d;
}
function xh(a) {
  return Qp(a) && "ownerSVGElement" in a;
}
const $u = /* @__PURE__ */ new WeakMap();
let Si;
const Xv = (a, l, r) => (o, c) => c && c[0] ? c[0][a + "Size"] : xh(o) && "getBBox" in o ? o.getBBox()[l] : o[r], PA = /* @__PURE__ */ Xv("inline", "width", "offsetWidth"), kA = /* @__PURE__ */ Xv("block", "height", "offsetHeight");
function WA({ target: a, borderBoxSize: l }) {
  var r;
  (r = $u.get(a)) == null || r.forEach((o) => {
    o(a, {
      get width() {
        return PA(a, l);
      },
      get height() {
        return kA(a, l);
      }
    });
  });
}
function IA(a) {
  a.forEach(WA);
}
function $A() {
  typeof ResizeObserver > "u" || (Si = new ResizeObserver(IA));
}
function t2(a, l) {
  Si || $A();
  const r = Hv(a);
  return r.forEach((o) => {
    let c = $u.get(o);
    c || (c = /* @__PURE__ */ new Set(), $u.set(o, c)), c.add(l), Si == null || Si.observe(o);
  }), () => {
    r.forEach((o) => {
      const c = $u.get(o);
      c == null || c.delete(l), c != null && c.size || Si == null || Si.unobserve(o);
    });
  };
}
const to = /* @__PURE__ */ new Set();
let Ja;
function e2() {
  Ja = () => {
    const a = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    to.forEach((l) => l(a));
  }, window.addEventListener("resize", Ja);
}
function n2(a) {
  return to.add(a), Ja || e2(), () => {
    to.delete(a), !to.size && typeof Ja == "function" && (window.removeEventListener("resize", Ja), Ja = void 0);
  };
}
function Zf(a, l) {
  return typeof a == "function" ? n2(a) : t2(a, l);
}
function Qv(a, l) {
  let r;
  const o = () => {
    const { currentTime: c } = l, h = (c === null ? 0 : c.value) / 100;
    r !== h && a(h), r = h;
  };
  return vt.preUpdate(o, !0), () => ke(o);
}
function i2(a) {
  return xh(a) && a.tagName === "svg";
}
function a2(...a) {
  const l = !Array.isArray(a[0]), r = l ? 0 : -1, o = a[0 + r], c = a[1 + r], d = a[2 + r], h = a[3 + r], m = dh(c, d, h);
  return l ? m(o) : m;
}
function l2(a, l, r = {}) {
  const o = a.get();
  let c = null, d = o, h;
  const m = typeof o == "string" ? o.replace(/[\d.-]/g, "") : void 0, v = () => {
    c && (c.stop(), c = null), a.animation = void 0;
  }, S = () => {
    const g = w0(a.get()), T = w0(d);
    if (g === T) {
      v();
      return;
    }
    const z = c ? c.getGeneratorVelocity() : a.getVelocity();
    v(), c = new us({
      keyframes: [g, T],
      velocity: z,
      // Default to spring if no type specified (matches useSpring behavior)
      type: "spring",
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...r,
      onUpdate: h
    });
  }, p = () => {
    var g;
    S(), a.animation = c ?? void 0, (g = a.events.animationStart) == null || g.notify(), c == null || c.then(() => {
      var T;
      a.animation = void 0, (T = a.events.animationComplete) == null || T.notify();
    });
  };
  if (a.attach((g, T) => {
    d = g, h = (z) => T(gf(z, m)), vt.postRender(p);
  }, v), Wt(l)) {
    let g = r.skipInitialAnimation === !0;
    const T = l.on("change", (N) => {
      g ? (g = !1, a.jump(gf(N, m), !1)) : a.set(gf(N, m));
    }), z = a.on("destroy", T);
    return () => {
      T(), z();
    };
  }
  return v;
}
function gf(a, l) {
  return l ? a + l : a;
}
function w0(a) {
  return typeof a == "number" ? a : parseFloat(a);
}
const s2 = [...wv, Ft, on], u2 = (a) => s2.find(Vv(a)), U0 = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Fa = () => ({
  x: U0(),
  y: U0()
}), B0 = () => ({ min: 0, max: 0 }), kt = () => ({
  x: B0(),
  y: B0()
}), o2 = /* @__PURE__ */ new WeakMap();
function po(a) {
  return a !== null && typeof a == "object" && typeof a.start == "function";
}
function os(a) {
  return typeof a == "string" || Array.isArray(a);
}
const Mh = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Dh = ["initial", ...Mh];
function vo(a) {
  return po(a.animate) || Dh.some((l) => os(a[l]));
}
function Zv(a) {
  return !!(vo(a) || a.variants);
}
function r2(a, l, r) {
  for (const o in l) {
    const c = l[o], d = r[o];
    if (Wt(c))
      a.addValue(o, c);
    else if (Wt(d))
      a.addValue(o, un(c, { owner: a }));
    else if (d !== c)
      if (a.hasValue(o)) {
        const h = a.getValue(o);
        h.liveStyle === !0 ? h.jump(c) : h.hasAnimated || h.set(c);
      } else {
        const h = a.getStaticValue(o);
        a.addValue(o, un(h !== void 0 ? h : c, { owner: a }));
      }
  }
  for (const o in r)
    l[o] === void 0 && a.removeValue(o);
  return l;
}
const Kf = { current: null }, Kv = { current: !1 }, c2 = typeof window < "u";
function f2() {
  if (Kv.current = !0, !!c2)
    if (window.matchMedia) {
      const a = window.matchMedia("(prefers-reduced-motion)"), l = () => Kf.current = a.matches;
      a.addEventListener("change", l), l();
    } else
      Kf.current = !1;
}
const H0 = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let ro = {};
function Jv(a) {
  ro = a;
}
function h2() {
  return ro;
}
class d2 {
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
  constructor({ parent: l, props: r, presenceContext: o, reducedMotionConfig: c, skipAnimations: d, blockInitialAnimation: h, visualState: m }, v = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = yh, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const z = Se.now();
      this.renderScheduledAt < z && (this.renderScheduledAt = z, vt.render(this.render, !1, !0));
    };
    const { latestValues: S, renderState: p } = m;
    this.latestValues = S, this.baseTarget = { ...S }, this.initialValues = r.initial ? { ...S } : {}, this.renderState = p, this.parent = l, this.props = r, this.presenceContext = o, this.depth = l ? l.depth + 1 : 0, this.reducedMotionConfig = c, this.skipAnimationsConfig = d, this.options = v, this.blockInitialAnimation = !!h, this.isControllingVariants = vo(r), this.isVariantNode = Zv(r), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(l && l.current);
    const { willChange: g, ...T } = this.scrapeMotionValuesFromProps(r, {}, this);
    for (const z in T) {
      const N = T[z];
      S[z] !== void 0 && Wt(N) && N.set(S[z]);
    }
  }
  mount(l) {
    var r, o;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        (r = this.values.get(c)) == null || r.jump(this.initialValues[c]), this.latestValues[c] = this.initialValues[c];
    this.current = l, o2.set(l, this), this.projection && !this.projection.instance && this.projection.mount(l), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((c, d) => this.bindToMotionValue(d, c)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Kv.current || f2(), this.shouldReduceMotion = Kf.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (o = this.parent) == null || o.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var l;
    this.projection && this.projection.unmount(), ke(this.notifyUpdate), ke(this.render), this.valueSubscriptions.forEach((r) => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (l = this.parent) == null || l.removeChild(this);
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
    if (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(), r.accelerate && Mv.has(l) && this.current instanceof HTMLElement) {
      const { factory: h, keyframes: m, times: v, ease: S, duration: p } = r.accelerate, g = new Av({
        element: this.current,
        name: l,
        keyframes: m,
        times: v,
        ease: S,
        duration: /* @__PURE__ */ Oe(p)
      }), T = h(g);
      this.valueSubscriptions.set(l, () => {
        T(), g.cancel();
      });
      return;
    }
    const o = el.has(l);
    o && this.onBindTransform && this.onBindTransform();
    const c = r.on("change", (h) => {
      this.latestValues[l] = h, this.props.onUpdate && vt.preRender(this.notifyUpdate), o && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (l in ro) {
      const r = ro[l];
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
    for (let o = 0; o < H0.length; o++) {
      const c = H0[o];
      this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
      const d = "on" + c, h = l[d];
      h && (this.propEventSubscriptions[c] = this.on(c, h));
    }
    this.prevMotionValues = r2(this, this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return o === void 0 && r !== void 0 && (o = un(r === null ? void 0 : r, { owner: this }), this.addValue(l, o)), o;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(l, r) {
    let o = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
    return o != null && (typeof o == "string" && (Xp(o) || Zp(o)) ? o = parseFloat(o) : !u2(o) && on.test(r) && (o = Bv(l, r)), this.setBaseTarget(l, Wt(o) ? o.get() : o)), Wt(o) ? o.get() : o;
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
      const h = Th(this.props, r, (d = this.presenceContext) == null ? void 0 : d.custom);
      h && (o = h[l]);
    }
    if (r && o !== void 0)
      return o;
    const c = this.getBaseTargetFromProps(this.props, l);
    return c !== void 0 && !Wt(c) ? c : this.initialValues[l] !== void 0 && o === void 0 ? void 0 : this.baseTarget[l];
  }
  on(l, r) {
    return this.events[l] || (this.events[l] = new ah()), this.events[l].add(r);
  }
  notify(l, ...r) {
    this.events[l] && this.events[l].notify(...r);
  }
  scheduleRenderMicrotask() {
    Ia.render(this.render);
  }
}
class Fv extends d2 {
  constructor() {
    super(...arguments), this.KeyframeResolver = jA;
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
    Wt(l) && (this.childSubscription = l.on("change", (r) => {
      this.current && (this.current.textContent = `${r}`);
    }));
  }
}
class Ei {
  constructor(l) {
    this.isMounted = !1, this.node = l;
  }
  update() {
  }
}
function Pv({ top: a, left: l, right: r, bottom: o }) {
  return {
    x: { min: l, max: r },
    y: { min: a, max: o }
  };
}
function m2({ x: a, y: l }) {
  return { top: l.min, right: a.max, bottom: l.max, left: a.min };
}
function y2(a, l) {
  if (!l)
    return a;
  const r = l({ x: a.left, y: a.top }), o = l({ x: a.right, y: a.bottom });
  return {
    top: r.y,
    left: r.x,
    bottom: o.y,
    right: o.x
  };
}
function pf(a) {
  return a === void 0 || a === 1;
}
function Jf({ scale: a, scaleX: l, scaleY: r }) {
  return !pf(a) || !pf(l) || !pf(r);
}
function Fi(a) {
  return Jf(a) || kv(a) || a.z || a.rotate || a.rotateX || a.rotateY || a.skewX || a.skewY;
}
function kv(a) {
  return L0(a.x) || L0(a.y);
}
function L0(a) {
  return a && a !== "0%";
}
function co(a, l, r) {
  const o = a - r, c = l * o;
  return r + c;
}
function j0(a, l, r, o, c) {
  return c !== void 0 && (a = co(a, c, o)), co(a, r, o) + l;
}
function Ff(a, l = 0, r = 1, o, c) {
  a.min = j0(a.min, l, r, o, c), a.max = j0(a.max, l, r, o, c);
}
function Wv(a, { x: l, y: r }) {
  Ff(a.x, l.translate, l.scale, l.originPoint), Ff(a.y, r.translate, r.scale, r.originPoint);
}
const Y0 = 0.999999999999, G0 = 1.0000000000001;
function g2(a, l, r, o = !1) {
  var m;
  const c = r.length;
  if (!c)
    return;
  l.x = l.y = 1;
  let d, h;
  for (let v = 0; v < c; v++) {
    d = r[v], h = d.projectionDelta;
    const { visualElement: S } = d.options;
    S && S.props.style && S.props.style.display === "contents" || (o && d.options.layoutScroll && d.scroll && d !== d.root && (xn(a.x, -d.scroll.offset.x), xn(a.y, -d.scroll.offset.y)), h && (l.x *= h.x.scale, l.y *= h.y.scale, Wv(a, h)), o && Fi(d.latestValues) && eo(a, d.latestValues, (m = d.layout) == null ? void 0 : m.layoutBox));
  }
  l.x < G0 && l.x > Y0 && (l.x = 1), l.y < G0 && l.y > Y0 && (l.y = 1);
}
function xn(a, l) {
  a.min += l, a.max += l;
}
function q0(a, l, r, o, c = 0.5) {
  const d = wt(a.min, a.max, c);
  Ff(a, l, r, d, o);
}
function X0(a, l) {
  return typeof a == "string" ? parseFloat(a) / 100 * (l.max - l.min) : a;
}
function eo(a, l, r) {
  const o = r ?? a;
  q0(a.x, X0(l.x, o.x), l.scaleX, l.scale, l.originX), q0(a.y, X0(l.y, o.y), l.scaleY, l.scale, l.originY);
}
function Iv(a, l) {
  return Pv(y2(a.getBoundingClientRect(), l));
}
function p2(a, l, r) {
  const o = Iv(a, r), { scroll: c } = l;
  return c && (xn(o.x, c.offset.x), xn(o.y, c.offset.y)), o;
}
const v2 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, S2 = tl.length;
function T2(a, l, r) {
  let o = "", c = !0;
  for (let h = 0; h < S2; h++) {
    const m = tl[h], v = a[m];
    if (v === void 0)
      continue;
    let S = !0;
    if (typeof v == "number")
      S = v === (m.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(v);
      S = m.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!S || r) {
      const p = Qf(v, oo[m]);
      if (!S) {
        c = !1;
        const g = v2[m] || m;
        o += `${g}(${p}) `;
      }
      r && (l[m] = p);
    }
  }
  const d = a.pathRotation;
  return d && (c = !1, o += `rotate(${Qf(d, oo.pathRotation)}) `), o = o.trim(), r ? o = r(l, c ? "" : o) : c && (o = "none"), o;
}
function Ch(a, l, r) {
  const { style: o, vars: c, transformOrigin: d } = a;
  let h = !1, m = !1;
  for (const v in l) {
    const S = l[v];
    if (el.has(v)) {
      h = !0;
      continue;
    } else if (lv(v)) {
      c[v] = S;
      continue;
    } else {
      const p = Qf(S, oo[v]);
      v.startsWith("origin") ? (m = !0, d[v] = p) : o[v] = p;
    }
  }
  if (l.transform || (h || r ? o.transform = T2(l, a.transform, r) : o.transform && (o.transform = "none")), m) {
    const { originX: v = "50%", originY: S = "50%", originZ: p = 0 } = d;
    o.transformOrigin = `${v} ${S} ${p}`;
  }
}
function $v(a, { style: l, vars: r }, o, c) {
  const d = a.style;
  let h;
  for (h in l)
    d[h] = l[h];
  c == null || c.applyProjectionStyles(d, o);
  for (h in r)
    d.setProperty(h, r[h]);
}
function Q0(a, l) {
  return l.max === l.min ? 0 : a / (l.max - l.min) * 100;
}
const Il = {
  correct: (a, l) => {
    if (!l.target)
      return a;
    if (typeof a == "string")
      if (F.test(a))
        a = parseFloat(a);
      else
        return a;
    const r = Q0(a, l.target.x), o = Q0(a, l.target.y);
    return `${r}% ${o}%`;
  }
}, b2 = {
  correct: (a, { treeScale: l, projectionDelta: r }) => {
    const o = a, c = on.parse(a);
    if (c.length > 5)
      return o;
    const d = on.createTransformer(a), h = typeof c[0] != "number" ? 1 : 0, m = r.x.scale * l.x, v = r.y.scale * l.y;
    c[0 + h] /= m, c[1 + h] /= v;
    const S = wt(m, v, 0.5);
    return typeof c[2 + h] == "number" && (c[2 + h] /= S), typeof c[3 + h] == "number" && (c[3 + h] /= S), d(c);
  }
}, Pf = {
  borderRadius: {
    ...Il,
    applyTo: [...Eh]
  },
  borderTopLeftRadius: Il,
  borderTopRightRadius: Il,
  borderBottomLeftRadius: Il,
  borderBottomRightRadius: Il,
  boxShadow: b2
};
function t1(a, { layout: l, layoutId: r }) {
  return el.has(a) || a.startsWith("origin") || (l || r !== void 0) && (!!Pf[a] || a === "opacity");
}
function Oh(a, l, r) {
  var h;
  const o = a.style, c = l == null ? void 0 : l.style, d = {};
  if (!o)
    return d;
  for (const m in o)
    (Wt(o[m]) || c && Wt(c[m]) || t1(m, a) || ((h = r == null ? void 0 : r.getValue(m)) == null ? void 0 : h.liveStyle) !== void 0) && (d[m] = o[m]);
  return d;
}
function E2(a) {
  return window.getComputedStyle(a);
}
class A2 extends Fv {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = $v;
  }
  mount(l) {
    Dn(!!l.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(l);
  }
  readValueFromInstance(l, r) {
    var o;
    if (el.has(r))
      return (o = this.projection) != null && o.isProjecting ? Vf(r) : GE(l, r);
    {
      const c = E2(l), d = (lv(r) ? c.getPropertyValue(r) : c[r]) || 0;
      return typeof d == "string" ? d.trim() : d;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: r }) {
    return Iv(l, r);
  }
  build(l, r, o) {
    Ch(l, r, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return Oh(l, r, o);
  }
}
const x2 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, M2 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function D2(a, l, r = 1, o = 0, c = !0) {
  a.pathLength = 1;
  const d = c ? x2 : M2;
  a[d.offset] = `${-o}`, a[d.array] = `${l} ${r}`;
}
const C2 = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function e1(a, {
  attrX: l,
  attrY: r,
  attrScale: o,
  pathLength: c,
  pathSpacing: d = 1,
  pathOffset: h = 0,
  // This is object creation, which we try to avoid per-frame.
  ...m
}, v, S, p) {
  if (Ch(a, m, S), v) {
    a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
    return;
  }
  a.attrs = a.style, a.style = {};
  const { attrs: g, style: T } = a;
  g.transform && (T.transform = g.transform, delete g.transform), (T.transform || g.transformOrigin) && (T.transformOrigin = g.transformOrigin ?? "50% 50%", delete g.transformOrigin), T.transform && (T.transformBox = (p == null ? void 0 : p.transformBox) ?? "fill-box", delete g.transformBox);
  for (const z of C2)
    g[z] !== void 0 && (T[z] = g[z], delete g[z]);
  l !== void 0 && (g.x = l), r !== void 0 && (g.y = r), o !== void 0 && (g.scale = o), c !== void 0 && D2(g, c, d, h, !1);
}
const n1 = /* @__PURE__ */ new Set([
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
]), i1 = (a) => typeof a == "string" && a.toLowerCase() === "svg";
function O2(a, l, r, o) {
  $v(a, l, void 0, o);
  for (const c in l.attrs)
    a.setAttribute(n1.has(c) ? c : bh(c), l.attrs[c]);
}
function a1(a, l, r) {
  const o = Oh(a, l, r);
  for (const c in a)
    if (Wt(a[c]) || Wt(l[c])) {
      const d = tl.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
      o[d] = a[c];
    }
  return o;
}
class z2 extends Fv {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = kt;
  }
  getBaseTargetFromProps(l, r) {
    return l[r];
  }
  readValueFromInstance(l, r) {
    if (el.has(r)) {
      const o = Uv(r);
      return o && o.default || 0;
    }
    return r = n1.has(r) ? r : bh(r), l.getAttribute(r);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return a1(l, r, o);
  }
  build(l, r, o) {
    e1(l, r, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(l, r, o, c) {
    O2(l, r, o, c);
  }
  mount(l) {
    this.isSVGTag = i1(l.tagName), super.mount(l);
  }
}
const R2 = Dh.length;
function l1(a) {
  if (!a)
    return;
  if (!a.isControllingVariants) {
    const r = a.parent ? l1(a.parent) || {} : {};
    return a.props.initial !== void 0 && (r.initial = a.props.initial), r;
  }
  const l = {};
  for (let r = 0; r < R2; r++) {
    const o = Dh[r], c = a.props[o];
    (os(c) || c === !1) && (l[o] = c);
  }
  return l;
}
function s1(a, l) {
  if (!Array.isArray(l))
    return !1;
  const r = l.length;
  if (r !== a.length)
    return !1;
  for (let o = 0; o < r; o++)
    if (l[o] !== a[o])
      return !1;
  return !0;
}
const N2 = [...Mh].reverse(), _2 = Mh.length;
function V2(a) {
  return (l) => Promise.all(l.map(({ animation: r, options: o }) => OA(a, r, o)));
}
function w2(a) {
  let l = V2(a), r = Z0(), o = !0, c = !1;
  const d = (S) => (p, g) => {
    var z;
    const T = Ii(a, g, S === "exit" ? (z = a.presenceContext) == null ? void 0 : z.custom : void 0);
    if (T) {
      const { transition: N, transitionEnd: U, ...w } = T;
      p = { ...p, ...w, ...U };
    }
    return p;
  };
  function h(S) {
    l = S(a);
  }
  function m(S) {
    const { props: p } = a, g = l1(a.parent) || {}, T = [], z = /* @__PURE__ */ new Set();
    let N = {}, U = 1 / 0;
    for (let H = 0; H < _2; H++) {
      const j = N2[H], G = r[j], X = p[j] !== void 0 ? p[j] : g[j], et = os(X), ct = j === S ? G.isActive : null;
      ct === !1 && (U = H);
      let Z = X === g[j] && X !== p[j] && et;
      if (Z && (o || c) && a.manuallyAnimateOnMount && (Z = !1), G.protectedKeys = { ...N }, // If it isn't active and hasn't *just* been set as inactive
      !G.isActive && ct === null || // If we didn't and don't have any defined prop for this animation type
      !X && !G.prevProp || // Or if the prop doesn't define an animation
      po(X) || typeof X == "boolean")
        continue;
      if (j === "exit" && G.isActive && ct !== !0) {
        G.prevResolvedValues && (N = {
          ...N,
          ...G.prevResolvedValues
        });
        continue;
      }
      const q = U2(G.prevProp, X);
      let zt = q || // If we're making this variant active, we want to always make it active
      j === S && G.isActive && !Z && et || // If we removed a higher-priority variant (i is in reverse order)
      H > U && et, W = !1;
      const St = Array.isArray(X) ? X : [X];
      let Rt = St.reduce(d(j), {});
      ct === !1 && (Rt = {});
      const { prevResolvedValues: de = {} } = G, It = {
        ...de,
        ...Rt
      }, Nt = (K) => {
        zt = !0, z.has(K) && (W = !0, z.delete(K)), G.needsAnimating[K] = !0;
        const ot = a.getValue(K);
        ot && (ot.liveStyle = !1);
      };
      for (const K in It) {
        const ot = Rt[K], ft = de[K];
        if (N.hasOwnProperty(K))
          continue;
        let $t = !1;
        jf(ot) && jf(ft) ? $t = !s1(ot, ft) || q : $t = ot !== ft, $t ? ot != null ? Nt(K) : z.add(K) : ot !== void 0 && z.has(K) ? Nt(K) : G.protectedKeys[K] = !0;
      }
      G.prevProp = X, G.prevResolvedValues = Rt, G.isActive && (N = { ...N, ...Rt }), (o || c) && a.blockInitialAnimation && (zt = !1);
      const L = Z && q;
      zt && (!L || W) && T.push(...St.map((K) => {
        const ot = { type: j };
        if (typeof K == "string" && (o || c) && !L && a.manuallyAnimateOnMount && a.parent) {
          const { parent: ft } = a, $t = Ii(ft, K);
          if (ft.enteringChildren && $t) {
            const { delayChildren: We } = $t.transition || {};
            ot.delay = Dv(ft.enteringChildren, a, We);
          }
        }
        return {
          animation: K,
          options: ot
        };
      }));
    }
    if (z.size) {
      const H = {};
      if (typeof p.initial != "boolean") {
        const j = Ii(a, Array.isArray(p.initial) ? p.initial[0] : p.initial);
        j && j.transition && (H.transition = j.transition);
      }
      z.forEach((j) => {
        const G = a.getBaseTarget(j), X = a.getValue(j);
        X && (X.liveStyle = !0), H[j] = G ?? null;
      }), T.push({ animation: H });
    }
    let w = !!T.length;
    return o && (p.initial === !1 || p.initial === p.animate) && !a.manuallyAnimateOnMount && (w = !1), o = !1, c = !1, w ? l(T) : Promise.resolve();
  }
  function v(S, p) {
    var T;
    if (r[S].isActive === p)
      return Promise.resolve();
    (T = a.variantChildren) == null || T.forEach((z) => {
      var N;
      return (N = z.animationState) == null ? void 0 : N.setActive(S, p);
    }), r[S].isActive = p;
    const g = m(S);
    for (const z in r)
      r[z].protectedKeys = {};
    return g;
  }
  return {
    animateChanges: m,
    setActive: v,
    setAnimateFunction: h,
    getState: () => r,
    reset: () => {
      r = Z0(), c = !0;
    }
  };
}
function U2(a, l) {
  return typeof l == "string" ? l !== a : Array.isArray(l) ? !s1(l, a) : !1;
}
function Ji(a = !1) {
  return {
    isActive: a,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Z0() {
  return {
    animate: Ji(!0),
    whileInView: Ji(),
    whileHover: Ji(),
    whileTap: Ji(),
    whileDrag: Ji(),
    whileFocus: Ji(),
    exit: Ji()
  };
}
function kf(a, l) {
  a.min = l.min, a.max = l.max;
}
function ln(a, l) {
  kf(a.x, l.x), kf(a.y, l.y);
}
function K0(a, l) {
  a.translate = l.translate, a.scale = l.scale, a.originPoint = l.originPoint, a.origin = l.origin;
}
const u1 = 1e-4, B2 = 1 - u1, H2 = 1 + u1, o1 = 0.01, L2 = 0 - o1, j2 = 0 + o1;
function Te(a) {
  return a.max - a.min;
}
function Y2(a, l, r) {
  return Math.abs(a - l) <= r;
}
function J0(a, l, r, o = 0.5) {
  a.origin = o, a.originPoint = wt(l.min, l.max, a.origin), a.scale = Te(r) / Te(l), a.translate = wt(r.min, r.max, a.origin) - a.originPoint, (a.scale >= B2 && a.scale <= H2 || isNaN(a.scale)) && (a.scale = 1), (a.translate >= L2 && a.translate <= j2 || isNaN(a.translate)) && (a.translate = 0);
}
function as(a, l, r, o) {
  J0(a.x, l.x, r.x, o ? o.originX : void 0), J0(a.y, l.y, r.y, o ? o.originY : void 0);
}
function F0(a, l, r, o = 0) {
  const c = o ? wt(r.min, r.max, o) : r.min;
  a.min = c + l.min, a.max = a.min + Te(l);
}
function G2(a, l, r, o) {
  F0(a.x, l.x, r.x, o == null ? void 0 : o.x), F0(a.y, l.y, r.y, o == null ? void 0 : o.y);
}
function P0(a, l, r, o = 0) {
  const c = o ? wt(r.min, r.max, o) : r.min;
  a.min = l.min - c, a.max = a.min + Te(l);
}
function fo(a, l, r, o) {
  P0(a.x, l.x, r.x, o == null ? void 0 : o.x), P0(a.y, l.y, r.y, o == null ? void 0 : o.y);
}
function k0(a, l, r, o, c) {
  return a -= l, a = co(a, 1 / r, o), c !== void 0 && (a = co(a, 1 / c, o)), a;
}
function q2(a, l = 0, r = 1, o = 0.5, c, d = a, h = a) {
  if (Mn.test(l) && (l = parseFloat(l), l = wt(h.min, h.max, l / 100) - h.min), typeof l != "number")
    return;
  let m = wt(d.min, d.max, o);
  a === d && (m -= l), a.min = k0(a.min, l, r, m, c), a.max = k0(a.max, l, r, m, c);
}
function W0(a, l, [r, o, c], d, h) {
  q2(a, l[r], l[o], l[c], l.scale, d, h);
}
const X2 = ["x", "scaleX", "originX"], Q2 = ["y", "scaleY", "originY"];
function I0(a, l, r, o) {
  W0(a.x, l, X2, r ? r.x : void 0, o ? o.x : void 0), W0(a.y, l, Q2, r ? r.y : void 0, o ? o.y : void 0);
}
function $0(a) {
  return a.translate === 0 && a.scale === 1;
}
function r1(a) {
  return $0(a.x) && $0(a.y);
}
function tp(a, l) {
  return a.min === l.min && a.max === l.max;
}
function Z2(a, l) {
  return tp(a.x, l.x) && tp(a.y, l.y);
}
function ep(a, l) {
  return Math.round(a.min) === Math.round(l.min) && Math.round(a.max) === Math.round(l.max);
}
function c1(a, l) {
  return ep(a.x, l.x) && ep(a.y, l.y);
}
function np(a) {
  return Te(a.x) / Te(a.y);
}
function ip(a, l) {
  return a.translate === l.translate && a.scale === l.scale && a.originPoint === l.originPoint;
}
function An(a) {
  return [a("x"), a("y")];
}
function K2(a, l, r) {
  let o = "";
  const c = a.x.translate / l.x, d = a.y.translate / l.y, h = (r == null ? void 0 : r.z) || 0;
  if ((c || d || h) && (o = `translate3d(${c}px, ${d}px, ${h}px) `), (l.x !== 1 || l.y !== 1) && (o += `scale(${1 / l.x}, ${1 / l.y}) `), r) {
    const { transformPerspective: S, rotate: p, pathRotation: g, rotateX: T, rotateY: z, skewX: N, skewY: U } = r;
    S && (o = `perspective(${S}px) ${o}`), p && (o += `rotate(${p}deg) `), g && (o += `rotate(${g}deg) `), T && (o += `rotateX(${T}deg) `), z && (o += `rotateY(${z}deg) `), N && (o += `skewX(${N}deg) `), U && (o += `skewY(${U}deg) `);
  }
  const m = a.x.scale * l.x, v = a.y.scale * l.y;
  return (m !== 1 || v !== 1) && (o += `scale(${m}, ${v})`), o || "none";
}
const J2 = Eh.length, ap = (a) => typeof a == "string" ? parseFloat(a) : a, lp = (a) => typeof a == "number" || F.test(a);
function F2(a, l, r, o, c, d) {
  c ? (a.opacity = wt(0, r.opacity ?? 1, P2(o)), a.opacityExit = wt(l.opacity ?? 1, 0, k2(o))) : d && (a.opacity = wt(l.opacity ?? 1, r.opacity ?? 1, o));
  for (let h = 0; h < J2; h++) {
    const m = Eh[h];
    let v = sp(l, m), S = sp(r, m);
    if (v === void 0 && S === void 0)
      continue;
    v || (v = 0), S || (S = 0), v === 0 || S === 0 || lp(v) === lp(S) ? (a[m] = Math.max(wt(ap(v), ap(S), o), 0), (Mn.test(S) || Mn.test(v)) && (a[m] += "%")) : a[m] = S;
  }
  (l.rotate || r.rotate) && (a.rotate = wt(l.rotate || 0, r.rotate || 0, o));
}
function sp(a, l) {
  return a[l] !== void 0 ? a[l] : a.borderRadius;
}
const P2 = /* @__PURE__ */ f1(0, 0.5, $p), k2 = /* @__PURE__ */ f1(0.5, 0.95, Ce);
function f1(a, l, r) {
  return (o) => o < a ? 0 : o > l ? 1 : r(/* @__PURE__ */ ka(a, l, o));
}
function W2(a, l, r) {
  const o = Wt(a) ? a : un(a);
  return o.start(Sh("", o, l, r)), o.animation;
}
function rs(a, l, r, o = { passive: !0 }) {
  return a.addEventListener(l, r, o), () => a.removeEventListener(l, r, o);
}
const I2 = (a, l) => a.depth - l.depth;
class $2 {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(l) {
    ih(this.children, l), this.isDirty = !0;
  }
  remove(l) {
    ao(this.children, l), this.isDirty = !0;
  }
  forEach(l) {
    this.isDirty && this.children.sort(I2), this.isDirty = !1, this.children.forEach(l);
  }
}
function tx(a, l) {
  const r = Se.now(), o = ({ timestamp: c }) => {
    const d = c - r;
    d >= l && (ke(o), a(d - l));
  };
  return vt.setup(o, !0), () => ke(o);
}
function no(a) {
  return Wt(a) ? a.get() : a;
}
class ex {
  constructor() {
    this.members = [];
  }
  add(l) {
    ih(this.members, l);
    for (let r = this.members.length - 1; r >= 0; r--) {
      const o = this.members[r];
      if (o === l || o === this.lead || o === this.prevLead)
        continue;
      const c = o.instance;
      (!c || c.isConnected === !1) && !o.snapshot && (ao(this.members, o), o.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (ao(this.members, l), l === this.prevLead && (this.prevLead = void 0), l === this.lead) {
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
const io = {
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
}, vf = ["", "X", "Y", "Z"], nx = 1e3;
let ix = 0;
function Sf(a, l, r, o) {
  const { latestValues: c } = l;
  c[a] && (r[a] = c[a], l.setStaticValue(a, 0), o && (o[a] = 0));
}
function h1(a) {
  if (a.hasCheckedOptimisedAppear = !0, a.root === a)
    return;
  const { visualElement: l } = a.options;
  if (!l)
    return;
  const r = Nv(l);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const { layout: c, layoutId: d } = a.options;
    window.MotionCancelOptimisedAnimation(r, "transform", vt, !(c || d));
  }
  const { parent: o } = a;
  o && !o.hasCheckedOptimisedAppear && h1(o);
}
function d1({ attachResizeListener: a, defaultParent: l, measureScroll: r, checkIsScrollRoot: o, resetTransform: c }) {
  return class {
    constructor(h = {}, m = l == null ? void 0 : l()) {
      this.id = ix++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(sx), this.nodes.forEach(hx), this.nodes.forEach(dx), this.nodes.forEach(ux);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = h, this.root = m ? m.root || m : this, this.path = m ? [...m.path, m] : [], this.parent = m, this.depth = m ? m.depth + 1 : 0;
      for (let v = 0; v < this.path.length; v++)
        this.path[v].shouldResetTransform = !0;
      this.root === this && (this.nodes = new $2());
    }
    addEventListener(h, m) {
      return this.eventHandlers.has(h) || this.eventHandlers.set(h, new ah()), this.eventHandlers.get(h).add(m);
    }
    notifyListeners(h, ...m) {
      const v = this.eventHandlers.get(h);
      v && v.notify(...m);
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
      this.isSVG = xh(h) && !i2(h), this.instance = h;
      const { layoutId: m, layout: v, visualElement: S } = this.options;
      if (S && !S.current && S.mount(h), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (v || m) && (this.isLayoutDirty = !0), a) {
        let p, g = 0;
        const T = () => this.root.updateBlockedByResize = !1;
        vt.read(() => {
          g = window.innerWidth;
        }), a(h, () => {
          const z = window.innerWidth;
          z !== g && (g = z, this.root.updateBlockedByResize = !0, p && p(), p = tx(T, 250), io.hasAnimatedSinceResize && (io.hasAnimatedSinceResize = !1, this.nodes.forEach(rp)));
        });
      }
      m && this.root.registerSharedNode(m, this), this.options.animate !== !1 && S && (m || v) && this.addEventListener("didUpdate", ({ delta: p, hasLayoutChanged: g, hasRelativeLayoutChanged: T, layout: z }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const N = this.options.transition || S.getDefaultTransition() || vx, { onLayoutAnimationStart: U, onLayoutAnimationComplete: w } = S.getProps(), H = !this.targetLayout || !c1(this.targetLayout, z), j = !g && T;
        if (this.options.layoutRoot || this.resumeFrom || j || g && (H || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const G = {
            ...vh(N, "layout"),
            onPlay: U,
            onComplete: w
          };
          (S.shouldReduceMotion || this.options.layoutRoot) && (G.delay = 0, G.type = !1), this.startAnimation(G), this.setAnimationOrigin(p, j, G.path);
        } else
          g || rp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = z;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), ke(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(mx), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && h1(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        g.shouldResetTransform = !0, (typeof g.latestValues.x == "string" || typeof g.latestValues.y == "string") && (g.isLayoutDirty = !0), g.updateScroll("snapshot"), g.options.layoutRoot && g.willUpdate(!1);
      }
      const { layoutId: m, layout: v } = this.options;
      if (m === void 0 && !v)
        return;
      const S = this.getTransformTemplate();
      this.prevTransformTemplateValue = S ? S(this.latestValues, "") : void 0, this.updateSnapshot(), h && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const v = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), v && this.nodes.forEach(rx), this.nodes.forEach(up);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(op);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(cx), this.nodes.forEach(fx), this.nodes.forEach(ax), this.nodes.forEach(lx)) : this.nodes.forEach(op), this.clearAllSnapshots();
      const m = Se.now();
      ae.delta = rn(0, 1e3 / 60, m - ae.timestamp), ae.timestamp = m, ae.isProcessing = !0, rf.update.process(ae), rf.preRender.process(ae), rf.render.process(ae), ae.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Ia.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(ox), this.sharedNodes.forEach(yx);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, vt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      vt.postRender(() => {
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
      const { visualElement: m } = this.options;
      m && m.notify("LayoutMeasure", this.layout.layoutBox, h ? h.layoutBox : void 0);
    }
    updateScroll(h = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === h && (m = !1), m && this.instance) {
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
      const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, m = this.projectionDelta && !r1(this.projectionDelta), v = this.getTransformTemplate(), S = v ? v(this.latestValues, "") : void 0, p = S !== this.prevTransformTemplateValue;
      h && this.instance && (m || Fi(this.latestValues) || p) && (c(this.instance, S), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(h = !0) {
      const m = this.measurePageBox();
      let v = this.removeElementScroll(m);
      return h && (v = this.removeTransform(v)), Sx(v), {
        animationId: this.root.animationId,
        measuredBox: m,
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
      const m = h.measureViewportBox();
      if (!(((S = this.scroll) == null ? void 0 : S.wasRoot) || this.path.some(Tx))) {
        const { scroll: p } = this.root;
        p && (xn(m.x, p.offset.x), xn(m.y, p.offset.y));
      }
      return m;
    }
    removeElementScroll(h) {
      var v;
      const m = kt();
      if (ln(m, h), (v = this.scroll) != null && v.wasRoot)
        return m;
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S], { scroll: g, options: T } = p;
        p !== this.root && g && T.layoutScroll && (g.wasRoot && ln(m, h), xn(m.x, g.offset.x), xn(m.y, g.offset.y));
      }
      return m;
    }
    applyTransform(h, m = !1, v) {
      var p, g;
      const S = v || kt();
      ln(S, h);
      for (let T = 0; T < this.path.length; T++) {
        const z = this.path[T];
        !m && z.options.layoutScroll && z.scroll && z !== z.root && (xn(S.x, -z.scroll.offset.x), xn(S.y, -z.scroll.offset.y)), Fi(z.latestValues) && eo(S, z.latestValues, (p = z.layout) == null ? void 0 : p.layoutBox);
      }
      return Fi(this.latestValues) && eo(S, this.latestValues, (g = this.layout) == null ? void 0 : g.layoutBox), S;
    }
    removeTransform(h) {
      var v;
      const m = kt();
      ln(m, h);
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S];
        if (!Fi(p.latestValues))
          continue;
        let g;
        p.instance && (Jf(p.latestValues) && p.updateSnapshot(), g = kt(), ln(g, p.measurePageBox())), I0(m, p.latestValues, (v = p.snapshot) == null ? void 0 : v.layoutBox, g);
      }
      return Fi(this.latestValues) && I0(m, this.latestValues), m;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ae.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(h = !1) {
      var z;
      const m = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = m.isSharedProjectionDirty);
      const v = !!this.resumingFrom || this !== m;
      if (!(h || v && this.isSharedProjectionDirty || this.isProjectionDirty || (z = this.parent) != null && z.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: p, layoutId: g } = this.options;
      if (!this.layout || !(p || g))
        return;
      this.resolvedRelativeTargetAt = ae.timestamp;
      const T = this.getClosestProjectingParent();
      T && this.linkedParentVersion !== T.layoutVersion && !T.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && T && T.layout ? this.createRelativeTarget(T, this.layout.layoutBox, T.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = kt(), this.targetWithTransforms = kt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), G2(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : ln(this.target, this.layout.layoutBox), Wv(this.target, this.targetDelta)) : ln(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && T && !!T.resumingFrom == !!this.resumingFrom && !T.options.layoutScroll && T.target && this.animationProgress !== 1 ? this.createRelativeTarget(T, this.target, T.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Jf(this.parent.latestValues) || kv(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(h, m, v) {
      this.relativeParent = h, this.linkedParentVersion = h.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = kt(), this.relativeTargetOrigin = kt(), fo(this.relativeTargetOrigin, m, v, this.options.layoutAnchor || void 0), ln(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var N;
      const h = this.getLead(), m = !!this.resumingFrom || this !== h;
      let v = !0;
      if ((this.isProjectionDirty || (N = this.parent) != null && N.isProjectionDirty) && (v = !1), m && (this.isSharedProjectionDirty || this.isTransformDirty) && (v = !1), this.resolvedRelativeTargetAt === ae.timestamp && (v = !1), v)
        return;
      const { layout: S, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(S || p))
        return;
      ln(this.layoutCorrected, this.layout.layoutBox);
      const g = this.treeScale.x, T = this.treeScale.y;
      g2(this.layoutCorrected, this.treeScale, this.path, m), h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox, h.targetWithTransforms = kt());
      const { target: z } = h;
      if (!z) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (K0(this.prevProjectionDelta.x, this.projectionDelta.x), K0(this.prevProjectionDelta.y, this.projectionDelta.y)), as(this.projectionDelta, this.layoutCorrected, z, this.latestValues), (this.treeScale.x !== g || this.treeScale.y !== T || !ip(this.projectionDelta.x, this.prevProjectionDelta.x) || !ip(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", z));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(h = !0) {
      var m;
      if ((m = this.options.visualElement) == null || m.scheduleRender(), h) {
        const v = this.getStack();
        v && v.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Fa(), this.projectionDelta = Fa(), this.projectionDeltaWithTransform = Fa();
    }
    setAnimationOrigin(h, m = !1, v) {
      const S = this.snapshot, p = S ? S.latestValues : {}, g = { ...this.latestValues }, T = Fa();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !m;
      const z = kt(), N = S ? S.source : void 0, U = this.layout ? this.layout.source : void 0, w = N !== U, H = this.getStack(), j = !H || H.members.length <= 1, G = !!(w && !j && this.options.crossfade === !0 && !this.path.some(px));
      this.animationProgress = 0;
      let X;
      const et = v == null ? void 0 : v.interpolateProjection(h);
      this.mixTargetDelta = (ct) => {
        const Z = ct / 1e3, q = et == null ? void 0 : et(Z);
        q ? (T.x.translate = q.x, T.x.scale = wt(h.x.scale, 1, Z), T.x.origin = h.x.origin, T.x.originPoint = h.x.originPoint, T.y.translate = q.y, T.y.scale = wt(h.y.scale, 1, Z), T.y.origin = h.y.origin, T.y.originPoint = h.y.originPoint) : (cp(T.x, h.x, Z), cp(T.y, h.y, Z)), this.setTargetDelta(T), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (fo(z, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), gx(this.relativeTarget, this.relativeTargetOrigin, z, Z), X && Z2(this.relativeTarget, X) && (this.isProjectionDirty = !1), X || (X = kt()), ln(X, this.relativeTarget)), w && (this.animationValues = g, F2(g, p, this.latestValues, Z, G, j)), q && q.rotate !== void 0 && (this.animationValues || (this.animationValues = g), this.animationValues.pathRotation = q.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Z;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      var m, v, S;
      this.notifyListeners("animationStart"), (m = this.currentAnimation) == null || m.stop(), (S = (v = this.resumingFrom) == null ? void 0 : v.currentAnimation) == null || S.stop(), this.pendingAnimation && (ke(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = vt.update(() => {
        io.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = un(0)), this.motionValue.jump(0, !1), this.currentAnimation = W2(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(nx), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let { targetWithTransforms: m, target: v, layout: S, latestValues: p } = h;
      if (!(!m || !v || !S)) {
        if (this !== h && this.layout && S && m1(this.options.animationType, this.layout.layoutBox, S.layoutBox)) {
          v = this.target || kt();
          const g = Te(this.layout.layoutBox.x);
          v.x.min = h.target.x.min, v.x.max = v.x.min + g;
          const T = Te(this.layout.layoutBox.y);
          v.y.min = h.target.y.min, v.y.max = v.y.min + T;
        }
        ln(m, v), eo(m, p), as(this.projectionDeltaWithTransform, this.layoutCorrected, m, p);
      }
    }
    registerSharedNode(h, m) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new ex()), this.sharedNodes.get(h).add(m);
      const S = m.options.initialPromotionConfig;
      m.promote({
        transition: S ? S.transition : void 0,
        preserveFollowOpacity: S && S.shouldPreserveFollowOpacity ? S.shouldPreserveFollowOpacity(m) : void 0
      });
    }
    isLead() {
      const h = this.getStack();
      return h ? h.lead === this : !0;
    }
    getLead() {
      var m;
      const { layoutId: h } = this.options;
      return h ? ((m = this.getStack()) == null ? void 0 : m.lead) || this : this;
    }
    getPrevLead() {
      var m;
      const { layoutId: h } = this.options;
      return h ? (m = this.getStack()) == null ? void 0 : m.prevLead : void 0;
    }
    getStack() {
      const { layoutId: h } = this.options;
      if (h)
        return this.root.sharedNodes.get(h);
    }
    promote({ needsReset: h, transition: m, preserveFollowOpacity: v } = {}) {
      const S = this.getStack();
      S && S.promote(this, v), h && (this.projectionDelta = void 0, this.needsReset = !0), m && this.setOptions({ transition: m });
    }
    relegate() {
      const h = this.getStack();
      return h ? h.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: h } = this.options;
      if (!h)
        return;
      let m = !1;
      const { latestValues: v } = h;
      if ((v.z || v.rotate || v.rotateX || v.rotateY || v.rotateZ || v.skewX || v.skewY) && (m = !0), !m)
        return;
      const S = {};
      v.z && Sf("z", h, S, this.animationValues);
      for (let p = 0; p < vf.length; p++)
        Sf(`rotate${vf[p]}`, h, S, this.animationValues), Sf(`skew${vf[p]}`, h, S, this.animationValues);
      h.render();
      for (const p in S)
        h.setStaticValue(p, S[p]), this.animationValues && (this.animationValues[p] = S[p]);
      h.scheduleRender();
    }
    applyProjectionStyles(h, m) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        h.visibility = "hidden";
        return;
      }
      const v = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, h.visibility = "", h.opacity = "", h.pointerEvents = no(m == null ? void 0 : m.pointerEvents) || "", h.transform = v ? v(this.latestValues, "") : "none";
        return;
      }
      const S = this.getLead();
      if (!this.projectionDelta || !this.layout || !S.target) {
        this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, h.pointerEvents = no(m == null ? void 0 : m.pointerEvents) || ""), this.hasProjected && !Fi(this.latestValues) && (h.transform = v ? v({}, "") : "none", this.hasProjected = !1);
        return;
      }
      h.visibility = "";
      const p = S.animationValues || S.latestValues;
      this.applyTransformsToTarget();
      let g = K2(this.projectionDeltaWithTransform, this.treeScale, p);
      v && (g = v(p, g)), h.transform = g;
      const { x: T, y: z } = this.projectionDelta;
      h.transformOrigin = `${T.origin * 100}% ${z.origin * 100}% 0`, S.animationValues ? h.opacity = S === this ? p.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : p.opacityExit : h.opacity = S === this ? p.opacity !== void 0 ? p.opacity : "" : p.opacityExit !== void 0 ? p.opacityExit : 0;
      for (const N in Pf) {
        if (p[N] === void 0)
          continue;
        const { correct: U, applyTo: w, isCSSVariable: H } = Pf[N], j = g === "none" ? p[N] : U(p[N], S);
        if (w) {
          const G = w.length;
          for (let X = 0; X < G; X++)
            h[w[X]] = j;
        } else
          H ? this.options.visualElement.renderState.vars[N] = j : h[N] = j;
      }
      this.options.layoutId && (h.pointerEvents = S === this ? no(m == null ? void 0 : m.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((h) => {
        var m;
        return (m = h.currentAnimation) == null ? void 0 : m.stop();
      }), this.root.nodes.forEach(up), this.root.sharedNodes.clear();
    }
  };
}
function ax(a) {
  a.updateLayout();
}
function lx(a) {
  var r;
  const l = ((r = a.resumeFrom) == null ? void 0 : r.snapshot) || a.snapshot;
  if (a.isLead() && a.layout && l && a.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: c } = a.layout, { animationType: d } = a.options, h = l.source !== a.layout.source;
    if (d === "size")
      An((g) => {
        const T = h ? l.measuredBox[g] : l.layoutBox[g], z = Te(T);
        T.min = o[g].min, T.max = T.min + z;
      });
    else if (d === "x" || d === "y") {
      const g = d === "x" ? "y" : "x";
      kf(h ? l.measuredBox[g] : l.layoutBox[g], o[g]);
    } else m1(d, l.layoutBox, o) && An((g) => {
      const T = h ? l.measuredBox[g] : l.layoutBox[g], z = Te(o[g]);
      T.max = T.min + z, a.relativeTarget && !a.currentAnimation && (a.isProjectionDirty = !0, a.relativeTarget[g].max = a.relativeTarget[g].min + z);
    });
    const m = Fa();
    as(m, o, l.layoutBox);
    const v = Fa();
    h ? as(v, a.applyTransform(c, !0), l.measuredBox) : as(v, o, l.layoutBox);
    const S = !r1(m);
    let p = !1;
    if (!a.resumeFrom) {
      const g = a.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: T, layout: z } = g;
        if (T && z) {
          const N = a.options.layoutAnchor || void 0, U = kt();
          fo(U, l.layoutBox, T.layoutBox, N);
          const w = kt();
          fo(w, o, z.layoutBox, N), c1(U, w) || (p = !0), g.options.layoutRoot && (a.relativeTarget = w, a.relativeTargetOrigin = U, a.relativeParent = g);
        }
      }
    }
    a.notifyListeners("didUpdate", {
      layout: o,
      snapshot: l,
      delta: v,
      layoutDelta: m,
      hasLayoutChanged: S,
      hasRelativeLayoutChanged: p
    });
  } else if (a.isLead()) {
    const { onExitComplete: o } = a.options;
    o && o();
  }
  a.options.transition = void 0;
}
function sx(a) {
  a.parent && (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty), a.isSharedProjectionDirty || (a.isSharedProjectionDirty = !!(a.isProjectionDirty || a.parent.isProjectionDirty || a.parent.isSharedProjectionDirty)), a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty));
}
function ux(a) {
  a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1;
}
function ox(a) {
  a.clearSnapshot();
}
function up(a) {
  a.clearMeasurements();
}
function rx(a) {
  a.isLayoutDirty = !0, a.updateLayout();
}
function op(a) {
  a.isLayoutDirty = !1;
}
function cx(a) {
  a.isAnimationBlocked && a.layout && !a.isLayoutDirty && (a.snapshot = a.layout, a.isLayoutDirty = !0);
}
function fx(a) {
  const { visualElement: l } = a.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"), a.resetTransform();
}
function rp(a) {
  a.finishAnimation(), a.targetDelta = a.relativeTarget = a.target = void 0, a.isProjectionDirty = !0;
}
function hx(a) {
  a.resolveTargetDelta();
}
function dx(a) {
  a.calcProjection();
}
function mx(a) {
  a.resetSkewAndRotation();
}
function yx(a) {
  a.removeLeadSnapshot();
}
function cp(a, l, r) {
  a.translate = wt(l.translate, 0, r), a.scale = wt(l.scale, 1, r), a.origin = l.origin, a.originPoint = l.originPoint;
}
function fp(a, l, r, o) {
  a.min = wt(l.min, r.min, o), a.max = wt(l.max, r.max, o);
}
function gx(a, l, r, o) {
  fp(a.x, l.x, r.x, o), fp(a.y, l.y, r.y, o);
}
function px(a) {
  return a.animationValues && a.animationValues.opacityExit !== void 0;
}
const vx = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, hp = (a) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(a), dp = hp("applewebkit/") && !hp("chrome/") ? Math.round : Ce;
function mp(a) {
  a.min = dp(a.min), a.max = dp(a.max);
}
function Sx(a) {
  mp(a.x), mp(a.y);
}
function m1(a, l, r) {
  return a === "position" || a === "preserve-aspect" && !Y2(np(l), np(r), 0.2);
}
function Tx(a) {
  var l;
  return a !== a.root && ((l = a.scroll) == null ? void 0 : l.wasRoot);
}
const bx = d1({
  attachResizeListener: (a, l) => rs(a, "resize", l),
  measureScroll: () => {
    var a, l;
    return {
      x: document.documentElement.scrollLeft || ((a = document.body) == null ? void 0 : a.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((l = document.body) == null ? void 0 : l.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), Tf = {
  current: void 0
}, y1 = d1({
  measureScroll: (a) => ({
    x: a.scrollLeft,
    y: a.scrollTop
  }),
  defaultParent: () => {
    if (!Tf.current) {
      const a = new bx({});
      a.mount(window), a.setOptions({ layoutScroll: !0 }), Tf.current = a;
    }
    return Tf.current;
  },
  resetTransform: (a, l) => {
    a.style.transform = l !== void 0 ? l : "none";
  },
  checkIsScrollRoot: (a) => window.getComputedStyle(a).position === "fixed"
}), So = tt.createContext({
  transformPagePoint: (a) => a,
  isStatic: !1,
  reducedMotion: "never"
});
function Ex(a = !0) {
  const l = tt.useContext(nh);
  if (l === null)
    return [!0, null];
  const { isPresent: r, onExitComplete: o, register: c } = l, d = tt.useId();
  tt.useEffect(() => {
    if (a)
      return c(d);
  }, [a]);
  const h = tt.useCallback(() => a && o && o(d), [d, o, a]);
  return !r && o ? [!1, h] : [!0];
}
const g1 = tt.createContext({ strict: !1 }), yp = {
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
let gp = !1;
function Ax() {
  if (gp)
    return;
  const a = {};
  for (const l in yp)
    a[l] = {
      isEnabled: (r) => yp[l].some((o) => !!r[o])
    };
  Jv(a), gp = !0;
}
function p1() {
  return Ax(), h2();
}
function xx(a) {
  const l = p1();
  for (const r in a)
    l[r] = {
      ...l[r],
      ...a[r]
    };
  Jv(l);
}
const Mx = /* @__PURE__ */ new Set([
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
function ho(a) {
  return a.startsWith("while") || a.startsWith("drag") && a !== "draggable" || a.startsWith("layout") || a.startsWith("onTap") || a.startsWith("onPan") || a.startsWith("onLayout") || Mx.has(a);
}
let v1 = (a) => !ho(a);
function Dx(a) {
  typeof a == "function" && (v1 = (l) => l.startsWith("on") ? !ho(l) : a(l));
}
try {
  Dx(require("@emotion/is-prop-valid").default);
} catch {
}
function Cx(a, l, r) {
  const o = {};
  for (const c in a)
    c === "values" && typeof a.values == "object" || Wt(a[c]) || (v1(c) || r === !0 && ho(c) || !l && !ho(c) || // If trying to use native HTML drag events, forward drag listeners
    a.draggable && c.startsWith("onDrag")) && (o[c] = a[c]);
  return o;
}
const To = /* @__PURE__ */ tt.createContext({});
function Ox(a, l) {
  if (vo(a)) {
    const { initial: r, animate: o } = a;
    return {
      initial: r === !1 || os(r) ? r : void 0,
      animate: os(o) ? o : void 0
    };
  }
  return a.inherit !== !1 ? l : {};
}
function zx(a) {
  const { initial: l, animate: r } = Ox(a, tt.useContext(To));
  return tt.useMemo(() => ({ initial: l, animate: r }), [pp(l), pp(r)]);
}
function pp(a) {
  return Array.isArray(a) ? a.join(" ") : a;
}
const zh = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function S1(a, l, r) {
  for (const o in l)
    !Wt(l[o]) && !t1(o, r) && (a[o] = l[o]);
}
function Rx({ transformTemplate: a }, l) {
  return tt.useMemo(() => {
    const r = zh();
    return Ch(r, l, a), Object.assign({}, r.vars, r.style);
  }, [l]);
}
function Nx(a, l) {
  const r = a.style || {}, o = {};
  return S1(o, r, a), Object.assign(o, Rx(a, l)), o;
}
function _x(a, l) {
  const r = {}, o = Nx(a, l);
  return a.drag && a.dragListener !== !1 && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = a.drag === !0 ? "none" : `pan-${a.drag === "x" ? "y" : "x"}`), a.tabIndex === void 0 && (a.onTap || a.onTapStart || a.whileTap) && (r.tabIndex = 0), r.style = o, r;
}
const T1 = () => ({
  ...zh(),
  attrs: {}
});
function Vx(a, l, r, o) {
  const c = tt.useMemo(() => {
    const d = T1();
    return e1(d, l, i1(o), a.transformTemplate, a.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [l]);
  if (a.style) {
    const d = {};
    S1(d, a.style, a), c.style = { ...d, ...c.style };
  }
  return c;
}
const wx = [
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
function Rh(a) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof a != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    a.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(wx.indexOf(a) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(a))
    )
  );
}
function Ux(a, l, r, { latestValues: o }, c, d = !1, h) {
  const v = (h ?? Rh(a) ? Vx : _x)(l, o, c, a), S = Cx(l, typeof a == "string", d), p = a !== tt.Fragment ? { ...S, ...v, ref: r } : {}, { children: g } = l, T = tt.useMemo(() => Wt(g) ? g.get() : g, [g]);
  return tt.createElement(a, {
    ...p,
    children: T
  });
}
function Bx({ scrapeMotionValuesFromProps: a, createRenderState: l }, r, o, c) {
  return {
    latestValues: Hx(r, o, c, a),
    renderState: l()
  };
}
function Hx(a, l, r, o) {
  const c = {}, d = o(a, {});
  for (const T in d)
    c[T] = no(d[T]);
  let { initial: h, animate: m } = a;
  const v = vo(a), S = Zv(a);
  l && S && !v && a.inherit !== !1 && (h === void 0 && (h = l.initial), m === void 0 && (m = l.animate));
  let p = r ? r.initial === !1 : !1;
  p = p || h === !1;
  const g = p ? m : h;
  if (g && typeof g != "boolean" && !po(g)) {
    const T = Array.isArray(g) ? g : [g];
    for (let z = 0; z < T.length; z++) {
      const N = Th(a, T[z]);
      if (N) {
        const { transitionEnd: U, transition: w, ...H } = N;
        for (const j in H) {
          let G = H[j];
          if (Array.isArray(G)) {
            const X = p ? G.length - 1 : 0;
            G = G[X];
          }
          G !== null && (c[j] = G);
        }
        for (const j in U)
          c[j] = U[j];
      }
    }
  }
  return c;
}
const b1 = (a) => (l, r) => {
  const o = tt.useContext(To), c = tt.useContext(nh), d = () => Bx(a, l, o, c);
  return r ? d() : yo(d);
}, Lx = /* @__PURE__ */ b1({
  scrapeMotionValuesFromProps: Oh,
  createRenderState: zh
}), jx = /* @__PURE__ */ b1({
  scrapeMotionValuesFromProps: a1,
  createRenderState: T1
}), Yx = Symbol.for("motionComponentSymbol");
function Gx(a, l, r) {
  const o = tt.useRef(r);
  tt.useInsertionEffect(() => {
    o.current = r;
  });
  const c = tt.useRef(null);
  return tt.useCallback((d) => {
    var m;
    d && ((m = a.onMount) == null || m.call(a, d)), l && (d ? l.mount(d) : l.unmount());
    const h = o.current;
    if (typeof h == "function")
      if (d) {
        const v = h(d);
        typeof v == "function" && (c.current = v);
      } else c.current ? (c.current(), c.current = null) : h(d);
    else h && (h.current = d);
  }, [l]);
}
const E1 = tt.createContext({});
function Za(a) {
  return a && typeof a == "object" && Object.prototype.hasOwnProperty.call(a, "current");
}
function qx(a, l, r, o, c, d) {
  var G, X;
  const { visualElement: h } = tt.useContext(To), m = tt.useContext(g1), v = tt.useContext(nh), S = tt.useContext(So), p = S.reducedMotion, g = S.skipAnimations, T = tt.useRef(null), z = tt.useRef(!1);
  o = o || m.renderer, !T.current && o && (T.current = o(a, {
    visualState: l,
    parent: h,
    props: r,
    presenceContext: v,
    blockInitialAnimation: v ? v.initial === !1 : !1,
    reducedMotionConfig: p,
    skipAnimations: g,
    isSVG: d
  }), z.current && T.current && (T.current.manuallyAnimateOnMount = !0));
  const N = T.current, U = tt.useContext(E1);
  N && !N.projection && c && (N.type === "html" || N.type === "svg") && Xx(T.current, r, c, U);
  const w = tt.useRef(!1);
  tt.useInsertionEffect(() => {
    N && w.current && N.update(r, v);
  });
  const H = r[Rv], j = tt.useRef(!!H && typeof window < "u" && !((G = window.MotionHandoffIsComplete) != null && G.call(window, H)) && ((X = window.MotionHasOptimisedAnimation) == null ? void 0 : X.call(window, H)));
  return eh(() => {
    z.current = !0, N && (w.current = !0, window.MotionIsMounted = !0, N.updateFeatures(), N.scheduleRenderMicrotask(), j.current && N.animationState && N.animationState.animateChanges());
  }), tt.useEffect(() => {
    N && (!j.current && N.animationState && N.animationState.animateChanges(), j.current && (queueMicrotask(() => {
      var et;
      (et = window.MotionHandoffMarkAsComplete) == null || et.call(window, H);
    }), j.current = !1), N.enteringChildren = void 0);
  }), N;
}
function Xx(a, l, r, o) {
  const { layoutId: c, layout: d, drag: h, dragConstraints: m, layoutScroll: v, layoutRoot: S, layoutAnchor: p, layoutCrossfade: g } = l;
  a.projection = new r(a.latestValues, l["data-framer-portal-id"] ? void 0 : A1(a.parent)), a.projection.setOptions({
    layoutId: c,
    layout: d,
    alwaysMeasureLayout: !!h || m && Za(m),
    visualElement: a,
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
function A1(a) {
  if (a)
    return a.options.allowProjection !== !1 ? a.projection : A1(a.parent);
}
function bf(a, { forwardMotionProps: l = !1, type: r } = {}, o, c) {
  o && xx(o);
  const d = r ? r === "svg" : Rh(a), h = d ? jx : Lx;
  function m(S, p) {
    let g;
    const T = {
      ...tt.useContext(So),
      ...S,
      layoutId: Qx(S)
    }, { isStatic: z } = T, N = zx(S), U = h(S, z);
    if (!z && typeof window < "u") {
      Zx();
      const w = Kx(T);
      g = w.MeasureLayout, N.visualElement = qx(a, U, T, c, w.ProjectionNode, d);
    }
    return ht.jsxs(To.Provider, { value: N, children: [g && N.visualElement ? ht.jsx(g, { visualElement: N.visualElement, ...T }) : null, Ux(a, S, Gx(U, N.visualElement, p), U, z, l, d)] });
  }
  m.displayName = `motion.${typeof a == "string" ? a : `create(${a.displayName ?? a.name ?? ""})`}`;
  const v = tt.forwardRef(m);
  return v[Yx] = a, v;
}
function Qx({ layoutId: a }) {
  const l = tt.useContext(qp).id;
  return l && a !== void 0 ? l + "-" + a : a;
}
function Zx(a, l) {
  tt.useContext(g1).strict;
}
function Kx(a) {
  const l = p1(), { drag: r, layout: o } = l;
  if (!r && !o)
    return {};
  const c = { ...r, ...o };
  return {
    MeasureLayout: r != null && r.isEnabled(a) || o != null && o.isEnabled(a) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode
  };
}
function Jx(a, l) {
  if (typeof Proxy > "u")
    return bf;
  const r = /* @__PURE__ */ new Map(), o = (d, h) => bf(d, h, a, l), c = (d, h) => o(d, h);
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? o : (r.has(h) || r.set(h, bf(h, void 0, a, l)), r.get(h))
  });
}
const Fx = (a, l) => l.isSVG ?? Rh(a) ? new z2(l) : new A2(l, {
  allowProjection: a !== tt.Fragment
});
class Px extends Ei {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(l) {
    super(l), l.animationState || (l.animationState = w2(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    po(l) && (this.unmountControls = l.subscribe(this.node));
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
let kx = 0;
class Wx extends Ei {
  constructor() {
    super(...arguments), this.id = kx++, this.isExitComplete = !1;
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
        const { initial: h, custom: m } = this.node.getProps();
        if (typeof h == "string" || typeof h == "object" && h !== null && !Array.isArray(h)) {
          const v = Ii(this.node, h, m);
          if (v) {
            const { transition: S, transitionEnd: p, ...g } = v;
            for (const T in g)
              (d = this.node.getValue(T)) == null || d.jump(g[T]);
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
const Ix = {
  animation: {
    Feature: Px
  },
  exit: {
    Feature: Wx
  }
};
function ms(a) {
  return {
    point: {
      x: a.pageX,
      y: a.pageY
    }
  };
}
const $x = (a) => (l) => Ah(l) && a(l, ms(l));
function ls(a, l, r, o) {
  return rs(a, l, $x(r), o);
}
const x1 = ({ current: a }) => a ? a.ownerDocument.defaultView : null, vp = (a, l) => Math.abs(a - l);
function t3(a, l) {
  const r = vp(a.x, l.x), o = vp(a.y, l.y);
  return Math.sqrt(r ** 2 + o ** 2);
}
const Sp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class M1 {
  constructor(l, r, { transformPagePoint: o, contextWindow: c = window, dragSnapToOrigin: d = !1, distanceThreshold: h = 3, element: m } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (N) => {
      this.handleScroll(N.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ju(this.lastRawMoveEventInfo, this.transformPagePoint));
      const N = Ef(this.lastMoveEventInfo, this.history), U = this.startEvent !== null, w = t3(N.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!U && !w)
        return;
      const { point: H } = N, { timestamp: j } = ae;
      this.history.push({ ...H, timestamp: j });
      const { onStart: G, onMove: X } = this.handlers;
      U || (G && G(this.lastMoveEvent, N), this.startEvent = this.lastMoveEvent), X && X(this.lastMoveEvent, N);
    }, this.handlePointerMove = (N, U) => {
      this.lastMoveEvent = N, this.lastRawMoveEventInfo = U, this.lastMoveEventInfo = Ju(U, this.transformPagePoint), vt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (N, U) => {
      this.end();
      const { onEnd: w, onSessionEnd: H, resumeAnimation: j } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && j && j(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const G = Ef(N.type === "pointercancel" ? this.lastMoveEventInfo : Ju(U, this.transformPagePoint), this.history);
      this.startEvent && w && w(N, G), H && H(N, G);
    }, !Ah(l))
      return;
    this.dragSnapToOrigin = d, this.handlers = r, this.transformPagePoint = o, this.distanceThreshold = h, this.contextWindow = c || window;
    const v = ms(l), S = Ju(v, this.transformPagePoint), { point: p } = S, { timestamp: g } = ae;
    this.history = [{ ...p, timestamp: g }];
    const { onSessionStart: T } = r;
    T && T(l, Ef(S, this.history));
    const z = { passive: !0, capture: !0 };
    this.removeListeners = fs(ls(this.contextWindow, "pointermove", this.handlePointerMove, z), ls(this.contextWindow, "pointerup", this.handlePointerUp, z), ls(this.contextWindow, "pointercancel", this.handlePointerUp, z)), m && this.startScrollTracking(m);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(l) {
    let r = l.parentElement;
    for (; r; ) {
      const o = getComputedStyle(r);
      (Sp.has(o.overflowX) || Sp.has(o.overflowY)) && this.scrollPositions.set(r, {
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
    d.x === 0 && d.y === 0 || (o ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(l, c), vt.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), ke(this.updatePoint);
  }
}
function Ju(a, l) {
  return l ? { point: l(a.point) } : a;
}
function Tp(a, l) {
  return { x: a.x - l.x, y: a.y - l.y };
}
function Ef({ point: a }, l) {
  return {
    point: a,
    delta: Tp(a, D1(l)),
    offset: Tp(a, e3(l)),
    velocity: n3(l, 0.1)
  };
}
function e3(a) {
  return a[0];
}
function D1(a) {
  return a[a.length - 1];
}
function n3(a, l) {
  if (a.length < 2)
    return { x: 0, y: 0 };
  let r = a.length - 1, o = null;
  const c = D1(a);
  for (; r >= 0 && (o = a[r], !(c.timestamp - o.timestamp > /* @__PURE__ */ Oe(l))); )
    r--;
  if (!o)
    return { x: 0, y: 0 };
  o === a[0] && a.length > 2 && c.timestamp - o.timestamp > /* @__PURE__ */ Oe(l) * 2 && (o = a[1]);
  const d = /* @__PURE__ */ Pe(c.timestamp - o.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const h = {
    x: (c.x - o.x) / d,
    y: (c.y - o.y) / d
  };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function i3(a, { min: l, max: r }, o) {
  return l !== void 0 && a < l ? a = o ? wt(l, a, o.min) : Math.max(a, l) : r !== void 0 && a > r && (a = o ? wt(r, a, o.max) : Math.min(a, r)), a;
}
function bp(a, l, r) {
  return {
    min: l !== void 0 ? a.min + l : void 0,
    max: r !== void 0 ? a.max + r - (a.max - a.min) : void 0
  };
}
function a3(a, { top: l, left: r, bottom: o, right: c }) {
  return {
    x: bp(a.x, r, c),
    y: bp(a.y, l, o)
  };
}
function Ep(a, l) {
  let r = l.min - a.min, o = l.max - a.max;
  return l.max - l.min < a.max - a.min && ([r, o] = [o, r]), { min: r, max: o };
}
function l3(a, l) {
  return {
    x: Ep(a.x, l.x),
    y: Ep(a.y, l.y)
  };
}
function s3(a, l) {
  let r = 0.5;
  const o = Te(a), c = Te(l);
  return c > o ? r = /* @__PURE__ */ ka(l.min, l.max - o, a.min) : o > c && (r = /* @__PURE__ */ ka(a.min, a.max - c, l.min)), rn(0, 1, r);
}
function u3(a, l) {
  const r = {};
  return l.min !== void 0 && (r.min = l.min - a.min), l.max !== void 0 && (r.max = l.max - a.min), r;
}
const Wf = 0.35;
function o3(a = Wf) {
  return a === !1 ? a = 0 : a === !0 && (a = Wf), {
    x: Ap(a, "left", "right"),
    y: Ap(a, "top", "bottom")
  };
}
function Ap(a, l, r) {
  return {
    min: xp(a, l),
    max: xp(a, r)
  };
}
function xp(a, l) {
  return typeof a == "number" ? a : a[l] || 0;
}
const r3 = /* @__PURE__ */ new WeakMap();
class c3 {
  constructor(l) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = kt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = l;
  }
  start(l, { snapToCursor: r = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1)
      return;
    const d = (g) => {
      r && this.snapToCursor(ms(g).point), this.stopAnimation();
    }, h = (g, T) => {
      const { drag: z, dragPropagation: N, onDragStart: U } = this.getProps();
      if (z && !N && (this.openDragLock && this.openDragLock(), this.openDragLock = YA(z), !this.openDragLock))
        return;
      this.latestPointerEvent = g, this.latestPanInfo = T, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), An((H) => {
        let j = this.getAxisMotionValue(H).get() || 0;
        if (Mn.test(j)) {
          const { projection: G } = this.visualElement;
          if (G && G.layout) {
            const X = G.layout.layoutBox[H];
            X && (j = Te(X) * (parseFloat(j) / 100));
          }
        }
        this.originPoint[H] = j;
      }), U && vt.update(() => U(g, T), !1, !0), Yf(this.visualElement, "transform");
      const { animationState: w } = this.visualElement;
      w && w.setActive("whileDrag", !0);
    }, m = (g, T) => {
      this.latestPointerEvent = g, this.latestPanInfo = T;
      const { dragPropagation: z, dragDirectionLock: N, onDirectionLock: U, onDrag: w } = this.getProps();
      if (!z && !this.openDragLock)
        return;
      const { offset: H } = T;
      if (N && this.currentDirection === null) {
        this.currentDirection = h3(H), this.currentDirection !== null && U && U(this.currentDirection);
        return;
      }
      this.updateAxis("x", T.point, H), this.updateAxis("y", T.point, H), this.visualElement.render(), w && vt.update(() => w(g, T), !1, !0);
    }, v = (g, T) => {
      this.latestPointerEvent = g, this.latestPanInfo = T, this.stop(g, T), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, S = () => {
      const { dragSnapToOrigin: g } = this.getProps();
      (g || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: p } = this.getProps();
    this.panSession = new M1(l, {
      onSessionStart: d,
      onStart: h,
      onMove: m,
      onSessionEnd: v,
      resumeAnimation: S
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: p,
      distanceThreshold: o,
      contextWindow: x1(this.visualElement),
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
    const { onDragEnd: m } = this.getProps();
    m && vt.postRender(() => m(o, c));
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
    if (!o || !Fu(l, c, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + o[l];
    this.constraints && this.constraints[l] && (h = i3(h, this.constraints[l], this.elastic[l])), d.set(h);
  }
  resolveConstraints() {
    var d;
    const { dragConstraints: l, dragElastic: r } = this.getProps(), o = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (d = this.visualElement.projection) == null ? void 0 : d.layout, c = this.constraints;
    l && Za(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && o ? this.constraints = a3(o.layoutBox, l) : this.constraints = !1, this.elastic = o3(r), c !== this.constraints && !Za(l) && o && this.constraints && !this.hasMutatedConstraints && An((h) => {
      this.constraints !== !1 && this.getAxisMotionValue(h) && (this.constraints[h] = u3(o.layoutBox[h], this.constraints[h]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: r } = this.getProps();
    if (!l || !Za(l))
      return !1;
    const o = l.current;
    Dn(o !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: c } = this.visualElement;
    if (!c || !c.layout)
      return !1;
    c.root && (c.root.scroll = void 0, c.root.updateScroll());
    const d = p2(o, c.root, this.visualElement.getTransformPagePoint());
    let h = l3(c.layout.layoutBox, d);
    if (r) {
      const m = r(m2(h));
      this.hasMutatedConstraints = !!m, m && (h = Pv(m));
    }
    return h;
  }
  startAnimation(l) {
    const { drag: r, dragMomentum: o, dragElastic: c, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: m } = this.getProps(), v = this.constraints || {}, S = An((p) => {
      if (!Fu(p, r, this.currentDirection))
        return;
      let g = v && v[p] || {};
      (h === !0 || h === p) && (g = { min: 0, max: 0 });
      const T = c ? 200 : 1e6, z = c ? 40 : 1e7, N = {
        type: "inertia",
        velocity: o ? l[p] : 0,
        bounceStiffness: T,
        bounceDamping: z,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...d,
        ...g
      };
      return this.startAxisValueAnimation(p, N);
    });
    return Promise.all(S).then(m);
  }
  startAxisValueAnimation(l, r) {
    const o = this.getAxisMotionValue(l);
    return Yf(this.visualElement, l), o.start(Sh(l, o, 0, r, this.visualElement, !1));
  }
  stopAnimation() {
    An((l) => this.getAxisMotionValue(l).stop());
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
    An((r) => {
      const { drag: o } = this.getProps();
      if (!Fu(r, o, this.currentDirection))
        return;
      const { projection: c } = this.visualElement, d = this.getAxisMotionValue(r);
      if (c && c.layout) {
        const { min: h, max: m } = c.layout.layoutBox[r], v = d.get() || 0;
        d.set(l[r] - wt(h, m, 0.5) + v);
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
    if (!Za(r) || !o || !this.constraints)
      return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    An((h) => {
      const m = this.getAxisMotionValue(h);
      if (m && this.constraints !== !1) {
        const v = m.get();
        c[h] = s3({ min: v, max: v }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", o.root && o.root.updateScroll(), o.updateLayout(), this.constraints = !1, this.resolveConstraints(), An((h) => {
      if (!Fu(h, l, null))
        return;
      const m = this.getAxisMotionValue(h), { min: v, max: S } = this.constraints[h];
      m.set(wt(v, S, c[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    r3.set(this.visualElement, this);
    const l = this.visualElement.current, r = ls(l, "pointerdown", (S) => {
      const { drag: p, dragListener: g = !0 } = this.getProps(), T = S.target, z = T !== l && KA(T);
      p && g && !z && this.start(S);
    });
    let o;
    const c = () => {
      const { dragConstraints: S } = this.getProps();
      Za(S) && S.current && (this.constraints = this.resolveRefConstraints(), o || (o = f3(l, S.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, h = d.addEventListener("measure", c);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), vt.read(c);
    const m = rs(window, "resize", () => this.scalePositionWithinConstraints()), v = d.addEventListener("didUpdate", (({ delta: S, hasLayoutChanged: p }) => {
      this.isDragging && p && (An((g) => {
        const T = this.getAxisMotionValue(g);
        T && (this.originPoint[g] += S[g].translate, T.set(T.get() + S[g].translate));
      }), this.visualElement.render());
    }));
    return () => {
      m(), r(), h(), v && v(), o && o();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(), { drag: r = !1, dragDirectionLock: o = !1, dragPropagation: c = !1, dragConstraints: d = !1, dragElastic: h = Wf, dragMomentum: m = !0 } = l;
    return {
      ...l,
      drag: r,
      dragDirectionLock: o,
      dragPropagation: c,
      dragConstraints: d,
      dragElastic: h,
      dragMomentum: m
    };
  }
}
function Mp(a) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    a();
  };
}
function f3(a, l, r) {
  const o = Zf(a, Mp(r)), c = Zf(l, Mp(r));
  return () => {
    o(), c();
  };
}
function Fu(a, l, r) {
  return (l === !0 || l === a) && (r === null || r === a);
}
function h3(a, l = 10) {
  let r = null;
  return Math.abs(a.y) > l ? r = "y" : Math.abs(a.x) > l && (r = "x"), r;
}
class d3 extends Ei {
  constructor(l) {
    super(l), this.removeGroupControls = Ce, this.removeListeners = Ce, this.controls = new c3(l);
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Ce;
  }
  update() {
    const { dragControls: l } = this.node.getProps(), { dragControls: r } = this.node.prevProps || {};
    l !== r && (this.removeGroupControls(), l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Af = (a) => (l, r) => {
  a && vt.update(() => a(l, r), !1, !0);
};
class m3 extends Ei {
  constructor() {
    super(...arguments), this.removePointerDownListener = Ce;
  }
  onPointerDown(l) {
    this.session = new M1(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: x1(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: l, onPanStart: r, onPan: o, onPanEnd: c } = this.node.getProps();
    return {
      onSessionStart: Af(l),
      onStart: Af(r),
      onMove: Af(o),
      onEnd: (d, h) => {
        delete this.session, c && vt.postRender(() => c(d, h));
      }
    };
  }
  mount() {
    this.removePointerDownListener = ls(this.node.current, "pointerdown", (l) => this.onPointerDown(l));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let xf = !1;
class y3 extends tt.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o, layoutId: c } = this.props, { projection: d } = l;
    d && (r.group && r.group.add(d), o && o.register && c && o.register(d), xf && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), io.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(l) {
    const { layoutDependency: r, visualElement: o, drag: c, isPresent: d } = this.props, { projection: h } = o;
    return h && (h.isPresent = d, l.layoutDependency !== r && h.setOptions({
      ...h.options,
      layoutDependency: r
    }), xf = !0, c || l.layoutDependency !== r || r === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(), l.isPresent !== d && (d ? h.promote() : h.relegate() || vt.postRender(() => {
      const m = h.getStack();
      (!m || !m.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: l, layoutAnchor: r } = this.props, { projection: o } = l;
    o && (o.options.layoutAnchor = r, o.root.didUpdate(), Ia.postRender(() => {
      !o.currentAnimation && o.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o } = this.props, { projection: c } = l;
    xf = !0, c && (c.scheduleCheckAfterUnmount(), r && r.group && r.group.remove(c), o && o.deregister && o.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function C1(a) {
  const [l, r] = Ex(), o = tt.useContext(qp);
  return ht.jsx(y3, { ...a, layoutGroup: o, switchLayoutGroup: tt.useContext(E1), isPresent: l, safeToRemove: r });
}
const g3 = {
  pan: {
    Feature: m3
  },
  drag: {
    Feature: d3,
    ProjectionNode: y1,
    MeasureLayout: C1
  }
};
function Dp(a, l, r) {
  const { props: o } = a;
  a.animationState && o.whileHover && a.animationState.setActive("whileHover", r === "Start");
  const c = "onHover" + r, d = o[c];
  d && vt.postRender(() => d(l, ms(l)));
}
class p3 extends Ei {
  mount() {
    const { current: l } = this.node;
    l && (this.unmount = qA(l, (r, o) => (Dp(this.node, o, "Start"), (c) => Dp(this.node, c, "End"))));
  }
  unmount() {
  }
}
class v3 extends Ei {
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
    this.unmount = fs(rs(this.node.current, "focus", () => this.onFocus()), rs(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Cp(a, l, r) {
  const { props: o } = a;
  if (a.current instanceof HTMLButtonElement && a.current.disabled)
    return;
  a.animationState && o.whileTap && a.animationState.setActive("whileTap", r === "Start");
  const c = "onTap" + (r === "End" ? "" : r), d = o[c];
  d && vt.postRender(() => d(l, ms(l)));
}
class S3 extends Ei {
  mount() {
    const { current: l } = this.node;
    if (!l)
      return;
    const { globalTapTarget: r, propagate: o } = this.node.props;
    this.unmount = FA(l, (c, d) => (Cp(this.node, d, "Start"), (h, { success: m }) => Cp(this.node, h, m ? "End" : "Cancel")), {
      useGlobalTarget: r,
      stopPropagation: (o == null ? void 0 : o.tap) === !1
    });
  }
  unmount() {
  }
}
const If = /* @__PURE__ */ new WeakMap(), Mf = /* @__PURE__ */ new WeakMap(), T3 = (a) => {
  const l = If.get(a.target);
  l && l(a);
}, b3 = (a) => {
  a.forEach(T3);
};
function E3({ root: a, ...l }) {
  const r = a || document;
  Mf.has(r) || Mf.set(r, {});
  const o = Mf.get(r), c = JSON.stringify(l);
  return o[c] || (o[c] = new IntersectionObserver(b3, { root: a, ...l })), o[c];
}
function A3(a, l, r) {
  const o = E3(l);
  return If.set(a, r), o.observe(a), () => {
    If.delete(a), o.unobserve(a);
  };
}
const x3 = {
  some: 0,
  all: 1
};
class M3 extends Ei {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var v;
    (v = this.stopObserver) == null || v.call(this);
    const { viewport: l = {} } = this.node.getProps(), { root: r, margin: o, amount: c = "some", once: d } = l, h = {
      root: r ? r.current : void 0,
      rootMargin: o,
      threshold: typeof c == "number" ? c : x3[c]
    }, m = (S) => {
      const { isIntersecting: p } = S;
      if (this.isInView === p || (this.isInView = p, d && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: g, onViewportLeave: T } = this.node.getProps(), z = p ? g : T;
      z && z(S);
    };
    this.stopObserver = A3(this.node.current, h, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: l, prevProps: r } = this.node;
    ["amount", "margin", "root"].some(D3(l, r)) && this.startObserver();
  }
  unmount() {
    var l;
    (l = this.stopObserver) == null || l.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function D3({ viewport: a = {} }, { viewport: l = {} } = {}) {
  return (r) => a[r] !== l[r];
}
const C3 = {
  inView: {
    Feature: M3
  },
  tap: {
    Feature: S3
  },
  focus: {
    Feature: v3
  },
  hover: {
    Feature: p3
  }
}, O3 = {
  layout: {
    ProjectionNode: y1,
    MeasureLayout: C1
  }
}, z3 = {
  ...Ix,
  ...C3,
  ...g3,
  ...O3
}, Pu = /* @__PURE__ */ Jx(z3, Fx);
function mo(a) {
  return typeof window > "u" ? !1 : a ? Sv() : ph();
}
const R3 = 50, Op = () => ({
  current: 0,
  offset: [],
  progress: 0,
  scrollLength: 0,
  targetOffset: 0,
  targetLength: 0,
  containerLength: 0,
  velocity: 0
}), N3 = () => ({
  time: 0,
  x: Op(),
  y: Op()
}), _3 = {
  x: {
    length: "Width",
    position: "Left"
  },
  y: {
    length: "Height",
    position: "Top"
  }
};
function zp(a, l, r, o) {
  const c = r[l], { length: d, position: h } = _3[l], m = c.current, v = r.time;
  c.current = Math.abs(a[`scroll${h}`]), c.scrollLength = a[`scroll${d}`] - a[`client${d}`], c.offset.length = 0, c.offset[0] = 0, c.offset[1] = c.scrollLength, c.progress = /* @__PURE__ */ ka(0, c.scrollLength, c.current);
  const S = o - v;
  c.velocity = S > R3 ? 0 : /* @__PURE__ */ lh(c.current - m, S);
}
function V3(a, l, r) {
  zp(a, "x", l, r), zp(a, "y", l, r), l.time = r;
}
function w3(a, l) {
  const r = { x: 0, y: 0 };
  let o = a;
  for (; o && o !== l; )
    if (Lv(o))
      r.x += o.offsetLeft, r.y += o.offsetTop, o = o.offsetParent;
    else if (o.tagName === "svg") {
      const c = o.getBoundingClientRect();
      o = o.parentElement;
      const d = o.getBoundingClientRect();
      r.x += c.left - d.left, r.y += c.top - d.top;
    } else if (o instanceof SVGGraphicsElement) {
      const { x: c, y: d } = o.getBBox();
      r.x += c, r.y += d;
      let h = null, m = o.parentNode;
      for (; !h; )
        m.tagName === "svg" && (h = m), m = o.parentNode;
      o = h;
    } else
      break;
  return r;
}
const $f = {
  start: 0,
  center: 0.5,
  end: 1
};
function Rp(a, l, r = 0) {
  let o = 0;
  if (a in $f && (a = $f[a]), typeof a == "string") {
    const c = parseFloat(a);
    a.endsWith("px") ? o = c : a.endsWith("%") ? a = c / 100 : a.endsWith("vw") ? o = c / 100 * document.documentElement.clientWidth : a.endsWith("vh") ? o = c / 100 * document.documentElement.clientHeight : a = c;
  }
  return typeof a == "number" && (o = l * a), r + o;
}
const U3 = [0, 0];
function B3(a, l, r, o) {
  let c = Array.isArray(a) ? a : U3, d = 0, h = 0;
  return typeof a == "number" ? c = [a, a] : typeof a == "string" && (a = a.trim(), a.includes(" ") ? c = a.split(" ") : c = [a, $f[a] ? a : "0"]), d = Rp(c[0], r, o), h = Rp(c[1], l), d - h;
}
const ts = {
  Enter: [
    [0, 1],
    [1, 1]
  ],
  Exit: [
    [0, 0],
    [1, 0]
  ],
  Any: [
    [1, 0],
    [0, 1]
  ],
  All: [
    [0, 0],
    [1, 1]
  ]
}, H3 = { x: 0, y: 0 };
function L3(a) {
  return "getBBox" in a && a.tagName !== "svg" ? a.getBBox() : { width: a.clientWidth, height: a.clientHeight };
}
function j3(a, l, r) {
  const { offset: o = ts.All } = r, { target: c = a, axis: d = "y" } = r, h = d === "y" ? "height" : "width", m = c !== a ? w3(c, a) : H3, v = c === a ? { width: a.scrollWidth, height: a.scrollHeight } : L3(c), S = {
    width: a.clientWidth,
    height: a.clientHeight
  };
  l[d].offset.length = 0;
  let p = !l[d].interpolate;
  const g = o.length;
  for (let T = 0; T < g; T++) {
    const z = B3(o[T], S[h], v[h], m[d]);
    !p && z !== l[d].interpolatorOffsets[T] && (p = !0), l[d].offset[T] = z;
  }
  p && (l[d].interpolate = dh(l[d].offset, mv(o), { clamp: !1 }), l[d].interpolatorOffsets = [...l[d].offset]), l[d].progress = rn(0, 1, l[d].interpolate(l[d].current));
}
function Y3(a, l = a, r) {
  if (r.x.targetOffset = 0, r.y.targetOffset = 0, l !== a) {
    let o = l;
    for (; o && o !== a; )
      r.x.targetOffset += o.offsetLeft, r.y.targetOffset += o.offsetTop, o = o.offsetParent;
  }
  r.x.targetLength = l === a ? l.scrollWidth : l.clientWidth, r.y.targetLength = l === a ? l.scrollHeight : l.clientHeight, r.x.containerLength = a.clientWidth, r.y.containerLength = a.clientHeight;
}
function G3(a, l, r, o = {}) {
  return {
    measure: (c) => {
      Y3(a, o.target, r), V3(a, r, c), (o.offset || o.target) && j3(a, r, o);
    },
    notify: () => l(r)
  };
}
const Qa = /* @__PURE__ */ new WeakMap(), Np = /* @__PURE__ */ new WeakMap(), Df = /* @__PURE__ */ new WeakMap(), _p = /* @__PURE__ */ new WeakMap(), ku = /* @__PURE__ */ new WeakMap(), Vp = (a) => a === document.scrollingElement ? window : a;
function O1(a, { container: l = document.scrollingElement, trackContentSize: r = !1, ...o } = {}) {
  if (!l)
    return Ce;
  let c = Df.get(l);
  c || (c = /* @__PURE__ */ new Set(), Df.set(l, c));
  const d = N3(), h = G3(l, a, d, o);
  if (c.add(h), !Qa.has(l)) {
    const v = () => {
      for (const T of c)
        T.measure(ae.timestamp);
      vt.preUpdate(S);
    }, S = () => {
      for (const T of c)
        T.notify();
    }, p = () => vt.read(v);
    Qa.set(l, p);
    const g = Vp(l);
    window.addEventListener("resize", p), l !== document.documentElement && Np.set(l, Zf(l, p)), g.addEventListener("scroll", p), p();
  }
  if (r && !ku.has(l)) {
    const v = Qa.get(l), S = {
      width: l.scrollWidth,
      height: l.scrollHeight
    };
    _p.set(l, S);
    const p = () => {
      const T = l.scrollWidth, z = l.scrollHeight;
      (S.width !== T || S.height !== z) && (v(), S.width = T, S.height = z);
    }, g = vt.read(p, !0);
    ku.set(l, g);
  }
  const m = Qa.get(l);
  return vt.read(m, !1, !0), () => {
    var g;
    ke(m);
    const v = Df.get(l);
    if (!v || (v.delete(h), v.size))
      return;
    const S = Qa.get(l);
    Qa.delete(l), S && (Vp(l).removeEventListener("scroll", S), (g = Np.get(l)) == null || g(), window.removeEventListener("resize", S));
    const p = ku.get(l);
    p && (ke(p), ku.delete(l)), _p.delete(l);
  };
}
const q3 = [
  [ts.Enter, "entry"],
  [ts.Exit, "exit"],
  [ts.Any, "cover"],
  [ts.All, "contain"]
], wp = {
  start: 0,
  end: 1
};
function X3(a) {
  const l = a.trim().split(/\s+/);
  if (l.length !== 2)
    return;
  const r = wp[l[0]], o = wp[l[1]];
  if (!(r === void 0 || o === void 0))
    return [r, o];
}
function Q3(a) {
  if (a.length !== 2)
    return;
  const l = [];
  for (const r of a)
    if (Array.isArray(r))
      l.push(r);
    else if (typeof r == "string") {
      const o = X3(r);
      if (!o)
        return;
      l.push(o);
    } else
      return;
  return l;
}
function Z3(a, l) {
  const r = Q3(a);
  if (!r)
    return !1;
  for (let o = 0; o < 2; o++) {
    const c = r[o], d = l[o];
    if (c[0] !== d[0] || c[1] !== d[1])
      return !1;
  }
  return !0;
}
function Nh(a) {
  if (!a)
    return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [l, r] of q3)
    if (Z3(a, l))
      return { rangeStart: `${r} 0%`, rangeEnd: `${r} 100%` };
}
const Up = /* @__PURE__ */ new Map();
function Bp(a) {
  const l = { value: 0 }, r = O1((o) => {
    l.value = o[a.axis].progress * 100;
  }, a);
  return { currentTime: l, cancel: r };
}
function z1({ source: a, container: l, ...r }) {
  const { axis: o } = r;
  a && (l = a);
  let c = Up.get(l);
  c || (c = /* @__PURE__ */ new Map(), Up.set(l, c));
  const d = r.target ?? "self";
  let h = c.get(d);
  h || (h = {}, c.set(d, h));
  const m = o + (r.offset ?? []).join(",");
  return h[m] || (r.target && mo(r.target) ? Nh(r.offset) ? h[m] = new ViewTimeline({
    subject: r.target,
    axis: o
  }) : h[m] = Bp({
    container: l,
    ...r
  }) : mo() ? h[m] = new ScrollTimeline({
    source: l,
    axis: o
  }) : h[m] = Bp({
    container: l,
    ...r
  })), h[m];
}
function K3(a, l) {
  const r = z1(l), o = l.target ? Nh(l.offset) : void 0, c = l.target ? mo(l.target) && !!o : mo();
  return a.attachTimeline({
    timeline: c ? r : void 0,
    ...o && c && {
      rangeStart: o.rangeStart,
      rangeEnd: o.rangeEnd
    },
    observe: (d) => (d.pause(), Qv((h) => {
      d.time = d.iterationDuration * h;
    }, r))
  });
}
function J3(a) {
  return a && (a.target || a.offset);
}
function F3(a) {
  return a.length === 2;
}
function P3(a, l) {
  return F3(a) || J3(l) ? O1((r) => {
    a(r[l.axis].progress, r);
  }, l) : Qv(a, z1(l));
}
function R1(a, { axis: l = "y", container: r = document.scrollingElement, ...o } = {}) {
  if (!r)
    return Ce;
  const c = { axis: l, container: r, ...o };
  return typeof a == "function" ? P3(a, c) : K3(a, c);
}
const k3 = () => ({
  scrollX: un(0),
  scrollY: un(0),
  scrollXProgress: un(0),
  scrollYProgress: un(0)
}), Pa = (a) => a ? !a.current : !1;
function Hp(a, l, r, o) {
  return {
    // Refs attach child-first; defer so target.current is populated
    // before scroll() reads it.
    factory: (c) => {
      let d;
      const h = () => {
        if (Pa(r) || Pa(o)) {
          Ia.read(h);
          return;
        }
        d = R1(c, {
          ...l,
          axis: a,
          container: (r == null ? void 0 : r.current) || void 0,
          target: (o == null ? void 0 : o.current) || void 0
        });
      };
      return Ia.read(h), () => {
        jv(h), d == null || d();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (c) => c,
    duration: 1
  };
}
function W3(a, l) {
  return typeof window > "u" ? !1 : a ? Sv() && !!Nh(l) : ph();
}
function I3({ container: a, target: l, ...r } = {}) {
  const o = yo(k3);
  W3(l, r.offset) && (o.scrollXProgress.accelerate = Hp("x", r, a, l), o.scrollYProgress.accelerate = Hp("y", r, a, l));
  const c = tt.useRef(null), d = tt.useRef(!1), h = tt.useCallback(() => (c.current = R1((m, { x: v, y: S }) => {
    o.scrollX.set(v.current), o.scrollXProgress.set(v.progress), o.scrollY.set(S.current), o.scrollYProgress.set(S.progress);
  }, {
    ...r,
    container: (a == null ? void 0 : a.current) || void 0,
    target: (l == null ? void 0 : l.current) || void 0
  }), () => {
    var m;
    (m = c.current) == null || m.call(c);
  }), [a, l, JSON.stringify(r.offset)]);
  return eh(() => {
    if (d.current = !1, Pa(a) || Pa(l)) {
      d.current = !0;
      return;
    } else
      return h();
  }, [h]), tt.useEffect(() => {
    if (!d.current)
      return;
    let m;
    const v = () => {
      const S = Pa(a), p = Pa(l);
      Dn(!S, "Container ref is defined but not hydrated", "use-scroll-ref"), Dn(!p, "Target ref is defined but not hydrated", "use-scroll-ref"), !S && !p && (m = h());
    };
    return Ia.read(v), () => {
      jv(v), m == null || m();
    };
  }, [h]), o;
}
function N1(a) {
  const l = yo(() => un(a)), { isStatic: r } = tt.useContext(So);
  if (r) {
    const [, o] = tt.useState(a);
    tt.useEffect(() => l.on("change", o), []);
  }
  return l;
}
function _1(a, l) {
  const r = N1(l()), o = () => r.set(l());
  return o(), eh(() => {
    const c = () => vt.preRender(o, !1, !0), d = a.map((h) => h.on("change", c));
    return () => {
      d.forEach((h) => h()), ke(o);
    };
  }), r;
}
function $3(a) {
  is.current = [], a();
  const l = _1(is.current, a);
  return is.current = void 0, l;
}
function tM(a, l, r, o) {
  if (typeof a == "function")
    return $3(a);
  const d = a2(l, r, o), h = Array.isArray(a) ? Lp(a, d) : Lp([a], ([v]) => d(v)), m = Array.isArray(a) ? void 0 : a.accelerate;
  return m && !m.isTransformed && typeof l != "function" && Array.isArray(r) && (o == null ? void 0 : o.clamp) !== !1 && (h.accelerate = {
    ...m,
    times: l,
    keyframes: r,
    isTransformed: !0
  }), h;
}
function Lp(a, l) {
  const r = yo(() => []);
  return _1(a, () => {
    r.length = 0;
    const o = a.length;
    for (let c = 0; c < o; c++)
      r[c] = a[c].get();
    return l(r);
  });
}
function eM(a, l = {}) {
  const { isStatic: r } = tt.useContext(So), o = () => Wt(a) ? a.get() : a;
  if (r)
    return tM(o);
  const c = N1(o());
  return tt.useInsertionEffect(() => l2(c, a, l), [c, JSON.stringify(l)]), c;
}
function nM(a, l = {}) {
  return eM(a, { type: "spring", ...l });
}
const iM = [
  {
    role: "AI Developer & Generative AI Engineer",
    org: "Independent · Hyderabad, India",
    period: "2026 — Present",
    description: "Building agentic AI systems, RAG pipelines, and LLM applications using LangGraph, FastAPI, Groq, and modern ML stacks. Focused on production-ready generative AI and backend systems.",
    project: {
      name: "TripMate-Agentic-AI",
      link: "https://github.com/sakshithyadav/TripMate-Agentic-AI",
      note: "Agentic AI travel planning platform with LangGraph supervisor architecture, MCP tools, and Human-in-the-Loop approval."
    },
    tags: ["LangGraph", "FastAPI", "Groq", "MCP", "PostgreSQL", "Python"],
    certificate: null
  },
  {
    role: "Machine Learning Engineer",
    org: "Independent Projects",
    period: "2024 — 2025",
    description: "Developed production-ready ML models and RAG applications including credit risk assessment with SHAP explainability and mental health score prediction served via FastAPI.",
    project: {
      name: "Credit_Risk_Assessment_using_SHAP",
      link: "https://github.com/sakshithyadav/Credit_Risk_Assessment_using_SHAP",
      note: "XGBoost credit risk model with SHAP explainability, FastAPI backend, and web interface for loan default prediction."
    },
    tags: ["XGBoost", "SHAP", "FastAPI", "Python", "Scikit-learn"],
    certificate: null
  }
], jp = [], aM = () => {
  const a = tt.useRef(null), { scrollYProgress: l } = I3({
    target: a,
    offset: ["start 65%", "end 65%"]
  }), r = nM(l, { stiffness: 90, damping: 22, restDelta: 1e-3 });
  return /* @__PURE__ */ ht.jsx(
    "section",
    {
      id: "experience",
      className: "relative w-full bg-gradient-to-b from-brand-light via-white to-white py-20 md:py-28 px-6 md:px-12 overflow-hidden font-sans",
      children: /* @__PURE__ */ ht.jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
        /* @__PURE__ */ ht.jsxs(Pu.div, { className: "mb-14 md:mb-16 max-w-2xl", children: [
          /* @__PURE__ */ ht.jsx("div", { className: "inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white", children: "Where I've Worked" }),
          /* @__PURE__ */ ht.jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.1] tracking-tight mb-5", children: "Practical Experience" }),
          /* @__PURE__ */ ht.jsx("p", { className: "text-gray-500 text-base md:text-lg font-medium leading-relaxed", children: "Professional roles and open-source work where I've contributed to real products used by real people." })
        ] }),
        /* @__PURE__ */ ht.jsxs("div", { ref: a, className: "relative ml-2 md:ml-4 space-y-12 mb-20", children: [
          /* @__PURE__ */ ht.jsx("div", { className: "absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-brand-accent/20" }),
          /* @__PURE__ */ ht.jsx(Pu.div, { style: { scaleY: r }, className: "absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-brand-accent origin-top" }),
          iM.map((o) => /* @__PURE__ */ ht.jsx(Pu.div, { className: "relative pl-8 md:pl-12", children: /* @__PURE__ */ ht.jsxs("div", { className: "bg-brand-light/60 border border-black/5 rounded-3xl p-7 md:p-8 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-shadow duration-500", children: [
            /* @__PURE__ */ ht.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3", children: [
              /* @__PURE__ */ ht.jsx("h3", { className: "text-xl md:text-2xl font-black text-gray-900 tracking-tight", children: o.role }),
              /* @__PURE__ */ ht.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-brand-accent whitespace-nowrap", children: o.period })
            ] }),
            /* @__PURE__ */ ht.jsx("p", { className: "text-base font-bold text-brand-medium mb-4", children: o.org }),
            /* @__PURE__ */ ht.jsx("p", { className: "text-sm text-gray-500 leading-relaxed font-medium mb-4", children: o.description }),
            o.project && /* @__PURE__ */ ht.jsxs("p", { className: "text-sm text-gray-500 leading-relaxed font-medium mb-5", children: [
              /* @__PURE__ */ ht.jsx("span", { className: "text-brand-dark font-semibold", children: "Built " }),
              /* @__PURE__ */ ht.jsxs(
                "a",
                {
                  href: o.project.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "font-bold text-brand-dark hover:text-brand-accent transition-colors underline underline-offset-2 decoration-brand-accent/40",
                  children: [
                    o.project.name,
                    " ↗"
                  ]
                }
              ),
              " — ",
              o.project.note
            ] }),
            o.certificate && /* @__PURE__ */ ht.jsxs(
              "a",
              {
                href: o.certificate,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-1.5 mb-5 px-3.5 py-1.5 text-xs font-bold text-brand-dark bg-white border border-brand-accent/30 rounded-full hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 shadow-sm",
                children: [
                  /* @__PURE__ */ ht.jsx("svg", { className: "w-3.5 h-3.5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ ht.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
                  "View internship certificate ↗"
                ]
              }
            ),
            /* @__PURE__ */ ht.jsx("div", { className: "flex flex-wrap gap-2", children: o.tags.map((c) => /* @__PURE__ */ ht.jsx(
              "span",
              {
                className: "px-3 py-1 text-[11px] font-semibold text-gray-600 bg-white border border-black/5 rounded-full",
                children: c
              },
              c
            )) })
          ] }) }, o.org))
        ] }),
        jp.length > 0 && /* @__PURE__ */ ht.jsxs(Pu.div, { children: [
          /* @__PURE__ */ ht.jsx("div", { className: "flex items-center gap-3 mb-8", children: /* @__PURE__ */ ht.jsx("h3", { className: "text-2xl md:text-3xl font-black text-brand-dark tracking-tight", children: "Open Source Contributions" }) }),
          /* @__PURE__ */ ht.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6", children: jp.map((o) => /* @__PURE__ */ ht.jsxs(
            "a",
            {
              href: o.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "group flex flex-col bg-white border border-black/5 rounded-2xl p-6 hover:border-brand-accent/30 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-400",
              children: [
                /* @__PURE__ */ ht.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ ht.jsx("h4", { className: "text-lg font-black text-gray-900 group-hover:text-brand-accent transition-colors", children: o.name }),
                  /* @__PURE__ */ ht.jsx("svg", { className: "w-4 h-4 text-gray-400 group-hover:text-brand-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ ht.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M7 17L17 7M17 7H8M17 7v9" }) })
                ] }),
                /* @__PURE__ */ ht.jsx("p", { className: "text-sm text-gray-500 leading-relaxed font-medium", children: o.description })
              ]
            },
            o.name
          )) })
        ] })
      ] })
    }
  );
}, Yp = document.getElementById("experience-root");
Yp && Lb.createRoot(Yp).render(/* @__PURE__ */ ht.jsx(aM, {}));
