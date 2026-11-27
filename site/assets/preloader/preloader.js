var Wc = { exports: {} }, Kl = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var K0;
function tb() {
  if (K0) return Kl;
  K0 = 1;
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
  return Kl.Fragment = l, Kl.jsx = r, Kl.jsxs = r, Kl;
}
var J0;
function eb() {
  return J0 || (J0 = 1, Wc.exports = tb()), Wc.exports;
}
var he = eb();
typeof globalThis.process > "u" && (globalThis.process = { env: { NODE_ENV: "production" } });
var $c = { exports: {} }, Jl = {}, Ic = { exports: {} }, tf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F0;
function nb() {
  return F0 || (F0 = 1, (function(a) {
    function l(G, at) {
      var J = G.length;
      G.push(at);
      t: for (; 0 < J; ) {
        var ct = J - 1 >>> 1, ht = G[ct];
        if (0 < c(ht, at))
          G[ct] = at, G[J] = ht, J = ct;
        else break t;
      }
    }
    function r(G) {
      return G.length === 0 ? null : G[0];
    }
    function o(G) {
      if (G.length === 0) return null;
      var at = G[0], J = G.pop();
      if (J !== at) {
        G[0] = J;
        t: for (var ct = 0, ht = G.length, $t = ht >>> 1; ct < $t; ) {
          var ke = 2 * (ct + 1) - 1, Ei = G[ke], A = ke + 1, H = G[A];
          if (0 > c(Ei, J))
            A < ht && 0 > c(H, Ei) ? (G[ct] = H, G[A] = J, ct = A) : (G[ct] = Ei, G[ke] = J, ct = ke);
          else if (A < ht && 0 > c(H, J))
            G[ct] = H, G[A] = J, ct = A;
          else break t;
        }
      }
      return at;
    }
    function c(G, at) {
      var J = G.sortIndex - at.sortIndex;
      return J !== 0 ? J : G.id - at.id;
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
    var v = [], S = [], p = 1, g = null, b = 3, R = !1, _ = !1, B = !1, N = !1, w = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function q(G) {
      for (var at = r(S); at !== null; ) {
        if (at.callback === null) o(S);
        else if (at.startTime <= G)
          o(S), at.sortIndex = at.expirationTime, l(v, at);
        else break;
        at = r(S);
      }
    }
    function $(G) {
      if (B = !1, q(G), !_)
        if (r(v) !== null)
          _ = !0, st || (st = !0, Et());
        else {
          var at = r(S);
          at !== null && Rt($, at.startTime - G);
        }
    }
    var st = !1, Q = -1, L = 5, it = -1;
    function k() {
      return N ? !0 : !(a.unstable_now() - it < L);
    }
    function dt() {
      if (N = !1, st) {
        var G = a.unstable_now();
        it = G;
        var at = !0;
        try {
          t: {
            _ = !1, B && (B = !1, j(Q), Q = -1), R = !0;
            var J = b;
            try {
              e: {
                for (q(G), g = r(v); g !== null && !(g.expirationTime > G && k()); ) {
                  var ct = g.callback;
                  if (typeof ct == "function") {
                    g.callback = null, b = g.priorityLevel;
                    var ht = ct(
                      g.expirationTime <= G
                    );
                    if (G = a.unstable_now(), typeof ht == "function") {
                      g.callback = ht, q(G), at = !0;
                      break e;
                    }
                    g === r(v) && o(v), q(G);
                  } else o(v);
                  g = r(v);
                }
                if (g !== null) at = !0;
                else {
                  var $t = r(S);
                  $t !== null && Rt(
                    $,
                    $t.startTime - G
                  ), at = !1;
                }
              }
              break t;
            } finally {
              g = null, b = J, R = !1;
            }
            at = void 0;
          }
        } finally {
          at ? Et() : st = !1;
        }
      }
    }
    var Et;
    if (typeof Y == "function")
      Et = function() {
        Y(dt);
      };
    else if (typeof MessageChannel < "u") {
      var kt = new MessageChannel(), Wt = kt.port2;
      kt.port1.onmessage = dt, Et = function() {
        Wt.postMessage(null);
      };
    } else
      Et = function() {
        w(dt, 0);
      };
    function Rt(G, at) {
      Q = w(function() {
        G(a.unstable_now());
      }, at);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, a.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < G ? Math.floor(1e3 / G) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, a.unstable_next = function(G) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var at = 3;
          break;
        default:
          at = b;
      }
      var J = b;
      b = at;
      try {
        return G();
      } finally {
        b = J;
      }
    }, a.unstable_requestPaint = function() {
      N = !0;
    }, a.unstable_runWithPriority = function(G, at) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var J = b;
      b = G;
      try {
        return at();
      } finally {
        b = J;
      }
    }, a.unstable_scheduleCallback = function(G, at, J) {
      var ct = a.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? ct + J : ct) : J = ct, G) {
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
      return ht = J + ht, G = {
        id: p++,
        callback: at,
        priorityLevel: G,
        startTime: J,
        expirationTime: ht,
        sortIndex: -1
      }, J > ct ? (G.sortIndex = J, l(S, G), r(v) === null && G === r(S) && (B ? (j(Q), Q = -1) : B = !0, Rt($, J - ct))) : (G.sortIndex = ht, l(v, G), _ || R || (_ = !0, st || (st = !0, Et()))), G;
    }, a.unstable_shouldYield = k, a.unstable_wrapCallback = function(G) {
      var at = b;
      return function() {
        var J = b;
        b = at;
        try {
          return G.apply(this, arguments);
        } finally {
          b = J;
        }
      };
    };
  })(tf)), tf;
}
var P0;
function ib() {
  return P0 || (P0 = 1, Ic.exports = nb()), Ic.exports;
}
var ef = { exports: {} }, ut = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var k0;
function ab() {
  if (k0) return ut;
  k0 = 1;
  var a = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), h = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), R = Symbol.iterator;
  function _(A) {
    return A === null || typeof A != "object" ? null : (A = R && A[R] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var B = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, N = Object.assign, w = {};
  function j(A, H, tt) {
    this.props = A, this.context = H, this.refs = w, this.updater = tt || B;
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(A, H) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, H, "setState");
  }, j.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = j.prototype;
  function q(A, H, tt) {
    this.props = A, this.context = H, this.refs = w, this.updater = tt || B;
  }
  var $ = q.prototype = new Y();
  $.constructor = q, N($, j.prototype), $.isPureReactComponent = !0;
  var st = Array.isArray;
  function Q() {
  }
  var L = { H: null, A: null, T: null, S: null }, it = Object.prototype.hasOwnProperty;
  function k(A, H, tt) {
    var et = tt.ref;
    return {
      $$typeof: a,
      type: A,
      key: H,
      ref: et !== void 0 ? et : null,
      props: tt
    };
  }
  function dt(A, H) {
    return k(A.type, H, A.props);
  }
  function Et(A) {
    return typeof A == "object" && A !== null && A.$$typeof === a;
  }
  function kt(A) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(tt) {
      return H[tt];
    });
  }
  var Wt = /\/+/g;
  function Rt(A, H) {
    return typeof A == "object" && A !== null && A.key != null ? kt("" + A.key) : H.toString(36);
  }
  function G(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(Q, Q) : (A.status = "pending", A.then(
          function(H) {
            A.status === "pending" && (A.status = "fulfilled", A.value = H);
          },
          function(H) {
            A.status === "pending" && (A.status = "rejected", A.reason = H);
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
  function at(A, H, tt, et, St) {
    var Tt = typeof A;
    (Tt === "undefined" || Tt === "boolean") && (A = null);
    var At = !1;
    if (A === null) At = !0;
    else
      switch (Tt) {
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
              return At = A._init, at(
                At(A._payload),
                H,
                tt,
                et,
                St
              );
          }
      }
    if (At)
      return St = St(A), At = et === "" ? "." + Rt(A, 0) : et, st(St) ? (tt = "", At != null && (tt = At.replace(Wt, "$&/") + "/"), at(St, H, tt, "", function(Mn) {
        return Mn;
      })) : St != null && (Et(St) && (St = dt(
        St,
        tt + (St.key == null || A && A.key === St.key ? "" : ("" + St.key).replace(
          Wt,
          "$&/"
        ) + "/") + At
      )), H.push(St)), 1;
    At = 0;
    var W = et === "" ? "." : et + ":";
    if (st(A))
      for (var lt = 0; lt < A.length; lt++)
        et = A[lt], Tt = W + Rt(et, lt), At += at(
          et,
          H,
          tt,
          Tt,
          St
        );
    else if (lt = _(A), typeof lt == "function")
      for (A = lt.call(A), lt = 0; !(et = A.next()).done; )
        et = et.value, Tt = W + Rt(et, lt++), At += at(
          et,
          H,
          tt,
          Tt,
          St
        );
    else if (Tt === "object") {
      if (typeof A.then == "function")
        return at(
          G(A),
          H,
          tt,
          et,
          St
        );
      throw H = String(A), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return At;
  }
  function J(A, H, tt) {
    if (A == null) return A;
    var et = [], St = 0;
    return at(A, et, "", "", function(Tt) {
      return H.call(tt, Tt, St++);
    }), et;
  }
  function ct(A) {
    if (A._status === -1) {
      var H = A._result, tt = H();
      tt.then(
        function(et) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = et, tt.status === void 0 && (tt.status = "fulfilled", tt.value = et));
        },
        function(et) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = et, tt.status === void 0 && (tt.status = "rejected", tt.reason = et));
        }
      ), A._status === -1 && (A._status = 0, A._result = tt);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function $t(A) {
    var H = L.T, tt = {};
    tt.types = H !== null ? H.types : null, L.T = tt;
    try {
      var et = A(), St = L.S;
      St !== null && St(tt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(Q, ht);
    } catch (Tt) {
      ht(Tt);
    } finally {
      H !== null && tt.types !== null && (H.types = tt.types), L.T = H;
    }
  }
  function ke(A) {
    var H = L.T;
    if (H !== null) {
      var tt = H.types;
      tt === null ? H.types = [A] : tt.indexOf(A) === -1 && tt.push(A);
    } else $t(ke.bind(null, A));
  }
  var Ei = {
    map: J,
    forEach: function(A, H, tt) {
      J(
        A,
        function() {
          H.apply(this, arguments);
        },
        tt
      );
    },
    count: function(A) {
      var H = 0;
      return J(A, function() {
        H++;
      }), H;
    },
    toArray: function(A) {
      return J(A, function(H) {
        return H;
      }) || [];
    },
    only: function(A) {
      if (!Et(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return ut.Activity = g, ut.Children = Ei, ut.Component = j, ut.Fragment = r, ut.Profiler = c, ut.PureComponent = q, ut.StrictMode = o, ut.Suspense = v, ut.ViewTransition = b, ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ut.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return L.H.useMemoCache(A);
    }
  }, ut.addTransitionType = ke, ut.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, ut.cacheSignal = function() {
    return null;
  }, ut.cloneElement = function(A, H, tt) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var et = N({}, A.props), St = A.key;
    if (H != null)
      for (Tt in H.key !== void 0 && (St = "" + H.key), H)
        !it.call(H, Tt) || Tt === "key" || Tt === "__self" || Tt === "__source" || Tt === "ref" && H.ref === void 0 || (et[Tt] = H[Tt]);
    var Tt = arguments.length - 2;
    if (Tt === 1) et.children = tt;
    else if (1 < Tt) {
      for (var At = Array(Tt), W = 0; W < Tt; W++)
        At[W] = arguments[W + 2];
      et.children = At;
    }
    return k(A.type, St, et);
  }, ut.createContext = function(A) {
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
  }, ut.createElement = function(A, H, tt) {
    var et, St = {}, Tt = null;
    if (H != null)
      for (et in H.key !== void 0 && (Tt = "" + H.key), H)
        it.call(H, et) && et !== "key" && et !== "__self" && et !== "__source" && (St[et] = H[et]);
    var At = arguments.length - 2;
    if (At === 1) St.children = tt;
    else if (1 < At) {
      for (var W = Array(At), lt = 0; lt < At; lt++)
        W[lt] = arguments[lt + 2];
      St.children = W;
    }
    if (A && A.defaultProps)
      for (et in At = A.defaultProps, At)
        St[et] === void 0 && (St[et] = At[et]);
    return k(A, Tt, St);
  }, ut.createRef = function() {
    return { current: null };
  }, ut.forwardRef = function(A) {
    return { $$typeof: m, render: A };
  }, ut.isValidElement = Et, ut.lazy = function(A) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: A },
      _init: ct
    };
  }, ut.memo = function(A, H) {
    return {
      $$typeof: S,
      type: A,
      compare: H === void 0 ? null : H
    };
  }, ut.startTransition = $t, ut.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ut.use = function(A) {
    return L.H.use(A);
  }, ut.useActionState = function(A, H, tt) {
    return L.H.useActionState(A, H, tt);
  }, ut.useCallback = function(A, H) {
    return L.H.useCallback(A, H);
  }, ut.useContext = function(A) {
    return L.H.useContext(A);
  }, ut.useDebugValue = function() {
  }, ut.useDeferredValue = function(A, H) {
    return L.H.useDeferredValue(A, H);
  }, ut.useEffect = function(A, H) {
    return L.H.useEffect(A, H);
  }, ut.useEffectEvent = function(A) {
    return L.H.useEffectEvent(A);
  }, ut.useId = function() {
    return L.H.useId();
  }, ut.useImperativeHandle = function(A, H, tt) {
    return L.H.useImperativeHandle(A, H, tt);
  }, ut.useInsertionEffect = function(A, H) {
    return L.H.useInsertionEffect(A, H);
  }, ut.useLayoutEffect = function(A, H) {
    return L.H.useLayoutEffect(A, H);
  }, ut.useMemo = function(A, H) {
    return L.H.useMemo(A, H);
  }, ut.useOptimistic = function(A, H) {
    return L.H.useOptimistic(A, H);
  }, ut.useReducer = function(A, H, tt) {
    return L.H.useReducer(A, H, tt);
  }, ut.useRef = function(A) {
    return L.H.useRef(A);
  }, ut.useState = function(A) {
    return L.H.useState(A);
  }, ut.useSyncExternalStore = function(A, H, tt) {
    return L.H.useSyncExternalStore(
      A,
      H,
      tt
    );
  }, ut.useTransition = function() {
    return L.H.useTransition();
  }, ut.version = "19.3.1", ut;
}
var W0;
function Kf() {
  return W0 || (W0 = 1, ef.exports = ab()), ef.exports;
}
var nf = { exports: {} }, ce = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $0;
function lb() {
  if ($0) return ce;
  $0 = 1;
  var a = Kf();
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
  function m(p, g, b) {
    var R = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: R == null ? null : R === h ? h : "" + R,
      children: p,
      containerInfo: g,
      implementation: b
    };
  }
  var v = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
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
    return m(p, g, null, b);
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
      var b = g.as, R = S(b, g.crossOrigin), _ = typeof g.integrity == "string" ? g.integrity : void 0, B = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      b === "style" ? o.d.S(
        p,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: R,
          integrity: _,
          fetchPriority: B
        }
      ) : b === "script" && o.d.X(p, {
        crossOrigin: R,
        integrity: _,
        fetchPriority: B,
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
      var b = g.as, R = S(b, g.crossOrigin);
      o.d.L(p, b, {
        crossOrigin: R,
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
var I0;
function ub() {
  if (I0) return nf.exports;
  I0 = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), nf.exports = lb(), nf.exports;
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
var tg;
function sb() {
  if (tg) return Jl;
  tg = 1;
  var a = ib(), l = Kf(), r = ub();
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
      var u = n.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (i = u.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === n) return v(u), t;
          if (s === i) return v(u), e;
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = u, i = s;
      else {
        for (var f = !1, y = u.child; y; ) {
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
        if (!f) {
          for (y = s.child; y; ) {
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
  function g(t, e, n, i, u, s) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, i, u, s) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        n,
        i,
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
  function R(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function _(t) {
    var e = [null, null], n = b(t);
    return n === null || B(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function B(t, e, n, i) {
    for (; n !== null; ) {
      if (n === e) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && B(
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
  function N(t) {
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
  var w = null, j = null;
  function Y(t, e, n) {
    return t === n ? !0 : t === e ? (w = t, !0) : !1;
  }
  function q(t, e, n) {
    return t === n ? (j = t, !1) : t === e ? (j !== null && (w = t), !0) : !1;
  }
  function $(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function st(t, e, n) {
    for (var i = 0, u = t; u; u = n(u)) i++;
    u = 0;
    for (var s = e; s; s = n(s)) u++;
    for (; 0 < i - u; ) t = n(t), i--;
    for (; 0 < u - i; ) e = n(e), u--;
    for (; i--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var Q = Object.assign, L = Symbol.for("react.element"), it = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), dt = Symbol.for("react.fragment"), Et = Symbol.for("react.strict_mode"), kt = Symbol.for("react.profiler"), Wt = Symbol.for("react.consumer"), Rt = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), at = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), ct = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), $t = Symbol.for("react.activity"), ke = Symbol.for("react.legacy_hidden"), Ei = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = Symbol.for("react.client.reference");
  function Tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dt:
        return "Fragment";
      case kt:
        return "Profiler";
      case Et:
        return "StrictMode";
      case at:
        return "Suspense";
      case J:
        return "SuspenseList";
      case $t:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case k:
          return "Portal";
        case Rt:
          return t.displayName || "Context";
        case Wt:
          return (t._context.displayName || "Context") + ".Consumer";
        case G:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ct:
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
  var At = Array.isArray, W = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, go = [], $i = -1;
  function sn(t) {
    return { current: t };
  }
  function ie(t) {
    0 > $i || (t.current = go[$i], go[$i] = null, $i--);
  }
  function Ut(t, e) {
    $i++, go[$i] = t.current, t.current = e;
  }
  var on = sn(null), $a = sn(null), qn = sn(null), cu = sn(null);
  function fu(t, e) {
    switch (Ut(qn, e), Ut($a, t), Ut(on, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? e0(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = e0(e), t = n0(e, t);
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
    ie(on), Ut(on, t);
  }
  function Ii() {
    ie(on), ie($a), ie(qn);
  }
  function po(t) {
    var e = t.memoizedState;
    e !== null && (Ya._currentValue = e.memoizedState, Ut(cu, t)), e = on.current;
    var n = n0(e, t.type);
    e !== n && (Ut($a, t), Ut(on, n));
  }
  function hu(t) {
    $a.current === t && (ie(on), ie($a)), cu.current === t && (ie(cu), Ya._currentValue = Mn);
  }
  var vo, Eh;
  function Gn(t) {
    if (vo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        vo = e && e[1] || "", Eh = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + vo + t + Eh;
  }
  var So = !1;
  function To(t, e) {
    if (!t || So) return "";
    So = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (X) {
                  var M = X;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (X) {
                  M = X;
                }
                U = !1;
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
                  }), U = !0, new t();
                } finally {
                  U && (O !== void 0 ? Object.defineProperty(t.prototype, "props", O) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                M = X;
              }
              (U = t()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (X) {
            if (X && M && typeof X.stack == "string")
              return [X.stack, M.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = i.DetermineComponentFrameRoot(), f = s[0], y = s[1];
      if (f && y) {
        var T = f.split(`
`), C = y.split(`
`);
        for (u = i = 0; i < T.length && !T[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; u < C.length && !C[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (i === T.length || u === C.length)
          for (i = T.length - 1, u = C.length - 1; 1 <= i && 0 <= u && T[i] !== C[u]; )
            u--;
        for (; 1 <= i && 0 <= u; i--, u--)
          if (T[i] !== C[u]) {
            if (i !== 1 || u !== 1)
              do
                if (i--, u--, 0 > u || T[i] !== C[u]) {
                  var z = `
` + T[i].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      So = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Gn(n) : "";
  }
  function a1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Gn(t.type);
      case 16:
        return Gn("Lazy");
      case 13:
        return t.child !== e && e !== null ? Gn("Suspense Fallback") : Gn("Suspense");
      case 19:
        return Gn("SuspenseList");
      case 0:
      case 15:
        return To(t.type, !1);
      case 11:
        return To(t.type.render, !1);
      case 1:
        return To(t.type, !0);
      case 31:
        return Gn("Activity");
      case 30:
        return Gn("ViewTransition");
      default:
        return "";
    }
  }
  function Ah(t) {
    try {
      var e = "", n = null;
      do
        e += a1(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var bo = Object.prototype.hasOwnProperty, Eo = a.unstable_scheduleCallback, Ao = a.unstable_cancelCallback, l1 = a.unstable_shouldYield, u1 = a.unstable_requestPaint, Oe = a.unstable_now, s1 = a.unstable_getCurrentPriorityLevel, Mh = a.unstable_ImmediatePriority, Dh = a.unstable_UserBlockingPriority, du = a.unstable_NormalPriority, o1 = a.unstable_LowPriority, Ch = a.unstable_IdlePriority, r1 = a.log, c1 = a.unstable_setDisableYieldValue, Ia = null, Re = null;
  function Xn(t) {
    if (typeof r1 == "function" && c1(t), Re && typeof Re.setStrictMode == "function")
      try {
        Re.setStrictMode(Ia, t);
      } catch {
      }
  }
  var ze = Math.clz32 ? Math.clz32 : d1, f1 = Math.log, h1 = Math.LN2;
  function d1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (f1(t) / h1 | 0) | 0;
  }
  var mu = 256, yu = 262144, gu = 4194304;
  function Ai(t) {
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
  function pu(t, e, n) {
    var i = t.pendingLanes;
    if (i === 0) return 0;
    var u = 0, s = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var y = i & 134217727;
    return y !== 0 ? (i = y & ~s, i !== 0 ? u = Ai(i) : (f &= y, f !== 0 ? u = Ai(f) : n || (n = y & ~t, n !== 0 && (u = Ai(n))))) : (y = i & ~s, y !== 0 ? u = Ai(y) : f !== 0 ? u = Ai(f) : n || (n = i & ~t, n !== 0 && (u = Ai(n)))), u === 0 ? 0 : e !== 0 && e !== u && (e & s) === 0 && (s = u & -u, n = e & -e, s >= n || s === 32 && (n & 4194048) !== 0) ? e : u;
  }
  function tl(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function xh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var i = 31 - ze(n), u = 1 << i;
        e |= t[i], n &= ~u;
      }
    return e;
  }
  function m1(t, e) {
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
  function Oh() {
    var t = gu;
    return gu <<= 1, (gu & 62914560) === 0 && (gu = 4194304), t;
  }
  function Mo(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function el(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function y1(t, e, n, i, u, s) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var y = t.entanglements, T = t.expirationTimes, C = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var z = 31 - ze(n), U = 1 << z;
      y[z] = 0, T[z] = -1;
      var M = C[z];
      if (M !== null)
        for (C[z] = null, z = 0; z < M.length; z++) {
          var O = M[z];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~U;
    }
    i !== 0 && Rh(t, i, 0), s !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= s & ~(f & ~e));
  }
  function Rh(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var i = 31 - ze(e);
    t.entangledLanes |= e, t.entanglements[i] = t.entanglements[i] | 1073741824 | n & 261930;
  }
  function zh(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var i = 31 - ze(n), u = 1 << i;
      u & e | t[i] & e && (t[i] |= e), n &= ~u;
    }
  }
  function _h(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : Do(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function Do(t) {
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
  function Co(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nh() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : j0(t.type));
  }
  function Vh(t, e) {
    var n = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), ae = "__reactFiber$" + Dn, be = "__reactProps$" + Dn, ta = "__reactContainer$" + Dn, Uh = "__reactEvents$" + Dn, g1 = "__reactListeners$" + Dn, p1 = "__reactHandles$" + Dn, Bh = "__reactResources$" + Dn, nl = "__reactMarker$" + Dn, vu = "__reactLoad$" + Dn;
  function Su(t) {
    delete t[ae], delete t[be], delete t[g1], delete t[p1];
  }
  function Mi(t) {
    var e;
    if (e = t[ae]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[ta] || n[ae]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = S0(t); t !== null; ) {
            if (n = t[ae]) return n;
            t = S0(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function ea(t) {
    if (t = t[ae] || t[ta]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function il(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function na(t) {
    var e = t[Bh];
    return e || (e = t[Bh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function It(t) {
    t[nl] = !0;
  }
  function wh(t) {
    t[vu] = void 0;
  }
  var Hh = /* @__PURE__ */ new Set(), Lh = {};
  function Di(t, e) {
    ia(t, e), ia(t + "Capture", e);
  }
  function ia(t, e) {
    for (Lh[t] = e, t = 0; t < e.length; t++)
      Hh.add(e[t]);
  }
  var v1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jh = {}, Yh = {};
  function S1(t) {
    return bo.call(Yh, t) ? !0 : bo.call(jh, t) ? !1 : v1.test(t) ? Yh[t] = !0 : (jh[t] = !0, !1);
  }
  var bt = !1;
  function qh() {
    var t = bt;
    return bt = !1, t;
  }
  function Tu(t, e, n) {
    if (S1(e))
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
  function bu(t, e, n) {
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
  function Cn(t, e, n, i) {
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
  function Gh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function T1(t, e, n) {
    var i = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var u = i.get, s = i.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(f) {
          n = "" + f, s.call(this, f);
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
  function xo(t) {
    if (!t._valueTracker) {
      var e = Gh(t) ? "checked" : "value";
      t._valueTracker = T1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Xh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), i = "";
    return t && (i = Gh(t) ? t.checked ? "true" : "false" : t.value), t = i, t !== n ? (e.setValue(t), !0) : !1;
  }
  var b1 = /[\n"\\]/g;
  function je(t) {
    return t.replace(
      b1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Oo(t, e, n, i, u, s, f, y) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? Ro(t, _e(t.value)) : Ro(t, _e(e)) : n != null ? Ro(t, _e(n)) : i != null && t.removeAttribute("value"), u == null && s != null && (t.defaultChecked = !!s), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? t.name = "" + _e(y) : t.removeAttribute("name");
  }
  function Qh(t, e, n, i, u, s, f, y) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.type = s), e != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || e != null)) {
        xo(t);
        return;
      }
      n = n != null ? "" + _e(n) : "", e = e != null ? "" + _e(e) : n, y || e === t.value || (t.value = e), t.defaultValue = e;
    }
    i = i ?? u, i = typeof i != "function" && typeof i != "symbol" && !!i, t.checked = y ? t.checked : !!i, t.defaultChecked = !!i, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), xo(t);
  }
  function Ro(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function aa(t, e, n, i) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < n.length; u++)
        e["$" + n[u]] = !0;
      for (n = 0; n < t.length; n++)
        u = e.hasOwnProperty("$" + t[n].value), t[n].selected !== u && (t[n].selected = u), u && i && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + _e(n), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === n) {
          t[u].selected = !0, i && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Zh(t, e, n) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + _e(n) : "";
  }
  function Kh(t, e, n, i) {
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
    n = _e(e), t.defaultValue = n, i = t.textContent, i === n && i !== "" && i !== null && (t.value = i), xo(t);
  }
  function la(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var E1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Jh(t, e, n) {
    var i = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : i ? t.setProperty(e, n) : typeof n != "number" || n === 0 || E1.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function Fh(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || e != null && e.hasOwnProperty(i) || (i.indexOf("--") === 0 ? t.setProperty(i, "") : i === "float" ? t.cssFloat = "" : t[i] = "", bt = !0);
      for (var u in e)
        i = e[u], e.hasOwnProperty(u) && n[u] !== i && (Jh(t, u, i), bt = !0);
    } else
      for (var s in e)
        e.hasOwnProperty(s) && Jh(t, s, e[s]);
  }
  function zo(t) {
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
  var A1 = /* @__PURE__ */ new Map([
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
  ]), M1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Eu(t) {
    return M1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function rn() {
  }
  var _o = null;
  function No(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ua = null, sa = null;
  function Ph(t) {
    var e = ea(t);
    if (e && (t = e.stateNode)) {
      var n = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Oo(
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
              'input[name="' + je(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var i = n[e];
              if (i !== t && i.form === t.form) {
                var u = i[be] || null;
                if (!u) throw Error(o(90));
                Oo(
                  i,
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
              i = n[e], i.form === t.form && Xh(i);
          }
          break t;
        case "textarea":
          Zh(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && aa(t, !!n.multiple, e, !1);
      }
    }
  }
  var Vo = !1;
  function kh(t, e, n) {
    if (Vo) return t(e, n);
    Vo = !0;
    try {
      var i = t(e);
      return i;
    } finally {
      if (Vo = !1, (ua !== null || sa !== null) && (Es(), ua && (e = ua, t = sa, sa = ua = null, Ph(e), t)))
        for (e = 0; e < t.length; e++) Ph(t[e]);
    }
  }
  function al(t, e) {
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
  var xn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Uo = !1;
  if (xn)
    try {
      var ll = {};
      Object.defineProperty(ll, "passive", {
        get: function() {
          Uo = !0;
        }
      }), window.addEventListener("test", ll, ll), window.removeEventListener("test", ll, ll);
    } catch {
      Uo = !1;
    }
  var Qn = null, Bo = null, Au = null;
  function Wh() {
    if (Au) return Au;
    var t, e = Bo, n = e.length, i, u = "value" in Qn ? Qn.value : Qn.textContent, s = u.length;
    for (t = 0; t < n && e[t] === u[t]; t++) ;
    var f = n - t;
    for (i = 1; i <= f && e[n - i] === u[s - i]; i++) ;
    return Au = u.slice(t, 1 < i ? 1 - i : void 0);
  }
  function Mu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function $h() {
    return !1;
  }
  function ye(t) {
    function e(n, i, u, s, f) {
      this._reactName = n, this._targetInst = u, this.type = i, this.nativeEvent = s, this.target = f, this.currentTarget = null;
      for (var y in t)
        t.hasOwnProperty(y) && (n = t[y], this[y] = n ? n(s) : s[y]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Du : $h, this.isPropagationStopped = $h, this;
    }
    return Q(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Du);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Du);
      },
      persist: function() {
      },
      isPersistent: Du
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
  }, Cu = ye(Zn), ul = Q({}, Zn, { view: 0, detail: 0 }), D1 = ye(ul), wo, Ho, sl, xu = Q({}, ul, {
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
    getModifierState: jo,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== sl && (sl && t.type === "mousemove" ? (wo = t.screenX - sl.screenX, Ho = t.screenY - sl.screenY) : Ho = wo = 0, sl = t), wo);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ho;
    }
  }), Ih = ye(xu), C1 = Q({}, xu, { dataTransfer: 0 }), x1 = ye(C1), O1 = Q({}, ul, { relatedTarget: 0 }), Lo = ye(O1), R1 = Q({}, Zn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z1 = ye(R1), _1 = Q({}, Zn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), N1 = ye(_1), V1 = Q({}, Zn, { data: 0 }), td = ye(V1), U1 = {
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
  }, B1 = {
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
  }, w1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function H1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = w1[t]) ? !!e[t] : !1;
  }
  function jo() {
    return H1;
  }
  var L1 = Q({}, ul, {
    key: function(t) {
      if (t.key) {
        var e = U1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Mu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? B1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: jo,
    charCode: function(t) {
      return t.type === "keypress" ? Mu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Mu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), j1 = ye(L1), Y1 = Q({}, xu, {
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
  }), ed = ye(Y1), q1 = Q({}, Zn, { submitter: 0 }), G1 = ye(q1), X1 = Q({}, ul, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jo
  }), Q1 = ye(X1), Z1 = Q({}, Zn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), K1 = ye(Z1), J1 = Q({}, xu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), F1 = ye(J1), P1 = Q({}, Zn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), k1 = ye(P1), W1 = [9, 13, 27, 32], Yo = xn && "CompositionEvent" in window, ol = null;
  xn && "documentMode" in document && (ol = document.documentMode);
  var $1 = xn && "TextEvent" in window && !ol, nd = xn && (!Yo || ol && 8 < ol && 11 >= ol), id = " ", ad = !1;
  function ld(t, e) {
    switch (t) {
      case "keyup":
        return W1.indexOf(e.keyCode) !== -1;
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
  function ud(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var oa = !1;
  function I1(t, e) {
    switch (t) {
      case "compositionend":
        return ud(e);
      case "keypress":
        return e.which !== 32 ? null : (ad = !0, id);
      case "textInput":
        return t = e.data, t === id && ad ? null : t;
      default:
        return null;
    }
  }
  function tS(t, e) {
    if (oa)
      return t === "compositionend" || !Yo && ld(t, e) ? (t = Wh(), Au = Bo = Qn = null, oa = !1, t) : null;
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
        return nd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var eS = {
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
  function sd(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!eS[t.type] : e === "textarea";
  }
  function od(t, e, n, i) {
    ua ? sa ? sa.push(i) : sa = [i] : ua = i, e = Os(e, "onChange"), 0 < e.length && (n = new Cu(
      "onChange",
      "change",
      null,
      n,
      i
    ), t.push({ event: n, listeners: e }));
  }
  var rl = null, cl = null;
  function nS(t) {
    Py(t, 0);
  }
  function Ou(t) {
    var e = il(t);
    if (Xh(e)) return t;
  }
  function rd(t, e) {
    if (t === "change") return e;
  }
  var cd = !1;
  if (xn) {
    var qo;
    if (xn) {
      var Go = "oninput" in document;
      if (!Go) {
        var fd = document.createElement("div");
        fd.setAttribute("oninput", "return;"), Go = typeof fd.oninput == "function";
      }
      qo = Go;
    } else qo = !1;
    cd = qo && (!document.documentMode || 9 < document.documentMode);
  }
  function hd() {
    rl && (rl.detachEvent("onpropertychange", dd), cl = rl = null);
  }
  function dd(t) {
    if (t.propertyName === "value" && Ou(cl)) {
      var e = [];
      od(
        e,
        cl,
        t,
        No(t)
      ), kh(nS, e);
    }
  }
  function iS(t, e, n) {
    t === "focusin" ? (hd(), rl = e, cl = n, rl.attachEvent("onpropertychange", dd)) : t === "focusout" && hd();
  }
  function aS(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ou(cl);
  }
  function lS(t, e) {
    if (t === "click") return Ou(e);
  }
  function uS(t, e) {
    if (t === "input" || t === "change")
      return Ou(e);
  }
  function sS(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ne = typeof Object.is == "function" ? Object.is : sS;
  function fl(t, e) {
    if (Ne(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), i = Object.keys(e);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var u = n[i];
      if (!bo.call(e, u) || !Ne(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function Xo(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function md(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function yd(t, e) {
    var n = md(t);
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
      n = md(n);
    }
  }
  function gd(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? gd(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function pd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Xo(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Xo(t.document);
    }
    return e;
  }
  function Qo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var oS = xn && "documentMode" in document && 11 >= document.documentMode, ra = null, Zo = null, hl = null, Ko = !1;
  function vd(t, e, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ko || ra == null || ra !== Xo(i) || (i = ra, "selectionStart" in i && Qo(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), hl && fl(hl, i) || (hl = i, i = Os(Zo, "onSelect"), 0 < i.length && (e = new Cu(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: i }), e.target = ra)));
  }
  function Ci(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var ca = {
    animationend: Ci("Animation", "AnimationEnd"),
    animationiteration: Ci("Animation", "AnimationIteration"),
    animationstart: Ci("Animation", "AnimationStart"),
    transitionrun: Ci("Transition", "TransitionRun"),
    transitionstart: Ci("Transition", "TransitionStart"),
    transitioncancel: Ci("Transition", "TransitionCancel"),
    transitionend: Ci("Transition", "TransitionEnd")
  }, Jo = {}, Sd = {};
  xn && (Sd = document.createElement("div").style, "AnimationEvent" in window || (delete ca.animationend.animation, delete ca.animationiteration.animation, delete ca.animationstart.animation), "TransitionEvent" in window || delete ca.transitionend.transition);
  function xi(t) {
    if (Jo[t]) return Jo[t];
    if (!ca[t]) return t;
    var e = ca[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in Sd)
        return Jo[t] = e[n];
    return t;
  }
  var Td = xi("animationend"), bd = xi("animationiteration"), Ed = xi("animationstart"), rS = xi("transitionrun"), cS = xi("transitionstart"), fS = xi("transitioncancel"), Ad = xi("transitionend"), Md = /* @__PURE__ */ new Map(), Fo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fo.push("scrollEnd");
  function We(t, e) {
    Md.set(t, e), Di(e, [t]);
  }
  var hS = 0;
  function On(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = en.identifierPrefix;
    var n = hS++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Dd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = za;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var u = t[n[i]];
        if (u != null) {
          if (u === "none") return "none";
          e = e == null ? u : e + (" " + u);
        }
      }
    return e ?? t.default;
  }
  function Rn(t, e) {
    return t = Dd(t), e = Dd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ru = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], fa = 0, Po = 0;
  function zu() {
    for (var t = fa, e = Po = fa = 0; e < t; ) {
      var n = Ye[e];
      Ye[e++] = null;
      var i = Ye[e];
      Ye[e++] = null;
      var u = Ye[e];
      Ye[e++] = null;
      var s = Ye[e];
      if (Ye[e++] = null, i !== null && u !== null) {
        var f = i.pending;
        f === null ? u.next = u : (u.next = f.next, f.next = u), i.pending = u;
      }
      s !== 0 && Cd(n, u, s);
    }
  }
  function _u(t, e, n, i) {
    Ye[fa++] = t, Ye[fa++] = e, Ye[fa++] = n, Ye[fa++] = i, Po |= i, t.lanes |= i, t = t.alternate, t !== null && (t.lanes |= i);
  }
  function ko(t, e, n, i) {
    return _u(t, e, n, i), Nu(t);
  }
  function Oi(t, e) {
    return _u(t, null, null, e), Nu(t);
  }
  function Cd(t, e, n) {
    t.lanes |= n;
    var i = t.alternate;
    i !== null && (i.lanes |= n);
    for (var u = !1, s = t.return; s !== null; )
      s.childLanes |= n, i = s.alternate, i !== null && (i.childLanes |= n), s.tag === 22 && (t = s.stateNode, t === null || t._visibility & 1 || (u = !0)), t = s, s = s.return;
    return t.tag === 3 ? (s = t.stateNode, u && e !== null && (u = 31 - ze(n), t = s.hiddenUpdates, i = t[u], i === null ? t[u] = [e] : i.push(e), e.lane = n | 536870912), s) : null;
  }
  function Nu(t) {
    if (50 < Ul)
      throw Ul = 0, bs = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ha = {};
  function dS(t, e, n, i) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ee(t, e, n, i) {
    return new dS(t, e, n, i);
  }
  function Wo(t) {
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
  function xd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Vu(t, e, n, i, u, s) {
    var f = 0;
    if (i = t, typeof i == "function") Wo(i) && (f = 1);
    else if (typeof i == "string")
      f = qT(
        t,
        n,
        on.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (i) {
        case $t:
          return t = Ee(31, n, e, u), t.elementType = $t, t.lanes = s, t;
        case dt:
          return Ri(n.children, u, s, e);
        case Et:
          f = 8, u |= 24;
          break;
        case kt:
          return t = Ee(12, n, e, u | 2), t.elementType = kt, t.lanes = s, t;
        case at:
          return t = Ee(13, n, e, u), t.elementType = at, t.lanes = s, t;
        case J:
          return t = Ee(19, n, e, u), t.elementType = J, t.lanes = s, t;
        case ke:
        case A:
          return t = u | 32, t = Ee(30, n, e, t), t.elementType = A, t.lanes = s, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Rt:
                f = 10;
                break t;
              case Wt:
                f = 9;
                break t;
              case G:
                f = 11;
                break t;
              case ct:
                f = 14;
                break t;
              case ht:
                f = 16, i = null;
                break t;
            }
          f = 29, n = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), i = null;
      }
    return e = Ee(f, n, e, u), e.elementType = t, e.type = i, e.lanes = s, e;
  }
  function Ri(t, e, n, i) {
    return t = Ee(7, t, i, e), t.lanes = n, t;
  }
  function $o(t, e, n) {
    return t = Ee(6, t, null, e), t.lanes = n, t;
  }
  function Od(t) {
    var e = Ee(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Io(t, e, n) {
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
  var Rd = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = Rd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: Ah(e)
      }, Rd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ah(e)
    };
  }
  var da = [], ma = 0, Uu = null, dl = 0, Ge = [], Xe = 0, Kn = null, cn = 1, fn = "";
  function _n(t, e) {
    da[ma++] = dl, da[ma++] = Uu, Uu = t, dl = e;
  }
  function zd(t, e, n) {
    Ge[Xe++] = cn, Ge[Xe++] = fn, Ge[Xe++] = Kn, Kn = t;
    var i = cn;
    t = fn;
    var u = 32 - ze(i) - 1;
    i &= ~(1 << u), n += 1;
    var s = 32 - ze(e) + u;
    if (30 < s) {
      var f = u - u % 5;
      s = (i & (1 << f) - 1).toString(32), i >>= f, u -= f, cn = 1 << 32 - ze(e) + u | n << u | i, fn = s + t;
    } else
      cn = 1 << s | n << u | i, fn = t;
  }
  function Bu(t) {
    t.return !== null && (_n(t, 1), zd(t, 1, 0));
  }
  function tr(t) {
    for (; t === Uu; )
      Uu = da[--ma], da[ma] = null, dl = da[--ma], da[ma] = null;
    for (; t === Kn; )
      Kn = Ge[--Xe], Ge[Xe] = null, fn = Ge[--Xe], Ge[Xe] = null, cn = Ge[--Xe], Ge[Xe] = null;
  }
  function _d(t, e) {
    Ge[Xe++] = cn, Ge[Xe++] = fn, Ge[Xe++] = Kn, cn = e.id, fn = e.overflow, Kn = t;
  }
  var te = null, Bt = null, ft = !1, Jn = null, Qe = !1, er = Error(o(519));
  function Fn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ml(qe(e, t)), er;
  }
  function Nd(t) {
    var e = t.stateNode, n = t.type, i = t.memoizedProps;
    switch (e[ae] = t, e[be] = i, n) {
      case "dialog":
        yt("cancel", e), yt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        yt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < wl.length; n++)
          yt(wl[n], e);
        break;
      case "source":
        yt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        yt("error", e), yt("load", e);
        break;
      case "details":
        yt("toggle", e);
        break;
      case "input":
        yt("invalid", e), Qh(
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
        yt("invalid", e);
        break;
      case "textarea":
        yt("invalid", e), Kh(e, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || i.suppressHydrationWarning === !0 || Iy(e.textContent, n) ? (i.popover != null && (yt("beforetoggle", e), yt("toggle", e)), i.onScroll != null && yt("scroll", e), i.onScrollEnd != null && yt("scrollend", e), i.onClick != null && (e.onclick = rn), e = !0) : e = !1, e || Fn(t, !0);
  }
  function wu(t) {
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
  function ya(t) {
    if (t !== te) return !1;
    if (!ft) return wu(t), ft = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || _c(t.type, t.memoizedProps)), n = !n), n && Bt && Fn(t), wu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = v0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Bt = v0(t);
    } else
      e === 27 ? (e = Bt, ci(t.type) ? (t = Yc, Yc = null, Bt = t) : Bt = e) : Bt = te ? Ke(t.stateNode.nextSibling) : null;
    return !0;
  }
  function zi() {
    Bt = te = null, ft = !1;
  }
  function nr() {
    var t = Jn;
    return t !== null && (De === null ? De = t : De.push.apply(
      De,
      t
    ), Jn = null), t;
  }
  function ml(t) {
    Jn === null ? Jn = [t] : Jn.push(t);
  }
  var ir = sn(null), _i = null, Nn = null;
  function Pn(t, e, n) {
    Ut(ir, e._currentValue), e._currentValue = n;
  }
  function Vn(t) {
    t._currentValue = ir.current, ie(ir);
  }
  function Hu(t, e, n) {
    for (; t !== null; ) {
      var i = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, i !== null && (i.childLanes |= e)) : i !== null && (i.childLanes & e) !== e && (i.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function ar(t, e, n, i) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var f = u.child;
        s = s.firstContext;
        t: for (; s !== null; ) {
          var y = s;
          s = u;
          for (var T = 0; T < e.length; T++)
            if (y.context === e[T]) {
              s.lanes |= n, y = s.alternate, y !== null && (y.lanes |= n), Hu(
                s.return,
                n,
                t
              ), i || (f = null);
              break t;
            }
          s = y.next;
        }
      } else if (u.tag === 18) {
        if (f = u.return, f === null) throw Error(o(341));
        f.lanes |= n, s = f.alternate, s !== null && (s.lanes |= n), Hu(f, n, t), f = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), Hu(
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
  function Ni(t, e, n, i) {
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
          var y = u.type;
          Ne(u.pendingProps.value, f.value) || (t !== null ? t.push(y) : t = [y]);
        }
      } else if (u === cu.current) {
        if (f = u.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(Ya) : t = [Ya]);
      }
      u = u.return;
    }
    return t !== null && ar(
      e,
      t,
      n,
      i
    ), e.flags |= 262144, t !== null;
  }
  function Lu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ne(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Vi(t) {
    _i = t, Nn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function le(t) {
    return Vd(_i, t);
  }
  function ju(t, e) {
    return _i === null && Vi(t), Vd(t, e);
  }
  function Vd(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, Nn === null) {
      if (t === null) throw Error(o(308));
      Nn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Nn = Nn.next = e;
    return n;
  }
  var mS = typeof AbortController < "u" ? AbortController : function() {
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
  }, yS = a.unstable_scheduleCallback, gS = a.unstable_NormalPriority, Xt = {
    $$typeof: Rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function lr() {
    return {
      controller: new mS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function yl(t) {
    t.refCount--, t.refCount === 0 && yS(gS, function() {
      t.controller.abort();
    });
  }
  function Ud(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var i = e[t];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var gl = null;
  function pS(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var pl = null, ur = 0, Ui = 0, ga = null;
  function vS(t, e) {
    if (pl === null) {
      var n = pl = [];
      ur = 0, Ui = Ec(), ga = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return ur++, e.then(Bd, Bd), e;
  }
  function Bd() {
    if (--ur === 0 && (gl = null, pl !== null)) {
      ga !== null && (ga.status = "fulfilled");
      var t = pl;
      pl = null, Ui = 0, ga = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function SS(t, e) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return t.then(
      function() {
        i.status = "fulfilled", i.value = e;
        for (var u = 0; u < n.length; u++) (0, n[u])(e);
      },
      function(u) {
        for (i.status = "rejected", i.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), i;
  }
  var wd = W.S;
  W.S = function(t, e) {
    if (Oy = Oe(), typeof e == "object" && e !== null && typeof e.then == "function" && vS(t, e), gl !== null)
      for (var n = Ua; n !== null; )
        Ud(n, gl), n = n.next;
    if (n = t.types, n !== null) {
      for (var i = Ua; i !== null; )
        Ud(i, n), i = i.next;
      if (Ui !== 0) {
        i = gl, i === null && (i = gl = []);
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          i.indexOf(s) === -1 && i.push(s);
        }
      }
    }
    wd !== null && wd(t, e);
  };
  var Bi = sn(null);
  function sr() {
    var t = Bi.current;
    return t !== null ? t : _t.pooledCache;
  }
  function Yu(t, e) {
    e === null ? Ut(Bi, Bi.current) : Ut(Bi, e.pool);
  }
  function Hd() {
    var t = sr();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var pa = Error(o(460)), or = Error(o(474)), qu = Error(o(542)), Gu = { then: function() {
  } };
  function Ld(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function jd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(rn, rn), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, qd(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(rn, rn);
        else {
          if (t = _t, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(i) {
              if (e.status === "pending") {
                var u = e;
                u.status = "fulfilled", u.value = i;
              }
            },
            function(i) {
              if (e.status === "pending") {
                var u = e;
                u.status = "rejected", u.reason = i;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, qd(t), t;
        }
        throw Hi = e, pa;
    }
  }
  function wi(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Hi = n, pa) : n;
    }
  }
  var Hi = null;
  function Yd() {
    if (Hi === null) throw Error(o(459));
    var t = Hi;
    return Hi = null, t;
  }
  function qd(t) {
    if (t === pa || t === qu)
      throw Error(o(483));
  }
  var va = null, vl = 0;
  function Xu(t) {
    var e = vl;
    return vl += 1, va === null && (va = []), jd(va, t, e);
  }
  function kn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Qu(t, e) {
    throw e.$$typeof === L ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Gd(t) {
    function e(D, E) {
      if (t) {
        var x = D.deletions;
        x === null ? (D.deletions = [E], D.flags |= 16) : x.push(E);
      }
    }
    function n(D, E) {
      if (!t) return null;
      for (; E !== null; )
        e(D, E), E = E.sibling;
      return null;
    }
    function i(D) {
      for (var E = /* @__PURE__ */ new Map(); D !== null; )
        D.key === null ? E.set(D.index, D) : E.set(D.key, D), D = D.sibling;
      return E;
    }
    function u(D, E) {
      return D = zn(D, E), D.index = 0, D.sibling = null, D;
    }
    function s(D, E, x) {
      return D.index = x, t ? (x = D.alternate, x !== null ? (x = x.index, x < E ? (D.flags |= 2, E) : x) : (D.flags |= 134217730, E)) : (D.flags |= 1048576, E);
    }
    function f(D) {
      return t && D.alternate === null && (D.flags |= 134217730), D;
    }
    function y(D, E, x, V) {
      return E === null || E.tag !== 6 ? (E = $o(x, D.mode, V), E.return = D, E) : (E = u(E, x), E.return = D, E);
    }
    function T(D, E, x, V) {
      var K = x.type;
      return K === dt ? (D = z(
        D,
        E,
        x.props.children,
        V,
        x.key
      ), kn(D, x), D) : E !== null && (E.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ht && wi(K) === E.type) ? (E = u(E, x.props), kn(E, x), E.return = D, E) : (E = Vu(
        x.type,
        x.key,
        x.props,
        null,
        D.mode,
        V
      ), kn(E, x), E.return = D, E);
    }
    function C(D, E, x, V) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== x.containerInfo || E.stateNode.implementation !== x.implementation ? (E = Io(x, D.mode, V), E.return = D, E) : (E = u(E, x.children || []), E.return = D, E);
    }
    function z(D, E, x, V, K) {
      return E === null || E.tag !== 7 ? (E = Ri(
        x,
        D.mode,
        V,
        K
      ), E.return = D, E) : (E = u(E, x), E.return = D, E);
    }
    function U(D, E, x) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = $o(
          "" + E,
          D.mode,
          x
        ), E.return = D, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case it:
            return x = Vu(
              E.type,
              E.key,
              E.props,
              null,
              D.mode,
              x
            ), kn(x, E), x.return = D, x;
          case k:
            return E = Io(
              E,
              D.mode,
              x
            ), E.return = D, E;
          case ht:
            return E = wi(E), U(D, E, x);
        }
        if (At(E) || et(E))
          return E = Ri(
            E,
            D.mode,
            x,
            null
          ), E.return = D, E;
        if (typeof E.then == "function")
          return U(D, Xu(E), x);
        if (E.$$typeof === Rt)
          return U(
            D,
            ju(D, E),
            x
          );
        Qu(D, E);
      }
      return null;
    }
    function M(D, E, x, V) {
      var K = E !== null ? E.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return K !== null ? null : y(D, E, "" + x, V);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case it:
            return x.key === K ? T(D, E, x, V) : null;
          case k:
            return x.key === K ? C(D, E, x, V) : null;
          case ht:
            return x = wi(x), M(D, E, x, V);
        }
        if (At(x) || et(x))
          return K !== null ? null : z(D, E, x, V, null);
        if (typeof x.then == "function")
          return M(
            D,
            E,
            Xu(x),
            V
          );
        if (x.$$typeof === Rt)
          return M(
            D,
            E,
            ju(D, x),
            V
          );
        Qu(D, x);
      }
      return null;
    }
    function O(D, E, x, V, K) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return D = D.get(x) || null, y(E, D, "" + V, K);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case it:
            return D = D.get(
              V.key === null ? x : V.key
            ) || null, T(E, D, V, K);
          case k:
            return D = D.get(
              V.key === null ? x : V.key
            ) || null, C(E, D, V, K);
          case ht:
            return V = wi(V), O(
              D,
              E,
              x,
              V,
              K
            );
        }
        if (At(V) || et(V))
          return D = D.get(x) || null, z(E, D, V, K, null);
        if (typeof V.then == "function")
          return O(
            D,
            E,
            x,
            Xu(V),
            K
          );
        if (V.$$typeof === Rt)
          return O(
            D,
            E,
            x,
            ju(E, V),
            K
          );
        Qu(E, V);
      }
      return null;
    }
    function X(D, E, x, V) {
      for (var K = null, pt = null, I = E, nt = E = 0, Kt = null; I !== null && nt < x.length; nt++) {
        I.index > nt ? (Kt = I, I = null) : Kt = I.sibling;
        var vt = M(
          D,
          I,
          x[nt],
          V
        );
        if (vt === null) {
          I === null && (I = Kt);
          break;
        }
        t && I && vt.alternate === null && e(D, I), E = s(vt, E, nt), pt === null ? K = vt : pt.sibling = vt, pt = vt, I = Kt;
      }
      if (nt === x.length)
        return n(D, I), ft && _n(D, nt), K;
      if (I === null) {
        for (; nt < x.length; nt++)
          I = U(D, x[nt], V), I !== null && (E = s(
            I,
            E,
            nt
          ), pt === null ? K = I : pt.sibling = I, pt = I);
        return ft && _n(D, nt), K;
      }
      for (I = i(I); nt < x.length; nt++)
        Kt = O(
          I,
          D,
          nt,
          x[nt],
          V
        ), Kt !== null && (t && (vt = Kt.alternate, vt !== null && I.delete(vt.key === null ? nt : vt.key)), E = s(
          Kt,
          E,
          nt
        ), pt === null ? K = Kt : pt.sibling = Kt, pt = Kt);
      return t && I.forEach(function(yi) {
        return e(D, yi);
      }), ft && _n(D, nt), K;
    }
    function F(D, E, x, V) {
      if (x == null) throw Error(o(151));
      for (var K = null, pt = null, I = E, nt = E = 0, Kt = null, vt = x.next(); I !== null && !vt.done; nt++, vt = x.next()) {
        I.index > nt ? (Kt = I, I = null) : Kt = I.sibling;
        var yi = M(D, I, vt.value, V);
        if (yi === null) {
          I === null && (I = Kt);
          break;
        }
        t && I && yi.alternate === null && e(D, I), E = s(yi, E, nt), pt === null ? K = yi : pt.sibling = yi, pt = yi, I = Kt;
      }
      if (vt.done)
        return n(D, I), ft && _n(D, nt), K;
      if (I === null) {
        for (; !vt.done; nt++, vt = x.next())
          vt = U(D, vt.value, V), vt !== null && (E = s(vt, E, nt), pt === null ? K = vt : pt.sibling = vt, pt = vt);
        return ft && _n(D, nt), K;
      }
      for (I = i(I); !vt.done; nt++, vt = x.next())
        vt = O(I, D, nt, vt.value, V), vt !== null && (t && (Kt = vt.alternate, Kt !== null && I.delete(
          Kt.key === null ? nt : Kt.key
        )), E = s(vt, E, nt), pt === null ? K = vt : pt.sibling = vt, pt = vt);
      return t && I.forEach(function(IT) {
        return e(D, IT);
      }), ft && _n(D, nt), K;
    }
    function rt(D, E, x, V) {
      if (typeof x == "object" && x !== null && x.type === dt && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case it:
            t: {
              for (var K = x.key; E !== null; ) {
                if (E.key === K) {
                  if (K = x.type, K === dt) {
                    if (E.tag === 7) {
                      n(
                        D,
                        E.sibling
                      ), V = u(
                        E,
                        x.props.children
                      ), kn(V, x), V.return = D, D = V;
                      break t;
                    }
                  } else if (E.elementType === K || typeof K == "object" && K !== null && K.$$typeof === ht && wi(K) === E.type) {
                    n(
                      D,
                      E.sibling
                    ), V = u(E, x.props), kn(V, x), V.return = D, D = V;
                    break t;
                  }
                  n(D, E);
                  break;
                } else e(D, E);
                E = E.sibling;
              }
              x.type === dt ? (V = Ri(
                x.props.children,
                D.mode,
                V,
                x.key
              ), kn(V, x), V.return = D, D = V) : (V = Vu(
                x.type,
                x.key,
                x.props,
                null,
                D.mode,
                V
              ), kn(V, x), V.return = D, D = V);
            }
            return f(D);
          case k:
            t: {
              for (K = x.key; E !== null; ) {
                if (E.key === K)
                  if (E.tag === 4 && E.stateNode.containerInfo === x.containerInfo && E.stateNode.implementation === x.implementation) {
                    n(
                      D,
                      E.sibling
                    ), V = u(E, x.children || []), V.return = D, D = V;
                    break t;
                  } else {
                    n(D, E);
                    break;
                  }
                else e(D, E);
                E = E.sibling;
              }
              V = Io(x, D.mode, V), V.return = D, D = V;
            }
            return f(D);
          case ht:
            return x = wi(x), rt(
              D,
              E,
              x,
              V
            );
        }
        if (At(x))
          return X(
            D,
            E,
            x,
            V
          );
        if (et(x)) {
          if (K = et(x), typeof K != "function") throw Error(o(150));
          return x = K.call(x), F(
            D,
            E,
            x,
            V
          );
        }
        if (typeof x.then == "function")
          return rt(
            D,
            E,
            Xu(x),
            V
          );
        if (x.$$typeof === Rt)
          return rt(
            D,
            E,
            ju(D, x),
            V
          );
        Qu(D, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, E !== null && E.tag === 6 ? (n(D, E.sibling), V = u(E, x), V.return = D, D = V) : (n(D, E), V = $o(x, D.mode, V), V.return = D, D = V), f(D)) : n(D, E);
    }
    return function(D, E, x, V) {
      try {
        vl = 0;
        var K = rt(
          D,
          E,
          x,
          V
        );
        return va = null, K;
      } catch (I) {
        if (I === pa || I === qu) throw I;
        var pt = Ee(29, I, null, D.mode);
        return pt.lanes = V, pt.return = D, pt;
      } finally {
      }
    };
  }
  var Li = Gd(!0), Xd = Gd(!1), Wn = !1;
  function rr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function cr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function $n(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function In(t, e, n) {
    var i = t.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Mt & 2) !== 0) {
      var u = i.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), i.pending = e, e = Nu(t), Cd(t, null, n), e;
    }
    return _u(t, i, e, n), Nu(t);
  }
  function Sl(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, zh(t, n);
    }
  }
  function fr(t, e) {
    var n = t.updateQueue, i = t.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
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
        baseState: i.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: i.shared,
        callbacks: i.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var hr = !1;
  function Tl() {
    if (hr) {
      var t = ga;
      if (t !== null) throw t;
    }
  }
  function bl(t, e, n, i) {
    hr = !1;
    var u = t.updateQueue;
    Wn = !1;
    var s = u.firstBaseUpdate, f = u.lastBaseUpdate, y = u.shared.pending;
    if (y !== null) {
      u.shared.pending = null;
      var T = y, C = T.next;
      T.next = null, f === null ? s = C : f.next = C, f = T;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, y = z.lastBaseUpdate, y !== f && (y === null ? z.firstBaseUpdate = C : y.next = C, z.lastBaseUpdate = T));
    }
    if (s !== null) {
      var U = u.baseState;
      f = 0, z = C = T = null, y = s;
      do {
        var M = y.lane & -536870913, O = M !== y.lane;
        if (O ? (gt & M) === M : (i & M) === M) {
          M !== 0 && M === Ui && (hr = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, F = y;
            M = e;
            var rt = n;
            switch (F.tag) {
              case 1:
                if (X = F.payload, typeof X == "function") {
                  U = X.call(rt, U, M);
                  break t;
                }
                U = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = F.payload, M = typeof X == "function" ? X.call(rt, U, M) : X, M == null) break t;
                U = Q({}, U, M);
                break t;
              case 2:
                Wn = !0;
            }
          }
          M = y.callback, M !== null && (t.flags |= 64, O && (t.flags |= 8192), O = u.callbacks, O === null ? u.callbacks = [M] : O.push(M));
        } else
          O = {
            lane: M,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, z === null ? (C = z = O, T = U) : z = z.next = O, f |= M;
        if (y = y.next, y === null) {
          if (y = u.shared.pending, y === null)
            break;
          O = y, y = O.next, O.next = null, u.lastBaseUpdate = O, u.shared.pending = null;
        }
      } while (!0);
      z === null && (T = U), u.baseState = T, u.firstBaseUpdate = C, u.lastBaseUpdate = z, s === null && (u.shared.lanes = 0), ui |= f, t.lanes = f, t.memoizedState = U;
    }
  }
  function Qd(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Zd(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Qd(n[t], e);
  }
  var ti = sn(null), Zu = sn(0);
  function Kd(t, e) {
    t = Ln, Ut(Zu, t), Ut(ti, e), Ln = t | e.baseLanes;
  }
  function dr() {
    Ut(Zu, Ln), Ut(ti, ti.current);
  }
  function mr() {
    Ln = Zu.current, ie(ti), ie(Zu);
  }
  var ue = sn(null), me = null;
  function ei(t) {
    var e = t.alternate;
    Ut(se, se.current & 1), Ut(ue, t), me === null && (e === null || ti.current !== null || e.memoizedState !== null) && (me = t);
  }
  function yr(t) {
    Ut(se, se.current), Ut(ue, t), me === null && (me = t);
  }
  function Jd(t) {
    t.tag === 22 ? (Ut(se, se.current), Ut(ue, t), me === null && (me = t)) : ni();
  }
  function ni() {
    Ut(se, se.current), Ut(ue, ue.current);
  }
  function Ve(t) {
    ie(ue), me === t && (me = null), ie(se);
  }
  var se = sn(0);
  function El(t, e) {
    Ut(ue, ue.current), Ut(se, e);
  }
  function gr(t) {
    ie(se), ie(ue), me === t && (me = null);
  }
  function Ku(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Lc(n) || jc(n)))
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
  var Un = 0, ot = null, zt = null, Qt = null, Ju = !1, Sa = !1, ji = !1, Fu = 0, Al = 0, Ta = null, TS = 0;
  function Yt() {
    throw Error(o(321));
  }
  function pr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ne(t[n], e[n])) return !1;
    return !0;
  }
  function vr(t, e, n, i, u, s) {
    return Un = s, ot = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? zm : _m, ji = !1, s = n(i, u), ji = !1, Sa && (s = Pd(
      e,
      n,
      i,
      u
    )), Fd(t), s;
  }
  function Fd(t) {
    W.H = es;
    var e = zt !== null && zt.next !== null;
    if (Un = 0, Qt = zt = ot = null, Ju = !1, Al = 0, Ta = null, e) throw Error(o(300));
    t === null || Zt || (t = t.dependencies, t !== null && Lu(t) && (Zt = !0));
  }
  function Pd(t, e, n, i) {
    ot = t;
    var u = 0;
    do {
      if (Sa && (Ta = null), Al = 0, Sa = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Qt = zt = null, t.updateQueue != null) {
        var s = t.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      W.H = OS, s = e(n, i);
    } while (Sa);
    return s;
  }
  function bS() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Ml(e) : e, t = t.useState()[0], (zt !== null ? zt.memoizedState : null) !== t && (ot.flags |= 1024), e;
  }
  function Sr() {
    var t = Fu !== 0;
    return Fu = 0, t;
  }
  function Tr(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function br(t) {
    if (Ju) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Ju = !1;
    }
    Un = 0, Qt = zt = ot = null, Sa = !1, Al = Fu = 0, Ta = null;
  }
  function ge() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? ot.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function Gt() {
    if (zt === null) {
      var t = ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = zt.next;
    var e = Qt === null ? ot.memoizedState : Qt.next;
    if (e !== null)
      Qt = e, zt = t;
    else {
      if (t === null)
        throw ot.alternate === null ? Error(o(467)) : Error(o(310));
      zt = t, t = {
        memoizedState: zt.memoizedState,
        baseState: zt.baseState,
        baseQueue: zt.baseQueue,
        queue: zt.queue,
        next: null
      }, Qt === null ? ot.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function Pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ml(t) {
    var e = Al;
    return Al += 1, Ta === null && (Ta = []), t = jd(Ta, t, e), e = ot, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, W.H = e === null || e.memoizedState === null ? zm : _m), t;
  }
  function ku(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ml(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === Rt) return le(t);
    }
    throw Error(o(438, String(t)));
  }
  function Er(t) {
    var e = null, n = ot.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var i = ot.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (e = {
        data: i.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Pu(), ot.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), i = 0; i < t; i++)
        n[i] = Ei;
    return e.index++, n;
  }
  function Bn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Wu(t) {
    var e = Gt();
    return Ar(e, zt, t);
  }
  function Ar(t, e, n) {
    var i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = n;
    var u = t.baseQueue, s = i.pending;
    if (s !== null) {
      if (u !== null) {
        var f = u.next;
        u.next = s.next, s.next = f;
      }
      e.baseQueue = u = s, i.pending = null;
    }
    if (s = t.baseState, u === null) t.memoizedState = s;
    else {
      e = u.next;
      var y = f = null, T = null, C = e, z = !1;
      do {
        var U = C.lane & -536870913;
        if (U !== C.lane ? (gt & U) === U : (Un & U) === U) {
          var M = C.revertLane;
          if (M === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }), U === Ui && (z = !0);
          else if ((Un & M) === M) {
            C = C.next, M === Ui && (z = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null
            }, T === null ? (y = T = U, f = s) : T = T.next = U, ot.lanes |= M, ui |= M;
          U = C.action, ji && n(s, U), s = C.hasEagerState ? C.eagerState : n(s, U);
        } else
          M = {
            lane: U,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          }, T === null ? (y = T = M, f = s) : T = T.next = M, ot.lanes |= U, ui |= U;
        C = C.next;
      } while (C !== null && C !== e);
      if (T === null ? f = s : T.next = y, !Ne(s, t.memoizedState) && (Zt = !0, z && (n = ga, n !== null)))
        throw n;
      t.memoizedState = s, t.baseState = f, t.baseQueue = T, i.lastRenderedState = s;
    }
    return u === null && (i.lanes = 0), [t.memoizedState, i.dispatch];
  }
  function Mr(t) {
    var e = Gt(), n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var i = n.dispatch, u = n.pending, s = e.memoizedState;
    if (u !== null) {
      n.pending = null;
      var f = u = u.next;
      do
        s = t(s, f.action), f = f.next;
      while (f !== u);
      Ne(s, e.memoizedState) || (Zt = !0), e.memoizedState = s, e.baseQueue === null && (e.baseState = s), n.lastRenderedState = s;
    }
    return [s, i];
  }
  function kd(t, e, n) {
    var i = ot, u = Gt(), s = ft;
    if (s) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var f = !Ne(
      (zt || u).memoizedState,
      n
    );
    if (f && (u.memoizedState = n, Zt = !0), u = u.queue, xr(Id.bind(null, i, u, t), [
      t
    ]), t = u.getSnapshot !== e || f || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, ba(
      t ? 9 : 8,
      { destroy: void 0 },
      $d.bind(null, i, u, n, e),
      null
    ), t) {
      if (i.flags |= 2048, _t === null) throw Error(o(349));
      s || (Un & 127) !== 0 || Wd(i, e, n);
    }
    return n;
  }
  function Wd(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = ot.updateQueue, e === null ? (e = Pu(), ot.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function $d(t, e, n, i) {
    e.value = n, e.getSnapshot = i, tm(e) && em(t);
  }
  function Id(t, e, n) {
    return n(function() {
      tm(e) && em(t);
    });
  }
  function tm(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ne(t, n);
    } catch {
      return !0;
    }
  }
  function em(t) {
    var e = Oi(t, 2);
    e !== null && Ce(e, t, 2);
  }
  function Dr(t) {
    var e = ge();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), ji) {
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
      lastRenderedReducer: Bn,
      lastRenderedState: t
    }, e;
  }
  function nm(t, e, n, i) {
    return t.baseState = n, Ar(
      t,
      zt,
      typeof i == "function" ? i : Bn
    );
  }
  function ES(t, e, n, i, u) {
    if (ts(t)) throw Error(o(485));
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
      W.T !== null ? n(!0) : s.isTransition = !1, i(s), n = e.pending, n === null ? (s.next = e.pending = s, im(e, s)) : (s.next = n.next, e.pending = n.next = s);
    }
  }
  function im(t, e) {
    var n = e.action, i = e.payload, u = t.state;
    if (e.isTransition) {
      var s = W.T, f = {};
      f.types = s !== null ? s.types : null, W.T = f;
      try {
        var y = n(u, i), T = W.S;
        T !== null && T(f, y), am(t, e, y);
      } catch (C) {
        Cr(t, e, C);
      } finally {
        s !== null && f.types !== null && (s.types = f.types), W.T = s;
      }
    } else
      try {
        s = n(u, i), am(t, e, s);
      } catch (C) {
        Cr(t, e, C);
      }
  }
  function am(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        lm(t, e, i);
      },
      function(i) {
        return Cr(t, e, i);
      }
    ) : lm(t, e, n);
  }
  function lm(t, e, n) {
    e.status = "fulfilled", e.value = n, um(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, im(t, n)));
  }
  function Cr(t, e, n) {
    var i = t.pending;
    if (t.pending = null, i !== null) {
      i = i.next;
      do
        e.status = "rejected", e.reason = n, um(e), e = e.next;
      while (e !== i);
    }
    t.action = null;
  }
  function um(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function sm(t, e) {
    return e;
  }
  function om(t, e) {
    if (ft) {
      var n = _t.formState;
      if (n !== null) {
        t: {
          var i = ot;
          if (ft) {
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
                ), i = u.data === "F!";
                break t;
              }
            }
            Fn(i);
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
      lastRenderedReducer: sm,
      lastRenderedState: e
    }, n.queue = i, n = xm.bind(
      null,
      ot,
      i
    ), i.dispatch = n, i = Dr(!1), s = Nr.bind(
      null,
      ot,
      !1,
      i.queue
    ), i = ge(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, i.queue = u, n = ES.bind(
      null,
      ot,
      u,
      s,
      n
    ), u.dispatch = n, i.memoizedState = t, [e, n, !1];
  }
  function rm(t) {
    var e = Gt();
    return cm(e, zt, t);
  }
  function cm(t, e, n) {
    if (e = Ar(
      t,
      e,
      sm
    )[0], t = Wu(Bn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var i = Ml(e);
      } catch (f) {
        throw f === pa ? qu : f;
      }
    else i = e;
    e = Gt();
    var u = e.queue, s = u.dispatch;
    return n !== e.memoizedState && (ot.flags |= 2048, ba(
      9,
      { destroy: void 0 },
      AS.bind(null, u, n),
      null
    )), [i, s, t];
  }
  function AS(t, e) {
    t.action = e;
  }
  function fm(t) {
    var e = Gt(), n = zt;
    if (n !== null)
      return cm(e, n, t);
    Gt(), e = e.memoizedState, n = Gt();
    var i = n.queue.dispatch;
    return n.memoizedState = t, [e, i, !1];
  }
  function ba(t, e, n, i) {
    return t = { tag: t, create: n, deps: i, inst: e, next: null }, e = ot.updateQueue, e === null && (e = Pu(), ot.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (i = n.next, n.next = t, t.next = i, e.lastEffect = t), t;
  }
  function hm() {
    return Gt().memoizedState;
  }
  function $u(t, e, n, i) {
    var u = ge();
    ot.flags |= t, u.memoizedState = ba(
      1 | e,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function Iu(t, e, n, i) {
    var u = Gt();
    i = i === void 0 ? null : i;
    var s = u.memoizedState.inst;
    zt !== null && i !== null && pr(i, zt.memoizedState.deps) ? u.memoizedState = ba(e, s, n, i) : (ot.flags |= t, u.memoizedState = ba(
      1 | e,
      s,
      n,
      i
    ));
  }
  function dm(t, e) {
    $u(8390656, 8, t, e);
  }
  function xr(t, e) {
    Iu(2048, 8, t, e);
  }
  function MS(t) {
    ot.flags |= 4;
    var e = ot.updateQueue;
    if (e === null)
      e = Pu(), ot.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function mm(t) {
    var e = Gt().memoizedState;
    return MS({ ref: e, nextImpl: t }), function() {
      if ((Mt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function ym(t, e) {
    return Iu(4, 2, t, e);
  }
  function gm(t, e) {
    return Iu(4, 4, t, e);
  }
  function pm(t, e) {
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
  function vm(t, e, n) {
    n = n != null ? n.concat([t]) : null, Iu(4, 4, pm.bind(null, e, t), n);
  }
  function Or() {
  }
  function Sm(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    return e !== null && pr(e, i[1]) ? i[0] : (n.memoizedState = [t, e], t);
  }
  function Tm(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var i = n.memoizedState;
    if (e !== null && pr(e, i[1]))
      return i[0];
    if (i = t(), ji) {
      Xn(!0);
      try {
        t();
      } finally {
        Xn(!1);
      }
    }
    return n.memoizedState = [i, e], i;
  }
  function Rr(t, e, n) {
    return n === void 0 || (Un & 1073741824) !== 0 && (gt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = zy(), ot.lanes |= t, ui |= t, n);
  }
  function bm(t, e, n, i) {
    return Ne(n, e) ? n : ti.current !== null ? (t = Rr(t, n, i), Ne(t, e) || (Zt = !0), t) : (Un & 106) === 0 || (Un & 1073741824) !== 0 && (gt & 261930) === 0 ? (Zt = !0, t.memoizedState = n) : (t = zy(), ot.lanes |= t, ui |= t, e);
  }
  function Em(t, e, n, i, u) {
    var s = lt.p;
    lt.p = s !== 0 && 8 > s ? s : 8;
    var f = W.T, y = {};
    y.types = f !== null ? f.types : null, W.T = y, Nr(t, !1, e, n);
    try {
      var T = u(), C = W.S;
      if (C !== null && C(y, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var z = SS(
          T,
          i
        );
        Dl(
          t,
          e,
          z,
          He(t)
        );
      } else
        Dl(
          t,
          e,
          i,
          He(t)
        );
    } catch (U) {
      Dl(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: U },
        He()
      );
    } finally {
      lt.p = s, f !== null && y.types !== null && (f.types = y.types), W.T = f;
    }
  }
  function DS() {
  }
  function zr(t, e, n, i) {
    if (t.tag !== 5) throw Error(o(476));
    var u = Am(t).queue;
    Em(
      t,
      u,
      e,
      Mn,
      n === null ? DS : function() {
        return Mm(t), n(i);
      }
    );
  }
  function Am(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Mn,
      baseState: Mn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Bn,
        lastRenderedState: Mn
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
        lastRenderedReducer: Bn,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Mm(t) {
    var e = Am(t);
    e.next === null && (e = t.alternate.memoizedState), Dl(
      t,
      e.next.queue,
      {},
      He()
    );
  }
  function _r() {
    return le(Ya);
  }
  function Dm() {
    return Gt().memoizedState;
  }
  function Cm() {
    return Gt().memoizedState;
  }
  function CS(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = He();
          t = $n(n);
          var i = In(e, t, n);
          i !== null && (Ce(i, e, n), Sl(i, e, n)), e = { cache: lr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function xS(t, e, n) {
    var i = He();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ts(t) ? Om(e, n) : (n = ko(t, e, n, i), n !== null && (Ce(n, t, i), Rm(n, e, i)));
  }
  function xm(t, e, n) {
    var i = He();
    Dl(t, e, n, i);
  }
  function Dl(t, e, n, i) {
    var u = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ts(t)) Om(e, u);
    else {
      var s = t.alternate;
      if (t.lanes === 0 && (s === null || s.lanes === 0) && (s = e.lastRenderedReducer, s !== null))
        try {
          var f = e.lastRenderedState, y = s(f, n);
          if (u.hasEagerState = !0, u.eagerState = y, Ne(y, f))
            return _u(t, e, u, 0), _t === null && zu(), !1;
        } catch {
        } finally {
        }
      if (n = ko(t, e, u, i), n !== null)
        return Ce(n, t, i), Rm(n, e, i), !0;
    }
    return !1;
  }
  function Nr(t, e, n, i) {
    if (i = {
      lane: 2,
      revertLane: Ec(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ts(t)) {
      if (e) throw Error(o(479));
    } else
      e = ko(
        t,
        n,
        i,
        2
      ), e !== null && Ce(e, t, 2);
  }
  function ts(t) {
    var e = t.alternate;
    return t === ot || e !== null && e === ot;
  }
  function Om(t, e) {
    Sa = Ju = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function Rm(t, e, n) {
    if ((n & 4194048) !== 0) {
      var i = e.lanes;
      i &= t.pendingLanes, n |= i, e.lanes = n, zh(t, n);
    }
  }
  var es = {
    readContext: le,
    use: ku,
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
  }, zm = {
    readContext: le,
    use: ku,
    useCallback: function(t, e) {
      return ge().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: le,
    useEffect: dm,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, $u(
        4194308,
        4,
        pm.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return $u(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      $u(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ge();
      e = e === void 0 ? null : e;
      var i = t();
      if (ji) {
        Xn(!0);
        try {
          t();
        } finally {
          Xn(!1);
        }
      }
      return n.memoizedState = [i, e], i;
    },
    useReducer: function(t, e, n) {
      var i = ge();
      if (n !== void 0) {
        var u = n(e);
        if (ji) {
          Xn(!0);
          try {
            n(e);
          } finally {
            Xn(!1);
          }
        }
      } else u = e;
      return i.memoizedState = i.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, i.queue = t, t = t.dispatch = xS.bind(
        null,
        ot,
        t
      ), [i.memoizedState, t];
    },
    useRef: function(t) {
      var e = ge();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Dr(t);
      var e = t.queue, n = xm.bind(null, ot, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: Or,
    useDeferredValue: function(t, e) {
      var n = ge();
      return Rr(n, t, e);
    },
    useTransition: function() {
      var t = Dr(!1);
      return t = Em.bind(
        null,
        ot,
        t.queue,
        !0,
        !1
      ), ge().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var i = ot, u = ge();
      if (ft) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = e(), _t === null)
          throw Error(o(349));
        (gt & 127) !== 0 || Wd(i, e, n);
      }
      u.memoizedState = n;
      var s = { value: n, getSnapshot: e };
      return u.queue = s, dm(Id.bind(null, i, s, t), [
        t
      ]), i.flags |= 2048, ba(
        9,
        { destroy: void 0 },
        $d.bind(
          null,
          i,
          s,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ge(), e = _t.identifierPrefix;
      if (ft) {
        var n = fn, i = cn;
        n = (i & ~(1 << 32 - ze(i) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Fu++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = TS++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: _r,
    useFormState: om,
    useActionState: om,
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
      return e.queue = n, e = Nr.bind(
        null,
        ot,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: Er,
    useCacheRefresh: function() {
      return ge().memoizedState = CS.bind(
        null,
        ot
      );
    },
    useEffectEvent: function(t) {
      var e = ge(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((Mt & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, _m = {
    readContext: le,
    use: ku,
    useCallback: Sm,
    useContext: le,
    useEffect: xr,
    useImperativeHandle: vm,
    useInsertionEffect: ym,
    useLayoutEffect: gm,
    useMemo: Tm,
    useReducer: Wu,
    useRef: hm,
    useState: function() {
      return Wu(Bn);
    },
    useDebugValue: Or,
    useDeferredValue: function(t, e) {
      var n = Gt();
      return bm(
        n,
        zt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Wu(Bn)[0], e = Gt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ml(t),
        e
      ];
    },
    useSyncExternalStore: kd,
    useId: Dm,
    useHostTransitionStatus: _r,
    useFormState: rm,
    useActionState: rm,
    useOptimistic: function(t, e) {
      var n = Gt();
      return nm(n, zt, t, e);
    },
    useMemoCache: Er,
    useCacheRefresh: Cm,
    useEffectEvent: mm
  }, OS = {
    readContext: le,
    use: ku,
    useCallback: Sm,
    useContext: le,
    useEffect: xr,
    useImperativeHandle: vm,
    useInsertionEffect: ym,
    useLayoutEffect: gm,
    useMemo: Tm,
    useReducer: Mr,
    useRef: hm,
    useState: function() {
      return Mr(Bn);
    },
    useDebugValue: Or,
    useDeferredValue: function(t, e) {
      var n = Gt();
      return zt === null ? Rr(n, t, e) : bm(
        n,
        zt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Mr(Bn)[0], e = Gt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ml(t),
        e
      ];
    },
    useSyncExternalStore: kd,
    useId: Dm,
    useHostTransitionStatus: _r,
    useFormState: fm,
    useActionState: fm,
    useOptimistic: function(t, e) {
      var n = Gt();
      return zt !== null ? nm(n, zt, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: Er,
    useCacheRefresh: Cm,
    useEffectEvent: mm
  };
  function Vr(t, e, n, i) {
    e = t.memoizedState, n = n(i, e), n = n == null ? e : Q({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Ur = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var i = He(), u = $n(i);
      u.payload = e, n != null && (u.callback = n), e = In(t, u, i), e !== null && (Ce(e, t, i), Sl(e, t, i));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var i = He(), u = $n(i);
      u.tag = 1, u.payload = e, n != null && (u.callback = n), e = In(t, u, i), e !== null && (Ce(e, t, i), Sl(e, t, i));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = He(), i = $n(n);
      i.tag = 2, e != null && (i.callback = e), e = In(t, i, n), e !== null && (Ce(e, t, n), Sl(e, t, n));
    }
  };
  function Nm(t, e, n, i, u, s, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(i, s, f) : e.prototype && e.prototype.isPureReactComponent ? !fl(n, i) || !fl(u, s) : !0;
  }
  function Vm(t, e, n, i) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, i), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, i), e.state !== t && Ur.enqueueReplaceState(e, e.state, null);
  }
  function Yi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var i in e)
        i !== "ref" && (n[i] = e[i]);
    }
    if (t = t.defaultProps) {
      n === e && (n = Q({}, n));
      for (var u in t)
        n[u] === void 0 && (n[u] = t[u]);
    }
    return n;
  }
  function Um(t) {
    Ru(t);
  }
  function Bm(t) {
    console.error(t);
  }
  function wm(t) {
    Ru(t);
  }
  function ns(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Hm(t, e, n) {
    try {
      var i = t.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Br(t, e, n) {
    return n = $n(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      ns(t, e);
    }, n;
  }
  function Lm(t) {
    return t = $n(t), t.tag = 3, t;
  }
  function jm(t, e, n, i) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = i.value;
      t.payload = function() {
        return u(s);
      }, t.callback = function() {
        Hm(e, n, i);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      Hm(e, n, i), typeof u != "function" && (si === null ? si = /* @__PURE__ */ new Set([this]) : si.add(this));
      var y = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function RS(t, e, n, i, u) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (e = n.alternate, e !== null && Ni(
        e,
        n,
        u,
        !0
      ), n = ue.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? As() : n.alternate === null && qt === 0 && (qt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, i === Gu ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : e.add(i), Sc(t, i, u)), !1;
          case 22:
            return n.flags |= 65536, i === Gu ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), Sc(t, i, u)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return Sc(t, i, u), As(), !1;
    }
    if (ft)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, i !== er && (t = Error(o(422), { cause: i }), ml(qe(t, n)))) : (i !== er && (e = Error(o(423), {
        cause: i
      }), ml(
        qe(e, n)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, i = qe(i, n), u = Br(
        t.stateNode,
        i,
        u
      ), fr(t, u), qt !== 4 && (qt = 2)), !1;
    var s = Error(o(520), { cause: i });
    if (s = qe(s, n), Vl === null ? Vl = [s] : Vl.push(s), qt !== 4 && (qt = 2), e === null) return !0;
    i = qe(i, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = u & -u, n.lanes |= t, t = Br(n.stateNode, i, t), fr(n, t), !1;
        case 1:
          if (e = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (si === null || !si.has(s))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = Lm(u), jm(
              u,
              t,
              n,
              i
            ), fr(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var wr = Error(o(461)), Zt = !1;
  function Ft(t, e, n, i) {
    e.child = t === null ? Xd(e, null, n, i) : Li(
      e,
      t.child,
      n,
      i
    );
  }
  function Ym(t, e, n, i, u) {
    n = n.render;
    var s = e.ref;
    if ("ref" in i) {
      var f = {};
      for (var y in i)
        y !== "ref" && (f[y] = i[y]);
    } else f = i;
    return Vi(e), i = vr(
      t,
      e,
      n,
      f,
      s,
      u
    ), y = Sr(), t !== null && !Zt ? (Tr(t, e, u), wn(t, e, u)) : (ft && y && Bu(e), e.flags |= 1, Ft(t, e, i, u), e.child);
  }
  function qm(t, e, n, i, u) {
    if (t === null) {
      var s = n.type;
      return typeof s == "function" && !Wo(s) && s.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = s, Gm(
        t,
        e,
        s,
        i,
        u
      )) : (t = Vu(
        n.type,
        null,
        i,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (s = t.child, !Qr(t, u)) {
      var f = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fl, n(f, i) && t.ref === e.ref)
        return wn(t, e, u);
    }
    return e.flags |= 1, t = zn(s, i), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Gm(t, e, n, i, u) {
    if (t !== null) {
      var s = t.memoizedProps;
      if (fl(s, i) && t.ref === e.ref)
        if (Zt = !1, e.pendingProps = i = s, Qr(t, u))
          (t.flags & 131072) !== 0 && (Zt = !0);
        else
          return e.lanes = t.lanes, wn(t, e, u);
    }
    return Hr(
      t,
      e,
      n,
      i,
      u
    );
  }
  function Xm(t, e, n, i) {
    var u = i.children, s = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, t !== null) {
          for (i = e.child = t.child, u = 0; i !== null; )
            u = u | i.lanes | i.childLanes, i = i.sibling;
          i = u & ~s;
        } else i = 0, e.child = null;
        return Qm(
          t,
          e,
          s,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Yu(
          e,
          s !== null ? s.cachePool : null
        ), s !== null ? Kd(e, s) : dr(), Jd(e);
      else
        return i = e.lanes = 536870912, Qm(
          t,
          e,
          s !== null ? s.baseLanes | n : n,
          n,
          i
        );
    } else
      s !== null ? (Yu(e, s.cachePool), Kd(e, s), ni(), e.memoizedState = null) : (t !== null && Yu(e, null), dr(), ni());
    return Ft(t, e, u, n), e.child;
  }
  function Cl(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Qm(t, e, n, i, u) {
    var s = sr();
    return s = s === null ? null : { parent: Xt._currentValue, pool: s }, e.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, t !== null && Yu(e, null), dr(), Jd(e), t !== null && Ni(t, e, i, !0), e.childLanes = u, null;
  }
  function is(t, e) {
    return e = as(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Zm(t, e, n) {
    return Li(e, t.child, null, n), t = is(e, e.pendingProps), t.flags |= 2, Ve(e), e.memoizedState = null, t;
  }
  function zS(t, e, n) {
    var i = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ft) {
        if (i.mode === "hidden")
          return t = is(e, i), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Cl(null, t);
        if (yr(e), (t = Bt) ? (t = p0(
          t,
          Qe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Od(t), n.return = e, e.child = n, te = e, Bt = null)) : t = null, t === null) throw Fn(e);
        return e.lanes = 536870912, null;
      }
      return is(e, i);
    }
    var s = t.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (yr(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = Zm(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Zt || Ni(t, e, n, !1), u = (n & t.childLanes) !== 0, Zt || u) {
        if (ti.current === null) {
          if (i = _t, i !== null && (f = _h(i, n), f !== 0 && f !== s.retryLane))
            throw s.retryLane = f, Oi(t, f), Ce(i, t, f), wr;
          As();
        }
        e = Zm(
          t,
          e,
          n
        );
      } else
        t = s.treeContext, Bt = Ke(f.nextSibling), te = e, ft = !0, Jn = null, Qe = !1, t !== null && _d(e, t), e = is(e, i), e.flags |= 134221824;
      return e;
    }
    return t = zn(t.child, {
      mode: i.mode,
      children: i.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ea(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Hr(t, e, n, i, u) {
    return Vi(e), n = vr(
      t,
      e,
      n,
      i,
      void 0,
      u
    ), i = Sr(), t !== null && !Zt ? (Tr(t, e, u), wn(t, e, u)) : (ft && i && Bu(e), e.flags |= 1, Ft(t, e, n, u), e.child);
  }
  function Km(t, e, n, i, u, s) {
    return Vi(e), e.updateQueue = null, n = Pd(
      e,
      i,
      n,
      u
    ), Fd(t), i = Sr(), t !== null && !Zt ? (Tr(t, e, s), wn(t, e, s)) : (ft && i && Bu(e), e.flags |= 1, Ft(t, e, n, s), e.child);
  }
  function Jm(t, e, n, i, u) {
    if (Vi(e), e.stateNode === null) {
      var s = ha, f = n.contextType;
      typeof f == "object" && f !== null && (s = le(f)), s = new n(i, s), e.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = Ur, e.stateNode = s, s._reactInternals = e, s = e.stateNode, s.props = i, s.state = e.memoizedState, s.refs = {}, rr(e), f = n.contextType, s.context = typeof f == "object" && f !== null ? le(f) : ha, s.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Vr(
        e,
        n,
        f,
        i
      ), s.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (f = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), f !== s.state && Ur.enqueueReplaceState(s, s.state, null), bl(e, i, s, u), Tl(), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308), i = !0;
    } else if (t === null) {
      s = e.stateNode;
      var y = e.memoizedProps, T = Yi(n, y);
      s.props = T;
      var C = s.context, z = n.contextType;
      f = ha, typeof z == "object" && z !== null && (f = le(z));
      var U = n.getDerivedStateFromProps;
      z = typeof U == "function" || typeof s.getSnapshotBeforeUpdate == "function", y = e.pendingProps !== y, z || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (y || C !== f) && Vm(
        e,
        s,
        i,
        f
      ), Wn = !1;
      var M = e.memoizedState;
      s.state = M, bl(e, i, s, u), Tl(), C = e.memoizedState, y || M !== C || Wn ? (typeof U == "function" && (Vr(
        e,
        n,
        U,
        i
      ), C = e.memoizedState), (T = Wn || Nm(
        e,
        n,
        T,
        i,
        M,
        C,
        f
      )) ? (z || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = i, e.memoizedState = C), s.props = i, s.state = C, s.context = f, i = T) : (typeof s.componentDidMount == "function" && (e.flags |= 4194308), i = !1);
    } else {
      s = e.stateNode, cr(t, e), f = e.memoizedProps, z = Yi(n, f), s.props = z, U = e.pendingProps, M = s.context, C = n.contextType, T = ha, typeof C == "object" && C !== null && (T = le(C)), y = n.getDerivedStateFromProps, (C = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (f !== U || M !== T) && Vm(
        e,
        s,
        i,
        T
      ), Wn = !1, M = e.memoizedState, s.state = M, bl(e, i, s, u), Tl();
      var O = e.memoizedState;
      f !== U || M !== O || Wn || t !== null && t.dependencies !== null && Lu(t.dependencies) ? (typeof y == "function" && (Vr(
        e,
        n,
        y,
        i
      ), O = e.memoizedState), (z = Wn || Nm(
        e,
        n,
        z,
        i,
        M,
        O,
        T
      ) || t !== null && t.dependencies !== null && Lu(t.dependencies)) ? (C || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, O, T), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        i,
        O,
        T
      )), typeof s.componentDidUpdate == "function" && (e.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || f === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), e.memoizedProps = i, e.memoizedState = O), s.props = i, s.state = O, s.context = T, i = z) : (typeof s.componentDidUpdate != "function" || f === t.memoizedProps && M === t.memoizedState || (e.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && M === t.memoizedState || (e.flags |= 1024), i = !1);
    }
    return s = i, Ea(t, e), i = (e.flags & 128) !== 0, s || i ? (s = e.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : s.render(), e.flags |= 1, t !== null && i ? (e.child = Li(
      e,
      t.child,
      null,
      u
    ), e.child = Li(
      e,
      null,
      n,
      u
    )) : Ft(t, e, n, u), e.memoizedState = s.state, t = e.child) : t = wn(
      t,
      e,
      u
    ), t;
  }
  function Fm(t, e, n, i) {
    return zi(), e.flags |= 256, Ft(t, e, n, i), e.child;
  }
  var Lr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function jr(t) {
    return { baseLanes: t, cachePool: Hd() };
  }
  function Yr(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= we), t;
  }
  function Pm(t, e, n) {
    var i = e.pendingProps, u = !1, s = (e.flags & 128) !== 0, f;
    if ((f = s) || (f = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), f && (u = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ft) {
        if (u ? ei(e) : ni(), (t = Bt) ? (t = p0(
          t,
          Qe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Kn !== null ? { id: cn, overflow: fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Od(t), n.return = e, e.child = n, te = e, Bt = null)) : t = null, t === null) throw Fn(e);
        return jc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return s = i.children, i = i.fallback, u ? (ni(), u = e.mode, s = as(
        { mode: "hidden", children: s },
        u
      ), i = Ri(
        i,
        u,
        n,
        null
      ), s.return = e, i.return = e, s.sibling = i, e.child = s, i = e.child, i.memoizedState = jr(n), i.childLanes = Yr(
        t,
        f,
        n
      ), e.memoizedState = Lr, Cl(null, i)) : (ei(e), qr(e, s));
    }
    var y = t.memoizedState;
    if (y !== null) {
      var T = y.dehydrated;
      if (T !== null)
        return _S(
          t,
          e,
          s,
          f,
          i,
          T,
          y,
          n
        );
    }
    return u ? (ni(), u = i.fallback, s = e.mode, y = t.child, T = y.sibling, i = zn(y, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = y.subtreeFlags & 1206910976, T !== null ? u = zn(T, u) : (u = Ri(
      u,
      s,
      n,
      null
    ), u.flags |= 2), u.return = e, i.return = e, i.sibling = u, e.child = i, Cl(null, i), i = e.child, u = t.child.memoizedState, u === null ? u = jr(n) : (s = u.cachePool, s !== null ? (y = Xt._currentValue, s = s.parent !== y ? { parent: y, pool: y } : s) : s = Hd(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: s
    }), i.memoizedState = u, i.childLanes = Yr(
      t,
      f,
      n
    ), e.memoizedState = Lr, Cl(t.child, i)) : (ei(e), n = t.child, t = n.sibling, n = zn(n, {
      mode: "visible",
      children: i.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function qr(t, e) {
    return e = as(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function as(t, e) {
    return t = Ee(22, t, null, e), t.lanes = 0, t;
  }
  function ls(t, e, n) {
    return Li(e, t.child, null, n), t = qr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function _S(t, e, n, i, u, s, f, y) {
    if (n)
      return e.flags & 256 ? (ei(e), e.flags &= -257, ls(
        t,
        e,
        y
      )) : e.memoizedState !== null ? (ni(), e.child = t.child, e.flags |= 128, null) : (ni(), s = u.fallback, f = e.mode, u = as(
        { mode: "visible", children: u.children },
        f
      ), s = Ri(
        s,
        f,
        y,
        null
      ), s.flags |= 2, u.return = e, s.return = e, u.sibling = s, e.child = u, Li(e, t.child, null, y), u = e.child, u.memoizedState = jr(y), u.childLanes = Yr(
        t,
        i,
        y
      ), e.memoizedState = Lr, Cl(null, u));
    if (ei(e), jc(s)) {
      if (i = s.nextSibling && s.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (u = Error(o(419)), u.stack = "", u.digest = i, ml({ value: u, source: null, stack: null })), ls(
        t,
        e,
        y
      );
    }
    if (Zt || Ni(t, e, y, !1), i = (y & t.childLanes) !== 0, Zt || i) {
      if (ti.current !== null)
        return ls(
          t,
          e,
          y
        );
      if (i = _t, i !== null && (u = _h(
        i,
        y
      ), u !== 0 && u !== f.retryLane))
        throw f.retryLane = u, Oi(t, u), Ce(i, t, u), wr;
      return Lc(s) || As(), ls(
        t,
        e,
        y
      );
    }
    return Lc(s) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, Bt = Ke(s.nextSibling), te = e, ft = !0, Jn = null, Qe = !1, t !== null && _d(e, t), e = qr(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function km(t, e, n) {
    t.lanes |= e;
    var i = t.alternate;
    i !== null && (i.lanes |= e), Hu(t.return, e, n);
  }
  function Wm(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && Ku(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function us(t, e, n, i, u, s) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: u,
      treeForkCount: s
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = i, f.tail = n, f.tailMode = u, f.treeForkCount = s);
  }
  function Gr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Xr(t, e, n) {
    var i = e.pendingProps, u = i.revealOrder, s = i.tail;
    i = i.children;
    var f = se.current;
    if (e.flags & 128)
      return El(e, f), null;
    var y = (f & 2) !== 0;
    if (y ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, El(e, f), u === "backwards" && t !== null ? (Gr(t), Ft(t, e, i, n), Gr(t)) : Ft(t, e, i, n), i = ft ? dl : 0, !y && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && km(t, n, e);
        else if (t.tag === 19)
          km(t, n, e);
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
        n = Wm(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null, Gr(e)), us(
          e,
          !0,
          u,
          null,
          s,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Ku(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = n, n = u, u = t;
        }
        us(
          e,
          !0,
          n,
          null,
          s,
          i
        );
        break;
      case "together":
        us(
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
        n = Wm(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null), us(
          e,
          !1,
          u,
          n,
          s,
          i
        );
    }
    return e.child;
  }
  function $m(t, e, n) {
    var i = e.pendingProps;
    return Pn(e, e.type, i.value), Ft(t, e, i.children, n), e.child;
  }
  function wn(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), ui |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (Ni(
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
  function Qr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Lu(t)));
  }
  function NS(t, e, n) {
    switch (e.tag) {
      case 3:
        fu(e, e.stateNode.containerInfo), Pn(e, Xt, t.memoizedState.cache), zi();
        break;
      case 27:
      case 5:
        po(e);
        break;
      case 4:
        fu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Pn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, yr(e), null;
        break;
      case 13:
        var i = e.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return ei(e), e.flags |= 128, null;
          i = Ni(
            t,
            e,
            n,
            !1
          );
          var u = e.child.childLanes;
          return i || (n & u) !== 0 ? Pm(t, e, n) : (ei(e), t = wn(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        ei(e);
        break;
      case 19:
        if (e.flags & 128)
          return Xr(
            t,
            e,
            n
          );
        if (u = (t.flags & 128) !== 0, i = (n & e.childLanes) !== 0, i || (Ni(
          t,
          e,
          n,
          !1
        ), i = (n & e.childLanes) !== 0), u) {
          if (i)
            return Xr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), El(e, se.current), i) break;
        return null;
      case 22:
        return e.lanes = 0, Xm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Pn(e, Xt, t.memoizedState.cache);
    }
    return wn(t, e, n);
  }
  function Im(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Zt = !0;
      else {
        if (!Qr(t, n) && (e.flags & 128) === 0)
          return Zt = !1, NS(
            t,
            e,
            n
          );
        Zt = (t.flags & 131072) !== 0;
      }
    else
      Zt = !1, ft && (e.flags & 1048576) !== 0 && zd(e, dl, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var i = e.pendingProps;
          if (t = wi(e.elementType), e.type = t, typeof t == "function")
            Wo(t) ? (i = Yi(t, i), e.tag = 1, e = Jm(
              null,
              e,
              t,
              i,
              n
            )) : (e.tag = 0, e = Hr(
              null,
              e,
              t,
              i,
              n
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === G) {
                e.tag = 11, e = Ym(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (u === ct) {
                e.tag = 14, e = qm(
                  null,
                  e,
                  t,
                  i,
                  n
                );
                break t;
              } else if (u === Rt) {
                e.tag = 10, e.type = t, e = $m(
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
        return Hr(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return i = e.type, u = Yi(
          i,
          e.pendingProps
        ), Jm(
          t,
          e,
          i,
          u,
          n
        );
      case 3:
        t: {
          if (fu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          i = e.pendingProps;
          var s = e.memoizedState;
          u = s.element, cr(t, e), bl(e, i, null, n);
          var f = e.memoizedState;
          if (i = f.cache, Pn(e, Xt, i), i !== s.cache && ar(
            e,
            [Xt],
            n,
            !0
          ), Tl(), i = f.element, s.isDehydrated)
            if (s = {
              element: i,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = s, e.memoizedState = s, e.flags & 256) {
              e = Fm(
                t,
                e,
                i,
                n
              );
              break t;
            } else if (i !== u) {
              u = qe(
                Error(o(424)),
                e
              ), ml(u), e = Fm(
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
              for (Bt = Ke(t.firstChild), te = e, ft = !0, Jn = null, Qe = !0, n = Xd(
                e,
                null,
                i,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (zi(), i === u) {
              e = wn(
                t,
                e,
                n
              );
              break t;
            }
            Ft(t, e, i, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ea(t, e), t === null ? (n = M0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ft || (e.stateNode = i0(
          e.type,
          e.pendingProps,
          qn.current,
          e
        )) : e.memoizedState = M0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return po(e), t === null && ft && (i = e.stateNode = T0(
          e.type,
          e.pendingProps,
          qn.current
        ), te = e, Qe = !0, u = Bt, ci(e.type) ? (Yc = u, Bt = Ke(i.firstChild)) : Bt = u), Ft(
          t,
          e,
          e.pendingProps.children,
          n
        ), Ea(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ft && ((u = i = Bt) && (i = CT(
          i,
          e.type,
          e.pendingProps,
          Qe
        ), i !== null ? (e.stateNode = i, te = e, Bt = Ke(i.firstChild), Qe = !1, u = !0) : u = !1), u || Fn(e)), po(e), u = e.type, s = e.pendingProps, f = t !== null ? t.memoizedProps : null, i = s.children, _c(u, s) ? i = null : f !== null && _c(u, f) && (e.flags |= 32), e.memoizedState !== null && (u = vr(
          t,
          e,
          bS,
          null,
          null,
          n
        ), Ya._currentValue = u), Ea(t, e), Ft(t, e, i, n), e.child;
      case 6:
        return t === null && ft && ((t = n = Bt) && (n = xT(
          n,
          e.pendingProps,
          Qe
        ), n !== null ? (e.stateNode = n, te = e, Bt = null, t = !0) : t = !1), t || Fn(e)), null;
      case 13:
        return Pm(t, e, n);
      case 4:
        return fu(
          e,
          e.stateNode.containerInfo
        ), i = e.pendingProps, t === null ? e.child = Li(
          e,
          null,
          i,
          n
        ) : Ft(t, e, i, n), e.child;
      case 11:
        return Ym(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return i = e.pendingProps, Ea(t, e), Ft(t, e, i, n), e.child;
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
        return $m(t, e, n);
      case 9:
        return u = e.type._context, i = e.pendingProps.children, Vi(e), u = le(u), i = i(u), e.flags |= 1, Ft(t, e, i, n), e.child;
      case 14:
        return qm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return Gm(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Xr(t, e, n);
      case 31:
        return zS(t, e, n);
      case 22:
        return Xm(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return Vi(e), i = le(Xt), t === null ? (u = sr(), u === null && (u = _t, s = lr(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= n), u = s), e.memoizedState = { parent: i, cache: u }, rr(e), Pn(e, Xt, u)) : ((t.lanes & n) !== 0 && (cr(t, e), bl(e, null, null, n), Tl()), u = t.memoizedState, s = e.memoizedState, u.parent !== i ? (u = { parent: i, cache: i }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Pn(e, Xt, i)) : (i = s.cache, Pn(e, Xt, i), i !== u.cache && ar(
          e,
          [Xt],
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
        }), i = e.pendingProps, i.name != null && i.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ft && Bu(e), t !== null && t.memoizedProps.name !== i.name ? e.flags |= 4194816 : Ea(t, e), Ft(t, e, i.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Hn(t) {
    t.flags |= 4;
  }
  function Zr(t, e, n, i, u) {
    var s;
    if ((s = (t.mode & 32) !== 0) && (s = n === null ? O0(e, i) : O0(e, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), s) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Uy()) t.flags |= 8192;
        else
          throw Hi = Gu, or;
    } else t.flags &= -16777217;
  }
  function ty(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !R0(e))
      if (Uy()) t.flags |= 8192;
      else
        throw Hi = Gu, or;
  }
  function ss(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Oh() : 536870912, t.lanes |= e, xa |= e);
  }
  function xl(t, e) {
    if (!ft)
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
  function wt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, i = 0;
    if (e)
      for (var u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, i |= u.subtreeFlags & 1206910976, i |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, i |= u.subtreeFlags, i |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= i, t.childLanes = n, e;
  }
  function VS(t, e, n) {
    var i = e.pendingProps;
    switch (tr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return wt(e), null;
      case 1:
        return wt(e), null;
      case 3:
        return n = e.stateNode, i = null, t !== null && (i = t.memoizedState.cache), e.memoizedState.cache !== i && (e.flags |= 2048), Vn(Xt), Ii(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (ya(e) ? Hn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, nr())), wt(e), null;
      case 26:
        var u = e.type, s = e.memoizedState;
        return t === null ? (Hn(e), s !== null ? (wt(e), ty(e, s)) : (wt(e), Zr(
          e,
          u,
          null,
          i,
          n
        ))) : s ? s !== t.memoizedState ? (Hn(e), wt(e), ty(e, s)) : (wt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== i && Hn(e), wt(e), Zr(
          e,
          u,
          t,
          i,
          n
        )), null;
      case 27:
        if (hu(e), n = qn.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Hn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          t = on.current, ya(e) ? Nd(e) : (t = T0(u, i, n), e.stateNode = t, Hn(e));
        }
        return wt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (hu(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== i && Hn(e);
        else {
          if (!i) {
            if (e.stateNode === null)
              throw Error(o(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          if (s = on.current, ya(e))
            Nd(e);
          else {
            var f = Ll(
              qn.current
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
                    s = typeof i.is == "string" ? f.createElement("select", {
                      is: i.is
                    }) : f.createElement("select"), i.multiple ? s.multiple = !0 : i.size && (s.size = i.size);
                    break;
                  default:
                    s = typeof i.is == "string" ? f.createElement(u, { is: i.is }) : f.createElement(u);
                }
            }
            s[ae] = e, s[be] = i;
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
            t: switch (re(s, u, i), u) {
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
            i && Hn(e);
          }
        }
        return wt(e), e.subtreeFlags &= -33554433, Zr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== i && Hn(e);
        else {
          if (typeof i != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = qn.current, ya(e)) {
            if (t = e.stateNode, n = e.memoizedProps, i = null, u = te, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  i = u.memoizedProps;
              }
            t[ae] = e, t = !!(t.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || Iy(t.nodeValue, n)), t || Fn(e, !0);
          } else
            t = Ll(t).createTextNode(
              i
            ), t[ae] = e, e.stateNode = t;
        }
        return wt(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (i = ya(e), n !== null) {
            if (t === null) {
              if (!i) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ae] = e;
            } else
              zi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), t = !1;
          } else
            n = nr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return wt(e), null;
      case 13:
        if (i = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = ya(e), i !== null && i.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(o(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[ae] = e;
            } else
              zi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), u = !1;
          } else
            u = nr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
        }
        return Ve(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = i !== null, t = t !== null && t.memoizedState !== null, n && (i = e.child, u = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (u = i.alternate.memoizedState.cachePool.pool), s = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (s = i.memoizedState.cachePool.pool), s !== u && (i.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), ss(e, e.updateQueue), wt(e), null);
      case 4:
        return Ii(), t === null && Cc(e.stateNode.containerInfo), e.flags |= 67108864, wt(e), null;
      case 10:
        return Vn(e.type), wt(e), null;
      case 19:
        if (gr(e), i = e.memoizedState, i === null) return wt(e), null;
        if (u = (e.flags & 128) !== 0, s = i.rendering, s === null)
          if (u) xl(i, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (s = Ku(t), s !== null) {
                  for (e.flags |= 128, xl(i, !1), t = s.updateQueue, e.updateQueue = t, ss(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    xd(n, t), n = n.sibling;
                  return El(
                    e,
                    se.current & 1 | 2
                  ), ft && _n(e, i.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            i.tail !== null && Oe() > Ss && (e.flags |= 128, u = !0, xl(i, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Ku(s), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, ss(e, t), xl(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !s.alternate && !ft)
                return wt(e), null;
            } else
              2 * Oe() - i.renderingStartTime > Ss && n !== 536870912 && (e.flags |= 128, u = !0, xl(i, !1), e.lanes = 4194304);
          i.isBackwards ? (s.sibling = e.child, e.child = s) : (t = i.last, t !== null ? t.sibling = s : e.child = s, i.last = s);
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
          return i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Oe(), t.sibling = null, s = se.current, s = u ? s & 1 | 2 : s & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || ft ? El(e, s) : (n = s, Ut(ue, e), Ut(se, n), me === null && (me = e)), ft && _n(e, i.treeForkCount), t;
        }
        return wt(e), null;
      case 22:
      case 23:
        return Ve(e), mr(), i = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== i && (e.flags |= 8192) : i && (e.flags |= 8192), i ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : wt(e), n = e.updateQueue, n !== null && ss(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), i = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), i !== n && (e.flags |= 2048), t !== null && ie(Bi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Vn(Xt), wt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, wt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function US(t, e) {
    switch (tr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Vn(Xt), Ii(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return hu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ve(e), e.alternate === null)
            throw Error(o(340));
          zi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ve(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          zi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return gr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ii(), null;
      case 10:
        return Vn(e.type), null;
      case 22:
      case 23:
        return Ve(e), mr(), t !== null && ie(Bi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Vn(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ey(t, e) {
    switch (tr(e), e.tag) {
      case 3:
        Vn(Xt), Ii();
        break;
      case 26:
      case 27:
      case 5:
        hu(e);
        break;
      case 4:
        Ii();
        break;
      case 31:
        e.memoizedState !== null && Ve(e);
        break;
      case 13:
        Ve(e);
        break;
      case 19:
        gr(e);
        break;
      case 10:
        Vn(e.type);
        break;
      case 22:
      case 23:
        Ve(e), mr(), t !== null && ie(Bi);
        break;
      case 24:
        Vn(Xt);
    }
  }
  function Ol(t, e) {
    try {
      var n = e.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            i = void 0;
            var s = n.create, f = n.inst;
            i = s(), f.destroy = i;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (y) {
      xt(e, e.return, y);
    }
  }
  function ii(t, e, n) {
    try {
      var i = e.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        i = s;
        do {
          if ((i.tag & t) === t) {
            var f = i.inst, y = f.destroy;
            if (y !== void 0) {
              f.destroy = void 0, u = e;
              var T = n, C = y;
              try {
                C();
              } catch (z) {
                xt(
                  u,
                  T,
                  z
                );
              }
            }
          }
          i = i.next;
        } while (i !== s);
      }
    } catch (z) {
      xt(e, e.return, z);
    }
  }
  function ny(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        Zd(e, n);
      } catch (i) {
        xt(t, t.return, i);
      }
    }
  }
  function iy(t, e, n) {
    n.props = Yi(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      xt(t, e, i);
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
            var i = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, s = On(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = c0(s)), i = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Le(t);
              g(
                t.child,
                !1,
                MT,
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
      xt(t, e, y);
    }
  }
  function oe(t, e) {
    var n = t.ref, i = t.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (u) {
          xt(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          xt(t, e, u);
        }
      else n.current = null;
  }
  function os(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        g0(
          t.stateNode,
          e[n]
        );
  }
  function ay(t) {
    for (var e = t.return; e !== null && (Jr(e) && g0(t.stateNode, e.stateNode), !Kr(e)); )
      e = e.return;
  }
  function Rl(t) {
    for (var e = t.return; e !== null && (Jr(e) && DT(t.stateNode, e.stateNode), !Kr(e)); )
      e = e.return;
  }
  function Kr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Jr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Fr(t) {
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
    } catch (u) {
      xt(t, t.return, u);
    }
  }
  function Pr(t, e, n) {
    try {
      var i = t.stateNode;
      uT(i, t.type, n, e), i[be] = e;
    } catch (u) {
      xt(t, t.return, u);
    }
  }
  function ly(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ci(t.type) || t.tag === 4;
  }
  function kr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || ly(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ci(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Wr(t, e, n, i) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(u), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = rn)), os(t, i), bt = !0;
    else if (u !== 4 && (u === 27 && (os(t, i), i = null, ci(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Wr(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        Wr(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function rs(t, e, n, i) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? n.insertBefore(u, e) : n.appendChild(u), os(t, i), bt = !0;
    else if (u !== 4 && (u === 27 && (os(t, i), i = null, ci(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (rs(
        t,
        e,
        n,
        i
      ), t = t.sibling; t !== null; )
        rs(
          t,
          e,
          n,
          i
        ), t = t.sibling;
  }
  function uy(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var i = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      re(e, i, n), e[ae] = t, e[be] = n;
    } catch (s) {
      xt(t, t.return, s);
    }
  }
  var cs = !1, Ue = null;
  function sy(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (cs = !0);
  }
  var dn = null;
  function oy() {
    var t = dn;
    return dn = null, t;
  }
  var Ae = 0;
  function Aa(t, e, n, i, u) {
    return Ae = 0, ry(
      t.child,
      e,
      n,
      i,
      u
    );
  }
  function ry(t, e, n, i, u) {
    for (var s = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (i !== null) {
          var y = Uc(f);
          i.push(y), y.view && (s = !0);
        } else
          s || Uc(f).view && (s = !0);
        cs = !0, o0(
          f,
          Ae === 0 ? e : e + "_" + Ae,
          n
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || ry(
        t.child,
        e,
        n,
        i,
        u
      ) && (s = !0));
      t = t.sibling;
    }
    return s;
  }
  function mn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? r0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || mn(
        t.child,
        e
      )), t = t.sibling;
  }
  function fs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (fs(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var n = e.name;
          e = Rn(e.default, e.share), e !== "none" && (Aa(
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
  function $r(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, i = t.memoizedProps, u = On(i, n), s = Rn(
        i.default,
        n.paired ? i.share : i.enter
      );
      s !== "none" ? Aa(t, u, s, null, !1) ? (fs(t), n.paired || e || _a(t, i.onEnter)) : mn(t.child, !1) : fs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        $r(t, e), t = t.sibling;
    else fs(t);
  }
  function Ir(t) {
    if (Ue !== null && Ue.size !== 0) {
      var e = Ue;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var u = e.get(i);
                if (u !== void 0) {
                  var s = Rn(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Aa(
                    t,
                    i,
                    s,
                    null,
                    !1
                  ) ? (s = t.stateNode, u.paired = s, s.paired = u, _a(t, n.onShare)) : mn(t.child, !1)), e.delete(i), e.size === 0) break;
                }
              }
            }
            Ir(t);
          }
          t = t.sibling;
        }
    }
  }
  function tc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = On(e, t.stateNode), i = Ue !== null ? Ue.get(n) : void 0, u = Rn(
        e.default,
        i !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Aa(t, n, u, null, !1) ? i !== void 0 ? (u = t.stateNode, i.paired = u, u.paired = i, Ue.delete(n), _a(t, e.onShare)) : _a(t, e.onExit) : mn(t.child, !1)), Ue !== null && Ir(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        tc(t), t = t.sibling;
    else
      Ue !== null && Ir(t);
  }
  function cy(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = On(e, t.stateNode);
        e = Rn(e.default, e.update), t.flags &= -5, e !== "none" && Aa(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && cy(t);
      t = t.sibling;
    }
  }
  function ec(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, mn(t.child, !1));
          }
          ec(t);
        }
        t = t.sibling;
      }
  }
  function hs(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, mn(t.child, !1), ec(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        hs(t), t = t.sibling;
    else ec(t);
  }
  function fy(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? mn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && fy(t), t = t.sibling;
  }
  function nc(t, e, n, i, u, s, f) {
    for (var y = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (s !== null && Ae < s.length) {
          var C = s[Ae], z = Uc(T);
          (C.view || z.view) && (y = !0);
          var U;
          if (U = (t.flags & 4) === 0)
            if (z.clip) U = !0;
            else {
              U = C.rect;
              var M = z.rect;
              U = U.y !== M.y || U.x !== M.x || U.height !== M.height || U.width !== M.width;
            }
          U && (t.flags |= 4), z.abs ? z = !C.abs : (C = C.rect, z = z.rect, z = C.height !== z.height || C.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && o0(
          T,
          Ae === 0 ? n : n + "_" + Ae,
          u
        ), y && (t.flags & 4) !== 0 || (dn === null && (dn = []), dn.push(
          T,
          Ae === 0 ? i : i + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : nc(
        t,
        e.child,
        n,
        i,
        u,
        s,
        f
      ) && (y = !0));
      e = e.sibling;
    }
    return y;
  }
  function hy(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, i = t.stateNode, u = On(n, i), s = Rn(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, i = t;
        var y = t.child;
        Ae = 0, u = nc(
          i,
          y,
          u,
          u,
          s,
          f,
          !1
        ), (t.flags & 4) !== 0 && u && _a(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && hy(t);
      t = t.sibling;
    }
  }
  var ee = !1, Dt = !1, yn = !1, ic = !1, dy = typeof WeakSet == "function" ? WeakSet : Set, ne = null, gn = !1, zl = !1, ds = !1, ac = !1;
  function BS(t, e, n) {
    if (t = t.containerInfo, Rc = qa, t = pd(t), Qo(t)) {
      if ("selectionStart" in t)
        var i = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          i = (i = t.ownerDocument) && i.defaultView || window;
          var u = i.getSelection && i.getSelection();
          if (u && u.rangeCount !== 0) {
            i = u.anchorNode;
            var s = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              i.nodeType, f.nodeType;
            } catch {
              i = null;
              break t;
            }
            var y = 0, T = -1, C = -1, z = 0, U = 0, M = t, O = null;
            e: for (; ; ) {
              for (var X; M !== i || s !== 0 && M.nodeType !== 3 || (T = y + s), M !== f || u !== 0 && M.nodeType !== 3 || (C = y + u), M.nodeType === 3 && (y += M.nodeValue.length), (X = M.firstChild) !== null; )
                O = M, M = X;
              for (; ; ) {
                if (M === t) break e;
                if (O === i && ++z === s && (T = y), O === f && ++U === u && (C = y), (X = M.nextSibling) !== null) break;
                M = O, O = M.parentNode;
              }
              M = X;
            }
            i = T === -1 || C === -1 ? null : { start: T, end: C };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (zc = { focusedElem: t, selectionRange: i }, qa = !1, n = (n & 335544064) === n, ne = e, e = n ? 9270 : 1024; ne !== null; ) {
      if (t = ne, n && (i = t.deletions, i !== null))
        for (s = 0; s < i.length; s++)
          n && tc(i[s]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && sy(t), ms(n);
      else {
        if (t.tag === 22) {
          if (i = t.alternate, t.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && tc(i), ms(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && sy(t), ms(n);
            continue;
          }
        }
        i = t.child, (t.subtreeFlags & e) !== 0 && i !== null ? (i.return = t, ne = i) : (n && cy(t), ms(n));
      }
    }
    Ue = null;
  }
  function ms(t) {
    for (; ne !== null; ) {
      var e = ne, n = t, i = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && i !== null) {
            n = void 0, u = i.memoizedProps, i = i.memoizedState;
            var s = e.stateNode;
            try {
              var f = Yi(
                e.type,
                u
              );
              n = s.getSnapshotBeforeUpdate(
                f,
                i
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (y) {
              xt(e, e.return, y);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (i = e.stateNode.containerInfo, n = i.nodeType, n === 9)
              Hc(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Hc(i);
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
          n && i !== null && (n = On(
            i.memoizedProps,
            i.stateNode
          ), u = e.memoizedProps, u = Rn(u.default, u.update), u !== "none" && Aa(
            i,
            n,
            u,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(o(163));
      }
      if (i = e.sibling, i !== null) {
        i.return = e.return, ne = i;
        break;
      }
      ne = e.return;
    }
  }
  function my(t, e, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        pn(t, n), i & 4 && Ol(5, n);
        break;
      case 1:
        if (pn(t, n), i & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              xt(n, n.return, f);
            }
          else {
            var u = Yi(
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
              xt(
                n,
                n.return,
                f
              );
            }
          }
        i & 64 && ny(n), i & 512 && hn(n, n.return);
        break;
      case 3:
        if (pn(t, n), i & 64 && (t = n.updateQueue, t !== null)) {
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
            Zd(t, e);
          } catch (f) {
            xt(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && i & 4 && uy(n);
      case 26:
      case 5:
        pn(t, n), e === null && i & 4 && Fr(n), i & 512 && hn(n, n.return);
        break;
      case 12:
        pn(t, n);
        break;
      case 31:
        pn(t, n), i & 4 && vy(t, n);
        break;
      case 13:
        pn(t, n), i & 4 && Sy(t, n), i & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = JS.bind(
          null,
          n
        ), OT(t, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || ee, !i) {
          var s = e !== null && e.memoizedState !== null || Dt;
          e = ee, u = Dt, ee = i, (Dt = s) && !u ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), tn(
            t,
            n,
            i
          )) : pn(t, n), ee = e, Dt = u;
        }
        break;
      case 30:
        pn(t, n), i & 512 && hn(n, n.return);
        break;
      case 7:
        i & 512 && hn(n, n.return);
      default:
        pn(t, n);
    }
  }
  function lc(t, e) {
    for (t = t.child; t !== null; )
      yy(t, e), t = t.sibling;
  }
  function yy(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var u = t.stateNode, s = t.memoizedProps.style, f = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (T) {
          xt(t, t.return, T);
        }
        uc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, bt = !0;
        } catch (T) {
          xt(t, t.return, T);
        }
        break;
      case 18:
        try {
          var y = t.stateNode;
          e ? s0(y, !0) : s0(t.stateNode, !1);
        } catch (T) {
          xt(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && lc(t, e);
        break;
      default:
        lc(t, e);
    }
  }
  function uc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, i = e;
          switch (n.tag) {
            case 4:
              yy(n, i);
              break t;
            case 22:
              n.memoizedState === null && uc(n, i);
              break t;
            default:
              uc(n, i);
          }
        }
        t = t.sibling;
      }
  }
  function gy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, gy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Su(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ht = null, Me = !1;
  function $e(t, e, n) {
    for (n = n.child; n !== null; )
      py(t, e, n), n = n.sibling;
  }
  function py(t, e, n) {
    if (Re && typeof Re.onCommitFiberUnmount == "function")
      try {
        Re.onCommitFiberUnmount(Ia, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Dt || oe(n, e), $e(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Dt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Dt || oe(n, e), Rl(n);
        var i = Ht, u = Me;
        ci(n.type) && (Ht = n.stateNode, Me = !1), $e(
          t,
          e,
          n
        ), b0(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ht = i, Me = u;
        break;
      case 5:
        Dt || oe(n, e), Rl(n);
      case 6:
        if (n.tag === 6 && Rl(n), i = Ht, u = Me, Ht = null, $e(
          t,
          e,
          n
        ), Ht = i, Me = u, Ht !== null)
          if (Me)
            try {
              (Ht.nodeType === 9 ? Ht.body : Ht.nodeName === "HTML" ? Ht.ownerDocument.body : Ht).removeChild(n.stateNode), bt = !0;
            } catch (s) {
              xt(
                n,
                e,
                s
              );
            }
          else
            try {
              Ht.removeChild(n.stateNode), bt = !0;
            } catch (s) {
              xt(
                n,
                e,
                s
              );
            }
        break;
      case 18:
        Ht !== null && (Me ? (t = Ht, u0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), Ga(t)) : u0(Ht, n.stateNode));
        break;
      case 4:
        i = Ht, u = Me, Ht = n.stateNode.containerInfo, Me = !0, $e(
          t,
          e,
          n
        ), Ht = i, Me = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ii(2, n, e), Dt || ii(4, n, e), $e(
          t,
          e,
          n
        );
        break;
      case 1:
        Dt || (oe(n, e), i = n.stateNode, typeof i.componentWillUnmount == "function" && iy(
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
        Dt = (i = Dt) || n.memoizedState !== null, $e(
          t,
          e,
          n
        ), Dt = i;
        break;
      case 30:
        oe(n, e), $e(
          t,
          e,
          n
        );
        break;
      case 7:
        Dt || oe(n, e), $e(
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
  function vy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ga(t);
      } catch (n) {
        xt(e, e.return, n);
      }
    }
  }
  function Sy(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ga(t);
      } catch (n) {
        xt(e, e.return, n);
      }
  }
  function wS(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new dy()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new dy()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ys(t, e) {
    var n = wS(t);
    e.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var u = FS.bind(null, t, i);
        i.then(u, u);
      }
    });
  }
  function pe(t, e, n) {
    var i = e.deletions;
    if (i !== null)
      for (var u = 0; u < i.length; u++) {
        var s = i[u], f = t, y = e, T = y;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (ci(T.type)) {
                Ht = T.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              Ht = T.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              Ht = T.stateNode.containerInfo, Me = !0;
              break t;
          }
          T = T.return;
        }
        if (Ht === null) throw Error(o(160));
        py(f, y, s), Ht = null, Me = !1, f = s.alternate, f !== null && (f.return = null), s.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Ty(e, t, n), e = e.sibling;
  }
  var Ie = null;
  function Ty(t, e, n) {
    var i = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (i = t.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var s = 0; s < i.length; s++) {
            var f = i[s];
            f.ref.impl = f.nextImpl;
          }
        pe(e, t, n), ve(t), u & 4 && (ii(3, t, t.return), Ol(3, t), ii(5, t, t.return));
        break;
      case 1:
        pe(e, t, n), ve(t), u & 512 && (Dt || i === null || oe(i, i.return)), u & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (s = Ie, pe(e, t, n), ve(t), u & 512 && (Dt || i === null || oe(i, i.return)), u & 4)
          if (u = i !== null ? i.memoizedState : null, n = t.memoizedState, i === null)
            if (n === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = i0(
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
                        i = u.getElementsByTagName("title")[0], (!i || i[nl] || i[ae] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = u.createElement(e), u.head.insertBefore(
                          i,
                          u.querySelector("head > title")
                        )), re(i, e, n), i[ae] = t, It(i), e = i;
                        break t;
                      case "link":
                        if (s = x0(
                          "link",
                          "href",
                          u
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (i = s[f], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(f, 1);
                              break e;
                            }
                        }
                        i = u.createElement(e), re(i, e, n), u.head.appendChild(i);
                        break;
                      case "meta":
                        if (s = x0(
                          "meta",
                          "content",
                          u
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < s.length; f++)
                            if (i = s[f], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(f, 1);
                              break e;
                            }
                        }
                        i = u.createElement(e), re(i, e, n), u.head.appendChild(i);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    i[ae] = t, It(i), e = i;
                  }
                  t.stateNode = e;
                }
              else
                ee || Qc(s, t.type, t.stateNode);
            else
              t.stateNode = C0(
                s,
                n,
                t.memoizedProps
              );
          else
            u !== n ? (u === null ? (e = i.stateNode, e === null || Dt || e.parentNode.removeChild(e)) : u.count--, n === null ? ee || Qc(s, t.type, t.stateNode) : C0(s, n, t.memoizedProps)) : n === null && t.stateNode !== null && Pr(
              t,
              t.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        pe(e, t, n), ve(t), u & 512 && (Dt || i === null || oe(i, i.return)), i !== null && u & 4 && Pr(
          t,
          t.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (s = yn, yn = !1, pe(e, t, n), yn = s, ve(t), u & 512 && (Dt || i === null || oe(i, i.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            la(e, ""), bt = !0;
          } catch (z) {
            xt(t, t.return, z);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, Pr(
          t,
          e,
          i !== null ? i.memoizedProps : e
        )), u & 1024 && (ic = !0);
        break;
      case 6:
        if (pe(e, t, n), ve(t), u & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, bt = !0;
          } catch (z) {
            xt(t, t.return, z);
          }
        }
        break;
      case 3:
        if (bt = !1, zs = null, s = Ie, Ie = jl(e.containerInfo), pe(e, t, n), Ie = s, ve(t), u & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Ga(e.containerInfo);
          } catch (z) {
            xt(t, t.return, z);
          }
        ic && (ic = !1, by(t)), bt = !1;
        break;
      case 4:
        u = yn, yn = ee, i = qh(), s = Ie, Ie = jl(
          t.stateNode.containerInfo
        ), pe(e, t, n), ve(t), Ie = s, bt && zl && (ds = !0), bt = i, yn = u;
        break;
      case 12:
        pe(e, t, n), ve(t);
        break;
      case 31:
        pe(e, t, n), ve(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ys(t, e)));
        break;
      case 13:
        pe(e, t, n), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (i !== null && i.memoizedState !== null) && (vs = Oe()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ys(t, e)));
        break;
      case 22:
        s = t.memoizedState !== null, f = i !== null && i.memoizedState !== null;
        var y = ee, T = Dt, C = yn;
        ee = y || s, yn = C || s, Dt = T || f, pe(e, t, n), Dt = T, yn = C, ee = y, ve(t), u & 8192 && (e = t.stateNode, e._visibility = s ? e._visibility & -2 : e._visibility | 1, !s || i === null || f || ee || Dt || (e = f || Dt, n = ee, i = Dt, ee = s || ee, Dt = e, ai(t, 2), ee = n, Dt = i), !s && yn || lc(t, s)), u & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, ys(t, n))));
        break;
      case 19:
        pe(e, t, n), ve(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ys(t, e)));
        break;
      case 30:
        u & 512 && (Dt || i === null || oe(i, i.return)), u = qh(), s = zl, f = (n & 335544064) === n, y = t.memoizedProps, zl = f && Rn(
          y.default,
          y.update
        ) !== "none", pe(e, t, n), ve(t), f && i !== null && bt && (t.flags |= 4), zl = s, bt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Dt || i === null || oe(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = t);
      default:
        pe(e, t, n), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, i = t.return; i !== null; ) {
          if (ly(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var u = t.return; u !== null; ) {
          if (Jr(u)) {
            var s = u.stateNode;
            i === null ? i = [s] : i.push(s);
          }
          if (Kr(u)) break;
          u = u.return;
        }
        var f = i;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var y = n.stateNode, T = kr(t);
            rs(
              t,
              T,
              y,
              f
            );
            break;
          case 5:
            var C = n.stateNode;
            n.flags & 32 && (la(C, ""), n.flags &= -33);
            var z = kr(t);
            rs(
              t,
              z,
              C,
              f
            );
            break;
          case 3:
          case 4:
            var U = n.stateNode.containerInfo, M = kr(t);
            Wr(
              t,
              M,
              U,
              f
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (O) {
        xt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function by(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        by(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, qa = !0, e.reset(), qa = !1), t = t.sibling;
      }
  }
  function Ma(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Ey(e, t), e = e.sibling;
    else hy(e);
  }
  function Ey(t, e) {
    var n = t.alternate;
    if (n === null) $r(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ac = gn = !1, oy(), Ma(e, t), !gn && !ds) {
            if (t = dn, t !== null)
              for (var i = 0; i < t.length; i += 3) {
                n = t[i];
                var u = t[i + 1];
                r0(n, t[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), ac = !0;
          }
          dn = null;
          break;
        case 5:
          Ma(e, t);
          break;
        case 4:
          i = gn, gn = !1, Ma(e, t), gn && (ds = !0), gn = i;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? $r(t, !1) : Ma(e, t));
          break;
        case 30:
          i = gn, u = oy(), gn = !1, Ma(e, t), gn && (t.flags |= 4);
          var s = t.memoizedProps, f = t.stateNode;
          e = On(s, f), f = On(n.memoizedProps, f);
          var y = Rn(s.default, s.update);
          y === "none" ? e = !1 : (s = n.memoizedState, n.memoizedState = null, n = t.child, Ae = 0, e = nc(
            t,
            n,
            e,
            f,
            y,
            s,
            !0
          ), Ae !== (s === null ? 0 : s.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (_a(
            t,
            t.memoizedProps.onUpdate
          ), dn = u) : u !== null && (u.push.apply(u, dn), dn = u), gn = (t.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Ma(e, t);
      }
  }
  function pn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        my(t, e.alternate, e), e = e.sibling;
  }
  function ai(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, i = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ii(4, n, n.return), ai(
            n,
            i
          );
          break;
        case 1:
          oe(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && iy(
            n,
            n.return,
            u
          ), ai(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && b0(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          oe(n, n.return), n.tag !== 5 && n.tag !== 27 || Rl(n), ai(
            n,
            i
          );
          break;
        case 6:
          Rl(n);
          break;
        case 26:
          oe(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || Dt || u.parentNode.removeChild(u), ai(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && ai(
            n,
            i
          );
          break;
        case 30:
          oe(n, n.return), ai(
            n,
            i
          );
          break;
        case 7:
          oe(n, n.return);
        default:
          ai(
            n,
            i
          );
      }
      t = t.sibling;
    }
  }
  function tn(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var i = e.alternate, u = t, s = e, f = s.flags, y = (n & 1) !== 0;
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
          ), i = s, u = i.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (z) {
              xt(i, i.return, z);
            }
          if (i = s, u = i.updateQueue, u !== null) {
            var T = i.stateNode;
            try {
              var C = u.shared.hiddenCallbacks;
              if (C !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < C.length; u++)
                  Qd(C[u], T);
            } catch (z) {
              xt(i, i.return, z);
            }
          }
          y && f & 64 && ny(s), hn(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && uy(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || ay(s), tn(
            u,
            s,
            n
          ), y && i === null && f & 4 && Fr(s), hn(s, s.return);
          break;
        case 6:
          ay(s);
          break;
        case 26:
          T = s.stateNode, s.memoizedState !== null || T === null || ee || Qc(
            jl(T.ownerDocument),
            s.type,
            T
          ), tn(
            u,
            s,
            n
          ), y && i === null && f & 4 && Fr(s), hn(s, s.return);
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
          ), y && f & 4 && vy(u, s);
          break;
        case 13:
          tn(
            u,
            s,
            n
          ), y && f & 4 && Sy(u, s);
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
  function sc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && yl(n));
  }
  function oc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && yl(t));
  }
  function Ze(t, e, n, i) {
    var u = (n & 335544064) === n;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Ay(
          t,
          e,
          n,
          i
        ), e = e.sibling;
    else u && fy(e);
  }
  function Ay(t, e, n, i) {
    var u = (n & 335544064) === n;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && hs(e);
    var s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ze(
          t,
          e,
          n,
          i
        ), s & 2048 && Ol(9, e);
        break;
      case 1:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 3:
        Ze(
          t,
          e,
          n,
          i
        ), u && ac && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), s & 2048 && (s = null, e.alternate !== null && (s = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== s && (e.refCount++, s != null && yl(s)));
        break;
      case 12:
        if (s & 2048) {
          Ze(
            t,
            e,
            n,
            i
          ), s = e.stateNode;
          try {
            var f = e.memoizedProps, y = f.id, T = f.onPostCommit;
            typeof T == "function" && T(
              y,
              e.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (C) {
            xt(e, e.return, C);
          }
        } else
          Ze(
            t,
            e,
            n,
            i
          );
        break;
      case 31:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 13:
        Ze(
          t,
          e,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, y = e.alternate, e.memoizedState !== null ? (u && y !== null && y.memoizedState === null && hs(y), f._visibility & 2 ? Ze(
          t,
          e,
          n,
          i
        ) : _l(
          t,
          e
        )) : (u && y !== null && y.memoizedState !== null && hs(e), f._visibility & 2 ? Ze(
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
        ))), s & 2048 && sc(y, e);
        break;
      case 24:
        Ze(
          t,
          e,
          n,
          i
        ), s & 2048 && oc(e.alternate, e);
        break;
      case 30:
        u && (s = e.alternate, s !== null && (mn(s.child, !0), mn(e.child, !0))), Ze(
          t,
          e,
          n,
          i
        );
        break;
      default:
        Ze(
          t,
          e,
          n,
          i
        );
    }
  }
  function Da(t, e, n, i, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var s = t, f = e, y = n, T = i, C = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Da(
            s,
            f,
            y,
            T,
            u
          ), Ol(8, f);
          break;
        case 23:
          break;
        case 22:
          var z = f.stateNode;
          f.memoizedState !== null ? z._visibility & 2 ? Da(
            s,
            f,
            y,
            T,
            u
          ) : _l(
            s,
            f
          ) : (z._visibility |= 2, Da(
            s,
            f,
            y,
            T,
            u
          )), u && C & 2048 && sc(
            f.alternate,
            f
          );
          break;
        case 24:
          Da(
            s,
            f,
            y,
            T,
            u
          ), u && C & 2048 && oc(f.alternate, f);
          break;
        default:
          Da(
            s,
            f,
            y,
            T,
            u
          );
      }
      e = e.sibling;
    }
  }
  function _l(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, i = e, u = i.flags;
        switch (i.tag) {
          case 22:
            _l(n, i), u & 2048 && sc(
              i.alternate,
              i
            );
            break;
          case 24:
            _l(n, i), u & 2048 && oc(i.alternate, i);
            break;
          default:
            _l(n, i);
        }
        e = e.sibling;
      }
  }
  var qi = 8192;
  function Gi(t, e, n) {
    if (t.subtreeFlags & qi)
      for (t = t.child; t !== null; )
        My(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function My(t, e, n) {
    switch (t.tag) {
      case 26:
        Gi(
          t,
          e,
          n
        ), t.flags & qi && (t.memoizedState !== null ? GT(
          n,
          Ie,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && _0(n, t)));
        break;
      case 5:
        Gi(
          t,
          e,
          n
        ), t.flags & qi && (t = t.stateNode, (e & 335544128) === e && _0(n, t));
        break;
      case 3:
      case 4:
        var i = Ie;
        Ie = jl(t.stateNode.containerInfo), Gi(
          t,
          e,
          n
        ), Ie = i;
        break;
      case 22:
        t.memoizedState === null && (i = t.alternate, i !== null && i.memoizedState !== null ? (i = qi, qi = 16777216, Gi(
          t,
          e,
          n
        ), qi = i) : Gi(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & qi) !== 0 && (i = t.memoizedProps.name, i != null && i !== "auto")) {
          var u = t.stateNode;
          u.paired = null, Ue === null && (Ue = /* @__PURE__ */ new Map()), Ue.set(i, u);
        }
        Gi(
          t,
          e,
          n
        );
        break;
      default:
        Gi(
          t,
          e,
          n
        );
    }
  }
  function Dy(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Nl(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ne = i, xy(
            i,
            t
          );
        }
      Dy(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Cy(t), t = t.sibling;
  }
  function Cy(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Nl(t), t.flags & 2048 && ii(9, t, t.return);
        break;
      case 3:
        Nl(t);
        break;
      case 12:
        Nl(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, gs(t)) : Nl(t);
        break;
      default:
        Nl(t);
    }
  }
  function gs(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          ne = i, xy(
            i,
            t
          );
        }
      Dy(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          ii(8, e, e.return), gs(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, gs(e));
          break;
        default:
          gs(e);
      }
      t = t.sibling;
    }
  }
  function xy(t, e) {
    for (; ne !== null; ) {
      var n = ne;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ii(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          yl(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, ne = i;
      else
        t: for (n = t; ne !== null; ) {
          i = ne;
          var u = i.sibling, s = i.return;
          if (gy(i), i === n) {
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
  var HS = {
    getCacheForType: function(t) {
      var e = le(Xt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return le(Xt).controller.signal;
    }
  }, LS = typeof WeakMap == "function" ? WeakMap : Map, Mt = 0, _t = null, mt = null, gt = 0, Ct = 0, Be = null, li = !1, Ca = !1, rc = !1, Ln = 0, qt = 0, ui = 0, Xi = 0, ps = 0, we = 0, xa = 0, Vl = null, De = null, cc = !1, vs = 0, Oy = 0, Ss = 1 / 0, Ts = null, si = null, Lt = 0, en = null, Qi = null, vn = 0, fc = 0, hc = null, Ry = null, Oa = null, Ra = null, za = null, Ul = 0, bs = null;
  function He() {
    return (Mt & 2) !== 0 && gt !== 0 ? gt & -gt : W.T !== null ? Ec() : Nh();
  }
  function zy() {
    if (we === 0)
      if ((gt & 536870912) === 0 || ft) {
        var t = yu;
        yu <<= 1, (yu & 3932160) === 0 && (yu = 262144), we = t;
      } else we = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), we;
  }
  function _a(t, e) {
    if (e != null) {
      var n = t.stateNode, i = n.ref;
      i === null && (i = n.ref = c0(
        On(t.memoizedProps, n)
      )), Ra === null && (Ra = []), Ra.push(e.bind(null, i));
    }
  }
  function Ce(t, e, n) {
    (t === _t && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null) && (Na(t, 0), oi(
      t,
      gt,
      we,
      !1
    )), el(t, n), ((Mt & 2) === 0 || t !== _t) && (t === _t && ((Mt & 2) === 0 && (Xi |= n), qt === 4 && oi(
      t,
      gt,
      we,
      !1
    )), Sn(t));
  }
  function _y(t, e, n) {
    if ((Mt & 6) !== 0) throw Error(o(327));
    var i = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || tl(t, e), u = i ? qS(t, e) : mc(t, e, !0), s = i;
    do {
      if (u === 0) {
        Ca && !i && oi(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, s && !jS(n)) {
          u = mc(t, e, !1), s = !1;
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
              var y = t;
              u = Vl;
              var T = y.current.memoizedState.isDehydrated;
              if (T && (Na(y, f).flags |= 256), f = mc(
                y,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (rc && !T) {
                  y.errorRecoveryDisabledLanes |= s, Xi |= s, u = 4;
                  break t;
                }
                s = De, De = u, s !== null && (De === null ? De = s : De.push.apply(
                  De,
                  s
                ));
              }
              u = f;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Na(t, 0), oi(t, e, 0, !0);
          break;
        }
        t: {
          switch (i = t, s = u, s) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              oi(
                i,
                e,
                we,
                !li
              );
              break t;
            case 2:
              De = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (u = vs + 300 - Oe(), 10 < u)) {
            if (oi(
              i,
              e,
              we,
              !li
            ), pu(i, 0, !0) !== 0) break t;
            vn = e, i.timeoutHandle = Vc(
              Ny.bind(
                null,
                i,
                n,
                De,
                Ts,
                cc,
                e,
                we,
                Xi,
                xa,
                li,
                s,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          Ny(
            i,
            n,
            De,
            Ts,
            cc,
            e,
            we,
            Xi,
            xa,
            li,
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
  function Ny(t, e, n, i, u, s, f, y, T, C, z, U, M, O) {
    t.timeoutHandle = -1;
    var X = e.subtreeFlags, F = (s & 335544064) === s;
    if (U = null, (F || X & 8192 || (X & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: rn
    }, Ue = null, My(
      e,
      s,
      U
    ), F && (X = U, F = t.containerInfo, F = (F.nodeType === 9 ? F : F.ownerDocument).__reactViewTransition, F != null && (X.count++, X.waitingForViewTransition = !0, X = Gl.bind(X), F.finished.then(X, X))), X = (s & 62914560) === s ? vs - Oe() : (s & 4194048) === s ? Oy - Oe() : 0, X = XT(
      U,
      X
    ), X !== null)) {
      vn = s, t.cancelPendingCommit = X(
        Yy.bind(
          null,
          t,
          e,
          s,
          n,
          i,
          u,
          f,
          y,
          T,
          C,
          z,
          U,
          null,
          M,
          O
        )
      ), oi(t, s, f, !C);
      return;
    }
    Yy(
      t,
      e,
      s,
      n,
      i,
      u,
      f,
      y,
      T,
      C,
      z,
      U
    );
  }
  function jS(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var u = n[i], s = u.getSnapshot;
          u = u.value;
          try {
            if (!Ne(s(), u)) return !1;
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
  function oi(t, e, n, i) {
    e = xh(t, e), e &= ~ps, e &= ~Xi, t.suspendedLanes |= e, t.pingedLanes &= ~e, i && (t.warmLanes |= e), i = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var s = 31 - ze(u), f = 1 << s;
      i[s] = -1, u &= ~f;
    }
    n !== 0 && Rh(t, n, e);
  }
  function Es() {
    return (Mt & 6) === 0 ? (Bl(0), !1) : !0;
  }
  function dc() {
    if (mt !== null) {
      if (Ct === 0)
        var t = mt.return;
      else
        t = mt, Nn = _i = null, br(t), va = null, vl = 0, t = mt;
      for (; t !== null; )
        ey(t.alternate, t), t = t.return;
      mt = null;
    }
  }
  function Na(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, rT(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), vn = 0, dc(), _t = t, mt = n = zn(t.current, null), gt = e, Ct = 0, Be = null, li = !1, Ca = tl(t, e), rc = !1, xa = we = ps = Xi = ui = qt = 0, De = Vl = null, cc = !1, Ln = xh(t, e), zu(), n;
  }
  function Vy(t, e) {
    ot = null, W.H = es, e === pa || e === qu ? (e = Yd(), Ct = 3) : e === or ? (e = Yd(), Ct = 4) : Ct = e === wr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Be = e, mt === null && (qt = 1, ns(
      t,
      qe(e, t.current)
    ));
  }
  function Uy() {
    var t = ue.current;
    return t === null ? !0 : (gt & 4194048) === gt ? me === null : (gt & 62914560) === gt || (gt & 536870912) !== 0 ? t === me : !1;
  }
  function By() {
    var t = W.H;
    return W.H = es, t === null ? es : t;
  }
  function wy() {
    var t = W.A;
    return W.A = HS, t;
  }
  function As() {
    qt = 4, li || (gt & 4194048) !== gt && ue.current !== null || (Ca = !0), (ui & 134217727) === 0 && (Xi & 134217727) === 0 || _t === null || oi(
      _t,
      gt,
      we,
      !1
    );
  }
  function mc(t, e, n) {
    var i = Mt;
    Mt |= 2;
    var u = By(), s = wy();
    (_t !== t || gt !== e) && (Ts = null, Na(t, e)), e = !1;
    var f = qt;
    t: do
      try {
        if (Ct !== 0 && mt !== null) {
          var y = mt, T = Be;
          switch (Ct) {
            case 8:
              dc(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ue.current === null && (e = !0);
              var C = Ct;
              if (Ct = 0, Be = null, Va(t, y, T, C), n && Ca) {
                f = 0;
                break t;
              }
              break;
            default:
              C = Ct, Ct = 0, Be = null, Va(t, y, T, C);
          }
        }
        YS(), f = qt;
        break;
      } catch (z) {
        Vy(t, z);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Nn = _i = null, Mt = i, W.H = u, W.A = s, mt === null && (_t = null, gt = 0, zu()), f;
  }
  function YS() {
    for (; mt !== null; ) Hy(mt);
  }
  function qS(t, e) {
    var n = Mt;
    Mt |= 2;
    var i = By(), u = wy();
    _t !== t || gt !== e ? (Ts = null, Ss = Oe() + 500, Na(t, e)) : Ca = tl(
      t,
      e
    );
    t: do
      try {
        if (Ct !== 0 && mt !== null) {
          e = mt;
          var s = Be;
          e: switch (Ct) {
            case 1:
              Ct = 0, Be = null, Va(t, e, s, 1);
              break;
            case 2:
            case 9:
              if (Ld(s)) {
                Ct = 0, Be = null, Ly(e);
                break;
              }
              e = function() {
                Ct !== 2 && Ct !== 9 || _t !== t || (Ct = 7), Sn(t);
              }, s.then(e, e);
              break t;
            case 3:
              Ct = 7;
              break t;
            case 4:
              Ct = 5;
              break t;
            case 7:
              Ld(s) ? (Ct = 0, Be = null, Ly(e)) : (Ct = 0, Be = null, Va(t, e, s, 7));
              break;
            case 5:
              var f = null;
              switch (mt.tag) {
                case 26:
                  f = mt.memoizedState;
                case 5:
                case 27:
                  var y = mt;
                  if (f ? R0(f) : y.stateNode.complete) {
                    Ct = 0, Be = null;
                    var T = y.sibling;
                    if (T !== null) mt = T;
                    else {
                      var C = y.return;
                      C !== null ? (mt = C, Ms(C)) : mt = null;
                    }
                    break e;
                  }
              }
              Ct = 0, Be = null, Va(t, e, s, 5);
              break;
            case 6:
              Ct = 0, Be = null, Va(t, e, s, 6);
              break;
            case 8:
              dc(), qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        GS();
        break;
      } catch (z) {
        Vy(t, z);
      }
    while (!0);
    return Nn = _i = null, W.H = i, W.A = u, Mt = n, mt !== null ? 0 : (_t = null, gt = 0, zu(), qt);
  }
  function GS() {
    for (; mt !== null && !l1(); )
      Hy(mt);
  }
  function Hy(t) {
    var e = Im(t.alternate, t, Ln);
    t.memoizedProps = t.pendingProps, e === null ? Ms(t) : mt = e;
  }
  function Ly(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Km(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          gt
        );
        break;
      case 11:
        e = Km(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          gt
        );
        break;
      case 5:
        br(e);
        var i = e;
        i === te && (ft ? (wu(i), i.tag === 5 && i.stateNode != null && (Bt = i.stateNode)) : (wu(i), ft = !0));
      default:
        ey(n, e), e = mt = xd(e, Ln), e = Im(n, e, Ln);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ms(t) : mt = e;
  }
  function Va(t, e, n, i) {
    Nn = _i = null, br(e), va = null, vl = 0;
    var u = e.return;
    try {
      if (RS(
        t,
        u,
        e,
        n,
        gt
      )) {
        qt = 1, ns(
          t,
          qe(n, t.current)
        ), mt = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw mt = u, s;
      qt = 1, ns(
        t,
        qe(n, t.current)
      ), mt = null;
      return;
    }
    e.flags & 32768 ? (ft || i === 1 ? t = !0 : Ca || (gt & 536870912) !== 0 ? t = !1 : (li = t = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = ue.current, i !== null && i.tag === 13 && (i.flags |= 16384))), jy(e, t)) : Ms(e);
  }
  function Ms(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        jy(
          e,
          li
        );
        return;
      }
      t = e.return;
      var n = VS(
        e.alternate,
        e,
        Ln
      );
      if (n !== null) {
        mt = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        mt = e;
        return;
      }
      mt = e = t;
    } while (e !== null);
    qt === 0 && (qt = 5);
  }
  function jy(t, e) {
    do {
      var n = US(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, mt = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        mt = t;
        return;
      }
      mt = t = n;
    } while (t !== null);
    qt = 6, mt = null;
  }
  function Yy(t, e, n, i, u, s, f, y, T, C, z, U) {
    t.cancelPendingCommit = null;
    do
      Ds();
    while (Lt !== 0);
    if ((Mt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === _t && (mt = _t = null, gt = 0), Qi = e, en = t, vn = n, hc = u, Ry = i, XS(
        t,
        e,
        n,
        f,
        y,
        T,
        U
      );
    }
  }
  function XS(t, e, n, i, u, s, f) {
    var y = e.lanes | e.childLanes;
    if (fc = y, y |= Po, y1(
      t,
      n,
      y,
      i,
      u,
      s
    ), Ra = null, (n & 335544064) === n ? (za = pS(t), i = 10262) : (za = null, i = 10256), (e.subtreeFlags & i) !== 0 || (e.flags & i) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, PS(du, function() {
      return vc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), cs = !1, i = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || i) {
      i = W.T, W.T = null, u = lt.p, lt.p = 2, s = Mt, Mt |= 4;
      try {
        BS(t, e, n);
      } finally {
        Mt = s, lt.p = u, W.T = i;
      }
    }
    Lt = 1, cs ? Oa = yT(
      f,
      t.containerInfo,
      za,
      yc,
      gc,
      ZS,
      pc,
      vc,
      QS
    ) : (yc(), gc(), pc());
  }
  function QS(t) {
    if (Lt !== 0) {
      var e = en.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ZS() {
    Lt === 3 && (Lt = 0, Ey(Qi, en), Lt = 4);
  }
  function yc() {
    if (Lt === 1) {
      Lt = 0;
      var t = en, e = Qi, n = vn, i = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || i) {
        i = W.T, W.T = null;
        var u = lt.p;
        lt.p = 2;
        var s = Mt;
        Mt |= 4;
        try {
          zl = ds = !1, Ty(e, t, n), n = zc;
          var f = pd(t.containerInfo), y = n.focusedElem, T = n.selectionRange;
          if (f !== y && y && y.ownerDocument && gd(
            y.ownerDocument.documentElement,
            y
          )) {
            if (T !== null && Qo(y)) {
              var C = T.start, z = T.end;
              if (z === void 0 && (z = C), "selectionStart" in y)
                y.selectionStart = C, y.selectionEnd = Math.min(
                  z,
                  y.value.length
                );
              else {
                var U = y.ownerDocument || document, M = U && U.defaultView || window;
                if (M.getSelection) {
                  var O = M.getSelection(), X = y.textContent.length, F = Math.min(T.start, X), rt = T.end === void 0 ? F : Math.min(T.end, X);
                  !O.extend && F > rt && (f = rt, rt = F, F = f);
                  var D = yd(
                    y,
                    F
                  ), E = yd(
                    y,
                    rt
                  );
                  if (D && E && (O.rangeCount !== 1 || O.anchorNode !== D.node || O.anchorOffset !== D.offset || O.focusNode !== E.node || O.focusOffset !== E.offset)) {
                    var x = U.createRange();
                    x.setStart(D.node, D.offset), O.removeAllRanges(), F > rt ? (O.addRange(x), O.extend(E.node, E.offset)) : (x.setEnd(E.node, E.offset), O.addRange(x));
                  }
                }
              }
            }
            for (U = [], O = y; O = O.parentNode; )
              O.nodeType === 1 && U.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < U.length; y++) {
              var V = U[y];
              V.element.scrollLeft = V.left, V.element.scrollTop = V.top;
            }
          }
          qa = !!Rc, zc = Rc = null;
        } finally {
          Mt = s, lt.p = u, W.T = i;
        }
      }
      t.current = e, Lt = 2;
    }
  }
  function gc() {
    if (Lt === 2) {
      Lt = 0;
      var t = en, e = Qi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = W.T, W.T = null;
        var i = lt.p;
        lt.p = 2;
        var u = Mt;
        Mt |= 4;
        try {
          my(t, e.alternate, e);
        } finally {
          Mt = u, lt.p = i, W.T = n;
        }
      }
      Lt = 3;
    }
  }
  function pc() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = Oa;
      Oa = null, u1();
      var e = en, n = Qi, i = vn, u = Ry, s = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? Lt = 5 : (Lt = 0, Qi = en = null, qy(e, e.pendingLanes)), s = e.pendingLanes, s === 0 && (si = null), Co(i), n = n.stateNode, Re && typeof Re.onCommitFiberRoot == "function")
        try {
          Re.onCommitFiberRoot(
            Ia,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = W.T, s = lt.p, lt.p = 2, W.T = null;
        try {
          for (var f = e.onRecoverableError, y = 0; y < u.length; y++) {
            var T = u[y];
            f(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          W.T = n, lt.p = s;
        }
      }
      if (u = Ra, f = za, za = null, u !== null && (Ra = null, f === null && (f = []), t !== null))
        for (T = 0; T < u.length; T++)
          n = (0, u[T])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (vn & 3) !== 0 && Ds(), Sn(e), s = e.pendingLanes, (i & 261930) !== 0 && (s & 42) !== 0 ? e === bs ? Ul++ : (Ul = 0, bs = e) : (Ul = 0, bs = null), Bl(0);
    }
  }
  function qy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, yl(e)));
  }
  function Ds() {
    return Oa !== null && (Oa.skipTransition(), Oa = null), yc(), gc(), pc(), vc();
  }
  function vc() {
    if (Lt !== 5) return !1;
    var t = en, e = fc;
    fc = 0;
    var n = Co(vn), i = W.T, u = lt.p;
    try {
      lt.p = 32 > n ? 32 : n, W.T = null, n = hc, hc = null;
      var s = en, f = vn;
      if (Lt = 0, Qi = en = null, vn = 0, (Mt & 6) !== 0) throw Error(o(331));
      var y = Mt;
      if (Mt |= 4, Cy(s.current), Ay(
        s,
        s.current,
        f,
        n
      ), Mt = y, Bl(0, !1), Re && typeof Re.onPostCommitFiberRoot == "function")
        try {
          Re.onPostCommitFiberRoot(Ia, s);
        } catch {
        }
      return !0;
    } finally {
      lt.p = u, W.T = i, qy(t, e);
    }
  }
  function Gy(t, e, n) {
    e = qe(n, e), e = Br(t.stateNode, e, 2), t = In(t, e, 2), t !== null && (el(t, 2), Sn(t));
  }
  function xt(t, e, n) {
    if (t.tag === 3)
      Gy(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Gy(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var i = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (si === null || !si.has(i))) {
            t = qe(n, t), n = Lm(2), i = In(e, n, 2), i !== null && (jm(
              n,
              i,
              e,
              t
            ), el(i, 2), Sn(i));
            break;
          }
        }
        e = e.return;
      }
  }
  function Sc(t, e, n) {
    var i = t.pingCache;
    if (i === null) {
      i = t.pingCache = new LS();
      var u = /* @__PURE__ */ new Set();
      i.set(e, u);
    } else
      u = i.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(e, u));
    u.has(n) || (rc = !0, u.add(n), t = KS.bind(null, t, e, n), e.then(t, t));
  }
  function KS(t, e, n) {
    var i = t.pingCache;
    i !== null && i.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, _t === t && (gt & n) === n && ((qt === 4 || qt === 3 && (gt & 62914560) === gt && 300 > Oe() - vs) && (Mt & 2) === 0 ? Na(t, 0) : ps |= n, xa === gt && (xa = 0)), Sn(t);
  }
  function Xy(t, e) {
    e === 0 && (e = Oh()), t = Oi(t, e), t !== null && (el(t, e), Sn(t));
  }
  function JS(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), Xy(t, n);
  }
  function FS(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var i = t.stateNode, u = t.memoizedState;
        u !== null && (n = u.retryLane);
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
    i !== null && i.delete(e), Xy(t, n);
  }
  function PS(t, e) {
    return Eo(t, e);
  }
  var Ua = null, Ba = null, Tc = !1, Cs = !1, bc = !1, ri = 0;
  function Sn(t) {
    t !== Ba && t.next === null && (Ba === null ? Ua = Ba = t : Ba = Ba.next = t), Cs = !0, Tc || (Tc = !0, WS());
  }
  function Bl(t, e) {
    if (!bc && Cs) {
      bc = !0;
      do
        for (var n = !1, i = Ua; i !== null; ) {
          if (t !== 0) {
            var u = i.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var f = i.suspendedLanes, y = i.pingedLanes;
              s = (1 << 31 - ze(42 | t) + 1) - 1, s &= u & ~(f & ~y), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, Jy(i, s));
          } else
            s = gt, s = pu(
              i,
              i === _t ? s : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (s & 3) === 0 || tl(i, s) || (n = !0, Jy(i, s));
          i = i.next;
        }
      while (n);
      bc = !1;
    }
  }
  function kS() {
    Qy();
  }
  function Qy() {
    Cs = Tc = !1;
    var t = 0;
    ri !== 0 && oT() && (t = ri);
    for (var e = Oe(), n = null, i = Ua; i !== null; ) {
      var u = i.next, s = Zy(i, e);
      s === 0 ? (i.next = null, n === null ? Ua = u : n.next = u, u === null && (Ba = n)) : (n = i, (t !== 0 || (s & 3) !== 0) && (Cs = !0)), i = u;
    }
    Lt !== 0 && Lt !== 5 || Bl(t), ri !== 0 && (ri = 0);
  }
  function Zy(t, e) {
    for (var n = t.suspendedLanes, i = t.pingedLanes, u = t.expirationTimes, s = t.pendingLanes & -62914561; 0 < s; ) {
      var f = 31 - ze(s), y = 1 << f, T = u[f];
      T === -1 ? ((y & n) === 0 || (y & i) !== 0) && (u[f] = m1(y, e)) : T <= e && (t.expiredLanes |= y), s &= ~y;
    }
    if (e = _t, n = gt, n = pu(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i = t.callbackNode, n === 0 || t === e && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null)
      return i !== null && i !== null && Ao(i), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || tl(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (i !== null && Ao(i), Co(n)) {
        case 2:
        case 8:
          n = Dh;
          break;
        case 32:
          n = du;
          break;
        case 268435456:
          n = Ch;
          break;
        default:
          n = du;
      }
      return i = Ky.bind(null, t), n = Eo(n, i), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return i !== null && i !== null && Ao(i), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Ky(t, e) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (Ds() && t.callbackNode !== n)
      return null;
    var i = gt;
    return i = pu(
      t,
      t === _t ? i : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), i === 0 ? null : (_y(t, i, e), Zy(t, Oe()), t.callbackNode != null && t.callbackNode === n ? Ky.bind(null, t) : null);
  }
  function Jy(t, e) {
    if (Ds()) return null;
    _y(t, e, !0);
  }
  function WS() {
    cT(function() {
      (Mt & 6) !== 0 ? Eo(
        Mh,
        kS
      ) : Qy();
    });
  }
  function Ec() {
    if (ri === 0) {
      var t = Ui;
      t === 0 && (t = mu, mu <<= 1, (mu & 261888) === 0 && (mu = 256)), ri = t;
    }
    return ri;
  }
  function Fy(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Eu(t);
  }
  function $S(t, e, n, i, u) {
    if (e === "submit" && n && n.stateNode === u) {
      var s = Fy(
        (u[be] || null).action
      ), f = i.submitter;
      f && (e = (e = f[be] || null) ? Fy(e.formAction) : f.getAttribute("formAction"), e !== null && (s = e, f = null));
      var y = new Cu(
        "action",
        "action",
        null,
        i,
        u
      );
      t.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (ri !== 0) {
                  var T = new FormData(u, f);
                  zr(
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
                typeof s == "function" && (y.preventDefault(), T = new FormData(u, f), zr(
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
  for (var Ac = 0; Ac < Fo.length; Ac++) {
    var Mc = Fo[Ac], IS = Mc.toLowerCase(), tT = Mc[0].toUpperCase() + Mc.slice(1);
    We(
      IS,
      "on" + tT
    );
  }
  We(Td, "onAnimationEnd"), We(bd, "onAnimationIteration"), We(Ed, "onAnimationStart"), We("dblclick", "onDoubleClick"), We("focusin", "onFocus"), We("focusout", "onBlur"), We(rS, "onTransitionRun"), We(cS, "onTransitionStart"), We(fS, "onTransitionCancel"), We(Ad, "onTransitionEnd"), ia("onMouseEnter", ["mouseout", "mouseover"]), ia("onMouseLeave", ["mouseout", "mouseover"]), ia("onPointerEnter", ["pointerout", "pointerover"]), ia("onPointerLeave", ["pointerout", "pointerover"]), Di(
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
  var wl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), eT = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl)
  );
  function Py(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var i = t[n], u = i.event;
      i = i.listeners;
      t: {
        var s = void 0;
        if (e)
          for (var f = i.length - 1; 0 <= f; f--) {
            var y = i[f], T = y.instance, C = y.currentTarget;
            if (y = y.listener, T !== s && u.isPropagationStopped())
              break t;
            s = y, u.currentTarget = C;
            try {
              s(u);
            } catch (z) {
              Ru(z);
            }
            u.currentTarget = null, s = T;
          }
        else
          for (f = 0; f < i.length; f++) {
            if (y = i[f], T = y.instance, C = y.currentTarget, y = y.listener, T !== s && u.isPropagationStopped())
              break t;
            s = y, u.currentTarget = C;
            try {
              s(u);
            } catch (z) {
              Ru(z);
            }
            u.currentTarget = null, s = T;
          }
      }
    }
  }
  function yt(t, e) {
    var n = e[Uh];
    n === void 0 && (n = e[Uh] = /* @__PURE__ */ new Set());
    var i = t + "__bubble";
    n.has(i) || (ky(e, t, 2, !1), n.add(i));
  }
  function Dc(t, e, n) {
    var i = 0;
    e && (i |= 4), ky(
      n,
      t,
      i,
      e
    );
  }
  var xs = "_reactListening" + Math.random().toString(36).slice(2);
  function Cc(t) {
    if (!t[xs]) {
      t[xs] = !0, Hh.forEach(function(n) {
        n !== "selectionchange" && (eT.has(n) || Dc(n, !1, t), Dc(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[xs] || (e[xs] = !0, Dc("selectionchange", !1, e));
    }
  }
  function ky(t, e, n, i) {
    switch (j0(e)) {
      case 2:
        var u = JT;
        break;
      case 8:
        u = FT;
        break;
      default:
        u = Kc;
    }
    n = u.bind(
      null,
      e,
      n,
      t
    ), u = void 0, !Uo || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), i ? u !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, n, !0) : u !== void 0 ? t.addEventListener(e, n, {
      passive: u
    }) : t.addEventListener(e, n, !1);
  }
  function xc(t, e, n, i, u) {
    var s = i;
    if ((e & 1) === 0 && (e & 2) === 0 && i !== null)
      t: for (; ; ) {
        if (i === null) return;
        var f = i.tag;
        if (f === 3 || f === 4) {
          var y = i.stateNode.containerInfo;
          if (y === u) break;
          if (f === 4)
            for (f = i.return; f !== null; ) {
              var T = f.tag;
              if ((T === 3 || T === 4) && f.stateNode.containerInfo === u)
                return;
              f = f.return;
            }
          for (; y !== null; ) {
            if (f = Mi(y), f === null) return;
            if (T = f.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = s = f;
              continue t;
            }
            y = y.parentNode;
          }
        }
        i = i.return;
      }
    kh(function() {
      var C = s, z = No(n), U = [];
      t: {
        var M = Md.get(t);
        if (M !== void 0) {
          var O = Cu, X = t;
          switch (t) {
            case "keypress":
              if (Mu(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = j1;
              break;
            case "focusin":
              X = "focus", O = Lo;
              break;
            case "focusout":
              X = "blur", O = Lo;
              break;
            case "beforeblur":
            case "afterblur":
              O = Lo;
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
              O = Ih;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = x1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = Q1;
              break;
            case Td:
            case bd:
            case Ed:
              O = z1;
              break;
            case Ad:
              O = K1;
              break;
            case "scroll":
            case "scrollend":
              O = D1;
              break;
            case "wheel":
              O = F1;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = N1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = ed;
              break;
            case "submit":
              O = G1;
              break;
            case "toggle":
            case "beforetoggle":
              O = k1;
          }
          var F = (e & 4) !== 0, rt = !F && (t === "scroll" || t === "scrollend"), D = F ? M !== null ? M + "Capture" : null : M;
          F = [];
          for (var E = C, x; E !== null; ) {
            var V = E;
            if (x = V.stateNode, V = V.tag, V !== 5 && V !== 26 && V !== 27 || x === null || D === null || (V = al(E, D), V != null && F.push(
              Hl(E, V, x)
            )), rt) break;
            E = E.return;
          }
          0 < F.length && (M = new O(
            M,
            X,
            null,
            n,
            z
          ), U.push({ event: M, listeners: F }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (O = t === "mouseover" || t === "pointerover", M = t === "mouseout" || t === "pointerout", O && n !== _o && (X = n.relatedTarget || n.fromElement) && (Mi(X) || X[ta]))
            break t;
          (M || O) && (X = z.window === z ? z : (O = z.ownerDocument) ? O.defaultView || O.parentWindow : window, M ? (O = n.relatedTarget || n.toElement, M = C, O = O ? Mi(O) : null, O !== null && (rt = d(O), F = O.tag, O !== rt || F !== 5 && F !== 27 && F !== 6) && (O = null)) : (M = null, O = C), M !== O && (F = Ih, V = "onMouseLeave", D = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (F = ed, V = "onPointerLeave", D = "onPointerEnter", E = "pointer"), rt = M == null ? X : il(M), x = O == null ? X : il(O), X = new F(
            V,
            E + "leave",
            M,
            n,
            z
          ), X.target = rt, X.relatedTarget = x, V = null, Mi(z) === C && (F = new F(
            D,
            E + "enter",
            O,
            n,
            z
          ), F.target = x, F.relatedTarget = rt, V = F), rt = V, F = M && O ? st(
            M,
            O,
            nT
          ) : null, M !== null && Wy(
            U,
            X,
            M,
            F,
            !1
          ), O !== null && rt !== null && Wy(
            U,
            rt,
            O,
            F,
            !0
          )));
        }
        t: {
          if (M = C ? il(C) : window, O = M.nodeName && M.nodeName.toLowerCase(), O === "select" || O === "input" && M.type === "file")
            var K = rd;
          else if (sd(M))
            if (cd)
              K = uS;
            else {
              K = aS;
              var pt = iS;
            }
          else
            O = M.nodeName, !O || O.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? C && zo(C.elementType) && (K = rd) : K = lS;
          if (K && (K = K(t, C))) {
            od(
              U,
              K,
              n,
              z
            );
            break t;
          }
          pt && pt(t, M, C);
        }
        switch (pt = C ? il(C) : window, t) {
          case "focusin":
            (sd(pt) || pt.contentEditable === "true") && (ra = pt, Zo = C, hl = null);
            break;
          case "focusout":
            hl = Zo = ra = null;
            break;
          case "mousedown":
            Ko = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ko = !1, vd(U, n, z);
            break;
          case "selectionchange":
            if (oS) break;
          case "keydown":
          case "keyup":
            vd(U, n, z);
        }
        var I;
        if (Yo)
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
          oa ? ld(t, n) && (nt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (nt = "onCompositionStart");
        nt && (nd && n.locale !== "ko" && (oa || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && oa && (I = Wh()) : (Qn = z, Bo = "value" in Qn ? Qn.value : Qn.textContent, oa = !0)), pt = Os(C, nt), 0 < pt.length && (nt = new td(
          nt,
          t,
          null,
          n,
          z
        ), U.push({ event: nt, listeners: pt }), I ? nt.data = I : (I = ud(n), I !== null && (nt.data = I)))), (I = $1 ? I1(t, n) : tS(t, n)) && (nt = Os(C, "onBeforeInput"), 0 < nt.length && (pt = new td(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          z
        ), U.push({
          event: pt,
          listeners: nt
        }), pt.data = I)), $S(
          U,
          t,
          C,
          n,
          z
        );
      }
      Py(U, e);
    });
  }
  function Hl(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Os(t, e) {
    for (var n = e + "Capture", i = []; t !== null; ) {
      var u = t, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = al(t, n), u != null && i.unshift(
        Hl(t, u, s)
      ), u = al(t, e), u != null && i.push(
        Hl(t, u, s)
      )), t.tag === 3) return i;
      t = t.return;
    }
    return [];
  }
  function nT(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Wy(t, e, n, i, u) {
    for (var s = e._reactName, f = []; n !== null && n !== i; ) {
      var y = n, T = y.alternate, C = y.stateNode;
      if (y = y.tag, T !== null && T === i) break;
      y !== 5 && y !== 26 && y !== 27 || C === null || (T = C, u ? (C = al(n, s), C != null && f.unshift(
        Hl(n, C, T)
      )) : u || (C = al(n, s), C != null && f.push(
        Hl(n, C, T)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var iT = /\r\n?/g, aT = /\u0000|\uFFFD/g;
  function $y(t) {
    return (typeof t == "string" ? t : "" + t).replace(iT, `
`).replace(aT, "");
  }
  function Iy(t, e) {
    return e = $y(e), $y(t) === e;
  }
  function Ot(t, e, n, i, u, s) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          e === "body" || e === "textarea" && i === "" || la(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          e !== "body" && la(t, "" + i);
        else return;
        break;
      case "className":
        bu(t, "class", i);
        break;
      case "tabIndex":
        bu(t, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bu(t, n, i);
        break;
      case "style":
        Fh(t, i, s);
        return;
      case "data":
        if (e !== "object") {
          bu(t, "data", i);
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
        i = Eu(i), t.setAttribute(n, i);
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
          typeof s == "function" && (n === "formAction" ? (e !== "input" && Ot(t, e, "name", u.name, u, null), Ot(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ot(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ot(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ot(t, e, "encType", u.encType, u, null), Ot(t, e, "method", u.method, u, null), Ot(t, e, "target", u.target, u, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          t.removeAttribute(n);
          break;
        }
        i = Eu(i), t.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (t.onclick = rn);
        return;
      case "onScroll":
        i != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && yt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            (s != null ? s.__html : void 0) !== n && (t.innerHTML = n);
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
        n = Eu(i), t.setAttributeNS(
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
        yt("beforetoggle", t), yt("toggle", t), Tu(t, "popover", i);
        break;
      case "xlinkActuate":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Cn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Cn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        Tu(t, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = A1.get(n) || n, Tu(t, n, i);
        else return;
    }
    bt = !0;
  }
  function Oc(t, e, n, i, u, s) {
    switch (n) {
      case "style":
        Fh(t, i, s);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(o(61));
          if (n = i.__html, n != null) {
            if (u.children != null) throw Error(o(60));
            (s != null ? s.__html : void 0) !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") la(t, i);
        else if (typeof i == "number" || typeof i == "bigint")
          la(t, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        i != null && yt("scrollend", t);
        return;
      case "onClick":
        i != null && (t.onclick = rn);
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
        if (!Lh.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), s = n.slice(2, u ? n.length - 7 : void 0), e = t[be] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(s, e, u), typeof i == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(s, i, u);
              break t;
            }
            bt = !0, n in t ? t[n] = i : i === !0 ? t.setAttribute(n, "") : Tu(t, n, i);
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
        yt("error", t), yt("load", t);
        var i = !1, u = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var f = n[s];
            if (f != null)
              switch (s) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Ot(t, e, s, f, n, null);
              }
          }
        u && Ot(t, e, "srcSet", n.srcSet, n, null), i && Ot(t, e, "src", n.src, n, null);
        return;
      case "input":
        yt("invalid", t);
        var y = s = f = u = null, T = null, C = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var z = n[i];
            if (z != null)
              switch (i) {
                case "name":
                  u = z;
                  break;
                case "type":
                  f = z;
                  break;
                case "checked":
                  T = z;
                  break;
                case "defaultChecked":
                  C = z;
                  break;
                case "value":
                  s = z;
                  break;
                case "defaultValue":
                  y = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ot(t, e, i, z, n, null);
              }
          }
        Qh(
          t,
          s,
          y,
          T,
          C,
          f,
          u,
          !1
        );
        return;
      case "select":
        yt("invalid", t), i = f = s = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (y = n[u], y != null))
            switch (u) {
              case "value":
                s = y;
                break;
              case "defaultValue":
                f = y;
                break;
              case "multiple":
                i = y;
              default:
                Ot(t, e, u, y, n, null);
            }
        e = s, n = f, t.multiple = !!i, e != null ? aa(t, !!i, e, !1) : n != null && aa(t, !!i, n, !0);
        return;
      case "textarea":
        yt("invalid", t), s = u = i = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (y = n[f], y != null))
            switch (f) {
              case "value":
                i = y;
                break;
              case "defaultValue":
                u = y;
                break;
              case "children":
                s = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(o(91));
                break;
              default:
                Ot(t, e, f, y, n, null);
            }
        Kh(t, i, u, s);
        return;
      case "option":
        for (T in n)
          if (n.hasOwnProperty(T) && (i = n[T], i != null))
            switch (T) {
              case "selected":
                t.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ot(t, e, T, i, n, null);
            }
        return;
      case "dialog":
        yt("beforetoggle", t), yt("toggle", t), yt("cancel", t), yt("close", t);
        break;
      case "iframe":
      case "object":
        yt("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < wl.length; i++)
          yt(wl[i], t);
        break;
      case "image":
        yt("error", t), yt("load", t);
        break;
      case "details":
        yt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        yt("error", t), yt("load", t);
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
        for (C in n)
          if (n.hasOwnProperty(C) && (i = n[C], i != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Ot(t, e, C, i, n, null);
            }
        return;
      default:
        if (zo(e)) {
          for (z in n)
            n.hasOwnProperty(z) && (i = n[z], i !== void 0 && Oc(
              t,
              e,
              z,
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
  var lT = {};
  function uT(t, e, n, i) {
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
        var u = null, s = null, f = null, y = null, T = null, C = null, z = null;
        for (O in n) {
          var U = n[O];
          if (n.hasOwnProperty(O) && U != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = U;
              default:
                i.hasOwnProperty(O) || Ot(t, e, O, null, i, U);
            }
        }
        for (var M in i) {
          var O = i[M];
          if (U = n[M], i.hasOwnProperty(M) && (O != null || U != null))
            switch (M) {
              case "type":
                O !== U && (bt = !0), s = O;
                break;
              case "name":
                O !== U && (bt = !0), u = O;
                break;
              case "checked":
                O !== U && (bt = !0), C = O;
                break;
              case "defaultChecked":
                O !== U && (bt = !0), z = O;
                break;
              case "value":
                O !== U && (bt = !0), f = O;
                break;
              case "defaultValue":
                O !== U && (bt = !0), y = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, e));
                break;
              default:
                O !== U && Ot(
                  t,
                  e,
                  M,
                  O,
                  i,
                  U
                );
            }
        }
        Oo(
          t,
          f,
          y,
          T,
          C,
          z,
          s,
          u
        );
        return;
      case "select":
        O = f = y = M = null;
        for (s in n)
          if (T = n[s], n.hasOwnProperty(s) && T != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                O = T;
              default:
                i.hasOwnProperty(s) || Ot(
                  t,
                  e,
                  s,
                  null,
                  i,
                  T
                );
            }
        for (u in i)
          if (s = i[u], T = n[u], i.hasOwnProperty(u) && (s != null || T != null))
            switch (u) {
              case "value":
                s !== T && (bt = !0), M = s;
                break;
              case "defaultValue":
                s !== T && (bt = !0), y = s;
                break;
              case "multiple":
                s !== T && (bt = !0), f = s;
              default:
                s !== T && Ot(
                  t,
                  e,
                  u,
                  s,
                  i,
                  T
                );
            }
        e = y, n = f, i = O, M != null ? aa(t, !!n, M, !1) : !!i != !!n && (e != null ? aa(t, !!n, e, !0) : aa(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        O = M = null;
        for (y in n)
          if (u = n[y], n.hasOwnProperty(y) && u != null && !i.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ot(t, e, y, null, i, u);
            }
        for (f in i)
          if (u = i[f], s = n[f], i.hasOwnProperty(f) && (u != null || s != null))
            switch (f) {
              case "value":
                u !== s && (bt = !0), M = u;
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
                u !== s && Ot(t, e, f, u, i, s);
            }
        Zh(t, M, O);
        return;
      case "option":
        for (var X in n)
          if (M = n[X], n.hasOwnProperty(X) && M != null && !i.hasOwnProperty(X))
            switch (X) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ot(
                  t,
                  e,
                  X,
                  null,
                  i,
                  M
                );
            }
        for (T in i)
          if (M = i[T], O = n[T], i.hasOwnProperty(T) && M !== O && (M != null || O != null))
            switch (T) {
              case "selected":
                M !== O && (bt = !0), t.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Ot(
                  t,
                  e,
                  T,
                  M,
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
        for (var F in n)
          M = n[F], n.hasOwnProperty(F) && M != null && !i.hasOwnProperty(F) && Ot(t, e, F, null, i, M);
        for (C in i)
          if (M = i[C], O = n[C], i.hasOwnProperty(C) && M !== O && (M != null || O != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(o(137, e));
                break;
              default:
                Ot(
                  t,
                  e,
                  C,
                  M,
                  i,
                  O
                );
            }
        return;
      default:
        if (zo(e)) {
          for (var rt in n)
            M = n[rt], n.hasOwnProperty(rt) && M !== void 0 && !i.hasOwnProperty(rt) && Oc(
              t,
              e,
              rt,
              void 0,
              i,
              M
            );
          for (z in i)
            M = i[z], O = n[z], !i.hasOwnProperty(z) || M === O || M === void 0 && O === void 0 || Oc(
              t,
              e,
              z,
              M,
              i,
              O
            );
          return;
        }
    }
    for (var D in n)
      M = n[D], n.hasOwnProperty(D) && M != null && !i.hasOwnProperty(D) && Ot(t, e, D, null, i, M);
    for (U in i)
      M = i[U], O = n[U], !i.hasOwnProperty(U) || M === O || M == null && O == null || Ot(t, e, U, M, i, O);
  }
  function t0(t) {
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
  function sT() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var u = n[i], s = u.transferSize, f = u.initiatorType, y = u.duration;
        if (s && y && t0(f)) {
          for (f = 0, y = u.responseEnd, i += 1; i < n.length; i++) {
            var T = n[i], C = T.startTime;
            if (C > y) break;
            var z = T.transferSize, U = T.initiatorType;
            z && t0(U) && (T = T.responseEnd, f += z * (T < y ? 1 : (y - C) / (T - C)));
          }
          if (--i, e += 8 * (s + f) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Rc = null, zc = null;
  function Ll(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function e0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function n0(t, e) {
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
  function i0(t, e, n, i) {
    return n = Ll(
      n
    ).createElement(t), n[ae] = i, n[be] = e, re(n, t, e), It(n), n;
  }
  function _c(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Nc = null;
  function oT() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Nc ? !1 : (Nc = t, !0) : (Nc = null, !1);
  }
  var Vc = typeof setTimeout == "function" ? setTimeout : void 0, rT = typeof clearTimeout == "function" ? clearTimeout : void 0, a0 = typeof Promise == "function" ? Promise : void 0, l0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Vc, cT = typeof queueMicrotask == "function" ? queueMicrotask : typeof a0 < "u" ? function(t) {
    return a0.resolve(null).then(t).catch(fT);
  } : Vc;
  function fT(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ci(t) {
    return t === "head";
  }
  function u0(t, e) {
    var n = e, i = 0;
    do {
      var u = n.nextSibling;
      if (t.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (i === 0) {
            t.removeChild(u), Ga(e);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          qc(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, qc(n);
          for (var s = n.firstChild; s; ) {
            var f = s.nextSibling, y = s.nodeName;
            s[nl] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = f;
          }
        } else
          n === "body" && qc(t.ownerDocument.body);
      n = u;
    } while (n);
    Ga(e);
  }
  function s0(t, e) {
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
  function o0(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var i = 1;
      else
        for (var u = i = 0; u < e.length; u++) {
          var s = e[u];
          0 < s.width && 0 < s.height && i++;
        }
      i === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function r0(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function hT(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Uc(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return hT(e, n, t);
  }
  function dT(t) {
    return t.documentElement.clientHeight;
  }
  function mT(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function yT(t, e, n, i, u, s, f, y, T) {
    var C = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var z = C.startViewTransition({
        update: function() {
          var M = C.defaultView, O = M.navigation && M.navigation.transition, X = C.fonts.status;
          i();
          var F = [];
          if (X === "loaded" && (dT(C), C.fonts.status === "loading" && F.push(C.fonts.ready)), X = F.length, t !== null)
            for (var rt = t.suspenseyImages, D = 0, E = 0; E < rt.length; E++) {
              var x = rt[E];
              if (!x.complete) {
                var V = x.getBoundingClientRect();
                if (0 < V.bottom && 0 < V.right && V.top < M.innerHeight && V.left < M.innerWidth) {
                  if (D += z0(x), D > _s) {
                    F.length = X;
                    break;
                  }
                  x = new Promise(
                    mT.bind(x)
                  ), F.push(x);
                }
              }
            }
          if (0 < F.length)
            return M = Promise.race([
              Promise.all(F),
              new Promise(function(K) {
                return setTimeout(K, 500);
              })
            ]).then(u, u), (O ? Promise.allSettled([O.finished, M]) : M).then(s, s);
          if (u(), O)
            return O.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      C.__reactViewTransition = z;
      var U = [];
      return z.ready.then(
        function() {
          for (var M = C.documentElement.getAnimations({
            subtree: !0
          }), O = 0; O < M.length; O++) {
            var X = M[O], F = X.effect, rt = F.pseudoElement;
            if (rt != null && rt.startsWith("::view-transition")) {
              U.push(X), X = F.getKeyframes();
              for (var D = rt = void 0, E = !0, x = 0; x < X.length; x++) {
                var V = X[x], K = V.width;
                if (rt === void 0) rt = K;
                else if (rt !== K) {
                  E = !1;
                  break;
                }
                if (K = V.height, D === void 0) D = K;
                else if (D !== K) {
                  E = !1;
                  break;
                }
                delete V.width, delete V.height, V.transform === "none" && delete V.transform;
              }
              E && rt !== void 0 && D !== void 0 && (F.setKeyframes(X), E = getComputedStyle(
                F.target,
                F.pseudoElement
              ), E.width !== rt || E.height !== D) && (E = X[0], E.width = rt, E.height = D, E = X[X.length - 1], E.width = rt, E.height = D, F.setKeyframes(X));
            }
          }
          f();
        },
        function(M) {
          C.__reactViewTransition === z && (C.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && T(M);
          } finally {
            i(), u(), f();
          }
        }
      ), z.finished.finally(function() {
        for (var M = 0; M < U.length; M++)
          U[M].cancel();
        C.__reactViewTransition === z && (C.__reactViewTransition = null), y();
      }), z;
    } catch {
      return i(), u(), f(), null;
    }
  }
  function Zi(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Zi.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Q({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Zi.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), i = [], u = 0; u < n.length; u++) {
      var s = n[u].effect;
      s !== null && s.target === t && s.pseudoElement === e && i.push(n[u]);
    }
    return i;
  }, Zi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function c0(t) {
    return {
      name: t,
      group: new Zi("group", t),
      imagePair: new Zi("image-pair", t),
      old: new Zi("old", t),
      new: new Zi("new", t)
    };
  }
  function Le(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Le.prototype.addEventListener = function(t, e, n) {
    var i = null, u = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (h0(s, t, e, n) === -1) {
        var f = this, y = e;
        n != null && typeof n != "boolean" && n.once === !0 && (y = function(T) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), i !== null && (u = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), i.addEventListener("abort", u, { once: !0 }), u = i.removeEventListener.bind(i, "abort", u)), i = wa(n), s.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: y,
          cleanup: u
        }), g(
          this._fragmentFiber.child,
          !1,
          gT,
          t,
          y,
          i
        );
      }
      this._eventListeners = s;
    }
  };
  function gT(t, e, n, i) {
    return N(t).addEventListener(
      e,
      n,
      i
    ), !1;
  }
  Le.prototype.removeEventListener = function(t, e, n) {
    var i = this._eventListeners;
    if (i !== null && (e = h0(
      i,
      t,
      e,
      n
    ), e !== -1)) {
      var u = i[e];
      n = u.attachedListener;
      var s = u.cleanup;
      u = wa(u.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        pT,
        t,
        n,
        u
      ), i.splice(e, 1), s !== null && s();
    }
  };
  function pT(t, e, n, i) {
    return N(t).removeEventListener(
      e,
      n,
      i
    ), !1;
  }
  function wa(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function f0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function h0(t, e, n, i) {
    if (t.length === 0) return -1;
    i = f0(i);
    for (var u = 0; u < t.length; u++) {
      var s = t[u];
      if (s.type === e && s.listener === n && f0(s.optionsOrUseCapture) === i)
        return u;
    }
    return -1;
  }
  Le.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = N(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var i = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var s = n[u];
          i.addEventListener(
            s.type,
            s.attachedListener,
            wa(s.optionsOrUseCapture)
          );
        }
      if (e.appendChild(i), t = i.dispatchEvent(t), n)
        for (u = 0; u < n.length; u++)
          s = n[u], i.removeEventListener(
            s.type,
            s.attachedListener,
            wa(s.optionsOrUseCapture)
          );
      return e.removeChild(i), t;
    }
    return e.dispatchEvent(t);
  }, Le.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      d0,
      t,
      void 0,
      void 0
    );
  };
  function d0(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), RT(t, e));
  }
  Le.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      Bc,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !d0(e[n], t); n--) ;
  };
  function Bc(t, e) {
    return e.push(t), !1;
  }
  Le.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = N(t), t = Ll(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      vT,
      t,
      void 0,
      void 0
    ));
  };
  function vT(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Le.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      ST,
      t,
      void 0,
      void 0
    );
  };
  function ST(t, e) {
    return t.tag === 6 || (t = N(t), e.observe(t)), !1;
  }
  Le.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        TT,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < nn.length; n++) {
        var i = nn[n];
        i.fragmentInstance === this && i.observer === t ? t.unobserve(i.instance) : nn[e++] = i;
      }
      nn.length = e;
    }
  };
  function TT(t, e) {
    return t.tag === 6 || (t = N(t), e.unobserve(t)), !1;
  }
  var nn = [], wc = !1;
  function bT(t, e, n) {
    nn.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), wc || (wc = !0, zT(function() {
      wc = !1;
      var i = nn;
      nn = [];
      for (var u = 0; u < i.length; u++) {
        var s = i[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  Le.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      ET,
      t,
      void 0,
      void 0
    ), t;
  };
  function ET(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = N(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Le.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : N(e).getRootNode(t);
  }, Le.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      Bc,
      n,
      void 0,
      void 0
    );
    var i = N(e);
    if (n.length === 0) {
      if (n = i, R(this._fragmentFiber)) {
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
      var u = i = n.compareDocumentPosition(t);
      return n === t ? u = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = _(e)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = N(n).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = N(n[0]), u = N(n[n.length - 1]);
    var s = R(this._fragmentFiber) ? e.parentElement : i;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = s.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), y = u.compareDocumentPosition(t), T = f & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = i && s && f & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, e = i && e === t || s && u === t || T || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && e === t || !s && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || AT(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function AT(t, e, n, i, u) {
    var s = Mi(u);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!s) && !(e = s === n) && (e = st(
      n,
      s,
      $
    ), e === null ? e = !1 : (g(
      e,
      !0,
      Y,
      s,
      n
    ), s = w, w = null, e = s !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!s) && !(e = s === i) && (e = st(
      i,
      s,
      $
    ), e === null ? e = !1 : (g(
      e,
      !0,
      q,
      s,
      i
    ), s = w, j = w = null, e = s !== null)), e) : !1;
  }
  function m0(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Le.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      Bc,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var i = _(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || b(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        t = N(i), m0(t, n);
        return;
      }
      if (i = N(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        i.scrollIntoView(t);
      }
    }
    for (i = n ? e.length - 1 : 0; i !== (n ? -1 : e.length); ) {
      var u = e[i];
      u.tag === 6 ? (u = N(u), m0(u, n)) : N(u).scrollIntoView(t), i += n ? -1 : 1;
    }
  };
  function MT(t, e) {
    return t = N(t), y0(t, e), !1;
  }
  function y0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function g0(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var u = n[i];
        t.addEventListener(
          u.type,
          u.attachedListener,
          wa(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(s) {
      for (var f = 0, y = 0; y < nn.length; y++) {
        var T = nn[y];
        (T.fragmentInstance !== e || T.observer !== s || T.instance !== t) && (nn[f++] = T);
      }
      nn.length = f, s.observe(t);
    }), y0(t, e));
  }
  function DT(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var u = n[i];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          wa(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? bT(
        e,
        s,
        t
      ) : s.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Hc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Hc(n), Su(n);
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
  function CT(t, e, n, i) {
    for (; t.nodeType === 1; ) {
      var u = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!i && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (i) {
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
  function xT(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function p0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function Lc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function jc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function OT(t, e) {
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
  var Yc = null;
  function v0(t) {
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
  function S0(t) {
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
  function RT(t, e) {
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
  function zT(t) {
    l0(function() {
      l0(function(e) {
        return t(e);
      });
    });
  }
  function T0(t, e, n) {
    switch (e = Ll(n), t) {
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
  function b0(t, e, n) {
    for (var i in n) {
      var u = n[i];
      n.hasOwnProperty(i) && u != null && Ot(t, e, i, null, lT, u);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === rn && (t.onclick = null), Su(t);
  }
  function qc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Su(t);
  }
  var Je = /* @__PURE__ */ new Map(), E0 = /* @__PURE__ */ new Set();
  function jl(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var jn = lt.d;
  lt.d = {
    f: _T,
    r: NT,
    D: VT,
    C: UT,
    L: BT,
    m: wT,
    X: LT,
    S: HT,
    M: jT
  };
  function _T() {
    var t = jn.f(), e = Es();
    return t || e;
  }
  function NT(t) {
    var e = ea(t);
    e !== null && e.tag === 5 && e.type === "form" ? Mm(e) : jn.r(t);
  }
  var Ha = typeof document > "u" ? null : document;
  function A0(t, e, n) {
    var i = Ha;
    if (i && typeof e == "string" && e) {
      var u = je(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), E0.has(u) || (E0.add(u), t = { rel: t, crossOrigin: n, href: e }, i.querySelector(u) === null && (e = i.createElement("link"), re(e, "link", t), It(e), i.head.appendChild(e)));
    }
  }
  function VT(t) {
    jn.D(t), A0("dns-prefetch", t, null);
  }
  function UT(t, e) {
    jn.C(t, e), A0("preconnect", t, e);
  }
  function BT(t, e, n) {
    jn.L(t, e, n);
    var i = Ha;
    if (i && t && e) {
      var u = 'link[rel="preload"][as="' + je(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + je(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + je(
        n.imageSizes
      ) + '"]')) : u += '[href="' + je(t) + '"]';
      var s = u;
      switch (e) {
        case "style":
          s = La(t);
          break;
        case "script":
          s = ja(t);
      }
      if (!(Je.has(s) || (t = Q(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Je.set(s, t), i.querySelector(u) !== null || e === "style" && i.querySelector(Yl(s)) || e === "script" && i.querySelector(ql(s))))) {
        var f = i.createElement("link");
        re(f, "link", t), e === "style" && (f[vu] = !0, f.onload = f.onerror = function() {
          wh(f);
        }), It(f), i.head.appendChild(f);
      }
    }
  }
  function wT(t, e) {
    jn.m(t, e);
    var n = Ha;
    if (n && t) {
      var i = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + je(i) + '"][href="' + je(t) + '"]', s = u;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = ja(t);
      }
      if (!Je.has(s) && (t = Q({ rel: "modulepreload", href: t }, e), Je.set(s, t), n.querySelector(u) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ql(s)))
              return;
        }
        i = n.createElement("link"), re(i, "link", t), It(i), n.head.appendChild(i);
      }
    }
  }
  function HT(t, e, n) {
    jn.S(t, e, n);
    var i = Ha;
    if (i && t) {
      var u = na(i).hoistableStyles, s = La(t);
      e = e || "default";
      var f = u.get(s);
      if (!f) {
        var y = { loading: 0, preload: null };
        if (f = i.querySelector(
          Yl(s)
        ))
          y.loading = 5;
        else {
          t = Q(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Je.get(s)) && Gc(t, n);
          var T = f = i.createElement("link");
          It(T), re(T, "link", t), T._p = new Promise(function(C, z) {
            T.onload = C, T.onerror = z;
          }), T.addEventListener("load", function() {
            y.loading |= 1;
          }), T.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Rs(f, e, i);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: y
        }, u.set(s, f);
      }
    }
  }
  function LT(t, e) {
    jn.X(t, e);
    var n = Ha;
    if (n && t) {
      var i = na(n).hoistableScripts, u = ja(t), s = i.get(u);
      s || (s = n.querySelector(ql(u)), s || (t = Q({ src: t, async: !0 }, e), (e = Je.get(u)) && Xc(t, e), s = n.createElement("script"), It(s), re(s, "link", t), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(u, s));
    }
  }
  function jT(t, e) {
    jn.M(t, e);
    var n = Ha;
    if (n && t) {
      var i = na(n).hoistableScripts, u = ja(t), s = i.get(u);
      s || (s = n.querySelector(ql(u)), s || (t = Q({ src: t, async: !0, type: "module" }, e), (e = Je.get(u)) && Xc(t, e), s = n.createElement("script"), It(s), re(s, "link", t), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(u, s));
    }
  }
  function M0(t, e, n, i) {
    var u = (u = qn.current) ? jl(u) : null;
    if (!u) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = La(n.href), e = na(
          u
        ).hoistableStyles, i = e.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = La(n.href);
          var s = na(
            u
          ).hoistableStyles, f = s.get(t);
          if (f || (u = u.ownerDocument || u, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(t, f), (s = u.querySelector(
            Yl(t)
          )) ? s._p || (f.instance = s, f.state.loading = 5) : (s = Je.get(t), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Je.set(t, s)), YT(
            u,
            t,
            s,
            f.state
          ))), e && i === null)
            throw Error(o(528, ""));
          return f;
        }
        if (e && i !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = ja(n), e = na(
          u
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
  function La(t) {
    return 'href="' + je(t) + '"';
  }
  function Yl(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function D0(t) {
    return Q({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function YT(t, e, n, i) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[vu] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[vu] = !0, e.onload = e.onerror = wh.bind(null, e), re(e, "link", n), It(e), t.head.appendChild(e);
    i.preload = e, e.addEventListener("load", function() {
      return i.loading |= 1;
    }), e.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function ja(t) {
    return '[src="' + je(t) + '"]';
  }
  function ql(t) {
    return "script[async]" + t;
  }
  function C0(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var i = t.querySelector(
            'style[data-href~="' + je(n.href) + '"]'
          );
          if (i)
            return e.instance = i, It(i), i;
          var u = Q({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (t.ownerDocument || t).createElement(
            "style"
          ), It(i), re(i, "style", u), Rs(i, n.precedence, t), e.instance = i;
        case "stylesheet":
          u = La(n.href);
          var s = t.querySelector(
            Yl(u)
          );
          if (s)
            return e.state.loading |= 4, e.instance = s, It(s), s;
          i = D0(n), (u = Je.get(u)) && Gc(i, u), s = (t.ownerDocument || t).createElement("link"), It(s);
          var f = s;
          return f._p = new Promise(function(y, T) {
            f.onload = y, f.onerror = T;
          }), re(s, "link", i), e.state.loading |= 4, Rs(s, n.precedence, t), e.instance = s;
        case "script":
          return s = ja(n.src), (u = t.querySelector(
            ql(s)
          )) ? (e.instance = u, It(u), u) : (i = n, (u = Je.get(s)) && (i = Q({}, n), Xc(i, u)), t = t.ownerDocument || t, u = t.createElement("script"), It(u), re(u, "link", i), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (i = e.instance, e.state.loading |= 4, Rs(i, n.precedence, t));
    return e.instance;
  }
  function Rs(t, e, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = i.length ? i[i.length - 1] : null, s = u, f = 0; f < i.length; f++) {
      var y = i[f];
      if (y.dataset.precedence === e) s = y;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(t, s.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Gc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Xc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var zs = null;
  function x0(t, e, n) {
    if (zs === null) {
      var i = /* @__PURE__ */ new Map(), u = zs = /* @__PURE__ */ new Map();
      u.set(n, i);
    } else
      u = zs, i = u.get(n), i || (i = /* @__PURE__ */ new Map(), u.set(n, i));
    if (i.has(t)) return i;
    for (i.set(t, null), n = n.getElementsByTagName(t), u = 0; u < n.length; u++) {
      var s = n[u];
      if (!(s[nl] || s[ae] || t === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = s.getAttribute(e) || "";
        f = t + f;
        var y = i.get(f);
        y ? y.push(s) : i.set(f, [s]);
      }
    }
    return i;
  }
  function Qc(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function qT(t, e, n) {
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
  function O0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function R0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function z0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function _0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += z0(e), t.suspenseyImages.push(e)), t = QT.bind(t), e.decode().then(t, t));
  }
  function GT(t, e, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = La(i.href), s = e.querySelector(
          Yl(u)
        );
        if (s) {
          e = s._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Gl.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = s, It(s);
          return;
        }
        s = e.ownerDocument || e, i = D0(i), (u = Je.get(u)) && Gc(i, u), s = s.createElement("link"), It(s);
        var f = s;
        f._p = new Promise(function(y, T) {
          f.onload = y, f.onerror = T;
        }), re(s, "link", i), n.instance = s;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = Gl.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var _s = 0;
  function XT(t, e) {
    return t.stylesheets && t.count === 0 && Vs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend) {
          var s = t.unsuspend;
          t.unsuspend = null, s();
        }
      }, 6e4 + e);
      0 < t.imgBytes && _s === 0 && (_s = 62500 * sT());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend)) {
            var s = t.unsuspend;
            t.unsuspend = null, s();
          }
        },
        (t.imgBytes > _s ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(i), clearTimeout(u);
      };
    } : null;
  }
  function N0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Vs(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Gl() {
    this.count--, N0(this);
  }
  function QT() {
    this.imgCount--, N0(this);
  }
  var Ns = null;
  function Vs(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ns = /* @__PURE__ */ new Map(), e.forEach(ZT, t), Ns = null, Gl.call(t));
  }
  function ZT(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Ns.get(t);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Ns.set(t, n);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var f = u[s];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), i = f);
        }
        i && n.set(null, i);
      }
      u = e.instance, f = u.getAttribute("data-precedence"), s = n.get(f) || i, s === i && n.set(null, u), n.set(f, u), this.count++, i = Gl.bind(this), u.addEventListener("load", i), u.addEventListener("error", i), s ? s.parentNode.insertBefore(u, s.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ya = {
    $$typeof: Rt,
    Provider: null,
    Consumer: null,
    _currentValue: Mn,
    _currentValue2: Mn,
    _threadCount: 0
  };
  function KT(t, e, n, i, u, s, f, y, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Mo(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mo(0), this.hiddenUpdates = Mo(null), this.identifierPrefix = i, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function V0(t, e, n, i, u, s, f, y, T, C, z, U) {
    return t = new KT(
      t,
      e,
      n,
      f,
      T,
      C,
      z,
      U,
      y
    ), e = 1, s === !0 && (e |= 24), s = Ee(3, null, null, e), t.current = s, s.stateNode = t, e = lr(), e.refCount++, t.pooledCache = e, e.refCount++, s.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: e
    }, rr(s), t;
  }
  function U0(t) {
    return t ? (t = ha, t) : ha;
  }
  function B0(t, e, n, i, u, s) {
    u = U0(u), i.context === null ? i.context = u : i.pendingContext = u, i = $n(e), i.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (i.callback = s), n = In(t, i, e), n !== null && (Ce(n, t, e), Sl(n, t, e));
  }
  function w0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Zc(t, e) {
    w0(t, e), (t = t.alternate) && w0(t, e);
  }
  function H0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Oi(t, 67108864);
      e !== null && Ce(e, t, 67108864), Zc(t, 67108864);
    }
  }
  function L0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = He();
      e = Do(e);
      var n = Oi(t, e);
      n !== null && Ce(n, t, e), Zc(t, e);
    }
  }
  var qa = !0;
  function JT(t, e, n, i) {
    var u = W.T;
    W.T = null;
    var s = lt.p;
    try {
      lt.p = 2, Kc(t, e, n, i);
    } finally {
      lt.p = s, W.T = u;
    }
  }
  function FT(t, e, n, i) {
    var u = W.T;
    W.T = null;
    var s = lt.p;
    try {
      lt.p = 8, Kc(t, e, n, i);
    } finally {
      lt.p = s, W.T = u;
    }
  }
  function Kc(t, e, n, i) {
    if (qa) {
      var u = Jc(i);
      if (u === null)
        xc(
          t,
          e,
          i,
          Us,
          n
        ), Y0(t, i);
      else if (kT(
        u,
        t,
        e,
        n,
        i
      ))
        i.stopPropagation();
      else if (Y0(t, i), e & 4 && -1 < PT.indexOf(t)) {
        for (; u !== null; ) {
          var s = ea(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var f = Ai(s.pendingLanes);
                  if (f !== 0) {
                    var y = s;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; f; ) {
                      var T = 1 << 31 - ze(f);
                      y.entanglements[1] |= T, f &= ~T;
                    }
                    Sn(s), (Mt & 6) === 0 && (Ss = Oe() + 500, Bl(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = Oi(s, 2), y !== null && Ce(y, s, 2), Es(), Zc(s, 2);
            }
          if (s = Jc(i), s === null && xc(
            t,
            e,
            i,
            Us,
            n
          ), s === u) break;
          u = s;
        }
        u !== null && i.stopPropagation();
      } else
        xc(
          t,
          e,
          i,
          null,
          n
        );
    }
  }
  function Jc(t) {
    return t = No(t), Fc(t);
  }
  var Us = null;
  function Fc(t) {
    if (Us = null, t = Mi(t), t !== null) {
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
    return Us = t, null;
  }
  function j0(t) {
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
        switch (s1()) {
          case Mh:
            return 2;
          case Dh:
            return 8;
          case du:
          case o1:
            return 32;
          case Ch:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Pc = !1, fi = null, hi = null, di = null, Xl = /* @__PURE__ */ new Map(), Ql = /* @__PURE__ */ new Map(), mi = [], PT = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Y0(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        fi = null;
        break;
      case "dragenter":
      case "dragleave":
        hi = null;
        break;
      case "mouseover":
      case "mouseout":
        di = null;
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
  function Zl(t, e, n, i, u, s) {
    return t === null || t.nativeEvent !== s ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: s,
      targetContainers: [u]
    }, e !== null && (e = ea(e), e !== null && H0(e)), t) : (t.eventSystemFlags |= i, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function kT(t, e, n, i, u) {
    switch (e) {
      case "focusin":
        return fi = Zl(
          fi,
          t,
          e,
          n,
          i,
          u
        ), !0;
      case "dragenter":
        return hi = Zl(
          hi,
          t,
          e,
          n,
          i,
          u
        ), !0;
      case "mouseover":
        return di = Zl(
          di,
          t,
          e,
          n,
          i,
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
            i,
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
            i,
            u
          )
        ), !0;
    }
    return !1;
  }
  function q0(t) {
    var e = Mi(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, Vh(t.priority, function() {
              L0(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, Vh(t.priority, function() {
              L0(n);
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
  function Bs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Jc(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        _o = i, n.target.dispatchEvent(i), _o = null;
      } else
        return e = ea(n), e !== null && H0(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function G0(t, e, n) {
    Bs(t) && n.delete(e);
  }
  function WT() {
    Pc = !1, fi !== null && Bs(fi) && (fi = null), hi !== null && Bs(hi) && (hi = null), di !== null && Bs(di) && (di = null), Xl.forEach(G0), Ql.forEach(G0);
  }
  function ws(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Pc || (Pc = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      WT
    )));
  }
  var Hs = null;
  function X0(t) {
    Hs !== t && (Hs = t, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Hs === t && (Hs = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], i = t[e + 1], u = t[e + 2];
          if (typeof i != "function") {
            if (Fc(i || n) === null)
              continue;
            break;
          }
          var s = ea(n);
          s !== null && (t.splice(e, 3), e -= 3, zr(
            s,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: i
            },
            i,
            u
          ));
        }
      }
    ));
  }
  function Ga(t) {
    function e(T) {
      return ws(T, t);
    }
    fi !== null && ws(fi, t), hi !== null && ws(hi, t), di !== null && ws(di, t), Xl.forEach(e), Ql.forEach(e);
    for (var n = 0; n < mi.length; n++) {
      var i = mi[n];
      i.blockedOn === t && (i.blockedOn = null);
    }
    for (; 0 < mi.length && (n = mi[0], n.blockedOn === null); )
      q0(n), n.blockedOn === null && mi.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var u = n[i], s = n[i + 1], f = u[be] || null;
        if (typeof s == "function")
          f || X0(n);
        else if (f) {
          var y = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, f = s[be] || null)
              y = f.formAction;
            else if (Fc(u) !== null) continue;
          } else y = f.action;
          typeof y == "function" ? n[i + 1] = y : (n.splice(i, 3), i -= 3), X0(n);
        }
      }
  }
  function Q0() {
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
      u !== null && (u(), u = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), u !== null && (u(), u = null);
      };
    }
  }
  function kc(t) {
    this._internalRoot = t;
  }
  Ls.prototype.render = kc.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var n = e.current, i = He();
    B0(n, i, t, e, null, null);
  }, Ls.prototype.unmount = kc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      B0(t.current, 2, null, t, null, null), Es(), e[ta] = null;
    }
  };
  function Ls(t) {
    this._internalRoot = t;
  }
  Ls.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Nh();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < mi.length && e !== 0 && e < mi[n].priority; n++) ;
      mi.splice(n, 0, t), n === 0 && q0(t);
    }
  };
  var Z0 = l.version;
  if (Z0 !== "19.3.1")
    throw Error(
      o(
        527,
        Z0,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = S(e), t = t !== null ? p(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var $T = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var js = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!js.isDisabled && js.supportsFiber)
      try {
        Ia = js.inject(
          $T
        ), Re = js;
      } catch {
      }
  }
  return Jl.createRoot = function(t, e) {
    if (!c(t)) throw Error(o(299));
    var n = !1, i = "", u = Um, s = Bm, f = wm;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (i = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (s = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = V0(
      t,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      u,
      s,
      f,
      Q0
    ), t[ta] = e.current, Cc(t), new kc(e);
  }, Jl.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(o(299));
    var i = !1, u = "", s = Um, f = Bm, y = wm, T = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.formState !== void 0 && (T = n.formState)), e = V0(
      t,
      1,
      !0,
      e,
      n ?? null,
      i,
      u,
      T,
      s,
      f,
      y,
      Q0
    ), e.context = U0(null), n = e.current, i = He(), i = Do(i), u = $n(i), u.callback = null, In(n, u, i), n = i, e.current.lanes = n, el(e, n), Sn(e), t[ta] = e.current, Cc(t), new Ls(e);
  }, Jl.version = "19.3.1", Jl;
}
var eg;
function ob() {
  if (eg) return $c.exports;
  eg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (l) {
        console.error(l);
      }
  }
  return a(), $c.exports = sb(), $c.exports;
}
var rb = ob(), Z = Kf();
const Jf = Z.createContext({});
function Ff(a) {
  const l = Z.useRef(null);
  return l.current === null && (l.current = a()), l.current;
}
const cb = typeof window < "u", Pf = cb ? Z.useLayoutEffect : Z.useEffect, co = /* @__PURE__ */ Z.createContext(null);
function kf(a, l) {
  a.indexOf(l) === -1 && a.push(l);
}
function to(a, l) {
  const r = a.indexOf(l);
  r > -1 && a.splice(r, 1);
}
const An = (a, l, r) => r > l ? l : r < a ? a : r;
function ng(a, l) {
  return l ? `${a}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${l}` : a;
}
let lu = () => {
}, vi = () => {
};
var Tp;
typeof process < "u" && ((Tp = process.env) == null ? void 0 : Tp.NODE_ENV) !== "production" && (lu = (a, l, r) => {
  !a && typeof console < "u" && console.warn(ng(l, r));
}, vi = (a, l, r) => {
  if (!a)
    throw new Error(ng(l, r));
});
const Si = {}, bp = (a) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a), Ep = (a) => typeof a == "object" && a !== null, Ap = (a) => /^0[^.\s]+$/u.test(a);
// @__NO_SIDE_EFFECTS__
function Mp(a) {
  let l;
  return () => (l === void 0 && (l = a()), l);
}
const Pe = /* @__NO_SIDE_EFFECTS__ */ (a) => a, uu = (...a) => a.reduce((l, r) => (o) => r(l(o))), eu = /* @__NO_SIDE_EFFECTS__ */ (a, l, r) => {
  const o = l - a;
  return o ? (r - a) / o : 1;
};
class Wf {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return kf(this.subscriptions, l), () => to(this.subscriptions, l);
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
const xe = /* @__NO_SIDE_EFFECTS__ */ (a) => a * 1e3, Fe = /* @__NO_SIDE_EFFECTS__ */ (a) => a / 1e3, Dp = /* @__NO_SIDE_EFFECTS__ */ (a, l) => l ? a * (1e3 / l) : 0, Cp = (a, l, r) => (((1 - 3 * r + 3 * l) * a + (3 * r - 6 * l)) * a + 3 * l) * a, fb = 1e-7, hb = 12;
function db(a, l, r, o, c) {
  let d, h, m = 0;
  do
    h = l + (r - l) / 2, d = Cp(h, o, c) - a, d > 0 ? r = h : l = h;
  while (Math.abs(d) > fb && ++m < hb);
  return h;
}
// @__NO_SIDE_EFFECTS__
function su(a, l, r, o) {
  if (a === l && r === o)
    return Pe;
  const c = (d) => db(d, 0, 1, a, r);
  return (d) => d === 0 || d === 1 ? d : Cp(c(d), l, o);
}
const xp = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => l <= 0.5 ? a(2 * l) / 2 : (2 - a(2 * (1 - l))) / 2, Op = /* @__NO_SIDE_EFFECTS__ */ (a) => (l) => 1 - a(1 - l), Rp = /* @__PURE__ */ su(0.33, 1.53, 0.69, 0.99), $f = /* @__PURE__ */ Op(Rp), zp = /* @__PURE__ */ xp($f), _p = (a) => a >= 1 ? 1 : (a *= 2) < 1 ? 0.5 * $f(a) : 0.5 * (2 - Math.pow(2, -10 * (a - 1))), If = (a) => 1 - Math.sin(Math.acos(a)), Np = /* @__PURE__ */ Op(If), Vp = /* @__PURE__ */ xp(If), mb = /* @__PURE__ */ su(0.42, 0, 1, 1), yb = /* @__PURE__ */ su(0, 0, 0.58, 1), Up = /* @__PURE__ */ su(0.42, 0, 0.58, 1), gb = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] != "number", Bp = /* @__NO_SIDE_EFFECTS__ */ (a) => Array.isArray(a) && typeof a[0] == "number", ig = {
  linear: Pe,
  easeIn: mb,
  easeInOut: Up,
  easeOut: yb,
  circIn: If,
  circInOut: Vp,
  circOut: Np,
  backIn: $f,
  backInOut: zp,
  backOut: Rp,
  anticipate: _p
}, pb = (a) => typeof a == "string", ag = (a) => {
  if (/* @__PURE__ */ Bp(a)) {
    vi(a.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [l, r, o, c] = a;
    return /* @__PURE__ */ su(l, r, o, c);
  } else if (pb(a))
    return vi(ig[a] !== void 0, `Invalid easing type '${a}'`, "invalid-easing-type"), ig[a];
  return a;
}, Ys = [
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
function vb(a) {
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
      const R = g && o ? l : r;
      return p && d.add(S), R.add(S), S;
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
const Sb = 40;
function wp(a, l) {
  let r = !1, o = !0;
  const c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => r = !0, h = Ys.reduce((Y, q) => (Y[q] = vb(d), Y), {}), { setup: m, read: v, resolveKeyframes: S, preUpdate: p, update: g, preRender: b, render: R, postRender: _ } = h, B = () => {
    const Y = Si.useManualTiming, q = Y ? c.timestamp : performance.now();
    r = !1, Y || (c.delta = o ? 1e3 / 60 : Math.max(Math.min(q - c.timestamp, Sb), 1)), c.timestamp = q, c.isProcessing = !0, m.process(c), v.process(c), S.process(c), p.process(c), g.process(c), b.process(c), R.process(c), _.process(c), c.isProcessing = !1, r && l && (o = !1, a(B));
  }, N = () => {
    r = !0, o = !0, c.isProcessing || a(B);
  };
  return { schedule: Ys.reduce((Y, q) => {
    const $ = h[q];
    return Y[q] = (st, Q = !1, L = !1) => (r || N(), $.schedule(st, Q, L)), Y;
  }, {}), cancel: (Y) => {
    for (let q = 0; q < Ys.length; q++)
      h[Ys[q]].cancel(Y);
  }, state: c, steps: h };
}
const { schedule: Vt, cancel: Ti, state: fe, steps: af } = /* @__PURE__ */ wp(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Pe, !0);
let Ks;
function Tb() {
  Ks = void 0;
}
const Se = {
  now: () => (Ks === void 0 && Se.set(fe.isProcessing || Si.useManualTiming ? fe.timestamp : performance.now()), Ks),
  set: (a) => {
    Ks = a, queueMicrotask(Tb);
  }
}, Hp = (a) => (l) => typeof l == "string" && l.startsWith(a), Lp = /* @__PURE__ */ Hp("--"), bb = /* @__PURE__ */ Hp("var(--"), th = (a) => bb(a) ? Eb.test(a.split("/*")[0].trim()) : !1, Eb = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function lg(a) {
  return typeof a != "string" ? !1 : a.split("/*")[0].includes("var(--");
}
const Pa = {
  test: (a) => typeof a == "number",
  parse: parseFloat,
  transform: (a) => a
}, nu = {
  ...Pa,
  transform: (a) => An(0, 1, a)
}, qs = {
  ...Pa,
  default: 1
}, Wl = (a) => Math.round(a * 1e5) / 1e5, eh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Ab(a) {
  return a == null;
}
const Mb = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, nh = (a, l) => (r) => !!(typeof r == "string" && Mb.test(r) && r.startsWith(a) || l && !Ab(r) && Object.prototype.hasOwnProperty.call(r, l)), jp = (a, l, r) => (o) => {
  if (typeof o != "string")
    return o;
  const [c, d, h, m] = o.match(eh);
  return {
    [a]: parseFloat(c),
    [l]: parseFloat(d),
    [r]: parseFloat(h),
    alpha: m !== void 0 ? parseFloat(m) : 1
  };
}, Db = (a) => An(0, 255, a), lf = {
  ...Pa,
  transform: (a) => Math.round(Db(a))
}, Fi = {
  test: /* @__PURE__ */ nh("rgb", "red"),
  parse: /* @__PURE__ */ jp("red", "green", "blue"),
  transform: ({ red: a, green: l, blue: r, alpha: o = 1 }) => "rgba(" + lf.transform(a) + ", " + lf.transform(l) + ", " + lf.transform(r) + ", " + Wl(nu.transform(o)) + ")"
};
function Cb(a) {
  let l = "", r = "", o = "", c = "";
  return a.length > 5 ? (l = a.substring(1, 3), r = a.substring(3, 5), o = a.substring(5, 7), c = a.substring(7, 9)) : (l = a.substring(1, 2), r = a.substring(2, 3), o = a.substring(3, 4), c = a.substring(4, 5), l += l, r += r, o += o, c += c), {
    red: parseInt(l, 16),
    green: parseInt(r, 16),
    blue: parseInt(o, 16),
    alpha: c ? parseInt(c, 16) / 255 : 1
  };
}
const bf = {
  test: /* @__PURE__ */ nh("#"),
  parse: Cb,
  transform: Fi.transform
}, ou = /* @__NO_SIDE_EFFECTS__ */ (a) => ({
  test: (l) => typeof l == "string" && l.endsWith(a) && l.split(" ").length === 1,
  parse: parseFloat,
  transform: (l) => `${l}${a}`
}), Yn = /* @__PURE__ */ ou("deg"), En = /* @__PURE__ */ ou("%"), P = /* @__PURE__ */ ou("px"), xb = /* @__PURE__ */ ou("vh"), Ob = /* @__PURE__ */ ou("vw"), ug = {
  ...En,
  parse: (a) => En.parse(a) / 100,
  transform: (a) => En.transform(a * 100)
}, Qa = {
  test: /* @__PURE__ */ nh("hsl", "hue"),
  parse: /* @__PURE__ */ jp("hue", "saturation", "lightness"),
  transform: ({ hue: a, saturation: l, lightness: r, alpha: o = 1 }) => "hsla(" + Math.round(a) + ", " + En.transform(Wl(l)) + ", " + En.transform(Wl(r)) + ", " + Wl(nu.transform(o)) + ")"
}, Jt = {
  test: (a) => Fi.test(a) || bf.test(a) || Qa.test(a),
  parse: (a) => Fi.test(a) ? Fi.parse(a) : Qa.test(a) ? Qa.parse(a) : bf.parse(a),
  transform: (a) => typeof a == "string" ? a : a.hasOwnProperty("red") ? Fi.transform(a) : Qa.transform(a),
  getAnimatableNone: (a) => {
    const l = Jt.parse(a);
    return l.alpha = 0, Jt.transform(l);
  }
}, Rb = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function zb(a) {
  var l, r;
  return isNaN(a) && typeof a == "string" && (((l = a.match(eh)) == null ? void 0 : l.length) || 0) + (((r = a.match(Rb)) == null ? void 0 : r.length) || 0) > 0;
}
const Yp = "number", qp = "color", _b = "var", Nb = "var(", sg = "${}", Vb = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Ja(a) {
  const l = a.toString(), r = [], o = {
    color: [],
    number: [],
    var: []
  }, c = [];
  let d = 0;
  const m = l.replace(Vb, (v) => (Jt.test(v) ? (o.color.push(d), c.push(qp), r.push(Jt.parse(v))) : v.startsWith(Nb) ? (o.var.push(d), c.push(_b), r.push(v)) : (o.number.push(d), c.push(Yp), r.push(parseFloat(v))), ++d, sg)).split(sg);
  return { values: r, split: m, indexes: o, types: c };
}
function Ub(a) {
  return Ja(a).values;
}
function Gp({ split: a, types: l }) {
  const r = a.length;
  return (o) => {
    let c = "";
    for (let d = 0; d < r; d++)
      if (c += a[d], o[d] !== void 0) {
        const h = l[d];
        h === Yp ? c += Wl(o[d]) : h === qp ? c += Jt.transform(o[d]) : c += o[d];
      }
    return c;
  };
}
function Bb(a) {
  return Gp(Ja(a));
}
const wb = (a) => typeof a == "number" ? 0 : Jt.test(a) ? Jt.getAnimatableNone(a) : a, Hb = (a, l) => typeof a == "number" ? l != null && l.trim().endsWith("/") ? a : 0 : wb(a);
function Lb(a) {
  const l = Ja(a);
  return Gp(l)(l.values.map((o, c) => Hb(o, l.split[c])));
}
const un = {
  test: zb,
  parse: Ub,
  createTransformer: Bb,
  getAnimatableNone: Lb
};
function uf(a, l, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? a + (l - a) * 6 * r : r < 1 / 2 ? l : r < 2 / 3 ? a + (l - a) * (2 / 3 - r) * 6 : a;
}
function jb({ hue: a, saturation: l, lightness: r, alpha: o }) {
  a /= 360, l /= 100, r /= 100;
  let c = 0, d = 0, h = 0;
  if (!l)
    c = d = h = r;
  else {
    const m = r < 0.5 ? r * (1 + l) : r + l - r * l, v = 2 * r - m;
    c = uf(v, m, a + 1 / 3), d = uf(v, m, a), h = uf(v, m, a - 1 / 3);
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: o
  };
}
function eo(a, l) {
  return (r) => r > 0 ? l : a;
}
const Nt = (a, l, r) => a + (l - a) * r, sf = (a, l, r) => {
  const o = a * a, c = r * (l * l - o) + o;
  return c < 0 ? 0 : Math.sqrt(c);
}, Yb = [bf, Fi, Qa], qb = (a) => Yb.find((l) => l.test(a));
function og(a) {
  const l = qb(a);
  if (lu(!!l, `'${a}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !l)
    return !1;
  let r = l.parse(a);
  return l === Qa && (r = jb(r)), r;
}
const rg = (a, l) => {
  const r = og(a), o = og(l);
  if (!r || !o)
    return eo(a, l);
  const c = { ...r };
  return (d) => (c.red = sf(r.red, o.red, d), c.green = sf(r.green, o.green, d), c.blue = sf(r.blue, o.blue, d), c.alpha = Nt(r.alpha, o.alpha, d), Fi.transform(c));
}, Ef = /* @__PURE__ */ new Set(["none", "hidden"]);
function Gb(a, l) {
  return Ef.has(a) ? (r) => r <= 0 ? a : l : (r) => r >= 1 ? l : a;
}
function Xb(a, l) {
  return (r) => Nt(a, l, r);
}
function ih(a) {
  return typeof a == "number" ? Xb : typeof a == "string" ? th(a) ? eo : Jt.test(a) ? rg : Kb : Array.isArray(a) ? Xp : typeof a == "object" ? Jt.test(a) ? rg : Qb : eo;
}
function Xp(a, l) {
  const r = [...a], o = r.length, c = a.map((d, h) => ih(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < o; h++)
      r[h] = c[h](d);
    return r;
  };
}
function Qb(a, l) {
  const r = { ...a, ...l }, o = {};
  for (const c in r)
    a[c] !== void 0 && l[c] !== void 0 && (o[c] = ih(a[c])(a[c], l[c]));
  return (c) => {
    for (const d in o)
      r[d] = o[d](c);
    return r;
  };
}
function Zb(a, l) {
  const r = [], o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < l.values.length; c++) {
    const d = l.types[c], h = a.indexes[d][o[d]], m = a.values[h] ?? 0;
    r[c] = m, o[d]++;
  }
  return r;
}
const Kb = (a, l) => {
  const r = un.createTransformer(l), o = Ja(a), c = Ja(l);
  return o.indexes.var.length === c.indexes.var.length && o.indexes.color.length === c.indexes.color.length && o.indexes.number.length >= c.indexes.number.length ? Ef.has(a) && !c.values.length || Ef.has(l) && !o.values.length ? Gb(a, l) : uu(Xp(Zb(o, c), c.values), r) : (lu(!0, `Complex values '${a}' and '${l}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), eo(a, l));
};
function Qp(a, l, r) {
  return typeof a == "number" && typeof l == "number" && typeof r == "number" ? Nt(a, l, r) : ih(a)(a, l);
}
const Jb = (a) => {
  const l = ({ timestamp: r }) => a(r);
  return {
    start: (r = !0) => Vt.update(l, r),
    stop: () => Ti(l),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => fe.isProcessing ? fe.timestamp : Se.now()
  };
}, Zp = (a, l, r = 10) => {
  let o = "";
  const c = Math.max(Math.round(l / r), 2);
  for (let d = 0; d < c; d++)
    o += Math.round(a(d / (c - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${o.substring(0, o.length - 2)})`;
}, no = 2e4;
function ah(a) {
  let l = 0;
  const r = 50;
  let o = a.next(l);
  for (; !o.done && l < no; )
    l += r, o = a.next(l);
  return l >= no ? 1 / 0 : l;
}
function Fb(a, l = 100, r) {
  const o = r({ ...a, keyframes: [0, l] }), c = Math.min(ah(o), no);
  return {
    type: "keyframes",
    ease: (d) => o.next(c * d).value / l,
    duration: /* @__PURE__ */ Fe(c)
  };
}
const jt = {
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
function Af(a, l) {
  return a * Math.sqrt(1 - l * l);
}
const Pb = 12;
function kb(a, l, r) {
  let o = r;
  for (let c = 1; c < Pb; c++)
    o = o - a(o) / l(o);
  return o;
}
const of = 1e-3;
function Wb({ duration: a = jt.duration, bounce: l = jt.bounce, velocity: r = jt.velocity, mass: o = jt.mass }) {
  let c, d;
  lu(a <= /* @__PURE__ */ xe(jt.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let h = 1 - l;
  h = An(jt.minDamping, jt.maxDamping, h), a = An(jt.minDuration, jt.maxDuration, /* @__PURE__ */ Fe(a)), h < 1 ? (c = (S) => {
    const p = S * h, g = p * a, b = p - r, R = Af(S, h), _ = Math.exp(-g);
    return of - b / R * _;
  }, d = (S) => {
    const g = S * h * a, b = g * r + r, R = Math.pow(h, 2) * Math.pow(S, 2) * a, _ = Math.exp(-g), B = Af(Math.pow(S, 2), h);
    return (-c(S) + of > 0 ? -1 : 1) * ((b - R) * _) / B;
  }) : (c = (S) => {
    const p = Math.exp(-S * a), g = (S - r) * a + 1;
    return -of + p * g;
  }, d = (S) => {
    const p = Math.exp(-S * a), g = (r - S) * (a * a);
    return p * g;
  });
  const m = 5 / a, v = kb(c, d, m);
  if (a = /* @__PURE__ */ xe(a), isNaN(v))
    return {
      stiffness: jt.stiffness,
      damping: jt.damping,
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
const $b = ["duration", "bounce"], Ib = ["stiffness", "damping", "mass"];
function cg(a, l) {
  return l.some((r) => a[r] !== void 0);
}
function tE(a) {
  let l = {
    velocity: jt.velocity,
    stiffness: jt.stiffness,
    damping: jt.damping,
    mass: jt.mass,
    isResolvedFromDuration: !1,
    ...a
  };
  if (!cg(a, Ib) && cg(a, $b))
    if (l.velocity = 0, a.visualDuration) {
      const r = a.visualDuration, o = 2 * Math.PI / (r * 1.2), c = o * o, d = 2 * An(0.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(c);
      l = {
        ...l,
        mass: jt.mass,
        stiffness: c,
        damping: d
      };
    } else {
      const r = Wb({ ...a, velocity: 0 });
      l = {
        ...l,
        ...r,
        mass: jt.mass
      }, l.isResolvedFromDuration = !0;
    }
  return l;
}
function io(a = jt.visualDuration, l = jt.bounce) {
  const r = typeof a != "object" ? {
    visualDuration: a,
    keyframes: [0, 1],
    bounce: l
  } : a;
  let { restSpeed: o, restDelta: c } = r;
  const d = r.keyframes[0], h = r.keyframes[r.keyframes.length - 1], m = { done: !1, value: d }, { stiffness: v, damping: S, mass: p, duration: g, velocity: b, isResolvedFromDuration: R } = tE({
    ...r,
    velocity: -/* @__PURE__ */ Fe(r.velocity || 0)
  }), _ = b || 0, B = S / (2 * Math.sqrt(v * p)), N = h - d, w = /* @__PURE__ */ Fe(Math.sqrt(v / p)), j = Math.abs(N) < 5;
  o || (o = j ? jt.restSpeed.granular : jt.restSpeed.default), c || (c = j ? jt.restDelta.granular : jt.restDelta.default);
  let Y, q, $, st, Q, L;
  if (B < 1)
    $ = Af(w, B), st = (_ + B * w * N) / $, Y = (k) => {
      const dt = Math.exp(-B * w * k);
      return h - dt * (st * Math.sin($ * k) + N * Math.cos($ * k));
    }, Q = B * w * st + N * $, L = B * w * N - st * $, q = (k) => Math.exp(-B * w * k) * (Q * Math.sin($ * k) + L * Math.cos($ * k));
  else if (B === 1) {
    Y = (dt) => h - Math.exp(-w * dt) * (N + (_ + w * N) * dt);
    const k = _ + w * N;
    q = (dt) => Math.exp(-w * dt) * (w * k * dt - _);
  } else {
    const k = w * Math.sqrt(B * B - 1);
    Y = (Wt) => {
      const Rt = Math.exp(-B * w * Wt), G = Math.min(k * Wt, 300);
      return h - Rt * ((_ + B * w * N) * Math.sinh(G) + k * N * Math.cosh(G)) / k;
    };
    const dt = (_ + B * w * N) / k, Et = B * w * dt - N * k, kt = B * w * N - dt * k;
    q = (Wt) => {
      const Rt = Math.exp(-B * w * Wt), G = Math.min(k * Wt, 300);
      return Rt * (Et * Math.sinh(G) + kt * Math.cosh(G));
    };
  }
  const it = {
    calculatedDuration: R && g || null,
    velocity: (k) => /* @__PURE__ */ xe(q(k)),
    next: (k) => {
      if (!R && B < 1) {
        const Et = Math.exp(-B * w * k), kt = Math.sin($ * k), Wt = Math.cos($ * k), Rt = h - Et * (st * kt + N * Wt), G = /* @__PURE__ */ xe(Et * (Q * kt + L * Wt));
        return m.done = Math.abs(G) <= o && Math.abs(h - Rt) <= c, m.value = m.done ? h : Rt, m;
      }
      const dt = Y(k);
      if (R)
        m.done = k >= g;
      else {
        const Et = /* @__PURE__ */ xe(q(k));
        m.done = Math.abs(Et) <= o && Math.abs(h - dt) <= c;
      }
      return m.value = m.done ? h : dt, m;
    },
    toString: () => {
      const k = Math.min(ah(it), no), dt = Zp((Et) => it.next(k * Et).value, k, 30);
      return k + "ms " + dt;
    },
    toTransition: () => {
    }
  };
  return it;
}
io.applyToOptions = (a) => {
  const l = Fb(a, 100, io);
  return a.ease = l.ease, a.duration = /* @__PURE__ */ xe(l.duration), a.type = "keyframes", a;
};
const eE = 5;
function Kp(a, l, r) {
  const o = Math.max(l - eE, 0);
  return /* @__PURE__ */ Dp(r - a(o), l - o);
}
function Mf({ keyframes: a, velocity: l = 0, power: r = 0.8, timeConstant: o = 325, bounceDamping: c = 10, bounceStiffness: d = 500, modifyTarget: h, min: m, max: v, restDelta: S = 0.5, restSpeed: p }) {
  const g = a[0], b = {
    done: !1,
    value: g
  }, R = (L) => m !== void 0 && L < m || v !== void 0 && L > v, _ = (L) => m === void 0 ? v : v === void 0 || Math.abs(m - L) < Math.abs(v - L) ? m : v;
  let B = r * l;
  const N = g + B, w = h === void 0 ? N : h(N);
  w !== N && (B = w - g);
  const j = (L) => -B * Math.exp(-L / o), Y = (L) => w + j(L), q = (L) => {
    const it = j(L), k = Y(L);
    b.done = Math.abs(it) <= S, b.value = b.done ? w : k;
  };
  let $, st;
  const Q = (L) => {
    R(b.value) && ($ = L, st = io({
      keyframes: [b.value, _(b.value)],
      velocity: Kp(Y, L, b.value),
      // TODO: This should be passing * 1000
      damping: c,
      stiffness: d,
      restDelta: S,
      restSpeed: p
    }));
  };
  return Q(0), {
    calculatedDuration: null,
    next: (L) => {
      let it = !1;
      return !st && $ === void 0 && (it = !0, q(L), Q(L)), $ !== void 0 && L >= $ ? st.next(L - $) : (!it && q(L), b);
    }
  };
}
function nE(a, l, r) {
  const o = [], c = r || Si.mix || Qp, d = a.length - 1;
  for (let h = 0; h < d; h++) {
    let m = c(a[h], a[h + 1]);
    if (l) {
      const v = Array.isArray(l) ? l[h] || Pe : l;
      m = uu(v, m);
    }
    o.push(m);
  }
  return o;
}
function iE(a, l, { clamp: r = !0, ease: o, mixer: c } = {}) {
  const d = a.length;
  if (vi(d === l.length, "Both input and output ranges must be the same length", "range-length"), d === 1)
    return () => l[0];
  if (d === 2 && l[0] === l[1])
    return () => l[1];
  const h = a[0] === a[1];
  a[0] > a[d - 1] && (a = [...a].reverse(), l = [...l].reverse());
  const m = nE(l, o, c), v = m.length, S = (p) => {
    if (h && p < a[0])
      return l[0];
    let g = 0;
    if (v > 1)
      for (; g < a.length - 2 && !(p < a[g + 1]); g++)
        ;
    const b = /* @__PURE__ */ eu(a[g], a[g + 1], p);
    return m[g](b);
  };
  return r ? (p) => S(An(a[0], a[d - 1], p)) : S;
}
function aE(a, l) {
  const r = a[a.length - 1];
  for (let o = 1; o <= l; o++) {
    const c = /* @__PURE__ */ eu(0, l, o);
    a.push(Nt(r, 1, c));
  }
}
function lE(a) {
  const l = [0];
  return aE(l, a.length - 1), l;
}
function uE(a, l) {
  return a.map((r) => r * l);
}
function sE(a, l) {
  return a.map(() => l || Up).splice(0, a.length - 1);
}
function $l({ duration: a = 300, keyframes: l, times: r, ease: o = "easeInOut" }) {
  const c = /* @__PURE__ */ gb(o) ? o.map(ag) : ag(o), d = {
    done: !1,
    value: l[0]
  }, h = uE(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    r && r.length === l.length ? r : lE(l),
    a
  ), m = iE(h, l, {
    ease: Array.isArray(c) ? c : sE(l, c)
  });
  return {
    calculatedDuration: a,
    next: (v) => (d.value = m(v), d.done = v >= a, d)
  };
}
const oE = (a) => a !== null;
function fo(a, { repeat: l, repeatType: r = "loop" }, o, c = 1) {
  const d = a.filter(oE), m = c < 0 || l && r !== "loop" && l % 2 === 1 ? 0 : d.length - 1;
  return !m || o === void 0 ? d[m] : o;
}
const rE = {
  decay: Mf,
  inertia: Mf,
  tween: $l,
  keyframes: $l,
  spring: io
};
function Jp(a) {
  typeof a.type == "string" && (a.type = rE[a.type]);
}
class lh {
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
const cE = (a) => a / 100;
class ao extends lh {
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
    Jp(l);
    const { type: r = $l, repeat: o = 0, repeatDelay: c = 0, repeatType: d, velocity: h = 0 } = l;
    let { keyframes: m } = l;
    const v = r || $l;
    v !== $l && typeof m[0] != "number" && (this.mixKeyframes = uu(cE, Qp(m[0], m[1])), m = [0, 100]);
    const S = v({ ...l, keyframes: m });
    d === "mirror" && (this.mirroredGenerator = v({
      ...l,
      keyframes: [...m].reverse(),
      velocity: -h
    })), S.calculatedDuration === null && (S.calculatedDuration = ah(S));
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
    const { delay: S = 0, keyframes: p, repeat: g, repeatType: b, repeatDelay: R, type: _, onUpdate: B, finalKeyframe: N } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, l) : this.speed < 0 && (this.startTime = Math.min(l - c / this.speed, this.startTime)), r ? this.currentTime = l : this.updateTime(l);
    const w = this.currentTime - S * (this.playbackSpeed >= 0 ? 1 : -1), j = this.playbackSpeed >= 0 ? w < 0 : w > c;
    this.currentTime = Math.max(w, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let Y = this.currentTime, q = o;
    if (g) {
      const L = Math.min(this.currentTime, c) / m;
      let it = Math.floor(L), k = L % 1;
      !k && L >= 1 && (k = 1), k === 1 && it--, it = Math.min(it, g + 1), !!(it % 2) && (b === "reverse" ? (k = 1 - k, R && (k -= R / m)) : b === "mirror" && (q = h)), Y = An(0, 1, k) * m;
    }
    let $;
    j ? (this.delayState.value = p[0], $ = this.delayState) : $ = q.next(Y), d && !j && ($.value = d($.value));
    let { done: st } = $;
    !j && v !== null && (st = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const Q = this.holdTime === null && (this.state === "finished" || this.state === "running" && st);
    return Q && _ !== Mf && ($.value = fo(p, this.options, N, this.speed)), B && B($.value), Q && this.finish(), $;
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
    return /* @__PURE__ */ Fe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Fe(l);
  }
  get time() {
    return /* @__PURE__ */ Fe(this.currentTime);
  }
  set time(l) {
    l = /* @__PURE__ */ xe(l), this.currentTime = l, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = l : this.driver && (this.startTime = this.driver.now() - l / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = l, this.tick(l));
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
    return Kp((o) => this.generator.next(o).value, l, r);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(l) {
    const r = this.playbackSpeed !== l;
    r && this.driver && this.updateTime(Se.now()), this.playbackSpeed = l, r && this.driver && (this.time = /* @__PURE__ */ Fe(this.currentTime));
  }
  play() {
    var c, d;
    if (this.isStopped)
      return;
    const { driver: l = Jb, startTime: r } = this.options;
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
function fE(a) {
  for (let l = 1; l < a.length; l++)
    a[l] ?? (a[l] = a[l - 1]);
}
const Pi = (a) => a * 180 / Math.PI, Df = (a) => {
  const l = Pi(Math.atan2(a[1], a[0]));
  return Cf(l);
}, hE = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (a) => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
  rotate: Df,
  rotateZ: Df,
  skewX: (a) => Pi(Math.atan(a[1])),
  skewY: (a) => Pi(Math.atan(a[2])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[2])) / 2
}, Cf = (a) => (a = a % 360, a < 0 && (a += 360), a), fg = Df, hg = (a) => Math.sqrt(a[0] * a[0] + a[1] * a[1]), dg = (a) => Math.sqrt(a[4] * a[4] + a[5] * a[5]), dE = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: hg,
  scaleY: dg,
  scale: (a) => (hg(a) + dg(a)) / 2,
  rotateX: (a) => Cf(Pi(Math.atan2(a[6], a[5]))),
  rotateY: (a) => Cf(Pi(Math.atan2(-a[2], a[0]))),
  rotateZ: fg,
  rotate: fg,
  skewX: (a) => Pi(Math.atan(a[4])),
  skewY: (a) => Pi(Math.atan(a[1])),
  skew: (a) => (Math.abs(a[1]) + Math.abs(a[4])) / 2
};
function xf(a) {
  return a.includes("scale") ? 1 : 0;
}
function Of(a, l) {
  if (!a || a === "none")
    return xf(l);
  const r = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (r)
    o = dE, c = r;
  else {
    const m = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    o = hE, c = m;
  }
  if (!c)
    return xf(l);
  const d = o[l], h = c[1].split(",").map(yE);
  return typeof d == "function" ? d(h) : h[d];
}
const mE = (a, l) => {
  const { transform: r = "none" } = getComputedStyle(a);
  return Of(r, l);
};
function yE(a) {
  return parseFloat(a.trim());
}
const ka = [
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
], Wa = /* @__PURE__ */ new Set([...ka, "pathRotation"]), mg = (a) => a === Pa || a === P, gE = /* @__PURE__ */ new Set(["x", "y", "z"]), pE = ka.filter((a) => !gE.has(a));
function vE(a) {
  const l = [];
  return pE.forEach((r) => {
    const o = a.getValue(r);
    o !== void 0 && (l.push([r, o.get()]), o.set(r.startsWith("scale") ? 1 : 0));
  }), l;
}
const pi = {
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
  x: (a, { transform: l }) => Of(l, "x"),
  y: (a, { transform: l }) => Of(l, "y")
};
pi.translateX = pi.x;
pi.translateY = pi.y;
const ki = /* @__PURE__ */ new Set();
let Rf = !1, zf = !1, _f = !1;
function Fp() {
  if (zf) {
    const a = Array.from(ki).filter((o) => o.needsMeasurement), l = new Set(a.map((o) => o.element)), r = /* @__PURE__ */ new Map();
    l.forEach((o) => {
      const c = vE(o);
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
  zf = !1, Rf = !1, ki.forEach((a) => a.complete(_f)), ki.clear();
}
function Pp() {
  ki.forEach((a) => {
    a.readKeyframes(), a.needsMeasurement && (zf = !0);
  });
}
function SE() {
  _f = !0, Pp(), Fp(), _f = !1;
}
class uh {
  constructor(l, r, o, c, d, h = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...l], this.onComplete = r, this.name = o, this.motionValue = c, this.element = d, this.isAsync = h;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ki.add(this), Rf || (Rf = !0, Vt.read(Pp), Vt.resolveKeyframes(Fp))) : (this.readKeyframes(), this.complete());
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
    fE(l);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l), ki.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (ki.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const TE = (a) => a.startsWith("--");
function kp(a, l, r) {
  TE(l) ? a.style.setProperty(l, r) : a.style[l] = r;
}
const bE = {};
function Wp(a, l) {
  const r = /* @__PURE__ */ Mp(a);
  return () => bE[l] ?? r();
}
const EE = /* @__PURE__ */ Wp(() => window.ScrollTimeline !== void 0, "scrollTimeline"), $p = /* @__PURE__ */ Wp(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), kl = ([a, l, r, o]) => `cubic-bezier(${a}, ${l}, ${r}, ${o})`, yg = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ kl([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ kl([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ kl([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ kl([0.33, 1.53, 0.69, 0.99])
};
function Ip(a, l) {
  if (a)
    return typeof a == "function" ? $p() ? Zp(a, l) : "ease-out" : /* @__PURE__ */ Bp(a) ? kl(a) : Array.isArray(a) ? a.map((r) => Ip(r, l) || yg.easeOut) : yg[a];
}
function AE(a, l, r, { delay: o = 0, duration: c = 300, repeat: d = 0, repeatType: h = "loop", ease: m = "easeOut", times: v } = {}, S = void 0) {
  const p = {
    [l]: r
  };
  v && (p.offset = v);
  const g = Ip(m, c);
  Array.isArray(g) && (p.easing = g);
  const b = {
    delay: o,
    duration: c,
    easing: Array.isArray(g) ? "linear" : g,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal"
  };
  return S && (b.pseudoElement = S), a.animate(p, b);
}
function tv(a) {
  return typeof a == "function" && "applyToOptions" in a;
}
function ME({ type: a, ...l }) {
  return tv(a) && $p() ? a.applyToOptions(l) : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class ev extends lh {
  constructor(l) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !l)
      return;
    const { element: r, name: o, keyframes: c, pseudoElement: d, allowFlatten: h = !1, finalKeyframe: m, onComplete: v } = l;
    this.isPseudoElement = !!d, this.allowFlatten = h, this.options = l, vi(typeof l.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const S = ME(l);
    this.animation = AE(r, o, c, S, d), S.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const p = fo(c, this.options, m, this.speed);
        this.updateMotionValue && this.updateMotionValue(p), kp(r, o, p), this.animation.cancel();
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
    return /* @__PURE__ */ Fe(Number(l));
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Fe(l);
  }
  get time() {
    return /* @__PURE__ */ Fe(Number(this.animation.currentTime) || 0);
  }
  set time(l) {
    const r = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ xe(l), r && this.animation.pause();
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
    return this.allowFlatten && ((d = this.animation.effect) == null || d.updateTiming({ easing: "linear" })), this.animation.onfinish = null, l && EE() ? (this.animation.timeline = l, r && (this.animation.rangeStart = r), o && (this.animation.rangeEnd = o), Pe) : c(this);
  }
}
const nv = {
  anticipate: _p,
  backInOut: zp,
  circInOut: Vp
};
function DE(a) {
  return a in nv;
}
function CE(a) {
  typeof a.ease == "string" && DE(a.ease) && (a.ease = nv[a.ease]);
}
const rf = 10;
class xE extends ev {
  constructor(l) {
    CE(l), Jp(l), super(l), l.startTime !== void 0 && l.autoplay !== !1 && (this.startTime = l.startTime), this.options = l;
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
    const m = new ao({
      ...h,
      autoplay: !1
    }), v = Math.max(rf, Se.now() - this.startTime), S = An(0, rf, v - rf), p = m.sample(v).value, { name: g } = this.options;
    d && g && kp(d, g, p), r.setWithVelocity(m.sample(Math.max(0, v - S)).value, p, S), m.stop();
  }
}
const gg = (a, l) => l === "zIndex" ? !1 : !!(typeof a == "number" || Array.isArray(a) || typeof a == "string" && // It's animatable if we have a string
(un.test(a) || a === "0") && // And it contains numbers and/or colors
!a.startsWith("url("));
function OE(a) {
  const l = a[0];
  if (a.length === 1)
    return !0;
  for (let r = 0; r < a.length; r++)
    if (a[r] !== l)
      return !0;
}
function RE(a, l, r, o) {
  const c = a[0];
  if (c === null)
    return !1;
  if (l === "display" || l === "visibility")
    return !0;
  const d = a[a.length - 1], h = gg(c, l), m = gg(d, l);
  return lu(h === m, `You are trying to animate ${l} from "${c}" to "${d}". "${h ? d : c}" is not an animatable value.`, "value-not-animatable"), !h || !m ? !1 : OE(a) || (r === "spring" || tv(r)) && o;
}
function Nf(a) {
  a.duration = 0, a.type = "keyframes";
}
const iv = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), zE = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function _E(a) {
  for (let l = 0; l < a.length; l++)
    if (typeof a[l] == "string" && zE.test(a[l]))
      return !0;
  return !1;
}
const NE = /* @__PURE__ */ new Set([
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
]), VE = /* @__PURE__ */ Mp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function UE(a) {
  var g;
  const { motionValue: l, name: r, repeatDelay: o, repeatType: c, damping: d, type: h, keyframes: m } = a, v = (g = l == null ? void 0 : l.owner) == null ? void 0 : g.current;
  if (!(v instanceof HTMLElement) && !(v instanceof SVGElement))
    return !1;
  const { onUpdate: S, transformTemplate: p } = l.owner.getProps();
  return VE() && r && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (iv.has(r) || NE.has(r) && _E(m)) && (r !== "transform" || !p) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !S && !o && c !== "mirror" && d !== 0 && h !== "inertia";
}
const BE = 40;
class wE extends lh {
  constructor({ autoplay: l = !0, delay: r = 0, type: o = "keyframes", repeat: c = 0, repeatDelay: d = 0, repeatType: h = "loop", keyframes: m, name: v, motionValue: S, element: p, ...g }) {
    var _;
    super(), this.stop = () => {
      var B, N;
      this._animation && (this._animation.stop(), (B = this.stopTimeline) == null || B.call(this)), (N = this.keyframeResolver) == null || N.cancel();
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
    }, R = (p == null ? void 0 : p.KeyframeResolver) || uh;
    this.keyframeResolver = new R(m, (B, N, w) => this.onKeyframesResolved(B, N, b, !w), v, S, p), (_ = this.keyframeResolver) == null || _.scheduleResolve();
  }
  onKeyframesResolved(l, r, o, c) {
    var w, j;
    this.keyframeResolver = void 0;
    const { name: d, type: h, velocity: m, delay: v, isHandoff: S, onUpdate: p } = o;
    this.resolvedAt = Se.now();
    let g = !0;
    RE(l, d, h, m) || (g = !1, (Si.instantAnimations || !v) && (p == null || p(fo(l, o, r))), l[0] = l[l.length - 1], Nf(o), o.repeat = 0);
    const R = {
      startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > BE ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: r,
      ...o,
      keyframes: l
    }, _ = g && !S && UE(R), B = (j = (w = R.motionValue) == null ? void 0 : w.owner) == null ? void 0 : j.current;
    let N;
    if (_)
      try {
        N = new xE({
          ...R,
          element: B
        });
      } catch {
        N = new ao(R);
      }
    else
      N = new ao(R);
    N.finished.then(() => {
      this.notifyFinished();
    }).catch(Pe), this.pendingTimeline && (this.stopTimeline = N.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = N;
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
    return this._animation || ((l = this.keyframeResolver) == null || l.resume(), SE()), this._animation;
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
function av(a, l, r, o = 0, c = 1) {
  const d = Array.from(a).sort((S, p) => S.sortNodePosition(p)).indexOf(l), h = a.size, m = (h - 1) * o;
  return typeof r == "function" ? r(d, h) : c === 1 ? d * o : m - d * o;
}
const pg = 30, HE = (a) => !isNaN(parseFloat(a));
class LE {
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
    this.current = l, this.updatedAt = Se.now(), this.canTrackVelocity === null && l !== void 0 && (this.canTrackVelocity = HE(this.current));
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
    this.events[l] || (this.events[l] = new Wf());
    const o = this.events[l].add(r);
    return l === "change" ? () => {
      o(), Vt.read(() => {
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
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || l - this.updatedAt > pg)
      return 0;
    const r = Math.min(this.updatedAt - this.prevUpdatedAt, pg);
    return /* @__PURE__ */ Dp(parseFloat(this.current) - parseFloat(this.prevFrameValue), r);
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
function Fa(a, l) {
  return new LE(a, l);
}
function lv(a, l) {
  if (a != null && a.inherit && l) {
    const { inherit: r, ...o } = a;
    return { ...l, ...o };
  }
  return a;
}
function sh(a, l) {
  const r = (a == null ? void 0 : a[l]) ?? (a == null ? void 0 : a.default) ?? a;
  return r !== a ? lv(r, a) : r;
}
const jE = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, YE = (a) => ({
  type: "spring",
  stiffness: 550,
  damping: a === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), qE = {
  type: "keyframes",
  duration: 0.8
}, GE = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, XE = (a, { keyframes: l }) => l.length > 2 ? qE : Wa.has(a) ? a.startsWith("scale") ? YE(l[1]) : jE : GE, QE = /* @__PURE__ */ new Set([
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
function ZE(a) {
  for (const l in a)
    if (!QE.has(l))
      return !0;
  return !1;
}
const oh = (a, l, r, o = {}, c, d) => (h) => {
  const m = sh(o, a) || {}, v = m.delay || o.delay || 0;
  let { elapsed: S = 0 } = o;
  S = S - /* @__PURE__ */ xe(v);
  const p = {
    keyframes: Array.isArray(r) ? r : [null, r],
    ease: "easeOut",
    velocity: l.getVelocity(),
    ...m,
    delay: -S,
    onUpdate: (b) => {
      l.set(b), m.onUpdate && m.onUpdate(b);
    },
    onComplete: () => {
      h(), m.onComplete && m.onComplete();
    },
    name: a,
    motionValue: l,
    element: d ? void 0 : c
  };
  ZE(m) || Object.assign(p, XE(a, p)), p.duration && (p.duration = /* @__PURE__ */ xe(p.duration)), p.repeatDelay && (p.repeatDelay = /* @__PURE__ */ xe(p.repeatDelay)), p.from !== void 0 && (p.keyframes[0] = p.from);
  let g = !1;
  if ((p.type === !1 || p.duration === 0 && !p.repeatDelay) && (Nf(p), p.delay === 0 && (g = !0)), (Si.instantAnimations || Si.skipAnimations || c != null && c.shouldSkipAnimations || m.skipAnimations) && (g = !0, Nf(p), p.delay = 0), p.allowFlatten = !m.type && !m.ease, g && !d && l.get() !== void 0) {
    const b = fo(p.keyframes, m);
    if (b !== void 0) {
      Vt.update(() => {
        p.onUpdate(b), p.onComplete();
      });
      return;
    }
  }
  return m.isSync ? new ao(p) : new wE(p);
}, KE = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function JE(a) {
  const l = KE.exec(a);
  if (!l)
    return [,];
  const [, r, o, c] = l;
  return [`--${r ?? o}`, c];
}
const FE = 4;
function uv(a, l, r = 1) {
  vi(r <= FE, `Max CSS variable fallback depth detected in property "${a}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [o, c] = JE(a);
  if (!o)
    return;
  const d = window.getComputedStyle(l).getPropertyValue(o);
  if (d) {
    const h = d.trim();
    return bp(h) ? parseFloat(h) : h;
  }
  return th(c) ? uv(c, l, r + 1) : c;
}
function vg(a) {
  const l = [{}, {}];
  return a == null || a.values.forEach((r, o) => {
    l[0][o] = r.get(), l[1][o] = r.getVelocity();
  }), l;
}
function rh(a, l, r, o) {
  if (typeof l == "function") {
    const [c, d] = vg(o);
    l = l(r !== void 0 ? r : a.custom, c, d);
  }
  if (typeof l == "string" && (l = a.variants && a.variants[l]), typeof l == "function") {
    const [c, d] = vg(o);
    l = l(r !== void 0 ? r : a.custom, c, d);
  }
  return l;
}
function Wi(a, l, r) {
  const o = a.getProps();
  return rh(o, l, r !== void 0 ? r : o.custom, a);
}
const sv = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ka
]), Vf = (a) => Array.isArray(a);
function PE(a, l, r) {
  a.hasValue(l) ? a.getValue(l).set(r) : a.addValue(l, Fa(r));
}
function kE(a) {
  return Vf(a) ? a[a.length - 1] || 0 : a;
}
function WE(a, l) {
  const r = Wi(a, l);
  let { transitionEnd: o = {}, transition: c = {}, ...d } = r || {};
  d = { ...d, ...o };
  for (const h in d) {
    const m = kE(d[h]);
    PE(a, h, m);
  }
}
const de = (a) => !!(a && a.getVelocity);
function $E(a) {
  return !!(de(a) && a.add);
}
function Uf(a, l) {
  const r = a.getValue("willChange");
  if ($E(r))
    return r.add(l);
  if (!r && Si.WillChange) {
    const o = new Si.WillChange("auto");
    a.addValue("willChange", o), o.add(l);
  }
}
function ch(a) {
  return a.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const IE = "framerAppearId", ov = "data-" + ch(IE);
function rv(a) {
  return a.props[ov];
}
function tA({ protectedKeys: a, needsAnimating: l }, r) {
  const o = a.hasOwnProperty(r) && l[r] !== !0;
  return l[r] = !1, o;
}
function cv(a, l, { delay: r = 0, transitionOverride: o, type: c } = {}) {
  let { transition: d, transitionEnd: h, ...m } = l;
  const v = a.getDefaultTransition();
  d = d ? lv(d, v) : v;
  const S = d == null ? void 0 : d.reduceMotion, p = d == null ? void 0 : d.skipAnimations;
  o && (d = o);
  const g = [], b = c && a.animationState && a.animationState.getState()[c], R = d == null ? void 0 : d.path;
  R && R.animateVisualElement(a, m, d, r, g);
  for (const _ in m) {
    const B = a.getValue(_, a.latestValues[_] ?? null), N = m[_];
    if (N === void 0 || b && tA(b, _))
      continue;
    const w = {
      delay: r,
      ...sh(d || {}, _)
    };
    p && (w.skipAnimations = !0);
    const j = B.get();
    if (j !== void 0 && !B.isAnimating() && !Array.isArray(N) && N === j && !w.velocity) {
      Vt.update(() => B.set(N));
      continue;
    }
    let Y = !1;
    if (window.MotionHandoffAnimation) {
      const st = rv(a);
      if (st) {
        const Q = window.MotionHandoffAnimation(st, _, Vt);
        Q !== null && (w.startTime = Q, Y = !0);
      }
    }
    Uf(a, _);
    const q = S ?? a.shouldReduceMotion;
    B.start(oh(_, B, N, q && sv.has(_) ? { type: !1 } : w, a, Y));
    const $ = B.animation;
    $ && g.push($);
  }
  if (h) {
    const _ = () => Vt.update(() => {
      h && WE(a, h);
    });
    g.length ? Promise.all(g).then(_) : _();
  }
  return g;
}
function Bf(a, l, r = {}) {
  var v;
  const o = Wi(a, l, r.type === "exit" ? (v = a.presenceContext) == null ? void 0 : v.custom : void 0);
  let { transition: c = a.getDefaultTransition() || {} } = o || {};
  r.transitionOverride && (c = r.transitionOverride);
  const d = o ? () => Promise.all(cv(a, o, r)) : () => Promise.resolve(), h = a.variantChildren && a.variantChildren.size ? (S = 0) => {
    const { delayChildren: p = 0, staggerChildren: g, staggerDirection: b } = c;
    return eA(a, l, S, p, g, b, r);
  } : () => Promise.resolve(), { when: m } = c;
  if (m) {
    const [S, p] = m === "beforeChildren" ? [d, h] : [h, d];
    return S().then(() => p());
  } else
    return Promise.all([d(), h(r.delay)]);
}
function eA(a, l, r = 0, o = 0, c = 0, d = 1, h) {
  const m = [];
  for (const v of a.variantChildren)
    v.notify("AnimationStart", l), m.push(Bf(v, l, {
      ...h,
      delay: r + (typeof o == "function" ? 0 : o) + av(a.variantChildren, v, o, c, d)
    }).then(() => v.notify("AnimationComplete", l)));
  return Promise.all(m);
}
function nA(a, l, r = {}) {
  a.notify("AnimationStart", l);
  let o;
  if (Array.isArray(l)) {
    const c = l.map((d) => Bf(a, d, r));
    o = Promise.all(c);
  } else if (typeof l == "string")
    o = Bf(a, l, r);
  else {
    const c = typeof l == "function" ? Wi(a, l, r.custom) : l;
    o = Promise.all(cv(a, c, r));
  }
  return o.then(() => {
    a.notify("AnimationComplete", l);
  });
}
const iA = {
  test: (a) => a === "auto",
  parse: (a) => a
}, fv = (a) => (l) => l.test(a), hv = [Pa, P, En, Yn, Ob, xb, iA], Sg = (a) => hv.find(fv(a));
function aA(a) {
  return typeof a == "number" ? a === 0 : a !== null ? a === "none" || a === "0" || Ap(a) : !0;
}
const lA = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function uA(a) {
  const [l, r] = a.slice(0, -1).split("(");
  if (l === "drop-shadow")
    return a;
  const [o] = r.match(eh) || [];
  if (!o)
    return a;
  const c = r.replace(o, "");
  let d = lA.has(l) ? 1 : 0;
  return o !== r && (d *= 100), l + "(" + d + c + ")";
}
const sA = /\b([a-z-]*)\(.*?\)/gu, wf = {
  ...un,
  getAnimatableNone: (a) => {
    const l = a.match(sA);
    return l ? l.map(uA).join(" ") : a;
  }
}, Hf = {
  ...un,
  getAnimatableNone: (a) => {
    const l = un.parse(a);
    return un.createTransformer(a)(l.map((o) => typeof o == "number" ? 0 : typeof o == "object" ? { ...o, alpha: 1 } : o));
  }
}, Tg = {
  ...Pa,
  transform: Math.round
}, oA = {
  rotate: Yn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Yn,
  rotateX: Yn,
  rotateY: Yn,
  rotateZ: Yn,
  scale: qs,
  scaleX: qs,
  scaleY: qs,
  scaleZ: qs,
  skew: Yn,
  skewX: Yn,
  skewY: Yn,
  distance: P,
  translateX: P,
  translateY: P,
  translateZ: P,
  x: P,
  y: P,
  z: P,
  perspective: P,
  transformPerspective: P,
  opacity: nu,
  originX: ug,
  originY: ug,
  originZ: P
}, lo = {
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
  ...oA,
  zIndex: Tg,
  // SVG
  fillOpacity: nu,
  strokeOpacity: nu,
  numOctaves: Tg
}, rA = {
  ...lo,
  // Color props
  color: Jt,
  backgroundColor: Jt,
  outlineColor: Jt,
  fill: Jt,
  stroke: Jt,
  // Border props
  borderColor: Jt,
  borderTopColor: Jt,
  borderRightColor: Jt,
  borderBottomColor: Jt,
  borderLeftColor: Jt,
  filter: wf,
  WebkitFilter: wf,
  mask: Hf,
  WebkitMask: Hf
}, dv = (a) => rA[a], cA = /* @__PURE__ */ new Set([wf, Hf]);
function mv(a, l) {
  let r = dv(a);
  return cA.has(r) || (r = un), r.getAnimatableNone ? r.getAnimatableNone(l) : void 0;
}
const fA = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function hA(a, l, r) {
  let o = 0, c;
  for (; o < a.length && !c; ) {
    const d = a[o];
    typeof d == "string" && !fA.has(d) && Ja(d).values.length && (c = a[o]), o++;
  }
  if (c && r)
    for (const d of l)
      a[d] = mv(r, c);
}
class dA extends uh {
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
      if (typeof g == "string" && (g = g.trim(), th(g))) {
        const b = uv(g, r.current);
        b !== void 0 && (l[p] = b), p === l.length - 1 && (this.finalKeyframe = g);
      }
    }
    if (this.resolveNoneKeyframes(), !sv.has(o) || l.length !== 2)
      return;
    const [c, d] = l, h = Sg(c), m = Sg(d), v = lg(c), S = lg(d);
    if (v !== S && pi[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== m)
      if (mg(h) && mg(m))
        for (let p = 0; p < l.length; p++) {
          const g = l[p];
          typeof g == "string" && (l[p] = parseFloat(g));
        }
      else pi[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: r } = this, o = [];
    for (let c = 0; c < l.length; c++)
      (l[c] === null || aA(l[c])) && o.push(c);
    o.length && hA(l, o, r);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: r, name: o } = this;
    if (!l || !l.current)
      return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pi[o](l.measureViewportBox(), window.getComputedStyle(l.current)), r[0] = this.measuredOrigin;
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
    o[d] = pi[r](l.measureViewportBox(), window.getComputedStyle(l.current)), h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h), (m = this.removedTransforms) != null && m.length && this.removedTransforms.forEach(([v, S]) => {
      l.getValue(v).set(S);
    }), this.resolveNoneKeyframes();
  }
}
const fh = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function yv(a, l, r) {
  if (a == null)
    return [];
  if (a instanceof EventTarget)
    return [a];
  if (typeof a == "string") {
    let o = document;
    const c = (r == null ? void 0 : r[a]) ?? o.querySelectorAll(a);
    return c ? Array.from(c) : [];
  }
  return Array.from(a).filter((o) => o != null);
}
const Lf = (a, l) => l && typeof a == "number" ? l.transform(a) : a;
function Js(a) {
  return Ep(a) && "offsetHeight" in a && !("ownerSVGElement" in a);
}
const { schedule: hh } = /* @__PURE__ */ wp(queueMicrotask, !1), ln = {
  x: !1,
  y: !1
};
function gv() {
  return ln.x || ln.y;
}
function mA(a) {
  return a === "x" || a === "y" ? ln[a] ? null : (ln[a] = !0, () => {
    ln[a] = !1;
  }) : ln.x || ln.y ? null : (ln.x = ln.y = !0, () => {
    ln.x = ln.y = !1;
  });
}
function pv(a, l) {
  const r = yv(a), o = new AbortController(), c = {
    passive: !0,
    ...l,
    signal: o.signal
  };
  return [r, c, () => o.abort()];
}
function yA(a) {
  return !(a.pointerType === "touch" || gv());
}
function gA(a, l, r = {}) {
  const [o, c, d] = pv(a, r);
  return o.forEach((h) => {
    let m = !1, v = !1, S;
    const p = () => {
      h.removeEventListener("pointerleave", _);
    }, g = (N) => {
      S && (S(N), S = void 0), p();
    }, b = (N) => {
      m = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), v && (v = !1, g(N));
    }, R = () => {
      m = !0, window.addEventListener("pointerup", b, c), window.addEventListener("pointercancel", b, c);
    }, _ = (N) => {
      if (N.pointerType !== "touch") {
        if (m) {
          v = !0;
          return;
        }
        g(N);
      }
    }, B = (N) => {
      if (!yA(N))
        return;
      v = !1;
      const w = l(h, N);
      typeof w == "function" && (S = w, h.addEventListener("pointerleave", _, c));
    };
    h.addEventListener("pointerenter", B, c), h.addEventListener("pointerdown", R, c);
  }), d;
}
const vv = (a, l) => l ? a === l ? !0 : vv(a, l.parentElement) : !1, dh = (a) => a.pointerType === "mouse" ? typeof a.button != "number" || a.button <= 0 : a.isPrimary !== !1, pA = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function vA(a) {
  return pA.has(a.tagName) || a.isContentEditable === !0;
}
const SA = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function TA(a) {
  return SA.has(a.tagName) || a.isContentEditable === !0;
}
const Fs = /* @__PURE__ */ new WeakSet();
function bg(a) {
  return (l) => {
    l.key === "Enter" && a(l);
  };
}
function cf(a, l) {
  a.dispatchEvent(new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 }));
}
const bA = (a, l) => {
  const r = a.currentTarget;
  if (!r)
    return;
  const o = bg(() => {
    if (Fs.has(r))
      return;
    cf(r, "down");
    const c = bg(() => {
      cf(r, "up");
    }), d = () => cf(r, "cancel");
    r.addEventListener("keyup", c, l), r.addEventListener("blur", d, l);
  });
  r.addEventListener("keydown", o, l), r.addEventListener("blur", () => r.removeEventListener("keydown", o), l);
};
function Eg(a) {
  return dh(a) && !gv();
}
const Ag = /* @__PURE__ */ new WeakSet();
function EA(a, l, r = {}) {
  const [o, c, d] = pv(a, r), h = (m) => {
    const v = m.currentTarget;
    if (!Eg(m) || Ag.has(m))
      return;
    Fs.add(v), r.stopPropagation && Ag.add(m);
    const S = l(v, m), p = { ...c, capture: !0 }, g = (_, B) => {
      window.removeEventListener("pointerup", b, p), window.removeEventListener("pointercancel", R, p), Fs.has(v) && Fs.delete(v), Eg(_) && typeof S == "function" && S(_, { success: B });
    }, b = (_) => {
      g(_, v === window || v === document || r.useGlobalTarget || vv(v, _.target));
    }, R = (_) => {
      g(_, !1);
    };
    window.addEventListener("pointerup", b, p), window.addEventListener("pointercancel", R, p);
  };
  return o.forEach((m) => {
    (r.useGlobalTarget ? window : m).addEventListener("pointerdown", h, c), Js(m) && (m.addEventListener("focus", (S) => bA(S, c)), !vA(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), d;
}
function mh(a) {
  return Ep(a) && "ownerSVGElement" in a;
}
const Ps = /* @__PURE__ */ new WeakMap();
let gi;
const Sv = (a, l, r) => (o, c) => c && c[0] ? c[0][a + "Size"] : mh(o) && "getBBox" in o ? o.getBBox()[l] : o[r], AA = /* @__PURE__ */ Sv("inline", "width", "offsetWidth"), MA = /* @__PURE__ */ Sv("block", "height", "offsetHeight");
function DA({ target: a, borderBoxSize: l }) {
  var r;
  (r = Ps.get(a)) == null || r.forEach((o) => {
    o(a, {
      get width() {
        return AA(a, l);
      },
      get height() {
        return MA(a, l);
      }
    });
  });
}
function CA(a) {
  a.forEach(DA);
}
function xA() {
  typeof ResizeObserver > "u" || (gi = new ResizeObserver(CA));
}
function OA(a, l) {
  gi || xA();
  const r = yv(a);
  return r.forEach((o) => {
    let c = Ps.get(o);
    c || (c = /* @__PURE__ */ new Set(), Ps.set(o, c)), c.add(l), gi == null || gi.observe(o);
  }), () => {
    r.forEach((o) => {
      const c = Ps.get(o);
      c == null || c.delete(l), c != null && c.size || gi == null || gi.unobserve(o);
    });
  };
}
const ks = /* @__PURE__ */ new Set();
let Za;
function RA() {
  Za = () => {
    const a = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    ks.forEach((l) => l(a));
  }, window.addEventListener("resize", Za);
}
function zA(a) {
  return ks.add(a), Za || RA(), () => {
    ks.delete(a), !ks.size && typeof Za == "function" && (window.removeEventListener("resize", Za), Za = void 0);
  };
}
function Mg(a, l) {
  return typeof a == "function" ? zA(a) : OA(a, l);
}
function _A(a) {
  return mh(a) && a.tagName === "svg";
}
const NA = [...hv, Jt, un], VA = (a) => NA.find(fv(a)), Dg = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Ka = () => ({
  x: Dg(),
  y: Dg()
}), Cg = () => ({ min: 0, max: 0 }), Pt = () => ({
  x: Cg(),
  y: Cg()
}), UA = /* @__PURE__ */ new WeakMap();
function ho(a) {
  return a !== null && typeof a == "object" && typeof a.start == "function";
}
function iu(a) {
  return typeof a == "string" || Array.isArray(a);
}
const yh = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], gh = ["initial", ...yh];
function mo(a) {
  return ho(a.animate) || gh.some((l) => iu(a[l]));
}
function Tv(a) {
  return !!(mo(a) || a.variants);
}
function BA(a, l, r) {
  for (const o in l) {
    const c = l[o], d = r[o];
    if (de(c))
      a.addValue(o, c);
    else if (de(d))
      a.addValue(o, Fa(c, { owner: a }));
    else if (d !== c)
      if (a.hasValue(o)) {
        const h = a.getValue(o);
        h.liveStyle === !0 ? h.jump(c) : h.hasAnimated || h.set(c);
      } else {
        const h = a.getStaticValue(o);
        a.addValue(o, Fa(h !== void 0 ? h : c, { owner: a }));
      }
  }
  for (const o in r)
    l[o] === void 0 && a.removeValue(o);
  return l;
}
const jf = { current: null }, bv = { current: !1 }, wA = typeof window < "u";
function HA() {
  if (bv.current = !0, !!wA)
    if (window.matchMedia) {
      const a = window.matchMedia("(prefers-reduced-motion)"), l = () => jf.current = a.matches;
      a.addEventListener("change", l), l();
    } else
      jf.current = !1;
}
const xg = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let uo = {};
function Ev(a) {
  uo = a;
}
function LA() {
  return uo;
}
class jA {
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = uh, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const R = Se.now();
      this.renderScheduledAt < R && (this.renderScheduledAt = R, Vt.render(this.render, !1, !0));
    };
    const { latestValues: S, renderState: p } = m;
    this.latestValues = S, this.baseTarget = { ...S }, this.initialValues = r.initial ? { ...S } : {}, this.renderState = p, this.parent = l, this.props = r, this.presenceContext = o, this.depth = l ? l.depth + 1 : 0, this.reducedMotionConfig = c, this.skipAnimationsConfig = d, this.options = v, this.blockInitialAnimation = !!h, this.isControllingVariants = mo(r), this.isVariantNode = Tv(r), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(l && l.current);
    const { willChange: g, ...b } = this.scrapeMotionValuesFromProps(r, {}, this);
    for (const R in b) {
      const _ = b[R];
      S[R] !== void 0 && de(_) && _.set(S[R]);
    }
  }
  mount(l) {
    var r, o;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        (r = this.values.get(c)) == null || r.jump(this.initialValues[c]), this.latestValues[c] = this.initialValues[c];
    this.current = l, UA.set(l, this), this.projection && !this.projection.instance && this.projection.mount(l), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((c, d) => this.bindToMotionValue(d, c)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (bv.current || HA(), this.shouldReduceMotion = jf.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (o = this.parent) == null || o.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    var l;
    this.projection && this.projection.unmount(), Ti(this.notifyUpdate), Ti(this.render), this.valueSubscriptions.forEach((r) => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (l = this.parent) == null || l.removeChild(this);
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
    if (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(), r.accelerate && iv.has(l) && this.current instanceof HTMLElement) {
      const { factory: h, keyframes: m, times: v, ease: S, duration: p } = r.accelerate, g = new ev({
        element: this.current,
        name: l,
        keyframes: m,
        times: v,
        ease: S,
        duration: /* @__PURE__ */ xe(p)
      }), b = h(g);
      this.valueSubscriptions.set(l, () => {
        b(), g.cancel();
      });
      return;
    }
    const o = Wa.has(l);
    o && this.onBindTransform && this.onBindTransform();
    const c = r.on("change", (h) => {
      this.latestValues[l] = h, this.props.onUpdate && Vt.preRender(this.notifyUpdate), o && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (l in uo) {
      const r = uo[l];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Pt();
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
    for (let o = 0; o < xg.length; o++) {
      const c = xg[o];
      this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
      const d = "on" + c, h = l[d];
      h && (this.propEventSubscriptions[c] = this.on(c, h));
    }
    this.prevMotionValues = BA(this, this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return o === void 0 && r !== void 0 && (o = Fa(r === null ? void 0 : r, { owner: this }), this.addValue(l, o)), o;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(l, r) {
    let o = this.latestValues[l] !== void 0 || !this.current ? this.latestValues[l] : this.getBaseTargetFromProps(this.props, l) ?? this.readValueFromInstance(this.current, l, this.options);
    return o != null && (typeof o == "string" && (bp(o) || Ap(o)) ? o = parseFloat(o) : !VA(o) && un.test(r) && (o = mv(l, r)), this.setBaseTarget(l, de(o) ? o.get() : o)), de(o) ? o.get() : o;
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
      const h = rh(this.props, r, (d = this.presenceContext) == null ? void 0 : d.custom);
      h && (o = h[l]);
    }
    if (r && o !== void 0)
      return o;
    const c = this.getBaseTargetFromProps(this.props, l);
    return c !== void 0 && !de(c) ? c : this.initialValues[l] !== void 0 && o === void 0 ? void 0 : this.baseTarget[l];
  }
  on(l, r) {
    return this.events[l] || (this.events[l] = new Wf()), this.events[l].add(r);
  }
  notify(l, ...r) {
    this.events[l] && this.events[l].notify(...r);
  }
  scheduleRenderMicrotask() {
    hh.render(this.render);
  }
}
class Av extends jA {
  constructor() {
    super(...arguments), this.KeyframeResolver = dA;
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
    de(l) && (this.childSubscription = l.on("change", (r) => {
      this.current && (this.current.textContent = `${r}`);
    }));
  }
}
class bi {
  constructor(l) {
    this.isMounted = !1, this.node = l;
  }
  update() {
  }
}
function Mv({ top: a, left: l, right: r, bottom: o }) {
  return {
    x: { min: l, max: r },
    y: { min: a, max: o }
  };
}
function YA({ x: a, y: l }) {
  return { top: l.min, right: a.max, bottom: l.max, left: a.min };
}
function qA(a, l) {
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
function ff(a) {
  return a === void 0 || a === 1;
}
function Yf({ scale: a, scaleX: l, scaleY: r }) {
  return !ff(a) || !ff(l) || !ff(r);
}
function Ji(a) {
  return Yf(a) || Dv(a) || a.z || a.rotate || a.rotateX || a.rotateY || a.skewX || a.skewY;
}
function Dv(a) {
  return Og(a.x) || Og(a.y);
}
function Og(a) {
  return a && a !== "0%";
}
function so(a, l, r) {
  const o = a - r, c = l * o;
  return r + c;
}
function Rg(a, l, r, o, c) {
  return c !== void 0 && (a = so(a, c, o)), so(a, r, o) + l;
}
function qf(a, l = 0, r = 1, o, c) {
  a.min = Rg(a.min, l, r, o, c), a.max = Rg(a.max, l, r, o, c);
}
function Cv(a, { x: l, y: r }) {
  qf(a.x, l.translate, l.scale, l.originPoint), qf(a.y, r.translate, r.scale, r.originPoint);
}
const zg = 0.999999999999, _g = 1.0000000000001;
function GA(a, l, r, o = !1) {
  var m;
  const c = r.length;
  if (!c)
    return;
  l.x = l.y = 1;
  let d, h;
  for (let v = 0; v < c; v++) {
    d = r[v], h = d.projectionDelta;
    const { visualElement: S } = d.options;
    S && S.props.style && S.props.style.display === "contents" || (o && d.options.layoutScroll && d.scroll && d !== d.root && (bn(a.x, -d.scroll.offset.x), bn(a.y, -d.scroll.offset.y)), h && (l.x *= h.x.scale, l.y *= h.y.scale, Cv(a, h)), o && Ji(d.latestValues) && Ws(a, d.latestValues, (m = d.layout) == null ? void 0 : m.layoutBox));
  }
  l.x < _g && l.x > zg && (l.x = 1), l.y < _g && l.y > zg && (l.y = 1);
}
function bn(a, l) {
  a.min += l, a.max += l;
}
function Ng(a, l, r, o, c = 0.5) {
  const d = Nt(a.min, a.max, c);
  qf(a, l, r, d, o);
}
function Vg(a, l) {
  return typeof a == "string" ? parseFloat(a) / 100 * (l.max - l.min) : a;
}
function Ws(a, l, r) {
  const o = r ?? a;
  Ng(a.x, Vg(l.x, o.x), l.scaleX, l.scale, l.originX), Ng(a.y, Vg(l.y, o.y), l.scaleY, l.scale, l.originY);
}
function xv(a, l) {
  return Mv(qA(a.getBoundingClientRect(), l));
}
function XA(a, l, r) {
  const o = xv(a, r), { scroll: c } = l;
  return c && (bn(o.x, c.offset.x), bn(o.y, c.offset.y)), o;
}
const QA = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, ZA = ka.length;
function KA(a, l, r) {
  let o = "", c = !0;
  for (let h = 0; h < ZA; h++) {
    const m = ka[h], v = a[m];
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
      const p = Lf(v, lo[m]);
      if (!S) {
        c = !1;
        const g = QA[m] || m;
        o += `${g}(${p}) `;
      }
      r && (l[m] = p);
    }
  }
  const d = a.pathRotation;
  return d && (c = !1, o += `rotate(${Lf(d, lo.pathRotation)}) `), o = o.trim(), r ? o = r(l, c ? "" : o) : c && (o = "none"), o;
}
function ph(a, l, r) {
  const { style: o, vars: c, transformOrigin: d } = a;
  let h = !1, m = !1;
  for (const v in l) {
    const S = l[v];
    if (Wa.has(v)) {
      h = !0;
      continue;
    } else if (Lp(v)) {
      c[v] = S;
      continue;
    } else {
      const p = Lf(S, lo[v]);
      v.startsWith("origin") ? (m = !0, d[v] = p) : o[v] = p;
    }
  }
  if (l.transform || (h || r ? o.transform = KA(l, a.transform, r) : o.transform && (o.transform = "none")), m) {
    const { originX: v = "50%", originY: S = "50%", originZ: p = 0 } = d;
    o.transformOrigin = `${v} ${S} ${p}`;
  }
}
function Ov(a, { style: l, vars: r }, o, c) {
  const d = a.style;
  let h;
  for (h in l)
    d[h] = l[h];
  c == null || c.applyProjectionStyles(d, o);
  for (h in r)
    d.setProperty(h, r[h]);
}
function Ug(a, l) {
  return l.max === l.min ? 0 : a / (l.max - l.min) * 100;
}
const Fl = {
  correct: (a, l) => {
    if (!l.target)
      return a;
    if (typeof a == "string")
      if (P.test(a))
        a = parseFloat(a);
      else
        return a;
    const r = Ug(a, l.target.x), o = Ug(a, l.target.y);
    return `${r}% ${o}%`;
  }
}, JA = {
  correct: (a, { treeScale: l, projectionDelta: r }) => {
    const o = a, c = un.parse(a);
    if (c.length > 5)
      return o;
    const d = un.createTransformer(a), h = typeof c[0] != "number" ? 1 : 0, m = r.x.scale * l.x, v = r.y.scale * l.y;
    c[0 + h] /= m, c[1 + h] /= v;
    const S = Nt(m, v, 0.5);
    return typeof c[2 + h] == "number" && (c[2 + h] /= S), typeof c[3 + h] == "number" && (c[3 + h] /= S), d(c);
  }
}, Gf = {
  borderRadius: {
    ...Fl,
    applyTo: [...fh]
  },
  borderTopLeftRadius: Fl,
  borderTopRightRadius: Fl,
  borderBottomLeftRadius: Fl,
  borderBottomRightRadius: Fl,
  boxShadow: JA
};
function Rv(a, { layout: l, layoutId: r }) {
  return Wa.has(a) || a.startsWith("origin") || (l || r !== void 0) && (!!Gf[a] || a === "opacity");
}
function vh(a, l, r) {
  var h;
  const o = a.style, c = l == null ? void 0 : l.style, d = {};
  if (!o)
    return d;
  for (const m in o)
    (de(o[m]) || c && de(c[m]) || Rv(m, a) || ((h = r == null ? void 0 : r.getValue(m)) == null ? void 0 : h.liveStyle) !== void 0) && (d[m] = o[m]);
  return d;
}
function FA(a) {
  return window.getComputedStyle(a);
}
class PA extends Av {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Ov;
  }
  mount(l) {
    vi(!!l.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(l);
  }
  readValueFromInstance(l, r) {
    var o;
    if (Wa.has(r))
      return (o = this.projection) != null && o.isProjecting ? xf(r) : mE(l, r);
    {
      const c = FA(l), d = (Lp(r) ? c.getPropertyValue(r) : c[r]) || 0;
      return typeof d == "string" ? d.trim() : d;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: r }) {
    return xv(l, r);
  }
  build(l, r, o) {
    ph(l, r, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return vh(l, r, o);
  }
}
const kA = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, WA = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function $A(a, l, r = 1, o = 0, c = !0) {
  a.pathLength = 1;
  const d = c ? kA : WA;
  a[d.offset] = `${-o}`, a[d.array] = `${l} ${r}`;
}
const IA = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function zv(a, {
  attrX: l,
  attrY: r,
  attrScale: o,
  pathLength: c,
  pathSpacing: d = 1,
  pathOffset: h = 0,
  // This is object creation, which we try to avoid per-frame.
  ...m
}, v, S, p) {
  if (ph(a, m, S), v) {
    a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
    return;
  }
  a.attrs = a.style, a.style = {};
  const { attrs: g, style: b } = a;
  g.transform && (b.transform = g.transform, delete g.transform), (b.transform || g.transformOrigin) && (b.transformOrigin = g.transformOrigin ?? "50% 50%", delete g.transformOrigin), b.transform && (b.transformBox = (p == null ? void 0 : p.transformBox) ?? "fill-box", delete g.transformBox);
  for (const R of IA)
    g[R] !== void 0 && (b[R] = g[R], delete g[R]);
  l !== void 0 && (g.x = l), r !== void 0 && (g.y = r), o !== void 0 && (g.scale = o), c !== void 0 && $A(g, c, d, h, !1);
}
const _v = /* @__PURE__ */ new Set([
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
]), Nv = (a) => typeof a == "string" && a.toLowerCase() === "svg";
function t2(a, l, r, o) {
  Ov(a, l, void 0, o);
  for (const c in l.attrs)
    a.setAttribute(_v.has(c) ? c : ch(c), l.attrs[c]);
}
function Vv(a, l, r) {
  const o = vh(a, l, r);
  for (const c in a)
    if (de(a[c]) || de(l[c])) {
      const d = ka.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
      o[d] = a[c];
    }
  return o;
}
class e2 extends Av {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Pt;
  }
  getBaseTargetFromProps(l, r) {
    return l[r];
  }
  readValueFromInstance(l, r) {
    if (Wa.has(r)) {
      const o = dv(r);
      return o && o.default || 0;
    }
    return r = _v.has(r) ? r : ch(r), l.getAttribute(r);
  }
  scrapeMotionValuesFromProps(l, r, o) {
    return Vv(l, r, o);
  }
  build(l, r, o) {
    zv(l, r, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(l, r, o, c) {
    t2(l, r, o, c);
  }
  mount(l) {
    this.isSVGTag = Nv(l.tagName), super.mount(l);
  }
}
const n2 = gh.length;
function Uv(a) {
  if (!a)
    return;
  if (!a.isControllingVariants) {
    const r = a.parent ? Uv(a.parent) || {} : {};
    return a.props.initial !== void 0 && (r.initial = a.props.initial), r;
  }
  const l = {};
  for (let r = 0; r < n2; r++) {
    const o = gh[r], c = a.props[o];
    (iu(c) || c === !1) && (l[o] = c);
  }
  return l;
}
function Bv(a, l) {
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
const i2 = [...yh].reverse(), a2 = yh.length;
function l2(a) {
  return (l) => Promise.all(l.map(({ animation: r, options: o }) => nA(a, r, o)));
}
function u2(a) {
  let l = l2(a), r = Bg(), o = !0, c = !1;
  const d = (S) => (p, g) => {
    var R;
    const b = Wi(a, g, S === "exit" ? (R = a.presenceContext) == null ? void 0 : R.custom : void 0);
    if (b) {
      const { transition: _, transitionEnd: B, ...N } = b;
      p = { ...p, ...N, ...B };
    }
    return p;
  };
  function h(S) {
    l = S(a);
  }
  function m(S) {
    const { props: p } = a, g = Uv(a.parent) || {}, b = [], R = /* @__PURE__ */ new Set();
    let _ = {}, B = 1 / 0;
    for (let w = 0; w < a2; w++) {
      const j = i2[w], Y = r[j], q = p[j] !== void 0 ? p[j] : g[j], $ = iu(q), st = j === S ? Y.isActive : null;
      st === !1 && (B = w);
      let Q = q === g[j] && q !== p[j] && $;
      if (Q && (o || c) && a.manuallyAnimateOnMount && (Q = !1), Y.protectedKeys = { ..._ }, // If it isn't active and hasn't *just* been set as inactive
      !Y.isActive && st === null || // If we didn't and don't have any defined prop for this animation type
      !q && !Y.prevProp || // Or if the prop doesn't define an animation
      ho(q) || typeof q == "boolean")
        continue;
      if (j === "exit" && Y.isActive && st !== !0) {
        Y.prevResolvedValues && (_ = {
          ..._,
          ...Y.prevResolvedValues
        });
        continue;
      }
      const L = s2(Y.prevProp, q);
      let it = L || // If we're making this variant active, we want to always make it active
      j === S && Y.isActive && !Q && $ || // If we removed a higher-priority variant (i is in reverse order)
      w > B && $, k = !1;
      const dt = Array.isArray(q) ? q : [q];
      let Et = dt.reduce(d(j), {});
      st === !1 && (Et = {});
      const { prevResolvedValues: kt = {} } = Y, Wt = {
        ...kt,
        ...Et
      }, Rt = (J) => {
        it = !0, R.has(J) && (k = !0, R.delete(J)), Y.needsAnimating[J] = !0;
        const ct = a.getValue(J);
        ct && (ct.liveStyle = !1);
      };
      for (const J in Wt) {
        const ct = Et[J], ht = kt[J];
        if (_.hasOwnProperty(J))
          continue;
        let $t = !1;
        Vf(ct) && Vf(ht) ? $t = !Bv(ct, ht) || L : $t = ct !== ht, $t ? ct != null ? Rt(J) : R.add(J) : ct !== void 0 && R.has(J) ? Rt(J) : Y.protectedKeys[J] = !0;
      }
      Y.prevProp = q, Y.prevResolvedValues = Et, Y.isActive && (_ = { ..._, ...Et }), (o || c) && a.blockInitialAnimation && (it = !1);
      const G = Q && L;
      it && (!G || k) && b.push(...dt.map((J) => {
        const ct = { type: j };
        if (typeof J == "string" && (o || c) && !G && a.manuallyAnimateOnMount && a.parent) {
          const { parent: ht } = a, $t = Wi(ht, J);
          if (ht.enteringChildren && $t) {
            const { delayChildren: ke } = $t.transition || {};
            ct.delay = av(ht.enteringChildren, a, ke);
          }
        }
        return {
          animation: J,
          options: ct
        };
      }));
    }
    if (R.size) {
      const w = {};
      if (typeof p.initial != "boolean") {
        const j = Wi(a, Array.isArray(p.initial) ? p.initial[0] : p.initial);
        j && j.transition && (w.transition = j.transition);
      }
      R.forEach((j) => {
        const Y = a.getBaseTarget(j), q = a.getValue(j);
        q && (q.liveStyle = !0), w[j] = Y ?? null;
      }), b.push({ animation: w });
    }
    let N = !!b.length;
    return o && (p.initial === !1 || p.initial === p.animate) && !a.manuallyAnimateOnMount && (N = !1), o = !1, c = !1, N ? l(b) : Promise.resolve();
  }
  function v(S, p) {
    var b;
    if (r[S].isActive === p)
      return Promise.resolve();
    (b = a.variantChildren) == null || b.forEach((R) => {
      var _;
      return (_ = R.animationState) == null ? void 0 : _.setActive(S, p);
    }), r[S].isActive = p;
    const g = m(S);
    for (const R in r)
      r[R].protectedKeys = {};
    return g;
  }
  return {
    animateChanges: m,
    setActive: v,
    setAnimateFunction: h,
    getState: () => r,
    reset: () => {
      r = Bg(), c = !0;
    }
  };
}
function s2(a, l) {
  return typeof l == "string" ? l !== a : Array.isArray(l) ? !Bv(l, a) : !1;
}
function Ki(a = !1) {
  return {
    isActive: a,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Bg() {
  return {
    animate: Ki(!0),
    whileInView: Ki(),
    whileHover: Ki(),
    whileTap: Ki(),
    whileDrag: Ki(),
    whileFocus: Ki(),
    exit: Ki()
  };
}
function Xf(a, l) {
  a.min = l.min, a.max = l.max;
}
function an(a, l) {
  Xf(a.x, l.x), Xf(a.y, l.y);
}
function wg(a, l) {
  a.translate = l.translate, a.scale = l.scale, a.originPoint = l.originPoint, a.origin = l.origin;
}
const wv = 1e-4, o2 = 1 - wv, r2 = 1 + wv, Hv = 0.01, c2 = 0 - Hv, f2 = 0 + Hv;
function Te(a) {
  return a.max - a.min;
}
function h2(a, l, r) {
  return Math.abs(a - l) <= r;
}
function Hg(a, l, r, o = 0.5) {
  a.origin = o, a.originPoint = Nt(l.min, l.max, a.origin), a.scale = Te(r) / Te(l), a.translate = Nt(r.min, r.max, a.origin) - a.originPoint, (a.scale >= o2 && a.scale <= r2 || isNaN(a.scale)) && (a.scale = 1), (a.translate >= c2 && a.translate <= f2 || isNaN(a.translate)) && (a.translate = 0);
}
function Il(a, l, r, o) {
  Hg(a.x, l.x, r.x, o ? o.originX : void 0), Hg(a.y, l.y, r.y, o ? o.originY : void 0);
}
function Lg(a, l, r, o = 0) {
  const c = o ? Nt(r.min, r.max, o) : r.min;
  a.min = c + l.min, a.max = a.min + Te(l);
}
function d2(a, l, r, o) {
  Lg(a.x, l.x, r.x, o == null ? void 0 : o.x), Lg(a.y, l.y, r.y, o == null ? void 0 : o.y);
}
function jg(a, l, r, o = 0) {
  const c = o ? Nt(r.min, r.max, o) : r.min;
  a.min = l.min - c, a.max = a.min + Te(l);
}
function oo(a, l, r, o) {
  jg(a.x, l.x, r.x, o == null ? void 0 : o.x), jg(a.y, l.y, r.y, o == null ? void 0 : o.y);
}
function Yg(a, l, r, o, c) {
  return a -= l, a = so(a, 1 / r, o), c !== void 0 && (a = so(a, 1 / c, o)), a;
}
function m2(a, l = 0, r = 1, o = 0.5, c, d = a, h = a) {
  if (En.test(l) && (l = parseFloat(l), l = Nt(h.min, h.max, l / 100) - h.min), typeof l != "number")
    return;
  let m = Nt(d.min, d.max, o);
  a === d && (m -= l), a.min = Yg(a.min, l, r, m, c), a.max = Yg(a.max, l, r, m, c);
}
function qg(a, l, [r, o, c], d, h) {
  m2(a, l[r], l[o], l[c], l.scale, d, h);
}
const y2 = ["x", "scaleX", "originX"], g2 = ["y", "scaleY", "originY"];
function Gg(a, l, r, o) {
  qg(a.x, l, y2, r ? r.x : void 0, o ? o.x : void 0), qg(a.y, l, g2, r ? r.y : void 0, o ? o.y : void 0);
}
function Xg(a) {
  return a.translate === 0 && a.scale === 1;
}
function Lv(a) {
  return Xg(a.x) && Xg(a.y);
}
function Qg(a, l) {
  return a.min === l.min && a.max === l.max;
}
function p2(a, l) {
  return Qg(a.x, l.x) && Qg(a.y, l.y);
}
function Zg(a, l) {
  return Math.round(a.min) === Math.round(l.min) && Math.round(a.max) === Math.round(l.max);
}
function jv(a, l) {
  return Zg(a.x, l.x) && Zg(a.y, l.y);
}
function Kg(a) {
  return Te(a.x) / Te(a.y);
}
function Jg(a, l) {
  return a.translate === l.translate && a.scale === l.scale && a.originPoint === l.originPoint;
}
function Tn(a) {
  return [a("x"), a("y")];
}
function v2(a, l, r) {
  let o = "";
  const c = a.x.translate / l.x, d = a.y.translate / l.y, h = (r == null ? void 0 : r.z) || 0;
  if ((c || d || h) && (o = `translate3d(${c}px, ${d}px, ${h}px) `), (l.x !== 1 || l.y !== 1) && (o += `scale(${1 / l.x}, ${1 / l.y}) `), r) {
    const { transformPerspective: S, rotate: p, pathRotation: g, rotateX: b, rotateY: R, skewX: _, skewY: B } = r;
    S && (o = `perspective(${S}px) ${o}`), p && (o += `rotate(${p}deg) `), g && (o += `rotate(${g}deg) `), b && (o += `rotateX(${b}deg) `), R && (o += `rotateY(${R}deg) `), _ && (o += `skewX(${_}deg) `), B && (o += `skewY(${B}deg) `);
  }
  const m = a.x.scale * l.x, v = a.y.scale * l.y;
  return (m !== 1 || v !== 1) && (o += `scale(${m}, ${v})`), o || "none";
}
const S2 = fh.length, Fg = (a) => typeof a == "string" ? parseFloat(a) : a, Pg = (a) => typeof a == "number" || P.test(a);
function T2(a, l, r, o, c, d) {
  c ? (a.opacity = Nt(0, r.opacity ?? 1, b2(o)), a.opacityExit = Nt(l.opacity ?? 1, 0, E2(o))) : d && (a.opacity = Nt(l.opacity ?? 1, r.opacity ?? 1, o));
  for (let h = 0; h < S2; h++) {
    const m = fh[h];
    let v = kg(l, m), S = kg(r, m);
    if (v === void 0 && S === void 0)
      continue;
    v || (v = 0), S || (S = 0), v === 0 || S === 0 || Pg(v) === Pg(S) ? (a[m] = Math.max(Nt(Fg(v), Fg(S), o), 0), (En.test(S) || En.test(v)) && (a[m] += "%")) : a[m] = S;
  }
  (l.rotate || r.rotate) && (a.rotate = Nt(l.rotate || 0, r.rotate || 0, o));
}
function kg(a, l) {
  return a[l] !== void 0 ? a[l] : a.borderRadius;
}
const b2 = /* @__PURE__ */ Yv(0, 0.5, Np), E2 = /* @__PURE__ */ Yv(0.5, 0.95, Pe);
function Yv(a, l, r) {
  return (o) => o < a ? 0 : o > l ? 1 : r(/* @__PURE__ */ eu(a, l, o));
}
function A2(a, l, r) {
  const o = de(a) ? a : Fa(a);
  return o.start(oh("", o, l, r)), o.animation;
}
function au(a, l, r, o = { passive: !0 }) {
  return a.addEventListener(l, r, o), () => a.removeEventListener(l, r, o);
}
const M2 = (a, l) => a.depth - l.depth;
class D2 {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(l) {
    kf(this.children, l), this.isDirty = !0;
  }
  remove(l) {
    to(this.children, l), this.isDirty = !0;
  }
  forEach(l) {
    this.isDirty && this.children.sort(M2), this.isDirty = !1, this.children.forEach(l);
  }
}
function C2(a, l) {
  const r = Se.now(), o = ({ timestamp: c }) => {
    const d = c - r;
    d >= l && (Ti(o), a(d - l));
  };
  return Vt.setup(o, !0), () => Ti(o);
}
function $s(a) {
  return de(a) ? a.get() : a;
}
class x2 {
  constructor() {
    this.members = [];
  }
  add(l) {
    kf(this.members, l);
    for (let r = this.members.length - 1; r >= 0; r--) {
      const o = this.members[r];
      if (o === l || o === this.lead || o === this.prevLead)
        continue;
      const c = o.instance;
      (!c || c.isConnected === !1) && !o.snapshot && (to(this.members, o), o.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (to(this.members, l), l === this.prevLead && (this.prevLead = void 0), l === this.lead) {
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
const Is = {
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
}, hf = ["", "X", "Y", "Z"], O2 = 1e3;
let R2 = 0;
function df(a, l, r, o) {
  const { latestValues: c } = l;
  c[a] && (r[a] = c[a], l.setStaticValue(a, 0), o && (o[a] = 0));
}
function qv(a) {
  if (a.hasCheckedOptimisedAppear = !0, a.root === a)
    return;
  const { visualElement: l } = a.options;
  if (!l)
    return;
  const r = rv(l);
  if (window.MotionHasOptimisedAnimation(r, "transform")) {
    const { layout: c, layoutId: d } = a.options;
    window.MotionCancelOptimisedAnimation(r, "transform", Vt, !(c || d));
  }
  const { parent: o } = a;
  o && !o.hasCheckedOptimisedAppear && qv(o);
}
function Gv({ attachResizeListener: a, defaultParent: l, measureScroll: r, checkIsScrollRoot: o, resetTransform: c }) {
  return class {
    constructor(h = {}, m = l == null ? void 0 : l()) {
      this.id = R2++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(N2), this.nodes.forEach(L2), this.nodes.forEach(j2), this.nodes.forEach(V2);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = h, this.root = m ? m.root || m : this, this.path = m ? [...m.path, m] : [], this.parent = m, this.depth = m ? m.depth + 1 : 0;
      for (let v = 0; v < this.path.length; v++)
        this.path[v].shouldResetTransform = !0;
      this.root === this && (this.nodes = new D2());
    }
    addEventListener(h, m) {
      return this.eventHandlers.has(h) || this.eventHandlers.set(h, new Wf()), this.eventHandlers.get(h).add(m);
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
      this.isSVG = mh(h) && !_A(h), this.instance = h;
      const { layoutId: m, layout: v, visualElement: S } = this.options;
      if (S && !S.current && S.mount(h), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (v || m) && (this.isLayoutDirty = !0), a) {
        let p, g = 0;
        const b = () => this.root.updateBlockedByResize = !1;
        Vt.read(() => {
          g = window.innerWidth;
        }), a(h, () => {
          const R = window.innerWidth;
          R !== g && (g = R, this.root.updateBlockedByResize = !0, p && p(), p = C2(b, 250), Is.hasAnimatedSinceResize && (Is.hasAnimatedSinceResize = !1, this.nodes.forEach(Ig)));
        });
      }
      m && this.root.registerSharedNode(m, this), this.options.animate !== !1 && S && (m || v) && this.addEventListener("didUpdate", ({ delta: p, hasLayoutChanged: g, hasRelativeLayoutChanged: b, layout: R }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const _ = this.options.transition || S.getDefaultTransition() || Q2, { onLayoutAnimationStart: B, onLayoutAnimationComplete: N } = S.getProps(), w = !this.targetLayout || !jv(this.targetLayout, R), j = !g && b;
        if (this.options.layoutRoot || this.resumeFrom || j || g && (w || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const Y = {
            ...sh(_, "layout"),
            onPlay: B,
            onComplete: N
          };
          (S.shouldReduceMotion || this.options.layoutRoot) && (Y.delay = 0, Y.type = !1), this.startAnimation(Y), this.setAnimationOrigin(p, j, Y.path);
        } else
          g || Ig(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = R;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Ti(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Y2), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && qv(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), v && this.nodes.forEach(B2), this.nodes.forEach(Wg);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach($g);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(w2), this.nodes.forEach(H2), this.nodes.forEach(z2), this.nodes.forEach(_2)) : this.nodes.forEach($g), this.clearAllSnapshots();
      const m = Se.now();
      fe.delta = An(0, 1e3 / 60, m - fe.timestamp), fe.timestamp = m, fe.isProcessing = !0, af.update.process(fe), af.preRender.process(fe), af.render.process(fe), fe.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, hh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(U2), this.sharedNodes.forEach(q2);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Vt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Vt.postRender(() => {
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
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Pt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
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
      const h = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, m = this.projectionDelta && !Lv(this.projectionDelta), v = this.getTransformTemplate(), S = v ? v(this.latestValues, "") : void 0, p = S !== this.prevTransformTemplateValue;
      h && this.instance && (m || Ji(this.latestValues) || p) && (c(this.instance, S), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(h = !0) {
      const m = this.measurePageBox();
      let v = this.removeElementScroll(m);
      return h && (v = this.removeTransform(v)), Z2(v), {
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
        return Pt();
      const m = h.measureViewportBox();
      if (!(((S = this.scroll) == null ? void 0 : S.wasRoot) || this.path.some(K2))) {
        const { scroll: p } = this.root;
        p && (bn(m.x, p.offset.x), bn(m.y, p.offset.y));
      }
      return m;
    }
    removeElementScroll(h) {
      var v;
      const m = Pt();
      if (an(m, h), (v = this.scroll) != null && v.wasRoot)
        return m;
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S], { scroll: g, options: b } = p;
        p !== this.root && g && b.layoutScroll && (g.wasRoot && an(m, h), bn(m.x, g.offset.x), bn(m.y, g.offset.y));
      }
      return m;
    }
    applyTransform(h, m = !1, v) {
      var p, g;
      const S = v || Pt();
      an(S, h);
      for (let b = 0; b < this.path.length; b++) {
        const R = this.path[b];
        !m && R.options.layoutScroll && R.scroll && R !== R.root && (bn(S.x, -R.scroll.offset.x), bn(S.y, -R.scroll.offset.y)), Ji(R.latestValues) && Ws(S, R.latestValues, (p = R.layout) == null ? void 0 : p.layoutBox);
      }
      return Ji(this.latestValues) && Ws(S, this.latestValues, (g = this.layout) == null ? void 0 : g.layoutBox), S;
    }
    removeTransform(h) {
      var v;
      const m = Pt();
      an(m, h);
      for (let S = 0; S < this.path.length; S++) {
        const p = this.path[S];
        if (!Ji(p.latestValues))
          continue;
        let g;
        p.instance && (Yf(p.latestValues) && p.updateSnapshot(), g = Pt(), an(g, p.measurePageBox())), Gg(m, p.latestValues, (v = p.snapshot) == null ? void 0 : v.layoutBox, g);
      }
      return Ji(this.latestValues) && Gg(m, this.latestValues), m;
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
      var R;
      const m = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = m.isSharedProjectionDirty);
      const v = !!this.resumingFrom || this !== m;
      if (!(h || v && this.isSharedProjectionDirty || this.isProjectionDirty || (R = this.parent) != null && R.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: p, layoutId: g } = this.options;
      if (!this.layout || !(p || g))
        return;
      this.resolvedRelativeTargetAt = fe.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Pt(), this.targetWithTransforms = Pt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), d2(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : an(this.target, this.layout.layoutBox), Cv(this.target, this.targetDelta)) : an(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Yf(this.parent.latestValues) || Dv(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(h, m, v) {
      this.relativeParent = h, this.linkedParentVersion = h.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Pt(), this.relativeTargetOrigin = Pt(), oo(this.relativeTargetOrigin, m, v, this.options.layoutAnchor || void 0), an(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var _;
      const h = this.getLead(), m = !!this.resumingFrom || this !== h;
      let v = !0;
      if ((this.isProjectionDirty || (_ = this.parent) != null && _.isProjectionDirty) && (v = !1), m && (this.isSharedProjectionDirty || this.isTransformDirty) && (v = !1), this.resolvedRelativeTargetAt === fe.timestamp && (v = !1), v)
        return;
      const { layout: S, layoutId: p } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(S || p))
        return;
      an(this.layoutCorrected, this.layout.layoutBox);
      const g = this.treeScale.x, b = this.treeScale.y;
      GA(this.layoutCorrected, this.treeScale, this.path, m), h.layout && !h.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (h.target = h.layout.layoutBox, h.targetWithTransforms = Pt());
      const { target: R } = h;
      if (!R) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (wg(this.prevProjectionDelta.x, this.projectionDelta.x), wg(this.prevProjectionDelta.y, this.projectionDelta.y)), Il(this.projectionDelta, this.layoutCorrected, R, this.latestValues), (this.treeScale.x !== g || this.treeScale.y !== b || !Jg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Jg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", R));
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
      this.prevProjectionDelta = Ka(), this.projectionDelta = Ka(), this.projectionDeltaWithTransform = Ka();
    }
    setAnimationOrigin(h, m = !1, v) {
      const S = this.snapshot, p = S ? S.latestValues : {}, g = { ...this.latestValues }, b = Ka();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !m;
      const R = Pt(), _ = S ? S.source : void 0, B = this.layout ? this.layout.source : void 0, N = _ !== B, w = this.getStack(), j = !w || w.members.length <= 1, Y = !!(N && !j && this.options.crossfade === !0 && !this.path.some(X2));
      this.animationProgress = 0;
      let q;
      const $ = v == null ? void 0 : v.interpolateProjection(h);
      this.mixTargetDelta = (st) => {
        const Q = st / 1e3, L = $ == null ? void 0 : $(Q);
        L ? (b.x.translate = L.x, b.x.scale = Nt(h.x.scale, 1, Q), b.x.origin = h.x.origin, b.x.originPoint = h.x.originPoint, b.y.translate = L.y, b.y.scale = Nt(h.y.scale, 1, Q), b.y.origin = h.y.origin, b.y.originPoint = h.y.originPoint) : (tp(b.x, h.x, Q), tp(b.y, h.y, Q)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (oo(R, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), G2(this.relativeTarget, this.relativeTargetOrigin, R, Q), q && p2(this.relativeTarget, q) && (this.isProjectionDirty = !1), q || (q = Pt()), an(q, this.relativeTarget)), N && (this.animationValues = g, T2(g, p, this.latestValues, Q, Y, j)), L && L.rotate !== void 0 && (this.animationValues || (this.animationValues = g), this.animationValues.pathRotation = L.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Q;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      var m, v, S;
      this.notifyListeners("animationStart"), (m = this.currentAnimation) == null || m.stop(), (S = (v = this.resumingFrom) == null ? void 0 : v.currentAnimation) == null || S.stop(), this.pendingAnimation && (Ti(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Vt.update(() => {
        Is.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Fa(0)), this.motionValue.jump(0, !1), this.currentAnimation = A2(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(O2), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let { targetWithTransforms: m, target: v, layout: S, latestValues: p } = h;
      if (!(!m || !v || !S)) {
        if (this !== h && this.layout && S && Xv(this.options.animationType, this.layout.layoutBox, S.layoutBox)) {
          v = this.target || Pt();
          const g = Te(this.layout.layoutBox.x);
          v.x.min = h.target.x.min, v.x.max = v.x.min + g;
          const b = Te(this.layout.layoutBox.y);
          v.y.min = h.target.y.min, v.y.max = v.y.min + b;
        }
        an(m, v), Ws(m, p), Il(this.projectionDeltaWithTransform, this.layoutCorrected, m, p);
      }
    }
    registerSharedNode(h, m) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new x2()), this.sharedNodes.get(h).add(m);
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
      v.z && df("z", h, S, this.animationValues);
      for (let p = 0; p < hf.length; p++)
        df(`rotate${hf[p]}`, h, S, this.animationValues), df(`skew${hf[p]}`, h, S, this.animationValues);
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
        this.needsReset = !1, h.visibility = "", h.opacity = "", h.pointerEvents = $s(m == null ? void 0 : m.pointerEvents) || "", h.transform = v ? v(this.latestValues, "") : "none";
        return;
      }
      const S = this.getLead();
      if (!this.projectionDelta || !this.layout || !S.target) {
        this.options.layoutId && (h.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, h.pointerEvents = $s(m == null ? void 0 : m.pointerEvents) || ""), this.hasProjected && !Ji(this.latestValues) && (h.transform = v ? v({}, "") : "none", this.hasProjected = !1);
        return;
      }
      h.visibility = "";
      const p = S.animationValues || S.latestValues;
      this.applyTransformsToTarget();
      let g = v2(this.projectionDeltaWithTransform, this.treeScale, p);
      v && (g = v(p, g)), h.transform = g;
      const { x: b, y: R } = this.projectionDelta;
      h.transformOrigin = `${b.origin * 100}% ${R.origin * 100}% 0`, S.animationValues ? h.opacity = S === this ? p.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : p.opacityExit : h.opacity = S === this ? p.opacity !== void 0 ? p.opacity : "" : p.opacityExit !== void 0 ? p.opacityExit : 0;
      for (const _ in Gf) {
        if (p[_] === void 0)
          continue;
        const { correct: B, applyTo: N, isCSSVariable: w } = Gf[_], j = g === "none" ? p[_] : B(p[_], S);
        if (N) {
          const Y = N.length;
          for (let q = 0; q < Y; q++)
            h[N[q]] = j;
        } else
          w ? this.options.visualElement.renderState.vars[_] = j : h[_] = j;
      }
      this.options.layoutId && (h.pointerEvents = S === this ? $s(m == null ? void 0 : m.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((h) => {
        var m;
        return (m = h.currentAnimation) == null ? void 0 : m.stop();
      }), this.root.nodes.forEach(Wg), this.root.sharedNodes.clear();
    }
  };
}
function z2(a) {
  a.updateLayout();
}
function _2(a) {
  var r;
  const l = ((r = a.resumeFrom) == null ? void 0 : r.snapshot) || a.snapshot;
  if (a.isLead() && a.layout && l && a.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: c } = a.layout, { animationType: d } = a.options, h = l.source !== a.layout.source;
    if (d === "size")
      Tn((g) => {
        const b = h ? l.measuredBox[g] : l.layoutBox[g], R = Te(b);
        b.min = o[g].min, b.max = b.min + R;
      });
    else if (d === "x" || d === "y") {
      const g = d === "x" ? "y" : "x";
      Xf(h ? l.measuredBox[g] : l.layoutBox[g], o[g]);
    } else Xv(d, l.layoutBox, o) && Tn((g) => {
      const b = h ? l.measuredBox[g] : l.layoutBox[g], R = Te(o[g]);
      b.max = b.min + R, a.relativeTarget && !a.currentAnimation && (a.isProjectionDirty = !0, a.relativeTarget[g].max = a.relativeTarget[g].min + R);
    });
    const m = Ka();
    Il(m, o, l.layoutBox);
    const v = Ka();
    h ? Il(v, a.applyTransform(c, !0), l.measuredBox) : Il(v, o, l.layoutBox);
    const S = !Lv(m);
    let p = !1;
    if (!a.resumeFrom) {
      const g = a.getClosestProjectingParent();
      if (g && !g.resumeFrom) {
        const { snapshot: b, layout: R } = g;
        if (b && R) {
          const _ = a.options.layoutAnchor || void 0, B = Pt();
          oo(B, l.layoutBox, b.layoutBox, _);
          const N = Pt();
          oo(N, o, R.layoutBox, _), jv(B, N) || (p = !0), g.options.layoutRoot && (a.relativeTarget = N, a.relativeTargetOrigin = B, a.relativeParent = g);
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
function N2(a) {
  a.parent && (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty), a.isSharedProjectionDirty || (a.isSharedProjectionDirty = !!(a.isProjectionDirty || a.parent.isProjectionDirty || a.parent.isSharedProjectionDirty)), a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty));
}
function V2(a) {
  a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1;
}
function U2(a) {
  a.clearSnapshot();
}
function Wg(a) {
  a.clearMeasurements();
}
function B2(a) {
  a.isLayoutDirty = !0, a.updateLayout();
}
function $g(a) {
  a.isLayoutDirty = !1;
}
function w2(a) {
  a.isAnimationBlocked && a.layout && !a.isLayoutDirty && (a.snapshot = a.layout, a.isLayoutDirty = !0);
}
function H2(a) {
  const { visualElement: l } = a.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"), a.resetTransform();
}
function Ig(a) {
  a.finishAnimation(), a.targetDelta = a.relativeTarget = a.target = void 0, a.isProjectionDirty = !0;
}
function L2(a) {
  a.resolveTargetDelta();
}
function j2(a) {
  a.calcProjection();
}
function Y2(a) {
  a.resetSkewAndRotation();
}
function q2(a) {
  a.removeLeadSnapshot();
}
function tp(a, l, r) {
  a.translate = Nt(l.translate, 0, r), a.scale = Nt(l.scale, 1, r), a.origin = l.origin, a.originPoint = l.originPoint;
}
function ep(a, l, r, o) {
  a.min = Nt(l.min, r.min, o), a.max = Nt(l.max, r.max, o);
}
function G2(a, l, r, o) {
  ep(a.x, l.x, r.x, o), ep(a.y, l.y, r.y, o);
}
function X2(a) {
  return a.animationValues && a.animationValues.opacityExit !== void 0;
}
const Q2 = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, np = (a) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(a), ip = np("applewebkit/") && !np("chrome/") ? Math.round : Pe;
function ap(a) {
  a.min = ip(a.min), a.max = ip(a.max);
}
function Z2(a) {
  ap(a.x), ap(a.y);
}
function Xv(a, l, r) {
  return a === "position" || a === "preserve-aspect" && !h2(Kg(l), Kg(r), 0.2);
}
function K2(a) {
  var l;
  return a !== a.root && ((l = a.scroll) == null ? void 0 : l.wasRoot);
}
const J2 = Gv({
  attachResizeListener: (a, l) => au(a, "resize", l),
  measureScroll: () => {
    var a, l;
    return {
      x: document.documentElement.scrollLeft || ((a = document.body) == null ? void 0 : a.scrollLeft) || 0,
      y: document.documentElement.scrollTop || ((l = document.body) == null ? void 0 : l.scrollTop) || 0
    };
  },
  checkIsScrollRoot: () => !0
}), mf = {
  current: void 0
}, Qv = Gv({
  measureScroll: (a) => ({
    x: a.scrollLeft,
    y: a.scrollTop
  }),
  defaultParent: () => {
    if (!mf.current) {
      const a = new J2({});
      a.mount(window), a.setOptions({ layoutScroll: !0 }), mf.current = a;
    }
    return mf.current;
  },
  resetTransform: (a, l) => {
    a.style.transform = l !== void 0 ? l : "none";
  },
  checkIsScrollRoot: (a) => window.getComputedStyle(a).position === "fixed"
}), Sh = Z.createContext({
  transformPagePoint: (a) => a,
  isStatic: !1,
  reducedMotion: "never"
});
function lp(a, l) {
  if (typeof a == "function")
    return a(l);
  a != null && (a.current = l);
}
function F2(...a) {
  return (l) => {
    let r = !1;
    const o = a.map((c) => {
      const d = lp(c, l);
      return !r && typeof d == "function" && (r = !0), d;
    });
    if (r)
      return () => {
        for (let c = 0; c < o.length; c++) {
          const d = o[c];
          typeof d == "function" ? d() : lp(a[c], null);
        }
      };
  };
}
function P2(...a) {
  return Z.useCallback(F2(...a), a);
}
class k2 extends Z.Component {
  getSnapshotBeforeUpdate(l) {
    const r = this.props.childRef.current;
    if (Js(r) && l.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const o = r.offsetParent, c = Js(o) && o.offsetWidth || 0, d = Js(o) && o.offsetHeight || 0, h = getComputedStyle(r), m = this.props.sizeRef.current;
      m.height = parseFloat(h.height), m.width = parseFloat(h.width), m.top = r.offsetTop, m.left = r.offsetLeft, m.right = c - m.width - m.left, m.bottom = d - m.height - m.top, m.direction = h.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function W2({ children: a, isPresent: l, anchorX: r, anchorY: o, root: c, pop: d }) {
  var b;
  const h = Z.useId(), m = Z.useRef(null), v = Z.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: S } = Z.useContext(Sh), p = d !== !1 ? ((b = a.props) == null ? void 0 : b.ref) ?? (a == null ? void 0 : a.ref) : void 0, g = P2(m, p);
  return Z.useInsertionEffect(() => {
    const { width: R, height: _, top: B, left: N, right: w, bottom: j, direction: Y } = v.current;
    if (l || d === !1 || !m.current || !R || !_)
      return;
    const q = Y === "rtl", $ = r === "left" ? q ? `right: ${w}` : `left: ${N}` : q ? `left: ${N}` : `right: ${w}`, st = o === "bottom" ? `bottom: ${j}` : `top: ${B}`;
    m.current.dataset.motionPopId = h;
    const Q = document.createElement("style");
    S && (Q.nonce = S);
    const L = c ?? document.head;
    return L.appendChild(Q), Q.sheet && Q.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${R}px !important;
            height: ${_}px !important;
            ${$}px !important;
            ${st}px !important;
          }
        `), () => {
      var it;
      (it = m.current) == null || it.removeAttribute("data-motion-pop-id"), L.contains(Q) && L.removeChild(Q);
    };
  }, [l]), he.jsx(k2, { isPresent: l, childRef: m, sizeRef: v, pop: d, children: d === !1 ? a : Z.cloneElement(a, { ref: g }) });
}
const $2 = ({ children: a, initial: l, isPresent: r, onExitComplete: o, custom: c, presenceAffectsLayout: d, mode: h, anchorX: m, anchorY: v, root: S }) => {
  const p = Ff(I2), g = Z.useId(), b = Z.useRef(r), R = Z.useRef(o);
  Pf(() => {
    b.current = r, R.current = o;
  });
  let _ = !0, B = Z.useMemo(() => (_ = !1, {
    id: g,
    initial: l,
    isPresent: r,
    custom: c,
    onExitComplete: (N) => {
      p.set(N, !0);
      for (const w of p.values())
        if (!w)
          return;
      o && o();
    },
    register: (N) => (p.set(N, !1), () => {
      var w;
      p.delete(N), !b.current && !p.size && ((w = R.current) == null || w.call(R));
    })
  }), [r, p, o]);
  return d && _ && (B = { ...B }), Z.useMemo(() => {
    p.forEach((N, w) => p.set(w, !1));
  }, [r]), Z.useEffect(() => {
    !r && !p.size && o && o();
  }, [r]), a = he.jsx(W2, { pop: h === "popLayout", isPresent: r, anchorX: m, anchorY: v, root: S, children: a }), he.jsx(co.Provider, { value: B, children: a });
};
function I2() {
  return /* @__PURE__ */ new Map();
}
function Zv(a = !0) {
  const l = Z.useContext(co);
  if (l === null)
    return [!0, null];
  const { isPresent: r, onExitComplete: o, register: c } = l, d = Z.useId();
  Z.useEffect(() => {
    if (a)
      return c(d);
  }, [a]);
  const h = Z.useCallback(() => a && o && o(d), [d, o, a]);
  return !r && o ? [!1, h] : [!0];
}
const Gs = (a) => a.key || "";
function up(a) {
  const l = [];
  return Z.Children.forEach(a, (r) => {
    Z.isValidElement(r) && l.push(r);
  }), l;
}
const t3 = ({ children: a, custom: l, initial: r = !0, onExitComplete: o, presenceAffectsLayout: c = !0, mode: d = "sync", propagate: h = !1, anchorX: m = "left", anchorY: v = "top", root: S }) => {
  const [p, g] = Zv(h), b = Z.useMemo(() => up(a), [a]), R = h && !p ? [] : b.map(Gs), _ = Z.useRef(!0), B = Z.useRef(b), N = Ff(() => /* @__PURE__ */ new Map()), w = Z.useRef(/* @__PURE__ */ new Set()), [j, Y] = Z.useState(b), [q, $] = Z.useState(b);
  Pf(() => {
    _.current = !1, B.current = b;
    for (let L = 0; L < q.length; L++) {
      const it = Gs(q[L]);
      R.includes(it) ? (N.delete(it), w.current.delete(it)) : N.get(it) !== !0 && N.set(it, !1);
    }
  }, [q, R.length, R.join("-")]);
  const st = [];
  if (b !== j) {
    let L = [...b];
    for (let it = 0; it < q.length; it++) {
      const k = q[it], dt = Gs(k);
      R.includes(dt) || (L.splice(it, 0, k), st.push(k));
    }
    return d === "wait" && st.length && (L = st), $(up(L)), Y(b), null;
  }
  const { forceRender: Q } = Z.useContext(Jf);
  return he.jsx(he.Fragment, { children: q.map((L) => {
    const it = Gs(L), k = h && !p ? !1 : b === q || R.includes(it), dt = () => {
      if (w.current.has(it))
        return;
      if (N.has(it))
        w.current.add(it), N.set(it, !0);
      else
        return;
      let Et = !0;
      N.forEach((kt) => {
        kt || (Et = !1);
      }), Et && (Q == null || Q(), $(B.current), h && (g == null || g()), o && o());
    };
    return he.jsx($2, { isPresent: k, initial: !_.current || r ? void 0 : !1, custom: l, presenceAffectsLayout: c, mode: d, root: S, onExitComplete: k ? void 0 : dt, anchorX: m, anchorY: v, children: L }, it);
  }) });
}, Kv = Z.createContext({ strict: !1 }), sp = {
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
let op = !1;
function e3() {
  if (op)
    return;
  const a = {};
  for (const l in sp)
    a[l] = {
      isEnabled: (r) => sp[l].some((o) => !!r[o])
    };
  Ev(a), op = !0;
}
function Jv() {
  return e3(), LA();
}
function n3(a) {
  const l = Jv();
  for (const r in a)
    l[r] = {
      ...l[r],
      ...a[r]
    };
  Ev(l);
}
const i3 = /* @__PURE__ */ new Set([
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
function ro(a) {
  return a.startsWith("while") || a.startsWith("drag") && a !== "draggable" || a.startsWith("layout") || a.startsWith("onTap") || a.startsWith("onPan") || a.startsWith("onLayout") || i3.has(a);
}
let Fv = (a) => !ro(a);
function a3(a) {
  typeof a == "function" && (Fv = (l) => l.startsWith("on") ? !ro(l) : a(l));
}
try {
  a3(require("@emotion/is-prop-valid").default);
} catch {
}
function l3(a, l, r) {
  const o = {};
  for (const c in a)
    c === "values" && typeof a.values == "object" || de(a[c]) || (Fv(c) || r === !0 && ro(c) || !l && !ro(c) || // If trying to use native HTML drag events, forward drag listeners
    a.draggable && c.startsWith("onDrag")) && (o[c] = a[c]);
  return o;
}
const yo = /* @__PURE__ */ Z.createContext({});
function u3(a, l) {
  if (mo(a)) {
    const { initial: r, animate: o } = a;
    return {
      initial: r === !1 || iu(r) ? r : void 0,
      animate: iu(o) ? o : void 0
    };
  }
  return a.inherit !== !1 ? l : {};
}
function s3(a) {
  const { initial: l, animate: r } = u3(a, Z.useContext(yo));
  return Z.useMemo(() => ({ initial: l, animate: r }), [rp(l), rp(r)]);
}
function rp(a) {
  return Array.isArray(a) ? a.join(" ") : a;
}
const Th = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Pv(a, l, r) {
  for (const o in l)
    !de(l[o]) && !Rv(o, r) && (a[o] = l[o]);
}
function o3({ transformTemplate: a }, l) {
  return Z.useMemo(() => {
    const r = Th();
    return ph(r, l, a), Object.assign({}, r.vars, r.style);
  }, [l]);
}
function r3(a, l) {
  const r = a.style || {}, o = {};
  return Pv(o, r, a), Object.assign(o, o3(a, l)), o;
}
function c3(a, l) {
  const r = {}, o = r3(a, l);
  return a.drag && a.dragListener !== !1 && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = a.drag === !0 ? "none" : `pan-${a.drag === "x" ? "y" : "x"}`), a.tabIndex === void 0 && (a.onTap || a.onTapStart || a.whileTap) && (r.tabIndex = 0), r.style = o, r;
}
const kv = () => ({
  ...Th(),
  attrs: {}
});
function f3(a, l, r, o) {
  const c = Z.useMemo(() => {
    const d = kv();
    return zv(d, l, Nv(o), a.transformTemplate, a.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [l]);
  if (a.style) {
    const d = {};
    Pv(d, a.style, a), c.style = { ...d, ...c.style };
  }
  return c;
}
const h3 = [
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
function bh(a) {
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
      !!(h3.indexOf(a) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(a))
    )
  );
}
function d3(a, l, r, { latestValues: o }, c, d = !1, h) {
  const v = (h ?? bh(a) ? f3 : c3)(l, o, c, a), S = l3(l, typeof a == "string", d), p = a !== Z.Fragment ? { ...S, ...v, ref: r } : {}, { children: g } = l, b = Z.useMemo(() => de(g) ? g.get() : g, [g]);
  return Z.createElement(a, {
    ...p,
    children: b
  });
}
function m3({ scrapeMotionValuesFromProps: a, createRenderState: l }, r, o, c) {
  return {
    latestValues: y3(r, o, c, a),
    renderState: l()
  };
}
function y3(a, l, r, o) {
  const c = {}, d = o(a, {});
  for (const b in d)
    c[b] = $s(d[b]);
  let { initial: h, animate: m } = a;
  const v = mo(a), S = Tv(a);
  l && S && !v && a.inherit !== !1 && (h === void 0 && (h = l.initial), m === void 0 && (m = l.animate));
  let p = r ? r.initial === !1 : !1;
  p = p || h === !1;
  const g = p ? m : h;
  if (g && typeof g != "boolean" && !ho(g)) {
    const b = Array.isArray(g) ? g : [g];
    for (let R = 0; R < b.length; R++) {
      const _ = rh(a, b[R]);
      if (_) {
        const { transitionEnd: B, transition: N, ...w } = _;
        for (const j in w) {
          let Y = w[j];
          if (Array.isArray(Y)) {
            const q = p ? Y.length - 1 : 0;
            Y = Y[q];
          }
          Y !== null && (c[j] = Y);
        }
        for (const j in B)
          c[j] = B[j];
      }
    }
  }
  return c;
}
const Wv = (a) => (l, r) => {
  const o = Z.useContext(yo), c = Z.useContext(co), d = () => m3(a, l, o, c);
  return r ? d() : Ff(d);
}, g3 = /* @__PURE__ */ Wv({
  scrapeMotionValuesFromProps: vh,
  createRenderState: Th
}), p3 = /* @__PURE__ */ Wv({
  scrapeMotionValuesFromProps: Vv,
  createRenderState: kv
}), v3 = Symbol.for("motionComponentSymbol");
function S3(a, l, r) {
  const o = Z.useRef(r);
  Z.useInsertionEffect(() => {
    o.current = r;
  });
  const c = Z.useRef(null);
  return Z.useCallback((d) => {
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
const $v = Z.createContext({});
function Xa(a) {
  return a && typeof a == "object" && Object.prototype.hasOwnProperty.call(a, "current");
}
function T3(a, l, r, o, c, d) {
  var Y, q;
  const { visualElement: h } = Z.useContext(yo), m = Z.useContext(Kv), v = Z.useContext(co), S = Z.useContext(Sh), p = S.reducedMotion, g = S.skipAnimations, b = Z.useRef(null), R = Z.useRef(!1);
  o = o || m.renderer, !b.current && o && (b.current = o(a, {
    visualState: l,
    parent: h,
    props: r,
    presenceContext: v,
    blockInitialAnimation: v ? v.initial === !1 : !1,
    reducedMotionConfig: p,
    skipAnimations: g,
    isSVG: d
  }), R.current && b.current && (b.current.manuallyAnimateOnMount = !0));
  const _ = b.current, B = Z.useContext($v);
  _ && !_.projection && c && (_.type === "html" || _.type === "svg") && b3(b.current, r, c, B);
  const N = Z.useRef(!1);
  Z.useInsertionEffect(() => {
    _ && N.current && _.update(r, v);
  });
  const w = r[ov], j = Z.useRef(!!w && typeof window < "u" && !((Y = window.MotionHandoffIsComplete) != null && Y.call(window, w)) && ((q = window.MotionHasOptimisedAnimation) == null ? void 0 : q.call(window, w)));
  return Pf(() => {
    R.current = !0, _ && (N.current = !0, window.MotionIsMounted = !0, _.updateFeatures(), _.scheduleRenderMicrotask(), j.current && _.animationState && _.animationState.animateChanges());
  }), Z.useEffect(() => {
    _ && (!j.current && _.animationState && _.animationState.animateChanges(), j.current && (queueMicrotask(() => {
      var $;
      ($ = window.MotionHandoffMarkAsComplete) == null || $.call(window, w);
    }), j.current = !1), _.enteringChildren = void 0);
  }), _;
}
function b3(a, l, r, o) {
  const { layoutId: c, layout: d, drag: h, dragConstraints: m, layoutScroll: v, layoutRoot: S, layoutAnchor: p, layoutCrossfade: g } = l;
  a.projection = new r(a.latestValues, l["data-framer-portal-id"] ? void 0 : Iv(a.parent)), a.projection.setOptions({
    layoutId: c,
    layout: d,
    alwaysMeasureLayout: !!h || m && Xa(m),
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
function Iv(a) {
  if (a)
    return a.options.allowProjection !== !1 ? a.projection : Iv(a.parent);
}
function yf(a, { forwardMotionProps: l = !1, type: r } = {}, o, c) {
  o && n3(o);
  const d = r ? r === "svg" : bh(a), h = d ? p3 : g3;
  function m(S, p) {
    let g;
    const b = {
      ...Z.useContext(Sh),
      ...S,
      layoutId: E3(S)
    }, { isStatic: R } = b, _ = s3(S), B = h(S, R);
    if (!R && typeof window < "u") {
      A3();
      const N = M3(b);
      g = N.MeasureLayout, _.visualElement = T3(a, B, b, c, N.ProjectionNode, d);
    }
    return he.jsxs(yo.Provider, { value: _, children: [g && _.visualElement ? he.jsx(g, { visualElement: _.visualElement, ...b }) : null, d3(a, S, S3(B, _.visualElement, p), B, R, l, d)] });
  }
  m.displayName = `motion.${typeof a == "string" ? a : `create(${a.displayName ?? a.name ?? ""})`}`;
  const v = Z.forwardRef(m);
  return v[v3] = a, v;
}
function E3({ layoutId: a }) {
  const l = Z.useContext(Jf).id;
  return l && a !== void 0 ? l + "-" + a : a;
}
function A3(a, l) {
  Z.useContext(Kv).strict;
}
function M3(a) {
  const l = Jv(), { drag: r, layout: o } = l;
  if (!r && !o)
    return {};
  const c = { ...r, ...o };
  return {
    MeasureLayout: r != null && r.isEnabled(a) || o != null && o.isEnabled(a) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode
  };
}
function D3(a, l) {
  if (typeof Proxy > "u")
    return yf;
  const r = /* @__PURE__ */ new Map(), o = (d, h) => yf(d, h, a, l), c = (d, h) => o(d, h);
  return new Proxy(c, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, h) => h === "create" ? o : (r.has(h) || r.set(h, yf(h, void 0, a, l)), r.get(h))
  });
}
const C3 = (a, l) => l.isSVG ?? bh(a) ? new e2(l) : new PA(l, {
  allowProjection: a !== Z.Fragment
});
class x3 extends bi {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(l) {
    super(l), l.animationState || (l.animationState = u2(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    ho(l) && (this.unmountControls = l.subscribe(this.node));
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
let O3 = 0;
class R3 extends bi {
  constructor() {
    super(...arguments), this.id = O3++, this.isExitComplete = !1;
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
          const v = Wi(this.node, h, m);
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
const z3 = {
  animation: {
    Feature: x3
  },
  exit: {
    Feature: R3
  }
};
function ru(a) {
  return {
    point: {
      x: a.pageX,
      y: a.pageY
    }
  };
}
const _3 = (a) => (l) => dh(l) && a(l, ru(l));
function tu(a, l, r, o) {
  return au(a, l, _3(r), o);
}
const t1 = ({ current: a }) => a ? a.ownerDocument.defaultView : null, cp = (a, l) => Math.abs(a - l);
function N3(a, l) {
  const r = cp(a.x, l.x), o = cp(a.y, l.y);
  return Math.sqrt(r ** 2 + o ** 2);
}
const fp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class e1 {
  constructor(l, r, { transformPagePoint: o, contextWindow: c = window, dragSnapToOrigin: d = !1, distanceThreshold: h = 3, element: m } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (_) => {
      this.handleScroll(_.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Xs(this.lastRawMoveEventInfo, this.transformPagePoint));
      const _ = gf(this.lastMoveEventInfo, this.history), B = this.startEvent !== null, N = N3(_.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!B && !N)
        return;
      const { point: w } = _, { timestamp: j } = fe;
      this.history.push({ ...w, timestamp: j });
      const { onStart: Y, onMove: q } = this.handlers;
      B || (Y && Y(this.lastMoveEvent, _), this.startEvent = this.lastMoveEvent), q && q(this.lastMoveEvent, _);
    }, this.handlePointerMove = (_, B) => {
      this.lastMoveEvent = _, this.lastRawMoveEventInfo = B, this.lastMoveEventInfo = Xs(B, this.transformPagePoint), Vt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (_, B) => {
      this.end();
      const { onEnd: N, onSessionEnd: w, resumeAnimation: j } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && j && j(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const Y = gf(_.type === "pointercancel" ? this.lastMoveEventInfo : Xs(B, this.transformPagePoint), this.history);
      this.startEvent && N && N(_, Y), w && w(_, Y);
    }, !dh(l))
      return;
    this.dragSnapToOrigin = d, this.handlers = r, this.transformPagePoint = o, this.distanceThreshold = h, this.contextWindow = c || window;
    const v = ru(l), S = Xs(v, this.transformPagePoint), { point: p } = S, { timestamp: g } = fe;
    this.history = [{ ...p, timestamp: g }];
    const { onSessionStart: b } = r;
    b && b(l, gf(S, this.history));
    const R = { passive: !0, capture: !0 };
    this.removeListeners = uu(tu(this.contextWindow, "pointermove", this.handlePointerMove, R), tu(this.contextWindow, "pointerup", this.handlePointerUp, R), tu(this.contextWindow, "pointercancel", this.handlePointerUp, R)), m && this.startScrollTracking(m);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(l) {
    let r = l.parentElement;
    for (; r; ) {
      const o = getComputedStyle(r);
      (fp.has(o.overflowX) || fp.has(o.overflowY)) && this.scrollPositions.set(r, {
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
    d.x === 0 && d.y === 0 || (o ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(l, c), Vt.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Ti(this.updatePoint);
  }
}
function Xs(a, l) {
  return l ? { point: l(a.point) } : a;
}
function hp(a, l) {
  return { x: a.x - l.x, y: a.y - l.y };
}
function gf({ point: a }, l) {
  return {
    point: a,
    delta: hp(a, n1(l)),
    offset: hp(a, V3(l)),
    velocity: U3(l, 0.1)
  };
}
function V3(a) {
  return a[0];
}
function n1(a) {
  return a[a.length - 1];
}
function U3(a, l) {
  if (a.length < 2)
    return { x: 0, y: 0 };
  let r = a.length - 1, o = null;
  const c = n1(a);
  for (; r >= 0 && (o = a[r], !(c.timestamp - o.timestamp > /* @__PURE__ */ xe(l))); )
    r--;
  if (!o)
    return { x: 0, y: 0 };
  o === a[0] && a.length > 2 && c.timestamp - o.timestamp > /* @__PURE__ */ xe(l) * 2 && (o = a[1]);
  const d = /* @__PURE__ */ Fe(c.timestamp - o.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const h = {
    x: (c.x - o.x) / d,
    y: (c.y - o.y) / d
  };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function B3(a, { min: l, max: r }, o) {
  return l !== void 0 && a < l ? a = o ? Nt(l, a, o.min) : Math.max(a, l) : r !== void 0 && a > r && (a = o ? Nt(r, a, o.max) : Math.min(a, r)), a;
}
function dp(a, l, r) {
  return {
    min: l !== void 0 ? a.min + l : void 0,
    max: r !== void 0 ? a.max + r - (a.max - a.min) : void 0
  };
}
function w3(a, { top: l, left: r, bottom: o, right: c }) {
  return {
    x: dp(a.x, r, c),
    y: dp(a.y, l, o)
  };
}
function mp(a, l) {
  let r = l.min - a.min, o = l.max - a.max;
  return l.max - l.min < a.max - a.min && ([r, o] = [o, r]), { min: r, max: o };
}
function H3(a, l) {
  return {
    x: mp(a.x, l.x),
    y: mp(a.y, l.y)
  };
}
function L3(a, l) {
  let r = 0.5;
  const o = Te(a), c = Te(l);
  return c > o ? r = /* @__PURE__ */ eu(l.min, l.max - o, a.min) : o > c && (r = /* @__PURE__ */ eu(a.min, a.max - c, l.min)), An(0, 1, r);
}
function j3(a, l) {
  const r = {};
  return l.min !== void 0 && (r.min = l.min - a.min), l.max !== void 0 && (r.max = l.max - a.min), r;
}
const Qf = 0.35;
function Y3(a = Qf) {
  return a === !1 ? a = 0 : a === !0 && (a = Qf), {
    x: yp(a, "left", "right"),
    y: yp(a, "top", "bottom")
  };
}
function yp(a, l, r) {
  return {
    min: gp(a, l),
    max: gp(a, r)
  };
}
function gp(a, l) {
  return typeof a == "number" ? a : a[l] || 0;
}
const q3 = /* @__PURE__ */ new WeakMap();
class G3 {
  constructor(l) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Pt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = l;
  }
  start(l, { snapToCursor: r = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1)
      return;
    const d = (g) => {
      r && this.snapToCursor(ru(g).point), this.stopAnimation();
    }, h = (g, b) => {
      const { drag: R, dragPropagation: _, onDragStart: B } = this.getProps();
      if (R && !_ && (this.openDragLock && this.openDragLock(), this.openDragLock = mA(R), !this.openDragLock))
        return;
      this.latestPointerEvent = g, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Tn((w) => {
        let j = this.getAxisMotionValue(w).get() || 0;
        if (En.test(j)) {
          const { projection: Y } = this.visualElement;
          if (Y && Y.layout) {
            const q = Y.layout.layoutBox[w];
            q && (j = Te(q) * (parseFloat(j) / 100));
          }
        }
        this.originPoint[w] = j;
      }), B && Vt.update(() => B(g, b), !1, !0), Uf(this.visualElement, "transform");
      const { animationState: N } = this.visualElement;
      N && N.setActive("whileDrag", !0);
    }, m = (g, b) => {
      this.latestPointerEvent = g, this.latestPanInfo = b;
      const { dragPropagation: R, dragDirectionLock: _, onDirectionLock: B, onDrag: N } = this.getProps();
      if (!R && !this.openDragLock)
        return;
      const { offset: w } = b;
      if (_ && this.currentDirection === null) {
        this.currentDirection = Q3(w), this.currentDirection !== null && B && B(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, w), this.updateAxis("y", b.point, w), this.visualElement.render(), N && Vt.update(() => N(g, b), !1, !0);
    }, v = (g, b) => {
      this.latestPointerEvent = g, this.latestPanInfo = b, this.stop(g, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, S = () => {
      const { dragSnapToOrigin: g } = this.getProps();
      (g || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: p } = this.getProps();
    this.panSession = new e1(l, {
      onSessionStart: d,
      onStart: h,
      onMove: m,
      onSessionEnd: v,
      resumeAnimation: S
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: p,
      distanceThreshold: o,
      contextWindow: t1(this.visualElement),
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
    m && Vt.postRender(() => m(o, c));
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
    if (!o || !Qs(l, c, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + o[l];
    this.constraints && this.constraints[l] && (h = B3(h, this.constraints[l], this.elastic[l])), d.set(h);
  }
  resolveConstraints() {
    var d;
    const { dragConstraints: l, dragElastic: r } = this.getProps(), o = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (d = this.visualElement.projection) == null ? void 0 : d.layout, c = this.constraints;
    l && Xa(l) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : l && o ? this.constraints = w3(o.layoutBox, l) : this.constraints = !1, this.elastic = Y3(r), c !== this.constraints && !Xa(l) && o && this.constraints && !this.hasMutatedConstraints && Tn((h) => {
      this.constraints !== !1 && this.getAxisMotionValue(h) && (this.constraints[h] = j3(o.layoutBox[h], this.constraints[h]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: r } = this.getProps();
    if (!l || !Xa(l))
      return !1;
    const o = l.current;
    vi(o !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: c } = this.visualElement;
    if (!c || !c.layout)
      return !1;
    c.root && (c.root.scroll = void 0, c.root.updateScroll());
    const d = XA(o, c.root, this.visualElement.getTransformPagePoint());
    let h = H3(c.layout.layoutBox, d);
    if (r) {
      const m = r(YA(h));
      this.hasMutatedConstraints = !!m, m && (h = Mv(m));
    }
    return h;
  }
  startAnimation(l) {
    const { drag: r, dragMomentum: o, dragElastic: c, dragTransition: d, dragSnapToOrigin: h, onDragTransitionEnd: m } = this.getProps(), v = this.constraints || {}, S = Tn((p) => {
      if (!Qs(p, r, this.currentDirection))
        return;
      let g = v && v[p] || {};
      (h === !0 || h === p) && (g = { min: 0, max: 0 });
      const b = c ? 200 : 1e6, R = c ? 40 : 1e7, _ = {
        type: "inertia",
        velocity: o ? l[p] : 0,
        bounceStiffness: b,
        bounceDamping: R,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...d,
        ...g
      };
      return this.startAxisValueAnimation(p, _);
    });
    return Promise.all(S).then(m);
  }
  startAxisValueAnimation(l, r) {
    const o = this.getAxisMotionValue(l);
    return Uf(this.visualElement, l), o.start(oh(l, o, 0, r, this.visualElement, !1));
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
      if (!Qs(r, o, this.currentDirection))
        return;
      const { projection: c } = this.visualElement, d = this.getAxisMotionValue(r);
      if (c && c.layout) {
        const { min: h, max: m } = c.layout.layoutBox[r], v = d.get() || 0;
        d.set(l[r] - Nt(h, m, 0.5) + v);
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
    if (!Xa(r) || !o || !this.constraints)
      return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Tn((h) => {
      const m = this.getAxisMotionValue(h);
      if (m && this.constraints !== !1) {
        const v = m.get();
        c[h] = L3({ min: v, max: v }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", o.root && o.root.updateScroll(), o.updateLayout(), this.constraints = !1, this.resolveConstraints(), Tn((h) => {
      if (!Qs(h, l, null))
        return;
      const m = this.getAxisMotionValue(h), { min: v, max: S } = this.constraints[h];
      m.set(Nt(v, S, c[h]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    q3.set(this.visualElement, this);
    const l = this.visualElement.current, r = tu(l, "pointerdown", (S) => {
      const { drag: p, dragListener: g = !0 } = this.getProps(), b = S.target, R = b !== l && TA(b);
      p && g && !R && this.start(S);
    });
    let o;
    const c = () => {
      const { dragConstraints: S } = this.getProps();
      Xa(S) && S.current && (this.constraints = this.resolveRefConstraints(), o || (o = X3(l, S.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, h = d.addEventListener("measure", c);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), Vt.read(c);
    const m = au(window, "resize", () => this.scalePositionWithinConstraints()), v = d.addEventListener("didUpdate", (({ delta: S, hasLayoutChanged: p }) => {
      this.isDragging && p && (Tn((g) => {
        const b = this.getAxisMotionValue(g);
        b && (this.originPoint[g] += S[g].translate, b.set(b.get() + S[g].translate));
      }), this.visualElement.render());
    }));
    return () => {
      m(), r(), h(), v && v(), o && o();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(), { drag: r = !1, dragDirectionLock: o = !1, dragPropagation: c = !1, dragConstraints: d = !1, dragElastic: h = Qf, dragMomentum: m = !0 } = l;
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
function pp(a) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    a();
  };
}
function X3(a, l, r) {
  const o = Mg(a, pp(r)), c = Mg(l, pp(r));
  return () => {
    o(), c();
  };
}
function Qs(a, l, r) {
  return (l === !0 || l === a) && (r === null || r === a);
}
function Q3(a, l = 10) {
  let r = null;
  return Math.abs(a.y) > l ? r = "y" : Math.abs(a.x) > l && (r = "x"), r;
}
class Z3 extends bi {
  constructor(l) {
    super(l), this.removeGroupControls = Pe, this.removeListeners = Pe, this.controls = new G3(l);
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Pe;
  }
  update() {
    const { dragControls: l } = this.node.getProps(), { dragControls: r } = this.node.prevProps || {};
    l !== r && (this.removeGroupControls(), l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const pf = (a) => (l, r) => {
  a && Vt.update(() => a(l, r), !1, !0);
};
class K3 extends bi {
  constructor() {
    super(...arguments), this.removePointerDownListener = Pe;
  }
  onPointerDown(l) {
    this.session = new e1(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: t1(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: l, onPanStart: r, onPan: o, onPanEnd: c } = this.node.getProps();
    return {
      onSessionStart: pf(l),
      onStart: pf(r),
      onMove: pf(o),
      onEnd: (d, h) => {
        delete this.session, c && Vt.postRender(() => c(d, h));
      }
    };
  }
  mount() {
    this.removePointerDownListener = tu(this.node.current, "pointerdown", (l) => this.onPointerDown(l));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let vf = !1;
class J3 extends Z.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o, layoutId: c } = this.props, { projection: d } = l;
    d && (r.group && r.group.add(d), o && o.register && c && o.register(d), vf && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Is.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(l) {
    const { layoutDependency: r, visualElement: o, drag: c, isPresent: d } = this.props, { projection: h } = o;
    return h && (h.isPresent = d, l.layoutDependency !== r && h.setOptions({
      ...h.options,
      layoutDependency: r
    }), vf = !0, c || l.layoutDependency !== r || r === void 0 || l.isPresent !== d ? h.willUpdate() : this.safeToRemove(), l.isPresent !== d && (d ? h.promote() : h.relegate() || Vt.postRender(() => {
      const m = h.getStack();
      (!m || !m.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: l, layoutAnchor: r } = this.props, { projection: o } = l;
    o && (o.options.layoutAnchor = r, o.root.didUpdate(), hh.postRender(() => {
      !o.currentAnimation && o.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: l, layoutGroup: r, switchLayoutGroup: o } = this.props, { projection: c } = l;
    vf = !0, c && (c.scheduleCheckAfterUnmount(), r && r.group && r.group.remove(c), o && o.deregister && o.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function i1(a) {
  const [l, r] = Zv(), o = Z.useContext(Jf);
  return he.jsx(J3, { ...a, layoutGroup: o, switchLayoutGroup: Z.useContext($v), isPresent: l, safeToRemove: r });
}
const F3 = {
  pan: {
    Feature: K3
  },
  drag: {
    Feature: Z3,
    ProjectionNode: Qv,
    MeasureLayout: i1
  }
};
function vp(a, l, r) {
  const { props: o } = a;
  a.animationState && o.whileHover && a.animationState.setActive("whileHover", r === "Start");
  const c = "onHover" + r, d = o[c];
  d && Vt.postRender(() => d(l, ru(l)));
}
class P3 extends bi {
  mount() {
    const { current: l } = this.node;
    l && (this.unmount = gA(l, (r, o) => (vp(this.node, o, "Start"), (c) => vp(this.node, c, "End"))));
  }
  unmount() {
  }
}
class k3 extends bi {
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
    this.unmount = uu(au(this.node.current, "focus", () => this.onFocus()), au(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Sp(a, l, r) {
  const { props: o } = a;
  if (a.current instanceof HTMLButtonElement && a.current.disabled)
    return;
  a.animationState && o.whileTap && a.animationState.setActive("whileTap", r === "Start");
  const c = "onTap" + (r === "End" ? "" : r), d = o[c];
  d && Vt.postRender(() => d(l, ru(l)));
}
class W3 extends bi {
  mount() {
    const { current: l } = this.node;
    if (!l)
      return;
    const { globalTapTarget: r, propagate: o } = this.node.props;
    this.unmount = EA(l, (c, d) => (Sp(this.node, d, "Start"), (h, { success: m }) => Sp(this.node, h, m ? "End" : "Cancel")), {
      useGlobalTarget: r,
      stopPropagation: (o == null ? void 0 : o.tap) === !1
    });
  }
  unmount() {
  }
}
const Zf = /* @__PURE__ */ new WeakMap(), Sf = /* @__PURE__ */ new WeakMap(), $3 = (a) => {
  const l = Zf.get(a.target);
  l && l(a);
}, I3 = (a) => {
  a.forEach($3);
};
function tM({ root: a, ...l }) {
  const r = a || document;
  Sf.has(r) || Sf.set(r, {});
  const o = Sf.get(r), c = JSON.stringify(l);
  return o[c] || (o[c] = new IntersectionObserver(I3, { root: a, ...l })), o[c];
}
function eM(a, l, r) {
  const o = tM(l);
  return Zf.set(a, r), o.observe(a), () => {
    Zf.delete(a), o.unobserve(a);
  };
}
const nM = {
  some: 0,
  all: 1
};
class iM extends bi {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    var v;
    (v = this.stopObserver) == null || v.call(this);
    const { viewport: l = {} } = this.node.getProps(), { root: r, margin: o, amount: c = "some", once: d } = l, h = {
      root: r ? r.current : void 0,
      rootMargin: o,
      threshold: typeof c == "number" ? c : nM[c]
    }, m = (S) => {
      const { isIntersecting: p } = S;
      if (this.isInView === p || (this.isInView = p, d && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: g, onViewportLeave: b } = this.node.getProps(), R = p ? g : b;
      R && R(S);
    };
    this.stopObserver = eM(this.node.current, h, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: l, prevProps: r } = this.node;
    ["amount", "margin", "root"].some(aM(l, r)) && this.startObserver();
  }
  unmount() {
    var l;
    (l = this.stopObserver) == null || l.call(this), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function aM({ viewport: a = {} }, { viewport: l = {} } = {}) {
  return (r) => a[r] !== l[r];
}
const lM = {
  inView: {
    Feature: iM
  },
  tap: {
    Feature: W3
  },
  focus: {
    Feature: k3
  },
  hover: {
    Feature: P3
  }
}, uM = {
  layout: {
    ProjectionNode: Qv,
    MeasureLayout: i1
  }
}, sM = {
  ...z3,
  ...lM,
  ...F3,
  ...uM
}, Pl = /* @__PURE__ */ D3(sM, C3), Zs = 1.6, oM = ({ onDone: a }) => {
  const [l, r] = Z.useState(!0);
  return Z.useEffect(() => {
    const o = setTimeout(() => r(!1), 2500);
    return () => clearTimeout(o);
  }, []), /* @__PURE__ */ he.jsx(t3, { onExitComplete: a, children: l && /* @__PURE__ */ he.jsx(
    Pl.div,
    {
      initial: { y: 0 },
      exit: { y: "-100%" },
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
      className: "fixed inset-0 w-full h-screen bg-brand-dark z-[100000] flex items-center justify-center px-6",
      children: /* @__PURE__ */ he.jsxs(
        Pl.div,
        {
          exit: { opacity: 0, scale: 0.95, y: -20 },
          transition: { duration: 0.4, ease: "easeOut" },
          className: "relative",
          children: [
            /* @__PURE__ */ he.jsx(
              Pl.p,
              {
                className: "font-script text-5xl sm:text-6xl md:text-7xl text-brand-light whitespace-nowrap leading-none",
                initial: { clipPath: "inset(0 100% 0 0)" },
                animate: { clipPath: "inset(0 0% 0 0)" },
                transition: { duration: Zs, ease: [0.4, 0, 0.2, 1] },
                children: "Sakshith Gangi"
              }
            ),
            /* @__PURE__ */ he.jsx(
              Pl.span,
              {
                className: "absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand-accent",
                initial: { left: "0%", opacity: 1 },
                animate: { left: "100%", opacity: 0 },
                transition: { duration: Zs, ease: [0.4, 0, 0.2, 1], opacity: { delay: Zs - 0.2, duration: 0.2 } }
              }
            ),
            /* @__PURE__ */ he.jsx(
              "svg",
              {
                className: "absolute -bottom-3 left-0 w-full",
                height: "16",
                viewBox: "0 0 300 16",
                fill: "none",
                preserveAspectRatio: "none",
                children: /* @__PURE__ */ he.jsx(
                  Pl.path,
                  {
                    d: "M3 11 C 70 3, 210 3, 297 8",
                    stroke: "#c29f74",
                    strokeWidth: "2.5",
                    strokeLinecap: "round",
                    initial: { pathLength: 0 },
                    animate: { pathLength: 1 },
                    transition: { delay: Zs - 0.1, duration: 0.5, ease: "easeOut" }
                  }
                )
              }
            )
          ]
        }
      )
    },
    "preloader"
  ) });
}, Tf = document.getElementById("preloader-gate");
if (Tf) {
  const a = rb.createRoot(Tf);
  a.render(
    /* @__PURE__ */ he.jsx(
      oM,
      {
        onDone: () => {
          a.unmount(), Tf.remove();
        }
      }
    )
  );
}
