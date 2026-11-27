var Ym = Object.defineProperty;
var Qm = (i, r, c) => r in i ? Ym(i, r, { enumerable: !0, configurable: !0, writable: !0, value: c }) : i[r] = c;
var ie = (i, r, c) => Qm(i, typeof r != "symbol" ? r + "" : r, c);
function Gm(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var es = { exports: {} }, Ei = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Z1;
function Km() {
  if (Z1) return Ei;
  Z1 = 1;
  var i = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function c(f, s, d) {
    var g = null;
    if (d !== void 0 && (g = "" + d), s.key !== void 0 && (g = "" + s.key), "key" in s) {
      d = {};
      for (var v in s)
        v !== "key" && (d[v] = s[v]);
    } else d = s;
    return s = d.ref, {
      $$typeof: i,
      type: f,
      key: g,
      ref: s !== void 0 ? s : null,
      props: d
    };
  }
  return Ei.Fragment = r, Ei.jsx = c, Ei.jsxs = c, Ei;
}
var k1;
function Xm() {
  return k1 || (k1 = 1, es.exports = Km()), es.exports;
}
var L = Xm();
typeof globalThis.process > "u" && (globalThis.process = { env: { NODE_ENV: "production" } });
var ls = { exports: {} }, Ti = {}, ns = { exports: {} }, as = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var J1;
function Vm() {
  return J1 || (J1 = 1, (function(i) {
    function r(J, tt) {
      var ht = J.length;
      J.push(tt);
      t: for (; 0 < ht; ) {
        var Tt = ht - 1 >>> 1, Dt = J[Tt];
        if (0 < s(Dt, tt))
          J[Tt] = tt, J[ht] = Dt, ht = Tt;
        else break t;
      }
    }
    function c(J) {
      return J.length === 0 ? null : J[0];
    }
    function f(J) {
      if (J.length === 0) return null;
      var tt = J[0], ht = J.pop();
      if (ht !== tt) {
        J[0] = ht;
        t: for (var Tt = 0, Dt = J.length, ve = Dt >>> 1; Tt < ve; ) {
          var te = 2 * (Tt + 1) - 1, Jt = J[te], E = te + 1, G = J[E];
          if (0 > s(Jt, ht))
            E < Dt && 0 > s(G, Jt) ? (J[Tt] = G, J[E] = ht, Tt = E) : (J[Tt] = Jt, J[te] = ht, Tt = te);
          else if (E < Dt && 0 > s(G, ht))
            J[Tt] = G, J[E] = ht, Tt = E;
          else break t;
        }
      }
      return tt;
    }
    function s(J, tt) {
      var ht = J.sortIndex - tt.sortIndex;
      return ht !== 0 ? ht : J.id - tt.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      i.unstable_now = function() {
        return d.now();
      };
    } else {
      var g = Date, v = g.now();
      i.unstable_now = function() {
        return g.now() - v;
      };
    }
    var y = [], S = [], p = 1, m = null, T = 3, j = !1, B = !1, Y = !1, Q = !1, X = typeof setTimeout == "function" ? setTimeout : null, et = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    function ot(J) {
      for (var tt = c(S); tt !== null; ) {
        if (tt.callback === null) f(S);
        else if (tt.startTime <= J)
          f(S), tt.sortIndex = tt.expirationTime, r(y, tt);
        else break;
        tt = c(S);
      }
    }
    function nt(J) {
      if (Y = !1, ot(J), !B)
        if (c(y) !== null)
          B = !0, $ || ($ = !0, xt());
        else {
          var tt = c(S);
          tt !== null && Yt(nt, tt.startTime - J);
        }
    }
    var $ = !1, K = -1, k = 5, yt = -1;
    function st() {
      return Q ? !0 : !(i.unstable_now() - yt < k);
    }
    function dt() {
      if (Q = !1, $) {
        var J = i.unstable_now();
        yt = J;
        var tt = !0;
        try {
          t: {
            B = !1, Y && (Y = !1, et(K), K = -1), j = !0;
            var ht = T;
            try {
              e: {
                for (ot(J), m = c(y); m !== null && !(m.expirationTime > J && st()); ) {
                  var Tt = m.callback;
                  if (typeof Tt == "function") {
                    m.callback = null, T = m.priorityLevel;
                    var Dt = Tt(
                      m.expirationTime <= J
                    );
                    if (J = i.unstable_now(), typeof Dt == "function") {
                      m.callback = Dt, ot(J), tt = !0;
                      break e;
                    }
                    m === c(y) && f(y), ot(J);
                  } else f(y);
                  m = c(y);
                }
                if (m !== null) tt = !0;
                else {
                  var ve = c(S);
                  ve !== null && Yt(
                    nt,
                    ve.startTime - J
                  ), tt = !1;
                }
              }
              break t;
            } finally {
              m = null, T = ht, j = !1;
            }
            tt = void 0;
          }
        } finally {
          tt ? xt() : $ = !1;
        }
      }
    }
    var xt;
    if (typeof W == "function")
      xt = function() {
        W(dt);
      };
    else if (typeof MessageChannel < "u") {
      var it = new MessageChannel(), Kt = it.port2;
      it.port1.onmessage = dt, xt = function() {
        Kt.postMessage(null);
      };
    } else
      xt = function() {
        X(dt, 0);
      };
    function Yt(J, tt) {
      K = X(function() {
        J(i.unstable_now());
      }, tt);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(J) {
      J.callback = null;
    }, i.unstable_forceFrameRate = function(J) {
      0 > J || 125 < J ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < J ? Math.floor(1e3 / J) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, i.unstable_next = function(J) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var tt = 3;
          break;
        default:
          tt = T;
      }
      var ht = T;
      T = tt;
      try {
        return J();
      } finally {
        T = ht;
      }
    }, i.unstable_requestPaint = function() {
      Q = !0;
    }, i.unstable_runWithPriority = function(J, tt) {
      switch (J) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          J = 3;
      }
      var ht = T;
      T = J;
      try {
        return tt();
      } finally {
        T = ht;
      }
    }, i.unstable_scheduleCallback = function(J, tt, ht) {
      var Tt = i.unstable_now();
      switch (typeof ht == "object" && ht !== null ? (ht = ht.delay, ht = typeof ht == "number" && 0 < ht ? Tt + ht : Tt) : ht = Tt, J) {
        case 1:
          var Dt = -1;
          break;
        case 2:
          Dt = 250;
          break;
        case 5:
          Dt = 1073741823;
          break;
        case 4:
          Dt = 1e4;
          break;
        default:
          Dt = 5e3;
      }
      return Dt = ht + Dt, J = {
        id: p++,
        callback: tt,
        priorityLevel: J,
        startTime: ht,
        expirationTime: Dt,
        sortIndex: -1
      }, ht > Tt ? (J.sortIndex = ht, r(S, J), c(y) === null && J === c(S) && (Y ? (et(K), K = -1) : Y = !0, Yt(nt, ht - Tt))) : (J.sortIndex = Dt, r(y, J), B || j || (B = !0, $ || ($ = !0, xt()))), J;
    }, i.unstable_shouldYield = st, i.unstable_wrapCallback = function(J) {
      var tt = T;
      return function() {
        var ht = T;
        T = tt;
        try {
          return J.apply(this, arguments);
        } finally {
          T = ht;
        }
      };
    };
  })(as)), as;
}
var $1;
function Zm() {
  return $1 || ($1 = 1, ns.exports = Vm()), ns.exports;
}
var us = { exports: {} }, _t = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F1;
function km() {
  if (F1) return _t;
  F1 = 1;
  var i = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), m = Symbol.for("react.activity"), T = Symbol.for("react.view_transition"), j = Symbol.iterator;
  function B(E) {
    return E === null || typeof E != "object" ? null : (E = j && E[j] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var Y = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Q = Object.assign, X = {};
  function et(E, G, I) {
    this.props = E, this.context = G, this.refs = X, this.updater = I || Y;
  }
  et.prototype.isReactComponent = {}, et.prototype.setState = function(E, G) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, G, "setState");
  }, et.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function W() {
  }
  W.prototype = et.prototype;
  function ot(E, G, I) {
    this.props = E, this.context = G, this.refs = X, this.updater = I || Y;
  }
  var nt = ot.prototype = new W();
  nt.constructor = ot, Q(nt, et.prototype), nt.isPureReactComponent = !0;
  var $ = Array.isArray;
  function K() {
  }
  var k = { H: null, A: null, T: null, S: null }, yt = Object.prototype.hasOwnProperty;
  function st(E, G, I) {
    var V = I.ref;
    return {
      $$typeof: i,
      type: E,
      key: G,
      ref: V !== void 0 ? V : null,
      props: I
    };
  }
  function dt(E, G) {
    return st(E.type, G, E.props);
  }
  function xt(E) {
    return typeof E == "object" && E !== null && E.$$typeof === i;
  }
  function it(E) {
    var G = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(I) {
      return G[I];
    });
  }
  var Kt = /\/+/g;
  function Yt(E, G) {
    return typeof E == "object" && E !== null && E.key != null ? it("" + E.key) : G.toString(36);
  }
  function J(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(K, K) : (E.status = "pending", E.then(
          function(G) {
            E.status === "pending" && (E.status = "fulfilled", E.value = G);
          },
          function(G) {
            E.status === "pending" && (E.status = "rejected", E.reason = G);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function tt(E, G, I, V, Nt) {
    var mt = typeof E;
    (mt === "undefined" || mt === "boolean") && (E = null);
    var bt = !1;
    if (E === null) bt = !0;
    else
      switch (mt) {
        case "bigint":
        case "string":
        case "number":
          bt = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case i:
            case r:
              bt = !0;
              break;
            case p:
              return bt = E._init, tt(
                bt(E._payload),
                G,
                I,
                V,
                Nt
              );
          }
      }
    if (bt)
      return Nt = Nt(E), bt = V === "" ? "." + Yt(E, 0) : V, $(Nt) ? (I = "", bt != null && (I = bt.replace(Kt, "$&/") + "/"), tt(Nt, G, I, "", function(Ie) {
        return Ie;
      })) : Nt != null && (xt(Nt) && (Nt = dt(
        Nt,
        I + (Nt.key == null || E && E.key === Nt.key ? "" : ("" + Nt.key).replace(
          Kt,
          "$&/"
        ) + "/") + bt
      )), G.push(Nt)), 1;
    bt = 0;
    var P = V === "" ? "." : V + ":";
    if ($(E))
      for (var at = 0; at < E.length; at++)
        V = E[at], mt = P + Yt(V, at), bt += tt(
          V,
          G,
          I,
          mt,
          Nt
        );
    else if (at = B(E), typeof at == "function")
      for (E = at.call(E), at = 0; !(V = E.next()).done; )
        V = V.value, mt = P + Yt(V, at++), bt += tt(
          V,
          G,
          I,
          mt,
          Nt
        );
    else if (mt === "object") {
      if (typeof E.then == "function")
        return tt(
          J(E),
          G,
          I,
          V,
          Nt
        );
      throw G = String(E), Error(
        "Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return bt;
  }
  function ht(E, G, I) {
    if (E == null) return E;
    var V = [], Nt = 0;
    return tt(E, V, "", "", function(mt) {
      return G.call(I, mt, Nt++);
    }), V;
  }
  function Tt(E) {
    if (E._status === -1) {
      var G = E._result, I = G();
      I.then(
        function(V) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = V, I.status === void 0 && (I.status = "fulfilled", I.value = V));
        },
        function(V) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = V, I.status === void 0 && (I.status = "rejected", I.reason = V));
        }
      ), E._status === -1 && (E._status = 0, E._result = I);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var Dt = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var G = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(G)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function ve(E) {
    var G = k.T, I = {};
    I.types = G !== null ? G.types : null, k.T = I;
    try {
      var V = E(), Nt = k.S;
      Nt !== null && Nt(I, V), typeof V == "object" && V !== null && typeof V.then == "function" && V.then(K, Dt);
    } catch (mt) {
      Dt(mt);
    } finally {
      G !== null && I.types !== null && (G.types = I.types), k.T = G;
    }
  }
  function te(E) {
    var G = k.T;
    if (G !== null) {
      var I = G.types;
      I === null ? G.types = [E] : I.indexOf(E) === -1 && I.push(E);
    } else ve(te.bind(null, E));
  }
  var Jt = {
    map: ht,
    forEach: function(E, G, I) {
      ht(
        E,
        function() {
          G.apply(this, arguments);
        },
        I
      );
    },
    count: function(E) {
      var G = 0;
      return ht(E, function() {
        G++;
      }), G;
    },
    toArray: function(E) {
      return ht(E, function(G) {
        return G;
      }) || [];
    },
    only: function(E) {
      if (!xt(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return _t.Activity = m, _t.Children = Jt, _t.Component = et, _t.Fragment = c, _t.Profiler = s, _t.PureComponent = ot, _t.StrictMode = f, _t.Suspense = y, _t.ViewTransition = T, _t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k, _t.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return k.H.useMemoCache(E);
    }
  }, _t.addTransitionType = te, _t.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, _t.cacheSignal = function() {
    return null;
  }, _t.cloneElement = function(E, G, I) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var V = Q({}, E.props), Nt = E.key;
    if (G != null)
      for (mt in G.key !== void 0 && (Nt = "" + G.key), G)
        !yt.call(G, mt) || mt === "key" || mt === "__self" || mt === "__source" || mt === "ref" && G.ref === void 0 || (V[mt] = G[mt]);
    var mt = arguments.length - 2;
    if (mt === 1) V.children = I;
    else if (1 < mt) {
      for (var bt = Array(mt), P = 0; P < mt; P++)
        bt[P] = arguments[P + 2];
      V.children = bt;
    }
    return st(E.type, Nt, V);
  }, _t.createContext = function(E) {
    return E = {
      $$typeof: g,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: d,
      _context: E
    }, E;
  }, _t.createElement = function(E, G, I) {
    var V, Nt = {}, mt = null;
    if (G != null)
      for (V in G.key !== void 0 && (mt = "" + G.key), G)
        yt.call(G, V) && V !== "key" && V !== "__self" && V !== "__source" && (Nt[V] = G[V]);
    var bt = arguments.length - 2;
    if (bt === 1) Nt.children = I;
    else if (1 < bt) {
      for (var P = Array(bt), at = 0; at < bt; at++)
        P[at] = arguments[at + 2];
      Nt.children = P;
    }
    if (E && E.defaultProps)
      for (V in bt = E.defaultProps, bt)
        Nt[V] === void 0 && (Nt[V] = bt[V]);
    return st(E, mt, Nt);
  }, _t.createRef = function() {
    return { current: null };
  }, _t.forwardRef = function(E) {
    return { $$typeof: v, render: E };
  }, _t.isValidElement = xt, _t.lazy = function(E) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: E },
      _init: Tt
    };
  }, _t.memo = function(E, G) {
    return {
      $$typeof: S,
      type: E,
      compare: G === void 0 ? null : G
    };
  }, _t.startTransition = ve, _t.unstable_useCacheRefresh = function() {
    return k.H.useCacheRefresh();
  }, _t.use = function(E) {
    return k.H.use(E);
  }, _t.useActionState = function(E, G, I) {
    return k.H.useActionState(E, G, I);
  }, _t.useCallback = function(E, G) {
    return k.H.useCallback(E, G);
  }, _t.useContext = function(E) {
    return k.H.useContext(E);
  }, _t.useDebugValue = function() {
  }, _t.useDeferredValue = function(E, G) {
    return k.H.useDeferredValue(E, G);
  }, _t.useEffect = function(E, G) {
    return k.H.useEffect(E, G);
  }, _t.useEffectEvent = function(E) {
    return k.H.useEffectEvent(E);
  }, _t.useId = function() {
    return k.H.useId();
  }, _t.useImperativeHandle = function(E, G, I) {
    return k.H.useImperativeHandle(E, G, I);
  }, _t.useInsertionEffect = function(E, G) {
    return k.H.useInsertionEffect(E, G);
  }, _t.useLayoutEffect = function(E, G) {
    return k.H.useLayoutEffect(E, G);
  }, _t.useMemo = function(E, G) {
    return k.H.useMemo(E, G);
  }, _t.useOptimistic = function(E, G) {
    return k.H.useOptimistic(E, G);
  }, _t.useReducer = function(E, G, I) {
    return k.H.useReducer(E, G, I);
  }, _t.useRef = function(E) {
    return k.H.useRef(E);
  }, _t.useState = function(E) {
    return k.H.useState(E);
  }, _t.useSyncExternalStore = function(E, G, I) {
    return k.H.useSyncExternalStore(
      E,
      G,
      I
    );
  }, _t.useTransition = function() {
    return k.H.useTransition();
  }, _t.version = "19.3.1", _t;
}
var W1;
function As() {
  return W1 || (W1 = 1, us.exports = km()), us.exports;
}
var is = { exports: {} }, Fe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var I1;
function Jm() {
  if (I1) return Fe;
  I1 = 1;
  var i = As();
  function r(p) {
    var m = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        m += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + p + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var f = {
    d: {
      f: c,
      r: function() {
        throw Error(r(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), g = Symbol.for("react.optimistic_key");
  function v(p, m, T) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: j == null ? null : j === g ? g : "" + j,
      children: p,
      containerInfo: m,
      implementation: T
    };
  }
  var y = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function S(p, m) {
    if (p === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, Fe.browser = function(p) {
    return { $$typeof: d, _reason: p };
  }, Fe.createPortal = function(p, m) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(r(299));
    return v(p, m, null, T);
  }, Fe.flushSync = function(p) {
    var m = y.T, T = f.p;
    try {
      if (y.T = null, f.p = 2, p) return p();
    } finally {
      y.T = m, f.p = T, f.d.f();
    }
  }, Fe.preconnect = function(p, m) {
    typeof p == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, f.d.C(p, m));
  }, Fe.prefetchDNS = function(p) {
    typeof p == "string" && f.d.D(p);
  }, Fe.preinit = function(p, m) {
    if (typeof p == "string" && m && typeof m.as == "string") {
      var T = m.as, j = S(T, m.crossOrigin), B = typeof m.integrity == "string" ? m.integrity : void 0, Y = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      T === "style" ? f.d.S(
        p,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: j,
          integrity: B,
          fetchPriority: Y
        }
      ) : T === "script" && f.d.X(p, {
        crossOrigin: j,
        integrity: B,
        fetchPriority: Y,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, Fe.preinitModule = function(p, m) {
    if (typeof p == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var T = S(
            m.as,
            m.crossOrigin
          );
          f.d.M(p, {
            crossOrigin: T,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && f.d.M(p);
  }, Fe.preload = function(p, m) {
    if (typeof p == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var T = m.as, j = S(T, m.crossOrigin);
      f.d.L(p, T, {
        crossOrigin: j,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, Fe.preloadModule = function(p, m) {
    if (typeof p == "string")
      if (m) {
        var T = S(m.as, m.crossOrigin);
        f.d.m(p, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: T,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else f.d.m(p);
  }, Fe.requestFormReset = function(p) {
    f.d.r(p);
  }, Fe.unstable_batchedUpdates = function(p, m) {
    return p(m);
  }, Fe.useFormState = function(p, m, T) {
    return y.H.useFormState(p, m, T);
  }, Fe.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, Fe.version = "19.3.1", Fe;
}
var P1;
function Ev() {
  if (P1) return is.exports;
  P1 = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), is.exports = Jm(), is.exports;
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
var tv;
function $m() {
  if (tv) return Ti;
  tv = 1;
  var i = Zm(), r = As(), c = Ev();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function d(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function g(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (d(t) !== t)
      throw Error(f(188));
  }
  function S(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var a = l.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (n = a.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u; ) {
          if (u === l) return y(a), t;
          if (u === n) return y(a), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== n.return) l = a, n = u;
      else {
        for (var o = !1, h = a.child; h; ) {
          if (h === l) {
            o = !0, l = a, n = u;
            break;
          }
          if (h === n) {
            o = !0, n = a, l = u;
            break;
          }
          h = h.sibling;
        }
        if (!o) {
          for (h = u.child; h; ) {
            if (h === l) {
              o = !0, l = u, n = a;
              break;
            }
            if (h === n) {
              o = !0, n = u, l = a;
              break;
            }
            h = h.sibling;
          }
          if (!o) throw Error(f(189));
        }
      }
      if (l.alternate !== n) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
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
  function m(t, e, l, n, a, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && m(
        t.child,
        e,
        l,
        n,
        a,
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
  function j(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function B(t) {
    var e = [null, null], l = T(t);
    return l === null || Y(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function Y(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && Y(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function Q(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var X = null, et = null;
  function W(t, e, l) {
    return t === l ? !0 : t === e ? (X = t, !0) : !1;
  }
  function ot(t, e, l) {
    return t === l ? (et = t, !1) : t === e ? (et !== null && (X = t), !0) : !1;
  }
  function nt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function $(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var u = e; u; u = l(u)) a++;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var K = Object.assign, k = Symbol.for("react.element"), yt = Symbol.for("react.transitional.element"), st = Symbol.for("react.portal"), dt = Symbol.for("react.fragment"), xt = Symbol.for("react.strict_mode"), it = Symbol.for("react.profiler"), Kt = Symbol.for("react.consumer"), Yt = Symbol.for("react.context"), J = Symbol.for("react.forward_ref"), tt = Symbol.for("react.suspense"), ht = Symbol.for("react.suspense_list"), Tt = Symbol.for("react.memo"), Dt = Symbol.for("react.lazy"), ve = Symbol.for("react.activity"), te = Symbol.for("react.legacy_hidden"), Jt = Symbol.for("react.memo_cache_sentinel"), E = Symbol.for("react.view_transition"), G = Symbol.for("react.recoverable"), I = Symbol.iterator;
  function V(t) {
    return t === null || typeof t != "object" ? null : (t = I && t[I] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Nt = Symbol.for("react.client.reference");
  function mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Nt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case dt:
        return "Fragment";
      case it:
        return "Profiler";
      case xt:
        return "StrictMode";
      case tt:
        return "Suspense";
      case ht:
        return "SuspenseList";
      case ve:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case st:
          return "Portal";
        case Yt:
          return t.displayName || "Context";
        case Kt:
          return (t._context.displayName || "Context") + ".Consumer";
        case J:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Tt:
          return e = t.displayName || null, e !== null ? e : mt(t.type) || "Memo";
        case Dt:
          e = t._payload, t = t._init;
          try {
            return mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var bt = Array.isArray, P = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ie = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Te = [], me = -1;
  function ce(t) {
    return { current: t };
  }
  function Vt(t) {
    0 > me || (t.current = Te[me], Te[me] = null, me--);
  }
  function zt(t, e) {
    me++, Te[me] = t.current, t.current = e;
  }
  var xe = ce(null), de = ce(null), be = ce(null), al = ce(null);
  function zl(t, e) {
    switch (zt(be, e), zt(de, t), zt(xe, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? e1(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = e1(e), t = l1(e, t);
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
    Vt(xe), zt(xe, t);
  }
  function Qe() {
    Vt(xe), Vt(de), Vt(be);
  }
  function ml(t) {
    var e = t.memoizedState;
    e !== null && (_u._currentValue = e.memoizedState, zt(al, t)), e = xe.current;
    var l = l1(e, t.type);
    e !== l && (zt(de, t), zt(xe, l));
  }
  function Pl(t) {
    de.current === t && (Vt(xe), Vt(de)), al.current === t && (Vt(al), _u._currentValue = Ie);
  }
  var ul, bl;
  function we(t) {
    if (ul === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ul = e && e[1] || "", bl = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ul + t + bl;
  }
  var tn = !1;
  function Pe(t, e) {
    if (!t || tn) return "";
    tn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (F) {
                  var C = F;
                }
                Reflect.construct(t, [], H);
              } else {
                try {
                  H.call();
                } catch (F) {
                  C = F;
                }
                H = !1;
                try {
                  var x = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), H = !0, new t();
                } finally {
                  H && (x !== void 0 ? Object.defineProperty(t.prototype, "props", x) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (F) {
                C = F;
              }
              (H = t()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (F) {
            if (F && C && typeof F.stack == "string")
              return [F.stack, C.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = n.DetermineComponentFrameRoot(), o = u[0], h = u[1];
      if (o && h) {
        var b = o.split(`
`), O = h.split(`
`);
        for (a = n = 0; n < b.length && !b[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < O.length && !O[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === b.length || a === O.length)
          for (n = b.length - 1, a = O.length - 1; 1 <= n && 0 <= a && b[n] !== O[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (b[n] !== O[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || b[n] !== O[a]) {
                  var z = `
` + b[n].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      tn = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? we(l) : "";
  }
  function Mn(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return we(t.type);
      case 16:
        return we("Lazy");
      case 13:
        return t.child !== e && e !== null ? we("Suspense Fallback") : we("Suspense");
      case 19:
        return we("SuspenseList");
      case 0:
      case 15:
        return Pe(t.type, !1);
      case 11:
        return Pe(t.type.render, !1);
      case 1:
        return Pe(t.type, !0);
      case 31:
        return we("Activity");
      case 30:
        return we("ViewTransition");
      default:
        return "";
    }
  }
  function zn(t) {
    try {
      var e = "", l = null;
      do
        e += Mn(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var en = Object.prototype.hasOwnProperty, Xl = i.unstable_scheduleCallback, ln = i.unstable_cancelCallback, Zt = i.unstable_shouldYield, ct = i.unstable_requestPaint, Ct = i.unstable_now, sl = i.unstable_getCurrentPriorityLevel, re = i.unstable_ImmediatePriority, qt = i.unstable_UserBlockingPriority, ne = i.unstable_NormalPriority, Se = i.unstable_LowPriority, Sl = i.unstable_IdlePriority, tl = i.log, Ge = i.unstable_setDisableYieldValue, Le = null, M = null;
  function Qt(t) {
    if (typeof tl == "function" && Ge(t), M && typeof M.setStrictMode == "function")
      try {
        M.setStrictMode(Le, t);
      } catch {
      }
  }
  var Ht = Math.clz32 ? Math.clz32 : pl, Ke = Math.log, Z = Math.LN2;
  function pl(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Ke(t) / Z | 0) | 0;
  }
  var $t = 256, fe = 262144, Rl = 4194304;
  function oe(t) {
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
  function da(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, u = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var h = n & 134217727;
    return h !== 0 ? (n = h & ~u, n !== 0 ? a = oe(n) : (o &= h, o !== 0 ? a = oe(o) : l || (l = h & ~t, l !== 0 && (a = oe(l))))) : (h = n & ~u, h !== 0 ? a = oe(h) : o !== 0 ? a = oe(o) : l || (l = n & ~t, l !== 0 && (a = oe(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & u) === 0 && (u = a & -a, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : a;
  }
  function Rn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function vt(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - Ht(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function Or(t, e) {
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
  function xu() {
    var t = Rl;
    return Rl <<= 1, (Rl & 62914560) === 0 && (Rl = 4194304), t;
  }
  function Mu(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function wn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Dr(t, e, l, n, a, u) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var h = t.entanglements, b = t.expirationTimes, O = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var z = 31 - Ht(l), H = 1 << z;
      h[z] = 0, b[z] = -1;
      var C = O[z];
      if (C !== null)
        for (O[z] = null, z = 0; z < C.length; z++) {
          var x = C[z];
          x !== null && (x.lane &= -536870913);
        }
      l &= ~H;
    }
    n !== 0 && Bi(t, n, 0), u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e));
  }
  function Bi(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - Ht(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function Yi(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - Ht(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function zu(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : qa(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function qa(t) {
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
  function Ru(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Qi() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : B1(t.type));
  }
  function Gi(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), pe = "__reactFiber$" + wl, el = "__reactProps$" + wl, Ln = "__reactContainer$" + wl, wu = "__reactEvents$" + wl, Nr = "__reactListeners$" + wl, Xe = "__reactHandles$" + wl, N = "__reactResources$" + wl, w = "__reactMarker$" + wl, U = "__reactLoad$" + wl;
  function ft(t) {
    delete t[pe], delete t[el], delete t[Nr], delete t[Xe];
  }
  function rt(t) {
    var e;
    if (e = t[pe]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ln] || l[pe]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = S1(t); t !== null; ) {
            if (l = t[pe]) return l;
            t = S1(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Lt(t) {
    if (t = t[pe] || t[Ln]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function _l(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Vl(t) {
    var e = t[N];
    return e || (e = t[N] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Ue(t) {
    t[w] = !0;
  }
  function js(t) {
    t[U] = void 0;
  }
  var qs = /* @__PURE__ */ new Set(), Hs = {};
  function ha(t, e) {
    Ha(t, e), Ha(t + "Capture", e);
  }
  function Ha(t, e) {
    for (Hs[t] = e, t = 0; t < e.length; t++)
      qs.add(e[t]);
  }
  var ag = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Bs = {}, Ys = {};
  function ug(t) {
    return en.call(Ys, t) ? !0 : en.call(Bs, t) ? !1 : ag.test(t) ? Ys[t] = !0 : (Bs[t] = !0, !1);
  }
  var Gt = !1;
  function Qs() {
    var t = Gt;
    return Gt = !1, t;
  }
  function Ki(t, e, l) {
    if (ug(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Xi(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function gn(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function El(t) {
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
  function Gs(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function ig(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, u = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(o) {
          l = "" + o, u.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function xr(t) {
    if (!t._valueTracker) {
      var e = Gs(t) ? "checked" : "value";
      t._valueTracker = ig(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Ks(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = Gs(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var cg = /[\n"\\]/g;
  function Ll(t) {
    return t.replace(
      cg,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Mr(t, e, l, n, a, u, o, h) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + El(e)) : t.value !== "" + El(e) && (t.value = "" + El(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? zr(t, El(t.value)) : zr(t, El(e)) : l != null ? zr(t, El(l)) : n != null && t.removeAttribute("value"), a == null && u != null && (t.defaultChecked = !!u), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? t.name = "" + El(h) : t.removeAttribute("name");
  }
  function Xs(t, e, l, n, a, u, o, h) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        xr(t);
        return;
      }
      l = l != null ? "" + El(l) : "", e = e != null ? "" + El(e) : l, h || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = h ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), xr(t);
  }
  function zr(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ba(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < l.length; a++)
        e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + El(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Vs(t, e, l) {
    if (e != null && (e = "" + El(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + El(l) : "";
  }
  function Zs(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (bt(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = El(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), xr(t);
  }
  function Ya(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var rg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ks(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || rg.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Js(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Gt = !0);
      for (var a in e)
        n = e[a], e.hasOwnProperty(a) && l[a] !== n && (ks(t, a, n), Gt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && ks(t, u, e[u]);
  }
  function Rr(t) {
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
  var fg = /* @__PURE__ */ new Map([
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
  ]), og = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Vi(t) {
    return og.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function nn() {
  }
  var wr = null;
  function Lr(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Qa = null, Ga = null;
  function $s(t) {
    var e = Lt(t);
    if (e && (t = e.stateNode)) {
      var l = t[el] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Mr(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ll(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[el] || null;
                if (!a) throw Error(f(90));
                Mr(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && Ks(n);
          }
          break t;
        case "textarea":
          Vs(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ba(t, !!l.multiple, e, !1);
      }
    }
  }
  var Ur = !1;
  function Fs(t, e, l) {
    if (Ur) return t(e, l);
    Ur = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Ur = !1, (Qa !== null || Ga !== null) && (Vc(), Qa && (e = Qa, t = Ga, Ga = Qa = null, $s(e), t)))
        for (e = 0; e < t.length; e++) $s(t[e]);
    }
  }
  function Lu(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[el] || null;
    if (n === null) return null;
    l = n[e];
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
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var yn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), jr = !1;
  if (yn)
    try {
      var Uu = {};
      Object.defineProperty(Uu, "passive", {
        get: function() {
          jr = !0;
        }
      }), window.addEventListener("test", Uu, Uu), window.removeEventListener("test", Uu, Uu);
    } catch {
      jr = !1;
    }
  var Un = null, qr = null, Zi = null;
  function Ws() {
    if (Zi) return Zi;
    var t, e = qr, l = e.length, n, a = "value" in Un ? Un.value : Un.textContent, u = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[u - n]; n++) ;
    return Zi = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function ki(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ji() {
    return !0;
  }
  function Is() {
    return !1;
  }
  function il(t) {
    function e(l, n, a, u, o) {
      this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = u, this.target = o, this.currentTarget = null;
      for (var h in t)
        t.hasOwnProperty(h) && (l = t[h], this[h] = l ? l(u) : u[h]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ji : Is, this.isPropagationStopped = Is, this;
    }
    return K(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ji);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ji);
      },
      persist: function() {
      },
      isPersistent: Ji
    }), e;
  }
  var jn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, $i = il(jn), ju = K({}, jn, { view: 0, detail: 0 }), sg = il(ju), Hr, Br, qu, Fi = K({}, ju, {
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
    getModifierState: Qr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== qu && (qu && t.type === "mousemove" ? (Hr = t.screenX - qu.screenX, Br = t.screenY - qu.screenY) : Br = Hr = 0, qu = t), Hr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Br;
    }
  }), Ps = il(Fi), dg = K({}, Fi, { dataTransfer: 0 }), hg = il(dg), vg = K({}, ju, { relatedTarget: 0 }), Yr = il(vg), gg = K({}, jn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), yg = il(gg), mg = K({}, jn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), bg = il(mg), Sg = K({}, jn, { data: 0 }), t0 = il(Sg), pg = {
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
  }, _g = {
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
  }, Eg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Tg(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Eg[t]) ? !!e[t] : !1;
  }
  function Qr() {
    return Tg;
  }
  var Cg = K({}, ju, {
    key: function(t) {
      if (t.key) {
        var e = pg[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = ki(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? _g[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qr,
    charCode: function(t) {
      return t.type === "keypress" ? ki(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? ki(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Ag = il(Cg), Og = K({}, Fi, {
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
  }), e0 = il(Og), Dg = K({}, jn, { submitter: 0 }), Ng = il(Dg), xg = K({}, ju, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Qr
  }), Mg = il(xg), zg = K({}, jn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Rg = il(zg), wg = K({}, Fi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Lg = il(wg), Ug = K({}, jn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), jg = il(Ug), qg = [9, 13, 27, 32], Gr = yn && "CompositionEvent" in window, Hu = null;
  yn && "documentMode" in document && (Hu = document.documentMode);
  var Hg = yn && "TextEvent" in window && !Hu, l0 = yn && (!Gr || Hu && 8 < Hu && 11 >= Hu), n0 = " ", a0 = !1;
  function u0(t, e) {
    switch (t) {
      case "keyup":
        return qg.indexOf(e.keyCode) !== -1;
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
  function i0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ka = !1;
  function Bg(t, e) {
    switch (t) {
      case "compositionend":
        return i0(e);
      case "keypress":
        return e.which !== 32 ? null : (a0 = !0, n0);
      case "textInput":
        return t = e.data, t === n0 && a0 ? null : t;
      default:
        return null;
    }
  }
  function Yg(t, e) {
    if (Ka)
      return t === "compositionend" || !Gr && u0(t, e) ? (t = Ws(), Zi = qr = Un = null, Ka = !1, t) : null;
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
        return l0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Qg = {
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
  function c0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Qg[t.type] : e === "textarea";
  }
  function r0(t, e, l, n) {
    Qa ? Ga ? Ga.push(n) : Ga = [n] : Qa = n, e = Wc(e, "onChange"), 0 < e.length && (l = new $i(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Bu = null, Yu = null;
  function Gg(t) {
    $h(t, 0);
  }
  function Wi(t) {
    var e = _l(t);
    if (Ks(e)) return t;
  }
  function f0(t, e) {
    if (t === "change") return e;
  }
  var o0 = !1;
  if (yn) {
    var Kr;
    if (yn) {
      var Xr = "oninput" in document;
      if (!Xr) {
        var s0 = document.createElement("div");
        s0.setAttribute("oninput", "return;"), Xr = typeof s0.oninput == "function";
      }
      Kr = Xr;
    } else Kr = !1;
    o0 = Kr && (!document.documentMode || 9 < document.documentMode);
  }
  function d0() {
    Bu && (Bu.detachEvent("onpropertychange", h0), Yu = Bu = null);
  }
  function h0(t) {
    if (t.propertyName === "value" && Wi(Yu)) {
      var e = [];
      r0(
        e,
        Yu,
        t,
        Lr(t)
      ), Fs(Gg, e);
    }
  }
  function Kg(t, e, l) {
    t === "focusin" ? (d0(), Bu = e, Yu = l, Bu.attachEvent("onpropertychange", h0)) : t === "focusout" && d0();
  }
  function Xg(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Wi(Yu);
  }
  function Vg(t, e) {
    if (t === "click") return Wi(e);
  }
  function Zg(t, e) {
    if (t === "input" || t === "change")
      return Wi(e);
  }
  function kg(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Tl = typeof Object.is == "function" ? Object.is : kg;
  function Qu(t, e) {
    if (Tl(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!en.call(e, a) || !Tl(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function Vr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function v0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function g0(t, e) {
    var l = v0(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = v0(l);
    }
  }
  function y0(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? y0(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function m0(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Vr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Vr(t.document);
    }
    return e;
  }
  function Zr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Jg = yn && "documentMode" in document && 11 >= document.documentMode, Xa = null, kr = null, Gu = null, Jr = !1;
  function b0(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Jr || Xa == null || Xa !== Vr(n) || (n = Xa, "selectionStart" in n && Zr(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Gu && Qu(Gu, n) || (Gu = n, n = Wc(kr, "onSelect"), 0 < n.length && (e = new $i(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Xa)));
  }
  function va(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Va = {
    animationend: va("Animation", "AnimationEnd"),
    animationiteration: va("Animation", "AnimationIteration"),
    animationstart: va("Animation", "AnimationStart"),
    transitionrun: va("Transition", "TransitionRun"),
    transitionstart: va("Transition", "TransitionStart"),
    transitioncancel: va("Transition", "TransitionCancel"),
    transitionend: va("Transition", "TransitionEnd")
  }, $r = {}, S0 = {};
  yn && (S0 = document.createElement("div").style, "AnimationEvent" in window || (delete Va.animationend.animation, delete Va.animationiteration.animation, delete Va.animationstart.animation), "TransitionEvent" in window || delete Va.transitionend.transition);
  function ga(t) {
    if ($r[t]) return $r[t];
    if (!Va[t]) return t;
    var e = Va[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in S0)
        return $r[t] = e[l];
    return t;
  }
  var p0 = ga("animationend"), _0 = ga("animationiteration"), E0 = ga("animationstart"), $g = ga("transitionrun"), Fg = ga("transitionstart"), Wg = ga("transitioncancel"), T0 = ga("transitionend"), C0 = /* @__PURE__ */ new Map(), Fr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fr.push("scrollEnd");
  function Zl(t, e) {
    C0.set(t, e), ha(e, [t]);
  }
  var Ig = 0;
  function mn(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fl.identifierPrefix;
    var l = Ig++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function A0(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = su;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function bn(t, e) {
    return t = A0(t), e = A0(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ii = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ul = [], Za = 0, Wr = 0;
  function Pi() {
    for (var t = Za, e = Wr = Za = 0; e < t; ) {
      var l = Ul[e];
      Ul[e++] = null;
      var n = Ul[e];
      Ul[e++] = null;
      var a = Ul[e];
      Ul[e++] = null;
      var u = Ul[e];
      if (Ul[e++] = null, n !== null && a !== null) {
        var o = n.pending;
        o === null ? a.next = a : (a.next = o.next, o.next = a), n.pending = a;
      }
      u !== 0 && O0(l, a, u);
    }
  }
  function tc(t, e, l, n) {
    Ul[Za++] = t, Ul[Za++] = e, Ul[Za++] = l, Ul[Za++] = n, Wr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function Ir(t, e, l, n) {
    return tc(t, e, l, n), ec(t);
  }
  function ya(t, e) {
    return tc(t, null, null, e), ec(t);
  }
  function O0(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, u = t.return; u !== null; )
      u.childLanes |= l, n = u.alternate, n !== null && (n.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (a = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, a && e !== null && (a = 31 - Ht(l), t = u.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), u) : null;
  }
  function ec(t) {
    if (50 < oi)
      throw oi = 0, Xc = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ka = {};
  function Pg(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dl(t, e, l, n) {
    return new Pg(t, e, l, n);
  }
  function Pr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Sn(t, e) {
    var l = t.alternate;
    return l === null ? (l = dl(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function D0(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function lc(t, e, l, n, a, u) {
    var o = 0;
    if (n = t, typeof n == "function") Pr(n) && (o = 1);
    else if (typeof n == "string")
      o = Dm(
        t,
        l,
        xe.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case ve:
          return t = dl(31, l, e, a), t.elementType = ve, t.lanes = u, t;
        case dt:
          return ma(l.children, a, u, e);
        case xt:
          o = 8, a |= 24;
          break;
        case it:
          return t = dl(12, l, e, a | 2), t.elementType = it, t.lanes = u, t;
        case tt:
          return t = dl(13, l, e, a), t.elementType = tt, t.lanes = u, t;
        case ht:
          return t = dl(19, l, e, a), t.elementType = ht, t.lanes = u, t;
        case te:
        case E:
          return t = a | 32, t = dl(30, l, e, t), t.elementType = E, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case Yt:
                o = 10;
                break t;
              case Kt:
                o = 9;
                break t;
              case J:
                o = 11;
                break t;
              case Tt:
                o = 14;
                break t;
              case Dt:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = dl(o, l, e, a), e.elementType = t, e.type = n, e.lanes = u, e;
  }
  function ma(t, e, l, n) {
    return t = dl(7, t, n, e), t.lanes = l, t;
  }
  function tf(t, e, l) {
    return t = dl(6, t, null, e), t.lanes = l, t;
  }
  function N0(t) {
    var e = dl(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ef(t, e, l) {
    return e = dl(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var x0 = /* @__PURE__ */ new WeakMap();
  function jl(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = x0.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: zn(e)
      }, x0.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: zn(e)
    };
  }
  var Ja = [], $a = 0, nc = null, Ku = 0, ql = [], Hl = 0, qn = null, an = 1, un = "";
  function pn(t, e) {
    Ja[$a++] = Ku, Ja[$a++] = nc, nc = t, Ku = e;
  }
  function M0(t, e, l) {
    ql[Hl++] = an, ql[Hl++] = un, ql[Hl++] = qn, qn = t;
    var n = an;
    t = un;
    var a = 32 - Ht(n) - 1;
    n &= ~(1 << a), l += 1;
    var u = 32 - Ht(e) + a;
    if (30 < u) {
      var o = a - a % 5;
      u = (n & (1 << o) - 1).toString(32), n >>= o, a -= o, an = 1 << 32 - Ht(e) + a | l << a | n, un = u + t;
    } else
      an = 1 << u | l << a | n, un = t;
  }
  function ac(t) {
    t.return !== null && (pn(t, 1), M0(t, 1, 0));
  }
  function lf(t) {
    for (; t === nc; )
      nc = Ja[--$a], Ja[$a] = null, Ku = Ja[--$a], Ja[$a] = null;
    for (; t === qn; )
      qn = ql[--Hl], ql[Hl] = null, un = ql[--Hl], ql[Hl] = null, an = ql[--Hl], ql[Hl] = null;
  }
  function z0(t, e) {
    ql[Hl++] = an, ql[Hl++] = un, ql[Hl++] = qn, an = e.id, un = e.overflow, qn = t;
  }
  var je = null, ae = null, Mt = !1, Hn = null, Bl = !1, nf = Error(f(519));
  function Bn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Xu(jl(e, t)), nf;
  }
  function R0(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[pe] = t, e[el] = n, l) {
      case "dialog":
        wt("cancel", e), wt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        wt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < di.length; l++)
          wt(di[l], e);
        break;
      case "source":
        wt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        wt("error", e), wt("load", e);
        break;
      case "details":
        wt("toggle", e);
        break;
      case "input":
        wt("invalid", e), Xs(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        wt("invalid", e);
        break;
      case "textarea":
        wt("invalid", e), Zs(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || Ph(e.textContent, l) ? (n.popover != null && (wt("beforetoggle", e), wt("toggle", e)), n.onScroll != null && wt("scroll", e), n.onScrollEnd != null && wt("scrollend", e), n.onClick != null && (e.onclick = nn), e = !0) : e = !1, e || Bn(t, !0);
  }
  function uc(t) {
    for (je = t.return; je; )
      switch (je.tag) {
        case 5:
        case 31:
        case 13:
          Bl = !1;
          return;
        case 27:
        case 3:
          Bl = !0;
          return;
        default:
          je = je.return;
      }
  }
  function Fa(t) {
    if (t !== je) return !1;
    if (!Mt) return uc(t), Mt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Uo(t.type, t.memoizedProps)), l = !l), l && ae && Bn(t), uc(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      ae = b1(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      ae = b1(t);
    } else
      e === 27 ? (e = ae, ea(t.type) ? (t = Xo, Xo = null, ae = t) : ae = e) : ae = je ? Ql(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ba() {
    ae = je = null, Mt = !1;
  }
  function af() {
    var t = Hn;
    return t !== null && (gl === null ? gl = t : gl.push.apply(
      gl,
      t
    ), Hn = null), t;
  }
  function Xu(t) {
    Hn === null ? Hn = [t] : Hn.push(t);
  }
  var uf = ce(null), Sa = null, _n = null;
  function Yn(t, e, l) {
    zt(uf, e._currentValue), e._currentValue = l;
  }
  function En(t) {
    t._currentValue = uf.current, Vt(uf);
  }
  function ic(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function cf(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var u = a.dependencies;
      if (u !== null) {
        var o = a.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var h = u;
          u = a;
          for (var b = 0; b < e.length; b++)
            if (h.context === e[b]) {
              u.lanes |= l, h = u.alternate, h !== null && (h.lanes |= l), ic(
                u.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          u = h.next;
        }
      } else if (a.tag === 18) {
        if (o = a.return, o === null) throw Error(f(341));
        o.lanes |= l, u = o.alternate, u !== null && (u.lanes |= l), ic(o, l, t), o = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, o = a.alternate, o !== null && (o.lanes |= l), ic(
          a.return,
          l,
          t
        ), o = a.child, o = o !== null ? o.sibling : null) : o = a.child;
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (a = o.sibling, a !== null) {
            a.return = o.return, o = a;
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function pa(t, e, l, n) {
    t = null;
    for (var a = e, u = !1; a !== null; ) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var h = a.type;
          Tl(a.pendingProps.value, o.value) || (t !== null ? t.push(h) : t = [h]);
        }
      } else if (a === al.current) {
        if (o = a.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(_u) : t = [_u]);
      }
      a = a.return;
    }
    return t !== null && cf(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function cc(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Tl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function _a(t) {
    Sa = t, _n = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ve(t) {
    return w0(Sa, t);
  }
  function rc(t, e) {
    return Sa === null && _a(t), w0(t, e);
  }
  function w0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, _n === null) {
      if (t === null) throw Error(f(308));
      _n = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else _n = _n.next = e;
    return l;
  }
  var ty = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, ey = i.unstable_scheduleCallback, ly = i.unstable_NormalPriority, Ce = {
    $$typeof: Yt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function rf() {
    return {
      controller: new ty(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vu(t) {
    t.refCount--, t.refCount === 0 && ey(ly, function() {
      t.controller.abort();
    });
  }
  function L0(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Zu = null;
  function ny(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ku = null, ff = 0, Ea = 0, Wa = null;
  function ay(t, e) {
    if (ku === null) {
      var l = ku = [];
      ff = 0, Ea = Oo(), Wa = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return ff++, e.then(U0, U0), e;
  }
  function U0() {
    if (--ff === 0 && (Zu = null, ku !== null)) {
      Wa !== null && (Wa.status = "fulfilled");
      var t = ku;
      ku = null, Ea = 0, Wa = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function uy(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++) (0, l[a])(e);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), n;
  }
  var j0 = P.S;
  P.S = function(t, e) {
    if (Nh = Ct(), typeof e == "object" && e !== null && typeof e.then == "function" && ay(t, e), Zu !== null)
      for (var l = gu; l !== null; )
        L0(l, Zu), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = gu; n !== null; )
        L0(n, l), n = n.next;
      if (Ea !== 0) {
        n = Zu, n === null && (n = Zu = []);
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.indexOf(u) === -1 && n.push(u);
        }
      }
    }
    j0 !== null && j0(t, e);
  };
  var Ta = ce(null);
  function of() {
    var t = Ta.current;
    return t !== null ? t : ee.pooledCache;
  }
  function fc(t, e) {
    e === null ? zt(Ta, Ta.current) : zt(Ta, e.pool);
  }
  function q0() {
    var t = of();
    return t === null ? null : { parent: Ce._currentValue, pool: t };
  }
  var Ia = Error(f(460)), sf = Error(f(474)), oc = Error(f(542)), sc = { then: function() {
  } };
  function H0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function B0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(nn, nn), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Q0(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(nn, nn);
        else {
          if (t = ee, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Q0(t), t;
        }
        throw Aa = e, Ia;
    }
  }
  function Ca(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Aa = l, Ia) : l;
    }
  }
  var Aa = null;
  function Y0() {
    if (Aa === null) throw Error(f(459));
    var t = Aa;
    return Aa = null, t;
  }
  function Q0(t) {
    if (t === Ia || t === oc)
      throw Error(f(483));
  }
  var Pa = null, Ju = 0;
  function dc(t) {
    var e = Ju;
    return Ju += 1, Pa === null && (Pa = []), B0(Pa, t, e);
  }
  function Qn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function hc(t, e) {
    throw e.$$typeof === k ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function G0(t) {
    function e(A, _) {
      if (t) {
        var D = A.deletions;
        D === null ? (A.deletions = [_], A.flags |= 16) : D.push(_);
      }
    }
    function l(A, _) {
      if (!t) return null;
      for (; _ !== null; )
        e(A, _), _ = _.sibling;
      return null;
    }
    function n(A) {
      for (var _ = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? _.set(A.index, A) : _.set(A.key, A), A = A.sibling;
      return _;
    }
    function a(A, _) {
      return A = Sn(A, _), A.index = 0, A.sibling = null, A;
    }
    function u(A, _, D) {
      return A.index = D, t ? (D = A.alternate, D !== null ? (D = D.index, D < _ ? (A.flags |= 2, _) : D) : (A.flags |= 134217730, _)) : (A.flags |= 1048576, _);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function h(A, _, D, q) {
      return _ === null || _.tag !== 6 ? (_ = tf(D, A.mode, q), _.return = A, _) : (_ = a(_, D), _.return = A, _);
    }
    function b(A, _, D, q) {
      var lt = D.type;
      return lt === dt ? (A = z(
        A,
        _,
        D.props.children,
        q,
        D.key
      ), Qn(A, D), A) : _ !== null && (_.elementType === lt || typeof lt == "object" && lt !== null && lt.$$typeof === Dt && Ca(lt) === _.type) ? (_ = a(_, D.props), Qn(_, D), _.return = A, _) : (_ = lc(
        D.type,
        D.key,
        D.props,
        null,
        A.mode,
        q
      ), Qn(_, D), _.return = A, _);
    }
    function O(A, _, D, q) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== D.containerInfo || _.stateNode.implementation !== D.implementation ? (_ = ef(D, A.mode, q), _.return = A, _) : (_ = a(_, D.children || []), _.return = A, _);
    }
    function z(A, _, D, q, lt) {
      return _ === null || _.tag !== 7 ? (_ = ma(
        D,
        A.mode,
        q,
        lt
      ), _.return = A, _) : (_ = a(_, D), _.return = A, _);
    }
    function H(A, _, D) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return _ = tf(
          "" + _,
          A.mode,
          D
        ), _.return = A, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case yt:
            return D = lc(
              _.type,
              _.key,
              _.props,
              null,
              A.mode,
              D
            ), Qn(D, _), D.return = A, D;
          case st:
            return _ = ef(
              _,
              A.mode,
              D
            ), _.return = A, _;
          case Dt:
            return _ = Ca(_), H(A, _, D);
        }
        if (bt(_) || V(_))
          return _ = ma(
            _,
            A.mode,
            D,
            null
          ), _.return = A, _;
        if (typeof _.then == "function")
          return H(A, dc(_), D);
        if (_.$$typeof === Yt)
          return H(
            A,
            rc(A, _),
            D
          );
        hc(A, _);
      }
      return null;
    }
    function C(A, _, D, q) {
      var lt = _ !== null ? _.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return lt !== null ? null : h(A, _, "" + D, q);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case yt:
            return D.key === lt ? b(A, _, D, q) : null;
          case st:
            return D.key === lt ? O(A, _, D, q) : null;
          case Dt:
            return D = Ca(D), C(A, _, D, q);
        }
        if (bt(D) || V(D))
          return lt !== null ? null : z(A, _, D, q, null);
        if (typeof D.then == "function")
          return C(
            A,
            _,
            dc(D),
            q
          );
        if (D.$$typeof === Yt)
          return C(
            A,
            _,
            rc(A, D),
            q
          );
        hc(A, D);
      }
      return null;
    }
    function x(A, _, D, q, lt) {
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
        return A = A.get(D) || null, h(_, A, "" + q, lt);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case yt:
            return A = A.get(
              q.key === null ? D : q.key
            ) || null, b(_, A, q, lt);
          case st:
            return A = A.get(
              q.key === null ? D : q.key
            ) || null, O(_, A, q, lt);
          case Dt:
            return q = Ca(q), x(
              A,
              _,
              D,
              q,
              lt
            );
        }
        if (bt(q) || V(q))
          return A = A.get(D) || null, z(_, A, q, lt, null);
        if (typeof q.then == "function")
          return x(
            A,
            _,
            D,
            dc(q),
            lt
          );
        if (q.$$typeof === Yt)
          return x(
            A,
            _,
            D,
            rc(_, q),
            lt
          );
        hc(_, q);
      }
      return null;
    }
    function F(A, _, D, q) {
      for (var lt = null, jt = null, gt = _, St = _ = 0, De = null; gt !== null && St < D.length; St++) {
        gt.index > St ? (De = gt, gt = null) : De = gt.sibling;
        var Bt = C(
          A,
          gt,
          D[St],
          q
        );
        if (Bt === null) {
          gt === null && (gt = De);
          break;
        }
        t && gt && Bt.alternate === null && e(A, gt), _ = u(Bt, _, St), jt === null ? lt = Bt : jt.sibling = Bt, jt = Bt, gt = De;
      }
      if (St === D.length)
        return l(A, gt), Mt && pn(A, St), lt;
      if (gt === null) {
        for (; St < D.length; St++)
          gt = H(A, D[St], q), gt !== null && (_ = u(
            gt,
            _,
            St
          ), jt === null ? lt = gt : jt.sibling = gt, jt = gt);
        return Mt && pn(A, St), lt;
      }
      for (gt = n(gt); St < D.length; St++)
        De = x(
          gt,
          A,
          St,
          D[St],
          q
        ), De !== null && (t && (Bt = De.alternate, Bt !== null && gt.delete(Bt.key === null ? St : Bt.key)), _ = u(
          De,
          _,
          St
        ), jt === null ? lt = De : jt.sibling = De, jt = De);
      return t && gt.forEach(function(ia) {
        return e(A, ia);
      }), Mt && pn(A, St), lt;
    }
    function ut(A, _, D, q) {
      if (D == null) throw Error(f(151));
      for (var lt = null, jt = null, gt = _, St = _ = 0, De = null, Bt = D.next(); gt !== null && !Bt.done; St++, Bt = D.next()) {
        gt.index > St ? (De = gt, gt = null) : De = gt.sibling;
        var ia = C(A, gt, Bt.value, q);
        if (ia === null) {
          gt === null && (gt = De);
          break;
        }
        t && gt && ia.alternate === null && e(A, gt), _ = u(ia, _, St), jt === null ? lt = ia : jt.sibling = ia, jt = ia, gt = De;
      }
      if (Bt.done)
        return l(A, gt), Mt && pn(A, St), lt;
      if (gt === null) {
        for (; !Bt.done; St++, Bt = D.next())
          Bt = H(A, Bt.value, q), Bt !== null && (_ = u(Bt, _, St), jt === null ? lt = Bt : jt.sibling = Bt, jt = Bt);
        return Mt && pn(A, St), lt;
      }
      for (gt = n(gt); !Bt.done; St++, Bt = D.next())
        Bt = x(gt, A, St, Bt.value, q), Bt !== null && (t && (De = Bt.alternate, De !== null && gt.delete(
          De.key === null ? St : De.key
        )), _ = u(Bt, _, St), jt === null ? lt = Bt : jt.sibling = Bt, jt = Bt);
      return t && gt.forEach(function(Bm) {
        return e(A, Bm);
      }), Mt && pn(A, St), lt;
    }
    function Ot(A, _, D, q) {
      if (typeof D == "object" && D !== null && D.type === dt && D.key === null && D.props.ref === void 0 && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case yt:
            t: {
              for (var lt = D.key; _ !== null; ) {
                if (_.key === lt) {
                  if (lt = D.type, lt === dt) {
                    if (_.tag === 7) {
                      l(
                        A,
                        _.sibling
                      ), q = a(
                        _,
                        D.props.children
                      ), Qn(q, D), q.return = A, A = q;
                      break t;
                    }
                  } else if (_.elementType === lt || typeof lt == "object" && lt !== null && lt.$$typeof === Dt && Ca(lt) === _.type) {
                    l(
                      A,
                      _.sibling
                    ), q = a(_, D.props), Qn(q, D), q.return = A, A = q;
                    break t;
                  }
                  l(A, _);
                  break;
                } else e(A, _);
                _ = _.sibling;
              }
              D.type === dt ? (q = ma(
                D.props.children,
                A.mode,
                q,
                D.key
              ), Qn(q, D), q.return = A, A = q) : (q = lc(
                D.type,
                D.key,
                D.props,
                null,
                A.mode,
                q
              ), Qn(q, D), q.return = A, A = q);
            }
            return o(A);
          case st:
            t: {
              for (lt = D.key; _ !== null; ) {
                if (_.key === lt)
                  if (_.tag === 4 && _.stateNode.containerInfo === D.containerInfo && _.stateNode.implementation === D.implementation) {
                    l(
                      A,
                      _.sibling
                    ), q = a(_, D.children || []), q.return = A, A = q;
                    break t;
                  } else {
                    l(A, _);
                    break;
                  }
                else e(A, _);
                _ = _.sibling;
              }
              q = ef(D, A.mode, q), q.return = A, A = q;
            }
            return o(A);
          case Dt:
            return D = Ca(D), Ot(
              A,
              _,
              D,
              q
            );
        }
        if (bt(D))
          return F(
            A,
            _,
            D,
            q
          );
        if (V(D)) {
          if (lt = V(D), typeof lt != "function") throw Error(f(150));
          return D = lt.call(D), ut(
            A,
            _,
            D,
            q
          );
        }
        if (typeof D.then == "function")
          return Ot(
            A,
            _,
            dc(D),
            q
          );
        if (D.$$typeof === Yt)
          return Ot(
            A,
            _,
            rc(A, D),
            q
          );
        hc(A, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D, _ !== null && _.tag === 6 ? (l(A, _.sibling), q = a(_, D), q.return = A, A = q) : (l(A, _), q = tf(D, A.mode, q), q.return = A, A = q), o(A)) : l(A, _);
    }
    return function(A, _, D, q) {
      try {
        Ju = 0;
        var lt = Ot(
          A,
          _,
          D,
          q
        );
        return Pa = null, lt;
      } catch (gt) {
        if (gt === Ia || gt === oc) throw gt;
        var jt = dl(29, gt, null, A.mode);
        return jt.lanes = q, jt.return = A, jt;
      } finally {
      }
    };
  }
  var Oa = G0(!0), K0 = G0(!1), Gn = !1;
  function df(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function hf(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Kn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Xn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Xt & 2) !== 0) {
      var a = n.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = ec(t), O0(t, null, l), e;
    }
    return tc(t, n, e, l), ec(t);
  }
  function $u(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Yi(t, l);
    }
  }
  function vf(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var a = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? a = u = o : u = u.next = o, l = l.next;
        } while (l !== null);
        u === null ? a = u = e : u = u.next = e;
      } else a = u = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var gf = !1;
  function Fu() {
    if (gf) {
      var t = Wa;
      if (t !== null) throw t;
    }
  }
  function Wu(t, e, l, n) {
    gf = !1;
    var a = t.updateQueue;
    Gn = !1;
    var u = a.firstBaseUpdate, o = a.lastBaseUpdate, h = a.shared.pending;
    if (h !== null) {
      a.shared.pending = null;
      var b = h, O = b.next;
      b.next = null, o === null ? u = O : o.next = O, o = b;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, h = z.lastBaseUpdate, h !== o && (h === null ? z.firstBaseUpdate = O : h.next = O, z.lastBaseUpdate = b));
    }
    if (u !== null) {
      var H = a.baseState;
      o = 0, z = O = b = null, h = u;
      do {
        var C = h.lane & -536870913, x = C !== h.lane;
        if (x ? (Ut & C) === C : (n & C) === C) {
          C !== 0 && C === Ea && (gf = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: null,
            next: null
          });
          t: {
            var F = t, ut = h;
            C = e;
            var Ot = l;
            switch (ut.tag) {
              case 1:
                if (F = ut.payload, typeof F == "function") {
                  H = F.call(Ot, H, C);
                  break t;
                }
                H = F;
                break t;
              case 3:
                F.flags = F.flags & -65537 | 128;
              case 0:
                if (F = ut.payload, C = typeof F == "function" ? F.call(Ot, H, C) : F, C == null) break t;
                H = K({}, H, C);
                break t;
              case 2:
                Gn = !0;
            }
          }
          C = h.callback, C !== null && (t.flags |= 64, x && (t.flags |= 8192), x = a.callbacks, x === null ? a.callbacks = [C] : x.push(C));
        } else
          x = {
            lane: C,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }, z === null ? (O = z = x, b = H) : z = z.next = x, o |= C;
        if (h = h.next, h === null) {
          if (h = a.shared.pending, h === null)
            break;
          x = h, h = x.next, x.next = null, a.lastBaseUpdate = x, a.shared.pending = null;
        }
      } while (!0);
      z === null && (b = H), a.baseState = b, a.firstBaseUpdate = O, a.lastBaseUpdate = z, u === null && (a.shared.lanes = 0), Wn |= o, t.lanes = o, t.memoizedState = H;
    }
  }
  function X0(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function V0(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        X0(l[t], e);
  }
  var Vn = ce(null), vc = ce(0);
  function Z0(t, e) {
    t = Dn, zt(vc, t), zt(Vn, e), Dn = t | e.baseLanes;
  }
  function yf() {
    zt(vc, Dn), zt(Vn, Vn.current);
  }
  function mf() {
    Dn = vc.current, Vt(Vn), Vt(vc);
  }
  var Ze = ce(null), ll = null;
  function Zn(t) {
    var e = t.alternate;
    zt(ke, ke.current & 1), zt(Ze, t), ll === null && (e === null || Vn.current !== null || e.memoizedState !== null) && (ll = t);
  }
  function bf(t) {
    zt(ke, ke.current), zt(Ze, t), ll === null && (ll = t);
  }
  function k0(t) {
    t.tag === 22 ? (zt(ke, ke.current), zt(Ze, t), ll === null && (ll = t)) : kn();
  }
  function kn() {
    zt(ke, ke.current), zt(Ze, Ze.current);
  }
  function Cl(t) {
    Vt(Ze), ll === t && (ll = null), Vt(ke);
  }
  var ke = ce(0);
  function Iu(t, e) {
    zt(Ze, Ze.current), zt(ke, e);
  }
  function Sf(t) {
    Vt(ke), Vt(Ze), ll === t && (ll = null);
  }
  function gc(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Go(l) || Ko(l)))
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
  var Tn = 0, At = null, Pt = null, Ae = null, yc = !1, tu = !1, Da = !1, mc = 0, Pu = 0, eu = null, iy = 0;
  function ge() {
    throw Error(f(321));
  }
  function pf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Tl(t[l], e[l])) return !1;
    return !0;
  }
  function _f(t, e, l, n, a, u) {
    return Tn = u, At = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? Md : zd, Da = !1, u = l(n, a), Da = !1, tu && (u = $0(
      e,
      l,
      n,
      a
    )), J0(t), u;
  }
  function J0(t) {
    P.H = Cc;
    var e = Pt !== null && Pt.next !== null;
    if (Tn = 0, Ae = Pt = At = null, yc = !1, Pu = 0, eu = null, e) throw Error(f(300));
    t === null || Oe || (t = t.dependencies, t !== null && cc(t) && (Oe = !0));
  }
  function $0(t, e, l, n) {
    At = t;
    var a = 0;
    do {
      if (tu && (eu = null), Pu = 0, tu = !1, 25 <= a) throw Error(f(301));
      if (a += 1, Ae = Pt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      P.H = vy, u = e(l, n);
    } while (tu);
    return u;
  }
  function cy() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ti(e) : e, t = t.useState()[0], (Pt !== null ? Pt.memoizedState : null) !== t && (At.flags |= 1024), e;
  }
  function Ef() {
    var t = mc !== 0;
    return mc = 0, t;
  }
  function Tf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Cf(t) {
    if (yc) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      yc = !1;
    }
    Tn = 0, Ae = Pt = At = null, tu = !1, Pu = mc = 0, eu = null;
  }
  function cl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ae === null ? At.memoizedState = Ae = t : Ae = Ae.next = t, Ae;
  }
  function _e() {
    if (Pt === null) {
      var t = At.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Pt.next;
    var e = Ae === null ? At.memoizedState : Ae.next;
    if (e !== null)
      Ae = e, Pt = t;
    else {
      if (t === null)
        throw At.alternate === null ? Error(f(467)) : Error(f(310));
      Pt = t, t = {
        memoizedState: Pt.memoizedState,
        baseState: Pt.baseState,
        baseQueue: Pt.baseQueue,
        queue: Pt.queue,
        next: null
      }, Ae === null ? At.memoizedState = Ae = t : Ae = Ae.next = t;
    }
    return Ae;
  }
  function bc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ti(t) {
    var e = Pu;
    return Pu += 1, eu === null && (eu = []), t = B0(eu, t, e), e = At, (Ae === null ? e.memoizedState : Ae.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? Md : zd), t;
  }
  function Sc(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ti(t);
      if (t.$$typeof === G) return;
      if (t.$$typeof === Yt) return Ve(t);
    }
    throw Error(f(438, String(t)));
  }
  function Af(t) {
    var e = null, l = At.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = At.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bc(), At.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Jt;
    return e.index++, l;
  }
  function Cn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function pc(t) {
    var e = _e();
    return Of(e, Pt, t);
  }
  function Of(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue, u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var o = a.next;
        a.next = u.next, u.next = o;
      }
      e.baseQueue = a = u, n.pending = null;
    }
    if (u = t.baseState, a === null) t.memoizedState = u;
    else {
      e = a.next;
      var h = o = null, b = null, O = e, z = !1;
      do {
        var H = O.lane & -536870913;
        if (H !== O.lane ? (Ut & H) === H : (Tn & H) === H) {
          var C = O.revertLane;
          if (C === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), H === Ea && (z = !0);
          else if ((Tn & C) === C) {
            O = O.next, C === Ea && (z = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, b === null ? (h = b = H, o = u) : b = b.next = H, At.lanes |= C, Wn |= C;
          H = O.action, Da && l(u, H), u = O.hasEagerState ? O.eagerState : l(u, H);
        } else
          C = {
            lane: H,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, b === null ? (h = b = C, o = u) : b = b.next = C, At.lanes |= H, Wn |= H;
        O = O.next;
      } while (O !== null && O !== e);
      if (b === null ? o = u : b.next = h, !Tl(u, t.memoizedState) && (Oe = !0, z && (l = Wa, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = o, t.baseQueue = b, n.lastRenderedState = u;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Df(t) {
    var e = _e(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, u = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = a = a.next;
      do
        u = t(u, o.action), o = o.next;
      while (o !== a);
      Tl(u, e.memoizedState) || (Oe = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, n];
  }
  function F0(t, e, l) {
    var n = At, a = _e(), u = Mt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Tl(
      (Pt || a).memoizedState,
      l
    );
    if (o && (a.memoizedState = l, Oe = !0), a = a.queue, Mf(P0.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || o || Ae !== null && (Ae.memoizedState.tag & 1) !== 0, lu(
      t ? 9 : 8,
      { destroy: void 0 },
      I0.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, ee === null) throw Error(f(349));
      u || (Tn & 127) !== 0 || W0(n, e, l);
    }
    return l;
  }
  function W0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = At.updateQueue, e === null ? (e = bc(), At.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function I0(t, e, l, n) {
    e.value = l, e.getSnapshot = n, td(e) && ed(t);
  }
  function P0(t, e, l) {
    return l(function() {
      td(e) && ed(t);
    });
  }
  function td(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Tl(t, l);
    } catch {
      return !0;
    }
  }
  function ed(t) {
    var e = ya(t, 2);
    e !== null && yl(e, t, 2);
  }
  function Nf(t) {
    var e = cl();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Da) {
        Qt(!0);
        try {
          l();
        } finally {
          Qt(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cn,
      lastRenderedState: t
    }, e;
  }
  function ld(t, e, l, n) {
    return t.baseState = l, Of(
      t,
      Pt,
      typeof n == "function" ? n : Cn
    );
  }
  function ry(t, e, l, n, a) {
    if (Tc(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          u.listeners.push(o);
        }
      };
      P.T !== null ? l(!0) : u.isTransition = !1, n(u), l = e.pending, l === null ? (u.next = e.pending = u, nd(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function nd(t, e) {
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var u = P.T, o = {};
      o.types = u !== null ? u.types : null, P.T = o;
      try {
        var h = l(a, n), b = P.S;
        b !== null && b(o, h), ad(t, e, h);
      } catch (O) {
        xf(t, e, O);
      } finally {
        u !== null && o.types !== null && (u.types = o.types), P.T = u;
      }
    } else
      try {
        u = l(a, n), ad(t, e, u);
      } catch (O) {
        xf(t, e, O);
      }
  }
  function ad(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        ud(t, e, n);
      },
      function(n) {
        return xf(t, e, n);
      }
    ) : ud(t, e, l);
  }
  function ud(t, e, l) {
    e.status = "fulfilled", e.value = l, id(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, nd(t, l)));
  }
  function xf(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, id(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function id(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function cd(t, e) {
    return e;
  }
  function rd(t, e) {
    if (Mt) {
      var l = ee.formState;
      if (l !== null) {
        t: {
          var n = At;
          if (Mt) {
            if (ae) {
              e: {
                for (var a = ae, u = Bl; a.nodeType !== 8; ) {
                  if (!u) {
                    a = null;
                    break e;
                  }
                  if (a = Ql(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                u = a.data, a = u === "F!" || u === "F" ? a : null;
              }
              if (a) {
                ae = Ql(
                  a.nextSibling
                ), n = a.data === "F!";
                break t;
              }
            }
            Bn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = cl(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cd,
      lastRenderedState: e
    }, l.queue = n, l = Dd.bind(
      null,
      At,
      n
    ), n.dispatch = l, n = Nf(!1), u = Uf.bind(
      null,
      At,
      !1,
      n.queue
    ), n = cl(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, l = ry.bind(
      null,
      At,
      a,
      u,
      l
    ), a.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function fd(t) {
    var e = _e();
    return od(e, Pt, t);
  }
  function od(t, e, l) {
    if (e = Of(
      t,
      e,
      cd
    )[0], t = pc(Cn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = ti(e);
      } catch (o) {
        throw o === Ia ? oc : o;
      }
    else n = e;
    e = _e();
    var a = e.queue, u = a.dispatch;
    return l !== e.memoizedState && (At.flags |= 2048, lu(
      9,
      { destroy: void 0 },
      fy.bind(null, a, l),
      null
    )), [n, u, t];
  }
  function fy(t, e) {
    t.action = e;
  }
  function sd(t) {
    var e = _e(), l = Pt;
    if (l !== null)
      return od(e, l, t);
    _e(), e = e.memoizedState, l = _e();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function lu(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = At.updateQueue, e === null && (e = bc(), At.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function dd() {
    return _e().memoizedState;
  }
  function _c(t, e, l, n) {
    var a = cl();
    At.flags |= t, a.memoizedState = lu(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Ec(t, e, l, n) {
    var a = _e();
    n = n === void 0 ? null : n;
    var u = a.memoizedState.inst;
    Pt !== null && n !== null && pf(n, Pt.memoizedState.deps) ? a.memoizedState = lu(e, u, l, n) : (At.flags |= t, a.memoizedState = lu(
      1 | e,
      u,
      l,
      n
    ));
  }
  function hd(t, e) {
    _c(8390656, 8, t, e);
  }
  function Mf(t, e) {
    Ec(2048, 8, t, e);
  }
  function oy(t) {
    At.flags |= 4;
    var e = At.updateQueue;
    if (e === null)
      e = bc(), At.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function vd(t) {
    var e = _e().memoizedState;
    return oy({ ref: e, nextImpl: t }), function() {
      if ((Xt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function gd(t, e) {
    return Ec(4, 2, t, e);
  }
  function yd(t, e) {
    return Ec(4, 4, t, e);
  }
  function md(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function bd(t, e, l) {
    l = l != null ? l.concat([t]) : null, Ec(4, 4, md.bind(null, e, t), l);
  }
  function zf() {
  }
  function Sd(t, e) {
    var l = _e();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && pf(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function pd(t, e) {
    var l = _e();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && pf(e, n[1]))
      return n[0];
    if (n = t(), Da) {
      Qt(!0);
      try {
        t();
      } finally {
        Qt(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Rf(t, e, l) {
    return l === void 0 || (Tn & 1073741824) !== 0 && (Ut & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Mh(), At.lanes |= t, Wn |= t, l);
  }
  function _d(t, e, l, n) {
    return Tl(l, e) ? l : Vn.current !== null ? (t = Rf(t, l, n), Tl(t, e) || (Oe = !0), t) : (Tn & 106) === 0 || (Tn & 1073741824) !== 0 && (Ut & 261930) === 0 ? (Oe = !0, t.memoizedState = l) : (t = Mh(), At.lanes |= t, Wn |= t, e);
  }
  function Ed(t, e, l, n, a) {
    var u = at.p;
    at.p = u !== 0 && 8 > u ? u : 8;
    var o = P.T, h = {};
    h.types = o !== null ? o.types : null, P.T = h, Uf(t, !1, e, l);
    try {
      var b = a(), O = P.S;
      if (O !== null && O(h, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = uy(
          b,
          n
        );
        ei(
          t,
          e,
          z,
          Nl(t)
        );
      } else
        ei(
          t,
          e,
          n,
          Nl(t)
        );
    } catch (H) {
      ei(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: H },
        Nl()
      );
    } finally {
      at.p = u, o !== null && h.types !== null && (o.types = h.types), P.T = o;
    }
  }
  function sy() {
  }
  function wf(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var a = Td(t).queue;
    Ed(
      t,
      a,
      e,
      Ie,
      l === null ? sy : function() {
        return Cd(t), l(n);
      }
    );
  }
  function Td(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Ie,
      baseState: Ie,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cn,
        lastRenderedState: Ie
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cn,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Cd(t) {
    var e = Td(t);
    e.next === null && (e = t.alternate.memoizedState), ei(
      t,
      e.next.queue,
      {},
      Nl()
    );
  }
  function Lf() {
    return Ve(_u);
  }
  function Ad() {
    return _e().memoizedState;
  }
  function Od() {
    return _e().memoizedState;
  }
  function dy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Nl();
          t = Kn(l);
          var n = Xn(e, t, l);
          n !== null && (yl(n, e, l), $u(n, e, l)), e = { cache: rf() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function hy(t, e, l) {
    var n = Nl();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tc(t) ? Nd(e, l) : (l = Ir(t, e, l, n), l !== null && (yl(l, t, n), xd(l, e, n)));
  }
  function Dd(t, e, l) {
    var n = Nl();
    ei(t, e, l, n);
  }
  function ei(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Tc(t)) Nd(e, a);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var o = e.lastRenderedState, h = u(o, l);
          if (a.hasEagerState = !0, a.eagerState = h, Tl(h, o))
            return tc(t, e, a, 0), ee === null && Pi(), !1;
        } catch {
        } finally {
        }
      if (l = Ir(t, e, a, n), l !== null)
        return yl(l, t, n), xd(l, e, n), !0;
    }
    return !1;
  }
  function Uf(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Oo(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tc(t)) {
      if (e) throw Error(f(479));
    } else
      e = Ir(
        t,
        l,
        n,
        2
      ), e !== null && yl(e, t, 2);
  }
  function Tc(t) {
    var e = t.alternate;
    return t === At || e !== null && e === At;
  }
  function Nd(t, e) {
    tu = yc = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function xd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, Yi(t, l);
    }
  }
  var Cc = {
    readContext: Ve,
    use: Sc,
    useCallback: ge,
    useContext: ge,
    useEffect: ge,
    useImperativeHandle: ge,
    useLayoutEffect: ge,
    useInsertionEffect: ge,
    useMemo: ge,
    useReducer: ge,
    useRef: ge,
    useState: ge,
    useDebugValue: ge,
    useDeferredValue: ge,
    useTransition: ge,
    useSyncExternalStore: ge,
    useId: ge,
    useHostTransitionStatus: ge,
    useFormState: ge,
    useActionState: ge,
    useOptimistic: ge,
    useMemoCache: ge,
    useCacheRefresh: ge,
    useEffectEvent: ge
  }, Md = {
    readContext: Ve,
    use: Sc,
    useCallback: function(t, e) {
      return cl().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ve,
    useEffect: hd,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, _c(
        4194308,
        4,
        md.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return _c(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      _c(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = cl();
      e = e === void 0 ? null : e;
      var n = t();
      if (Da) {
        Qt(!0);
        try {
          t();
        } finally {
          Qt(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = cl();
      if (l !== void 0) {
        var a = l(e);
        if (Da) {
          Qt(!0);
          try {
            l(e);
          } finally {
            Qt(!1);
          }
        }
      } else a = e;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = hy.bind(
        null,
        At,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = cl();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Nf(t);
      var e = t.queue, l = Dd.bind(null, At, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: zf,
    useDeferredValue: function(t, e) {
      var l = cl();
      return Rf(l, t, e);
    },
    useTransition: function() {
      var t = Nf(!1);
      return t = Ed.bind(
        null,
        At,
        t.queue,
        !0,
        !1
      ), cl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = At, a = cl();
      if (Mt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), ee === null)
          throw Error(f(349));
        (Ut & 127) !== 0 || W0(n, e, l);
      }
      a.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return a.queue = u, hd(P0.bind(null, n, u, t), [
        t
      ]), n.flags |= 2048, lu(
        9,
        { destroy: void 0 },
        I0.bind(
          null,
          n,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = cl(), e = ee.identifierPrefix;
      if (Mt) {
        var l = un, n = an;
        l = (n & ~(1 << 32 - Ht(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = mc++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = iy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Lf,
    useFormState: rd,
    useActionState: rd,
    useOptimistic: function(t) {
      var e = cl();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Uf.bind(
        null,
        At,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Af,
    useCacheRefresh: function() {
      return cl().memoizedState = dy.bind(
        null,
        At
      );
    },
    useEffectEvent: function(t) {
      var e = cl(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Xt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, zd = {
    readContext: Ve,
    use: Sc,
    useCallback: Sd,
    useContext: Ve,
    useEffect: Mf,
    useImperativeHandle: bd,
    useInsertionEffect: gd,
    useLayoutEffect: yd,
    useMemo: pd,
    useReducer: pc,
    useRef: dd,
    useState: function() {
      return pc(Cn);
    },
    useDebugValue: zf,
    useDeferredValue: function(t, e) {
      var l = _e();
      return _d(
        l,
        Pt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = pc(Cn)[0], e = _e().memoizedState;
      return [
        typeof t == "boolean" ? t : ti(t),
        e
      ];
    },
    useSyncExternalStore: F0,
    useId: Ad,
    useHostTransitionStatus: Lf,
    useFormState: fd,
    useActionState: fd,
    useOptimistic: function(t, e) {
      var l = _e();
      return ld(l, Pt, t, e);
    },
    useMemoCache: Af,
    useCacheRefresh: Od,
    useEffectEvent: vd
  }, vy = {
    readContext: Ve,
    use: Sc,
    useCallback: Sd,
    useContext: Ve,
    useEffect: Mf,
    useImperativeHandle: bd,
    useInsertionEffect: gd,
    useLayoutEffect: yd,
    useMemo: pd,
    useReducer: Df,
    useRef: dd,
    useState: function() {
      return Df(Cn);
    },
    useDebugValue: zf,
    useDeferredValue: function(t, e) {
      var l = _e();
      return Pt === null ? Rf(l, t, e) : _d(
        l,
        Pt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Df(Cn)[0], e = _e().memoizedState;
      return [
        typeof t == "boolean" ? t : ti(t),
        e
      ];
    },
    useSyncExternalStore: F0,
    useId: Ad,
    useHostTransitionStatus: Lf,
    useFormState: sd,
    useActionState: sd,
    useOptimistic: function(t, e) {
      var l = _e();
      return Pt !== null ? ld(l, Pt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Af,
    useCacheRefresh: Od,
    useEffectEvent: vd
  };
  function jf(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : K({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var qf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Nl(), a = Kn(n);
      a.payload = e, l != null && (a.callback = l), e = Xn(t, a, n), e !== null && (yl(e, t, n), $u(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Nl(), a = Kn(n);
      a.tag = 1, a.payload = e, l != null && (a.callback = l), e = Xn(t, a, n), e !== null && (yl(e, t, n), $u(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Nl(), n = Kn(l);
      n.tag = 2, e != null && (n.callback = e), e = Xn(t, n, l), e !== null && (yl(e, t, l), $u(e, t, l));
    }
  };
  function Rd(t, e, l, n, a, u, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, u, o) : e.prototype && e.prototype.isPureReactComponent ? !Qu(l, n) || !Qu(a, u) : !0;
  }
  function wd(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && qf.enqueueReplaceState(e, e.state, null);
  }
  function Na(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = K({}, l));
      for (var a in t)
        l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function Ld(t) {
    Ii(t);
  }
  function Ud(t) {
    console.error(t);
  }
  function jd(t) {
    Ii(t);
  }
  function Ac(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function qd(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Hf(t, e, l) {
    return l = Kn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Ac(t, e);
    }, l;
  }
  function Hd(t) {
    return t = Kn(t), t.tag = 3, t;
  }
  function Bd(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      t.payload = function() {
        return a(u);
      }, t.callback = function() {
        qd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      qd(e, l, n), typeof a != "function" && (In === null ? In = /* @__PURE__ */ new Set([this]) : In.add(this));
      var h = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: h !== null ? h : ""
      });
    });
  }
  function gy(t, e, l, n, a) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && pa(
        e,
        l,
        a,
        !0
      ), l = Ze.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ll === null ? Zc() : l.alternate === null && ye === 0 && (ye = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === sc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), To(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === sc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), To(t, n, a)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return To(t, n, a), Zc(), !1;
    }
    if (Mt)
      return e = Ze.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== nf && (t = Error(f(422), { cause: n }), Xu(jl(t, l)))) : (n !== nf && (e = Error(f(423), {
        cause: n
      }), Xu(
        jl(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = jl(n, l), a = Hf(
        t.stateNode,
        n,
        a
      ), vf(t, a), ye !== 4 && (ye = 2)), !1;
    var u = Error(f(520), { cause: n });
    if (u = jl(u, l), fi === null ? fi = [u] : fi.push(u), ye !== 4 && (ye = 2), e === null) return !0;
    n = jl(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = Hf(l.stateNode, n, t), vf(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (In === null || !In.has(u))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = Hd(a), Bd(
              a,
              t,
              l,
              n
            ), vf(l, a), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Bf = Error(f(461)), Oe = !1;
  function Me(t, e, l, n) {
    e.child = t === null ? K0(e, null, l, n) : Oa(
      e,
      t.child,
      l,
      n
    );
  }
  function Yd(t, e, l, n, a) {
    l = l.render;
    var u = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var h in n)
        h !== "ref" && (o[h] = n[h]);
    } else o = n;
    return _a(e), n = _f(
      t,
      e,
      l,
      o,
      u,
      a
    ), h = Ef(), t !== null && !Oe ? (Tf(t, e, a), An(t, e, a)) : (Mt && h && ac(e), e.flags |= 1, Me(t, e, n, a), e.child);
  }
  function Qd(t, e, l, n, a) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Pr(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Gd(
        t,
        e,
        u,
        n,
        a
      )) : (t = lc(
        l.type,
        null,
        n,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !kf(t, a)) {
      var o = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Qu, l(o, n) && t.ref === e.ref)
        return An(t, e, a);
    }
    return e.flags |= 1, t = Sn(u, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Gd(t, e, l, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Qu(u, n) && t.ref === e.ref)
        if (Oe = !1, e.pendingProps = n = u, kf(t, a))
          (t.flags & 131072) !== 0 && (Oe = !0);
        else
          return e.lanes = t.lanes, An(t, e, a);
    }
    return Yf(
      t,
      e,
      l,
      n,
      a
    );
  }
  function Kd(t, e, l, n) {
    var a = n.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~u;
        } else n = 0, e.child = null;
        return Xd(
          t,
          e,
          u,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && fc(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Z0(e, u) : yf(), k0(e);
      else
        return n = e.lanes = 536870912, Xd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          n
        );
    } else
      u !== null ? (fc(e, u.cachePool), Z0(e, u), kn(), e.memoizedState = null) : (t !== null && fc(e, null), yf(), kn());
    return Me(t, e, a, l), e.child;
  }
  function li(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Xd(t, e, l, n, a) {
    var u = of();
    return u = u === null ? null : { parent: Ce._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && fc(e, null), yf(), k0(e), t !== null && pa(t, e, n, !0), e.childLanes = a, null;
  }
  function Oc(t, e) {
    return e = Dc(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Vd(t, e, l) {
    return Oa(e, t.child, null, l), t = Oc(e, e.pendingProps), t.flags |= 2, Cl(e), e.memoizedState = null, t;
  }
  function yy(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Mt) {
        if (n.mode === "hidden")
          return t = Oc(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, li(null, t);
        if (bf(e), (t = ae) ? (t = m1(
          t,
          Bl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: qn !== null ? { id: an, overflow: un } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = N0(t), l.return = e, e.child = l, je = e, ae = null)) : t = null, t === null) throw Bn(e);
        return e.lanes = 536870912, null;
      }
      return Oc(e, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var o = u.dehydrated;
      if (bf(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = Vd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (Oe || pa(t, e, l, !1), a = (l & t.childLanes) !== 0, Oe || a) {
        if (Vn.current === null) {
          if (n = ee, n !== null && (o = zu(n, l), o !== 0 && o !== u.retryLane))
            throw u.retryLane = o, ya(t, o), yl(n, t, o), Bf;
          Zc();
        }
        e = Vd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, ae = Ql(o.nextSibling), je = e, Mt = !0, Hn = null, Bl = !1, t !== null && z0(e, t), e = Oc(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Sn(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function nu(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Yf(t, e, l, n, a) {
    return _a(e), l = _f(
      t,
      e,
      l,
      n,
      void 0,
      a
    ), n = Ef(), t !== null && !Oe ? (Tf(t, e, a), An(t, e, a)) : (Mt && n && ac(e), e.flags |= 1, Me(t, e, l, a), e.child);
  }
  function Zd(t, e, l, n, a, u) {
    return _a(e), e.updateQueue = null, l = $0(
      e,
      n,
      l,
      a
    ), J0(t), n = Ef(), t !== null && !Oe ? (Tf(t, e, u), An(t, e, u)) : (Mt && n && ac(e), e.flags |= 1, Me(t, e, l, u), e.child);
  }
  function kd(t, e, l, n, a) {
    if (_a(e), e.stateNode === null) {
      var u = ka, o = l.contextType;
      typeof o == "object" && o !== null && (u = Ve(o)), u = new l(n, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = qf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = n, u.state = e.memoizedState, u.refs = {}, df(e), o = l.contextType, u.context = typeof o == "object" && o !== null ? Ve(o) : ka, u.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (jf(
        e,
        l,
        o,
        n
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (o = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), o !== u.state && qf.enqueueReplaceState(u, u.state, null), Wu(e, n, u, a), Fu(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      u = e.stateNode;
      var h = e.memoizedProps, b = Na(l, h);
      u.props = b;
      var O = u.context, z = l.contextType;
      o = ka, typeof z == "object" && z !== null && (o = Ve(z));
      var H = l.getDerivedStateFromProps;
      z = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", h = e.pendingProps !== h, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h || O !== o) && wd(
        e,
        u,
        n,
        o
      ), Gn = !1;
      var C = e.memoizedState;
      u.state = C, Wu(e, n, u, a), Fu(), O = e.memoizedState, h || C !== O || Gn ? (typeof H == "function" && (jf(
        e,
        l,
        H,
        n
      ), O = e.memoizedState), (b = Gn || Rd(
        e,
        l,
        b,
        n,
        C,
        O,
        o
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = O), u.props = n, u.state = O, u.context = o, n = b) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      u = e.stateNode, hf(t, e), o = e.memoizedProps, z = Na(l, o), u.props = z, H = e.pendingProps, C = u.context, O = l.contextType, b = ka, typeof O == "object" && O !== null && (b = Ve(O)), h = l.getDerivedStateFromProps, (O = typeof h == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== H || C !== b) && wd(
        e,
        u,
        n,
        b
      ), Gn = !1, C = e.memoizedState, u.state = C, Wu(e, n, u, a), Fu();
      var x = e.memoizedState;
      o !== H || C !== x || Gn || t !== null && t.dependencies !== null && cc(t.dependencies) ? (typeof h == "function" && (jf(
        e,
        l,
        h,
        n
      ), x = e.memoizedState), (z = Gn || Rd(
        e,
        l,
        z,
        n,
        C,
        x,
        b
      ) || t !== null && t.dependencies !== null && cc(t.dependencies)) ? (O || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(n, x, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        n,
        x,
        b
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && C === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = x), u.props = n, u.state = x, u.context = b, n = z) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && C === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return u = n, nu(t, e), n = (e.flags & 128) !== 0, u || n ? (u = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && n ? (e.child = Oa(
      e,
      t.child,
      null,
      a
    ), e.child = Oa(
      e,
      null,
      l,
      a
    )) : Me(t, e, l, a), e.memoizedState = u.state, t = e.child) : t = An(
      t,
      e,
      a
    ), t;
  }
  function Jd(t, e, l, n) {
    return ba(), e.flags |= 256, Me(t, e, l, n), e.child;
  }
  var Qf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Gf(t) {
    return { baseLanes: t, cachePool: q0() };
  }
  function Kf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Dl), t;
  }
  function $d(t, e, l) {
    var n = e.pendingProps, a = !1, u = (e.flags & 128) !== 0, o;
    if ((o = u) || (o = t !== null && t.memoizedState === null ? !1 : (ke.current & 2) !== 0), o && (a = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Mt) {
        if (a ? Zn(e) : kn(), (t = ae) ? (t = m1(
          t,
          Bl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: qn !== null ? { id: an, overflow: un } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = N0(t), l.return = e, e.child = l, je = e, ae = null)) : t = null, t === null) throw Bn(e);
        return Ko(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = n.children, n = n.fallback, a ? (kn(), a = e.mode, u = Dc(
        { mode: "hidden", children: u },
        a
      ), n = ma(
        n,
        a,
        l,
        null
      ), u.return = e, n.return = e, u.sibling = n, e.child = u, n = e.child, n.memoizedState = Gf(l), n.childLanes = Kf(
        t,
        o,
        l
      ), e.memoizedState = Qf, li(null, n)) : (Zn(e), Xf(e, u));
    }
    var h = t.memoizedState;
    if (h !== null) {
      var b = h.dehydrated;
      if (b !== null)
        return my(
          t,
          e,
          u,
          o,
          n,
          b,
          h,
          l
        );
    }
    return a ? (kn(), a = n.fallback, u = e.mode, h = t.child, b = h.sibling, n = Sn(h, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = h.subtreeFlags & 1206910976, b !== null ? a = Sn(b, a) : (a = ma(
      a,
      u,
      l,
      null
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, li(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = Gf(l) : (u = a.cachePool, u !== null ? (h = Ce._currentValue, u = u.parent !== h ? { parent: h, pool: h } : u) : u = q0(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: u
    }), n.memoizedState = a, n.childLanes = Kf(
      t,
      o,
      l
    ), e.memoizedState = Qf, li(t.child, n)) : (Zn(e), l = t.child, t = l.sibling, l = Sn(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Xf(t, e) {
    return e = Dc(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Dc(t, e) {
    return t = dl(22, t, null, e), t.lanes = 0, t;
  }
  function Nc(t, e, l) {
    return Oa(e, t.child, null, l), t = Xf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function my(t, e, l, n, a, u, o, h) {
    if (l)
      return e.flags & 256 ? (Zn(e), e.flags &= -257, Nc(
        t,
        e,
        h
      )) : e.memoizedState !== null ? (kn(), e.child = t.child, e.flags |= 128, null) : (kn(), u = a.fallback, o = e.mode, a = Dc(
        { mode: "visible", children: a.children },
        o
      ), u = ma(
        u,
        o,
        h,
        null
      ), u.flags |= 2, a.return = e, u.return = e, a.sibling = u, e.child = a, Oa(e, t.child, null, h), a = e.child, a.memoizedState = Gf(h), a.childLanes = Kf(
        t,
        n,
        h
      ), e.memoizedState = Qf, li(null, a));
    if (Zn(e), Ko(u)) {
      if (n = u.nextSibling && u.nextSibling.dataset, n) var b = n.dgst;
      return n = b, n !== "" && (a = Error(f(419)), a.stack = "", a.digest = n, Xu({ value: a, source: null, stack: null })), Nc(
        t,
        e,
        h
      );
    }
    if (Oe || pa(t, e, h, !1), n = (h & t.childLanes) !== 0, Oe || n) {
      if (Vn.current !== null)
        return Nc(
          t,
          e,
          h
        );
      if (n = ee, n !== null && (a = zu(
        n,
        h
      ), a !== 0 && a !== o.retryLane))
        throw o.retryLane = a, ya(t, a), yl(n, t, a), Bf;
      return Go(u) || Zc(), Nc(
        t,
        e,
        h
      );
    }
    return Go(u) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, ae = Ql(u.nextSibling), je = e, Mt = !0, Hn = null, Bl = !1, t !== null && z0(e, t), e = Xf(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function Fd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), ic(t.return, e, l);
  }
  function Wd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && gc(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function xc(t, e, l, n, a, u) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: a,
      treeForkCount: u
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = n, o.tail = l, o.tailMode = a, o.treeForkCount = u);
  }
  function Vf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Zf(t, e, l) {
    var n = e.pendingProps, a = n.revealOrder, u = n.tail;
    n = n.children;
    var o = ke.current;
    if (e.flags & 128)
      return Iu(e, o), null;
    var h = (o & 2) !== 0;
    if (h ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Iu(e, o), a === "backwards" && t !== null ? (Vf(t), Me(t, e, n, l), Vf(t)) : Me(t, e, n, l), n = Mt ? Ku : 0, !h && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Fd(t, l, e);
        else if (t.tag === 19)
          Fd(t, l, e);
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
    switch (a) {
      case "backwards":
        l = Wd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, Vf(e)), xc(
          e,
          !0,
          a,
          null,
          u,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && gc(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = l, l = a, a = t;
        }
        xc(
          e,
          !0,
          l,
          null,
          u,
          n
        );
        break;
      case "together":
        xc(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Wd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), xc(
          e,
          !1,
          a,
          l,
          u,
          n
        );
    }
    return e.child;
  }
  function Id(t, e, l) {
    var n = e.pendingProps;
    return Yn(e, e.type, n.value), Me(t, e, n.children, l), e.child;
  }
  function An(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Wn |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (pa(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = Sn(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Sn(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function kf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && cc(t)));
  }
  function by(t, e, l) {
    switch (e.tag) {
      case 3:
        zl(e, e.stateNode.containerInfo), Yn(e, Ce, t.memoizedState.cache), ba();
        break;
      case 27:
      case 5:
        ml(e);
        break;
      case 4:
        zl(e, e.stateNode.containerInfo);
        break;
      case 10:
        Yn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, bf(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Zn(e), e.flags |= 128, null;
          n = pa(
            t,
            e,
            l,
            !1
          );
          var a = e.child.childLanes;
          return n || (l & a) !== 0 ? $d(t, e, l) : (Zn(e), t = An(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Zn(e);
        break;
      case 19:
        if (e.flags & 128)
          return Zf(
            t,
            e,
            l
          );
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (pa(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), a) {
          if (n)
            return Zf(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Iu(e, ke.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Kd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Yn(e, Ce, t.memoizedState.cache);
    }
    return An(t, e, l);
  }
  function Pd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Oe = !0;
      else {
        if (!kf(t, l) && (e.flags & 128) === 0)
          return Oe = !1, by(
            t,
            e,
            l
          );
        Oe = (t.flags & 131072) !== 0;
      }
    else
      Oe = !1, Mt && (e.flags & 1048576) !== 0 && M0(e, Ku, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = Ca(e.elementType), e.type = t, typeof t == "function")
            Pr(t) ? (n = Na(t, n), e.tag = 1, e = kd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Yf(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === J) {
                e.tag = 11, e = Yd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === Tt) {
                e.tag = 14, e = Qd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === Yt) {
                e.tag = 10, e.type = t, e = Id(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = mt(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Yf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, a = Na(
          n,
          e.pendingProps
        ), kd(
          t,
          e,
          n,
          a,
          l
        );
      case 3:
        t: {
          if (zl(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var u = e.memoizedState;
          a = u.element, hf(t, e), Wu(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, Yn(e, Ce, n), n !== u.cache && cf(
            e,
            [Ce],
            l,
            !0
          ), Fu(), n = o.element, u.isDehydrated)
            if (u = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Jd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== a) {
              a = jl(
                Error(f(424)),
                e
              ), Xu(a), e = Jd(
                t,
                e,
                n,
                l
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
              for (ae = Ql(t.firstChild), je = e, Mt = !0, Hn = null, Bl = !0, l = K0(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ba(), n === a) {
              e = An(
                t,
                e,
                l
              );
              break t;
            }
            Me(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return nu(t, e), t === null ? (l = C1(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : Mt || (e.stateNode = n1(
          e.type,
          e.pendingProps,
          be.current,
          e
        )) : e.memoizedState = C1(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ml(e), t === null && Mt && (n = e.stateNode = p1(
          e.type,
          e.pendingProps,
          be.current
        ), je = e, Bl = !0, a = ae, ea(e.type) ? (Xo = a, ae = Ql(n.firstChild)) : ae = a), Me(
          t,
          e,
          e.pendingProps.children,
          l
        ), nu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Mt && ((a = n = ae) && (n = dm(
          n,
          e.type,
          e.pendingProps,
          Bl
        ), n !== null ? (e.stateNode = n, je = e, ae = Ql(n.firstChild), Bl = !1, a = !0) : a = !1), a || Bn(e)), ml(e), a = e.type, u = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = u.children, Uo(a, u) ? n = null : o !== null && Uo(a, o) && (e.flags |= 32), e.memoizedState !== null && (a = _f(
          t,
          e,
          cy,
          null,
          null,
          l
        ), _u._currentValue = a), nu(t, e), Me(t, e, n, l), e.child;
      case 6:
        return t === null && Mt && ((t = l = ae) && (l = hm(
          l,
          e.pendingProps,
          Bl
        ), l !== null ? (e.stateNode = l, je = e, ae = null, t = !0) : t = !1), t || Bn(e)), null;
      case 13:
        return $d(t, e, l);
      case 4:
        return zl(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = Oa(
          e,
          null,
          n,
          l
        ) : Me(t, e, n, l), e.child;
      case 11:
        return Yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, nu(t, e), Me(t, e, n, l), e.child;
      case 8:
        return Me(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Me(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Id(t, e, l);
      case 9:
        return a = e.type._context, n = e.pendingProps.children, _a(e), a = Ve(a), n = n(a), e.flags |= 1, Me(t, e, n, l), e.child;
      case 14:
        return Qd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Gd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Zf(t, e, l);
      case 31:
        return yy(t, e, l);
      case 22:
        return Kd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return _a(e), n = Ve(Ce), t === null ? (a = of(), a === null && (a = ee, u = rf(), a.pooledCache = u, u.refCount++, u !== null && (a.pooledCacheLanes |= l), a = u), e.memoizedState = { parent: n, cache: a }, df(e), Yn(e, Ce, a)) : ((t.lanes & l) !== 0 && (hf(t, e), Wu(e, null, null, l), Fu()), a = t.memoizedState, u = e.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), Yn(e, Ce, n)) : (n = u.cache, Yn(e, Ce, n), n !== a.cache && cf(
          e,
          [Ce],
          l,
          !0
        ))), Me(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Mt && ac(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : nu(t, e), Me(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function On(t) {
    t.flags |= 4;
  }
  function Jf(t, e, l, n, a) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? N1(e, n) : N1(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Lh()) t.flags |= 8192;
        else
          throw Aa = sc, sf;
    } else t.flags &= -16777217;
  }
  function th(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !x1(e))
      if (Lh()) t.flags |= 8192;
      else
        throw Aa = sc, sf;
  }
  function Mc(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? xu() : 536870912, t.lanes |= e, ru |= e);
  }
  function ni(t, e) {
    if (!Mt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function ue(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function Sy(t, e, l) {
    var n = e.pendingProps;
    switch (lf(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ue(e), null;
      case 1:
        return ue(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), En(Ce), Qe(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Fa(e) ? On(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, af())), ue(e), null;
      case 26:
        var a = e.type, u = e.memoizedState;
        return t === null ? (On(e), u !== null ? (ue(e), th(e, u)) : (ue(e), Jf(
          e,
          a,
          null,
          n,
          l
        ))) : u ? u !== t.memoizedState ? (On(e), ue(e), th(e, u)) : (ue(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && On(e), ue(e), Jf(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (Pl(e), l = be.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && On(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return ue(e), e.subtreeFlags &= -33554433, null;
          }
          t = xe.current, Fa(e) ? R0(e) : (t = p1(a, n, l), e.stateNode = t, On(e));
        }
        return ue(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Pl(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && On(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return ue(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = xe.current, Fa(e))
            R0(e);
          else {
            var o = vi(
              be.current
            );
            switch (u) {
              case 1:
                u = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                u = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    u = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    u = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    u = o.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof n.is == "string" ? o.createElement("select", {
                      is: n.is
                    }) : o.createElement("select"), n.multiple ? u.multiple = !0 : n.size && (u.size = n.size);
                    break;
                  default:
                    u = typeof n.is == "string" ? o.createElement(a, { is: n.is }) : o.createElement(a);
                }
            }
            u[pe] = e, u[el] = n;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                u.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === e)
                  break t;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            e.stateNode = u;
            t: switch ($e(u, a, n), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && On(e);
          }
        }
        return ue(e), e.subtreeFlags &= -33554433, Jf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && On(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = be.current, Fa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, a = je, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[pe] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || Ph(t.nodeValue, l)), t || Bn(e, !0);
          } else
            t = vi(t).createTextNode(
              n
            ), t[pe] = e, e.stateNode = t;
        }
        return ue(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Fa(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[pe] = e;
            } else
              ba(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ue(e), t = !1;
          } else
            l = af(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Cl(e), e) : (Cl(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return ue(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = Fa(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(f(317));
              a[pe] = e;
            } else
              ba(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ue(e), a = !1;
          } else
            a = af(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Cl(e), e) : (Cl(e), null);
        }
        return Cl(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Mc(e, e.updateQueue), ue(e), null);
      case 4:
        return Qe(), t === null && Mo(e.stateNode.containerInfo), e.flags |= 67108864, ue(e), null;
      case 10:
        return En(e.type), ue(e), null;
      case 19:
        if (Sf(e), n = e.memoizedState, n === null) return ue(e), null;
        if (a = (e.flags & 128) !== 0, u = n.rendering, u === null)
          if (a) ni(n, !1);
          else {
            if (ye !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = gc(t), u !== null) {
                  for (e.flags |= 128, ni(n, !1), t = u.updateQueue, e.updateQueue = t, Mc(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    D0(l, t), l = l.sibling;
                  return Iu(
                    e,
                    ke.current & 1 | 2
                  ), Mt && pn(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ct() > Gc && (e.flags |= 128, a = !0, ni(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = gc(u), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Mc(e, t), ni(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !u.alternate && !Mt)
                return ue(e), null;
            } else
              2 * Ct() - n.renderingStartTime > Gc && l !== 536870912 && (e.flags |= 128, a = !0, ni(n, !1), e.lanes = 4194304);
          n.isBackwards ? (u.sibling = e.child, e.child = u) : (t = n.last, t !== null ? t.sibling = u : e.child = u, n.last = u);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ct(), t.sibling = null, u = ke.current, u = a ? u & 1 | 2 : u & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || Mt ? Iu(e, u) : (l = u, zt(Ze, e), zt(ke, l), ll === null && (ll = e)), Mt && pn(e, n.treeForkCount), t;
        }
        return ue(e), null;
      case 22:
      case 23:
        return Cl(e), mf(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (ue(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ue(e), l = e.updateQueue, l !== null && Mc(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Vt(Ta), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), En(Ce), ue(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, ue(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function py(t, e) {
    switch (lf(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return En(Ce), Qe(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Pl(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Cl(e), e.alternate === null)
            throw Error(f(340));
          ba();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Cl(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          ba();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Sf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Qe(), null;
      case 10:
        return En(e.type), null;
      case 22:
      case 23:
        return Cl(e), mf(), t !== null && Vt(Ta), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return En(Ce), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function eh(t, e) {
    switch (lf(e), e.tag) {
      case 3:
        En(Ce), Qe();
        break;
      case 26:
      case 27:
      case 5:
        Pl(e);
        break;
      case 4:
        Qe();
        break;
      case 31:
        e.memoizedState !== null && Cl(e);
        break;
      case 13:
        Cl(e);
        break;
      case 19:
        Sf(e);
        break;
      case 10:
        En(e.type);
        break;
      case 22:
      case 23:
        Cl(e), mf(), t !== null && Vt(Ta);
        break;
      case 24:
        En(Ce);
    }
  }
  function ai(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var u = l.create, o = l.inst;
            n = u(), o.destroy = n;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (h) {
      Wt(e, e.return, h);
    }
  }
  function Jn(t, e, l) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, h = o.destroy;
            if (h !== void 0) {
              o.destroy = void 0, a = e;
              var b = l, O = h;
              try {
                O();
              } catch (z) {
                Wt(
                  a,
                  b,
                  z
                );
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (z) {
      Wt(e, e.return, z);
    }
  }
  function lh(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        V0(e, l);
      } catch (n) {
        Wt(t, t.return, n);
      }
    }
  }
  function nh(t, e, l) {
    l.props = Na(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Wt(t, e, n);
    }
  }
  function cn(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, u = mn(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== u) && (a.ref = o1(u)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new xl(t);
              m(
                t.child,
                !1,
                om,
                o,
                void 0,
                void 0
              ), t.stateNode = o;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (h) {
      Wt(t, e, h);
    }
  }
  function Je(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Wt(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Wt(t, e, a);
        }
      else l.current = null;
  }
  function zc(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        y1(
          t.stateNode,
          e[l]
        );
  }
  function ah(t) {
    for (var e = t.return; e !== null && (Ff(e) && y1(t.stateNode, e.stateNode), !$f(e)); )
      e = e.return;
  }
  function ui(t) {
    for (var e = t.return; e !== null && (Ff(e) && sm(t.stateNode, e.stateNode), !$f(e)); )
      e = e.return;
  }
  function $f(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ff(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Wf(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Wt(t, t.return, a);
    }
  }
  function If(t, e, l) {
    try {
      var n = t.stateNode;
      Zy(n, t.type, l, e), n[el] = e;
    } catch (a) {
      Wt(t, t.return, a);
    }
  }
  function uh(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ea(t.type) || t.tag === 4;
  }
  function Pf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || uh(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ea(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function to(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = nn)), zc(t, n), Gt = !0;
    else if (a !== 4 && (a === 27 && (zc(t, n), n = null, ea(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (to(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        to(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Rc(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), zc(t, n), Gt = !0;
    else if (a !== 4 && (a === 27 && (zc(t, n), n = null, ea(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Rc(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Rc(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function ih(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      $e(e, n, l), e[pe] = t, e[el] = l;
    } catch (u) {
      Wt(t, t.return, u);
    }
  }
  var wc = !1, Al = null;
  function ch(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (wc = !0);
  }
  var rn = null;
  function rh() {
    var t = rn;
    return rn = null, t;
  }
  var hl = 0;
  function au(t, e, l, n, a) {
    return hl = 0, fh(
      t.child,
      e,
      l,
      n,
      a
    );
  }
  function fh(t, e, l, n, a) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var h = Ho(o);
          n.push(h), h.view && (u = !0);
        } else
          u || Ho(o).view && (u = !0);
        wc = !0, r1(
          o,
          hl === 0 ? e : e + "_" + hl,
          l
        ), hl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || fh(
        t.child,
        e,
        l,
        n,
        a
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function fn(t, e) {
    for (; t !== null; )
      t.tag === 5 ? f1(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || fn(
        t.child,
        e
      )), t = t.sibling;
  }
  function Lc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Lc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = bn(e.default, e.share), e !== "none" && (au(
            t,
            l,
            e,
            null,
            !1
          ) || fn(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function eo(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, a = mn(n, l), u = bn(
        n.default,
        l.paired ? n.share : n.enter
      );
      u !== "none" ? au(t, a, u, null, !1) ? (Lc(t), l.paired || e || du(t, n.onEnter)) : fn(t.child, !1) : Lc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        eo(t, e), t = t.sibling;
    else Lc(t);
  }
  function lo(t) {
    if (Al !== null && Al.size !== 0) {
      var e = Al;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var u = bn(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (au(
                    t,
                    n,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, a.paired = u, u.paired = a, du(t, l.onShare)) : fn(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            lo(t);
          }
          t = t.sibling;
        }
    }
  }
  function no(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = mn(e, t.stateNode), n = Al !== null ? Al.get(l) : void 0, a = bn(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      a !== "none" && (au(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Al.delete(l), du(t, e.onShare)) : du(t, e.onExit) : fn(t.child, !1)), Al !== null && lo(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        no(t), t = t.sibling;
    else
      Al !== null && lo(t);
  }
  function oh(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = mn(e, t.stateNode);
        e = bn(e.default, e.update), t.flags &= -5, e !== "none" && au(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && oh(t);
      t = t.sibling;
    }
  }
  function ao(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, fn(t.child, !1));
          }
          ao(t);
        }
        t = t.sibling;
      }
  }
  function Uc(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, fn(t.child, !1), ao(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Uc(t), t = t.sibling;
    else ao(t);
  }
  function sh(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? fn(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && sh(t), t = t.sibling;
  }
  function uo(t, e, l, n, a, u, o) {
    for (var h = !1; e !== null; ) {
      if (e.tag === 5) {
        var b = e.stateNode;
        if (u !== null && hl < u.length) {
          var O = u[hl], z = Ho(b);
          (O.view || z.view) && (h = !0);
          var H;
          if (H = (t.flags & 4) === 0)
            if (z.clip) H = !0;
            else {
              H = O.rect;
              var C = z.rect;
              H = H.y !== C.y || H.x !== C.x || H.height !== C.height || H.width !== C.width;
            }
          H && (t.flags |= 4), z.abs ? z = !O.abs : (O = O.rect, z = z.rect, z = O.height !== z.height || O.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && r1(
          b,
          hl === 0 ? l : l + "_" + hl,
          a
        ), h && (t.flags & 4) !== 0 || (rn === null && (rn = []), rn.push(
          b,
          hl === 0 ? n : n + "_" + hl,
          e.memoizedProps
        )), hl++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : uo(
        t,
        e.child,
        l,
        n,
        a,
        u,
        o
      ) && (h = !0));
      e = e.sibling;
    }
    return h;
  }
  function dh(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, a = mn(l, n), u = bn(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var h = t.child;
        hl = 0, a = uo(
          n,
          h,
          a,
          a,
          u,
          o,
          !1
        ), (t.flags & 4) !== 0 && a && du(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && dh(t);
      t = t.sibling;
    }
  }
  var qe = !1, kt = !1, on = !1, io = !1, hh = typeof WeakSet == "function" ? WeakSet : Set, He = null, sn = !1, ii = !1, jc = !1, co = !1;
  function _y(t, e, l) {
    if (t = t.containerInfo, wo = Eu, t = m0(t), Zr(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset, o = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break t;
            }
            var h = 0, b = -1, O = -1, z = 0, H = 0, C = t, x = null;
            e: for (; ; ) {
              for (var F; C !== n || u !== 0 && C.nodeType !== 3 || (b = h + u), C !== o || a !== 0 && C.nodeType !== 3 || (O = h + a), C.nodeType === 3 && (h += C.nodeValue.length), (F = C.firstChild) !== null; )
                x = C, C = F;
              for (; ; ) {
                if (C === t) break e;
                if (x === n && ++z === u && (b = h), x === o && ++H === a && (O = h), (F = C.nextSibling) !== null) break;
                C = x, x = C.parentNode;
              }
              C = F;
            }
            n = b === -1 || O === -1 ? null : { start: b, end: O };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Lo = { focusedElem: t, selectionRange: n }, Eu = !1, l = (l & 335544064) === l, He = e, e = l ? 9270 : 1024; He !== null; ) {
      if (t = He, l && (n = t.deletions, n !== null))
        for (u = 0; u < n.length; u++)
          l && no(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && ch(t), qc(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && no(n), qc(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && ch(t), qc(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, He = n) : (l && oh(t), qc(l));
      }
    }
    Al = null;
  }
  function qc(t) {
    for (; He !== null; ) {
      var e = He, l = t, n = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            l = void 0, a = n.memoizedProps, n = n.memoizedState;
            var u = e.stateNode;
            try {
              var o = Na(
                e.type,
                a
              );
              l = u.getSnapshotBeforeUpdate(
                o,
                n
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (h) {
              Wt(e, e.return, h);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Qo(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Qo(n);
                  break;
                default:
                  n.textContent = "";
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
          l && n !== null && (l = mn(
            n.memoizedProps,
            n.stateNode
          ), a = e.memoizedProps, a = bn(a.default, a.update), a !== "none" && au(
            n,
            l,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(f(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, He = n;
        break;
      }
      He = e.return;
    }
  }
  function vh(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        dn(t, l), n & 4 && ai(5, l);
        break;
      case 1:
        if (dn(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Wt(l, l.return, o);
            }
          else {
            var a = Na(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Wt(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && lh(l), n & 512 && cn(l, l.return);
        break;
      case 3:
        if (dn(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            V0(t, e);
          } catch (o) {
            Wt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && ih(l);
      case 26:
      case 5:
        dn(t, l), e === null && n & 4 && Wf(l), n & 512 && cn(l, l.return);
        break;
      case 12:
        dn(t, l);
        break;
      case 31:
        dn(t, l), n & 4 && bh(t, l);
        break;
      case 13:
        dn(t, l), n & 4 && Sh(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = wy.bind(
          null,
          l
        ), vm(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || qe, !n) {
          var u = e !== null && e.memoizedState !== null || kt;
          e = qe, a = kt, qe = n, (kt = u) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), $l(
            t,
            l,
            n
          )) : dn(t, l), qe = e, kt = a;
        }
        break;
      case 30:
        dn(t, l), n & 512 && cn(l, l.return);
        break;
      case 7:
        n & 512 && cn(l, l.return);
      default:
        dn(t, l);
    }
  }
  function ro(t, e) {
    for (t = t.child; t !== null; )
      gh(t, e), t = t.sibling;
  }
  function gh(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, u = t.memoizedProps.style, o = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (b) {
          Wt(t, t.return, b);
        }
        fo(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Gt = !0;
        } catch (b) {
          Wt(t, t.return, b);
        }
        break;
      case 18:
        try {
          var h = t.stateNode;
          e ? c1(h, !0) : c1(t.stateNode, !1);
        } catch (b) {
          Wt(t, t.return, b);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ro(t, e);
        break;
      default:
        ro(t, e);
    }
  }
  function fo(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              gh(l, n);
              break t;
            case 22:
              l.memoizedState === null && fo(l, n);
              break t;
            default:
              fo(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function yh(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, yh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ft(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var se = null, vl = !1;
  function kl(t, e, l) {
    for (l = l.child; l !== null; )
      mh(t, e, l), l = l.sibling;
  }
  function mh(t, e, l) {
    if (M && typeof M.onCommitFiberUnmount == "function")
      try {
        M.onCommitFiberUnmount(Le, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        kt || Je(l, e), kl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !kt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        kt || Je(l, e), ui(l);
        var n = se, a = vl;
        ea(l.type) && (se = l.stateNode, vl = !1), kl(
          t,
          e,
          l
        ), _1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), se = n, vl = a;
        break;
      case 5:
        kt || Je(l, e), ui(l);
      case 6:
        if (l.tag === 6 && ui(l), n = se, a = vl, se = null, kl(
          t,
          e,
          l
        ), se = n, vl = a, se !== null)
          if (vl)
            try {
              (se.nodeType === 9 ? se.body : se.nodeName === "HTML" ? se.ownerDocument.body : se).removeChild(l.stateNode), Gt = !0;
            } catch (u) {
              Wt(
                l,
                e,
                u
              );
            }
          else
            try {
              se.removeChild(l.stateNode), Gt = !0;
            } catch (u) {
              Wt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        se !== null && (vl ? (t = se, i1(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Tu(t)) : i1(se, l.stateNode));
        break;
      case 4:
        n = se, a = vl, se = l.stateNode.containerInfo, vl = !0, kl(
          t,
          e,
          l
        ), se = n, vl = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Jn(2, l, e), kt || Jn(4, l, e), kl(
          t,
          e,
          l
        );
        break;
      case 1:
        kt || (Je(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && nh(
          l,
          e,
          n
        )), kl(
          t,
          e,
          l
        );
        break;
      case 21:
        kl(
          t,
          e,
          l
        );
        break;
      case 22:
        kt = (n = kt) || l.memoizedState !== null, kl(
          t,
          e,
          l
        ), kt = n;
        break;
      case 30:
        Je(l, e), kl(
          t,
          e,
          l
        );
        break;
      case 7:
        kt || Je(l, e), kl(
          t,
          e,
          l
        );
        break;
      default:
        kl(
          t,
          e,
          l
        );
    }
  }
  function bh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Tu(t);
      } catch (l) {
        Wt(e, e.return, l);
      }
    }
  }
  function Sh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Tu(t);
      } catch (l) {
        Wt(e, e.return, l);
      }
  }
  function Ey(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new hh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new hh()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Hc(t, e) {
    var l = Ey(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var a = Ly.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function rl(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a], o = t, h = e, b = h;
        t: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (ea(b.type)) {
                se = b.stateNode, vl = !1;
                break t;
              }
              break;
            case 5:
              se = b.stateNode, vl = !1;
              break t;
            case 3:
            case 4:
              se = b.stateNode.containerInfo, vl = !0;
              break t;
          }
          b = b.return;
        }
        if (se === null) throw Error(f(160));
        mh(o, h, u), se = null, vl = !1, o = u.alternate, o !== null && (o.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        ph(e, t, l), e = e.sibling;
  }
  var Jl = null;
  function ph(t, e, l) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var u = 0; u < n.length; u++) {
            var o = n[u];
            o.ref.impl = o.nextImpl;
          }
        rl(e, t, l), fl(t), a & 4 && (Jn(3, t, t.return), ai(3, t), Jn(5, t, t.return));
        break;
      case 1:
        rl(e, t, l), fl(t), a & 512 && (kt || n === null || Je(n, n.return)), a & 64 && qe && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Jl, rl(e, t, l), fl(t), a & 512 && (kt || n === null || Je(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (qe)
                  t.stateNode = n1(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, a = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[w] || n[pe] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), $e(n, e, l), n[pe] = t, Ue(n), e = n;
                        break t;
                      case "link":
                        if (u = D1(
                          "link",
                          "href",
                          a
                        ).get(e + (l.href || ""))) {
                          for (o = 0; o < u.length; o++)
                            if (n = u[o], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), $e(n, e, l), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (u = D1(
                          "meta",
                          "content",
                          a
                        ).get(e + (l.content || ""))) {
                          for (o = 0; o < u.length; o++)
                            if (n = u[o], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), $e(n, e, l), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[pe] = t, Ue(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                qe || Jo(u, t.type, t.stateNode);
            else
              t.stateNode = O1(
                u,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || kt || e.parentNode.removeChild(e)) : a.count--, l === null ? qe || Jo(u, t.type, t.stateNode) : O1(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && If(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        rl(e, t, l), fl(t), a & 512 && (kt || n === null || Je(n, n.return)), n !== null && a & 4 && If(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (u = on, on = !1, rl(e, t, l), on = u, fl(t), a & 512 && (kt || n === null || Je(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ya(e, ""), Gt = !0;
          } catch (z) {
            Wt(t, t.return, z);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, If(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), a & 1024 && (io = !0);
        break;
      case 6:
        if (rl(e, t, l), fl(t), a & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Gt = !0;
          } catch (z) {
            Wt(t, t.return, z);
          }
        }
        break;
      case 3:
        if (Gt = !1, Pc = null, u = Jl, Jl = gi(e.containerInfo), rl(e, t, l), Jl = u, fl(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Tu(e.containerInfo);
          } catch (z) {
            Wt(t, t.return, z);
          }
        io && (io = !1, _h(t)), Gt = !1;
        break;
      case 4:
        a = on, on = qe, n = Qs(), u = Jl, Jl = gi(
          t.stateNode.containerInfo
        ), rl(e, t, l), fl(t), Jl = u, Gt && ii && (jc = !0), Gt = n, on = a;
        break;
      case 12:
        rl(e, t, l), fl(t);
        break;
      case 31:
        rl(e, t, l), fl(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Hc(t, e)));
        break;
      case 13:
        rl(e, t, l), fl(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Qc = Ct()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Hc(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var h = qe, b = kt, O = on;
        qe = h || u, on = O || u, kt = b || o, rl(e, t, l), kt = b, on = O, qe = h, fl(t), a & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || n === null || o || qe || kt || (e = o || kt, l = qe, n = kt, qe = u || qe, kt = e, $n(t, 2), qe = l, kt = n), !u && on || ro(t, u)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Hc(t, l))));
        break;
      case 19:
        rl(e, t, l), fl(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Hc(t, e)));
        break;
      case 30:
        a & 512 && (kt || n === null || Je(n, n.return)), a = Qs(), u = ii, o = (l & 335544064) === l, h = t.memoizedProps, ii = o && bn(
          h.default,
          h.update
        ) !== "none", rl(e, t, l), fl(t), o && n !== null && Gt && (t.flags |= 4), ii = u, Gt = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (kt || n === null || Je(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        rl(e, t, l), fl(t);
    }
  }
  function fl(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (uh(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null; ) {
          if (Ff(a)) {
            var u = a.stateNode;
            n === null ? n = [u] : n.push(u);
          }
          if ($f(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var h = l.stateNode, b = Pf(t);
            Rc(
              t,
              b,
              h,
              o
            );
            break;
          case 5:
            var O = l.stateNode;
            l.flags & 32 && (Ya(O, ""), l.flags &= -33);
            var z = Pf(t);
            Rc(
              t,
              z,
              O,
              o
            );
            break;
          case 3:
          case 4:
            var H = l.stateNode.containerInfo, C = Pf(t);
            to(
              t,
              C,
              H,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (x) {
        Wt(t, t.return, x);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function _h(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        _h(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Eu = !0, e.reset(), Eu = !1), t = t.sibling;
      }
  }
  function uu(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Eh(e, t), e = e.sibling;
    else dh(e);
  }
  function Eh(t, e) {
    var l = t.alternate;
    if (l === null) eo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (co = sn = !1, rh(), uu(e, t), !sn && !jc) {
            if (t = rn, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                f1(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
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
            )), co = !0;
          }
          rn = null;
          break;
        case 5:
          uu(e, t);
          break;
        case 4:
          n = sn, sn = !1, uu(e, t), sn && (jc = !0), sn = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? eo(t, !1) : uu(e, t));
          break;
        case 30:
          n = sn, a = rh(), sn = !1, uu(e, t), sn && (t.flags |= 4);
          var u = t.memoizedProps, o = t.stateNode;
          e = mn(u, o), o = mn(l.memoizedProps, o);
          var h = bn(u.default, u.update);
          h === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, hl = 0, e = uo(
            t,
            l,
            e,
            o,
            h,
            u,
            !0
          ), hl !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (du(
            t,
            t.memoizedProps.onUpdate
          ), rn = a) : a !== null && (a.push.apply(a, rn), rn = a), sn = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          uu(e, t);
      }
  }
  function dn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        vh(t, e.alternate, e), e = e.sibling;
  }
  function $n(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Jn(4, l, l.return), $n(
            l,
            n
          );
          break;
        case 1:
          Je(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && nh(
            l,
            l.return,
            a
          ), $n(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && _1(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Je(l, l.return), l.tag !== 5 && l.tag !== 27 || ui(l), $n(
            l,
            n
          );
          break;
        case 6:
          ui(l);
          break;
        case 26:
          Je(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || kt || a.parentNode.removeChild(a), $n(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && $n(
            l,
            n
          );
          break;
        case 30:
          Je(l, l.return), $n(
            l,
            n
          );
          break;
        case 7:
          Je(l, l.return);
        default:
          $n(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function $l(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, a = t, u = e, o = u.flags, h = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          $l(
            a,
            u,
            l
          ), ai(4, u);
          break;
        case 1:
          if ($l(
            a,
            u,
            l
          ), n = u, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (z) {
              Wt(n, n.return, z);
            }
          if (n = u, a = n.updateQueue, a !== null) {
            var b = n.stateNode;
            try {
              var O = a.shared.hiddenCallbacks;
              if (O !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < O.length; a++)
                  X0(O[a], b);
            } catch (z) {
              Wt(n, n.return, z);
            }
          }
          h && o & 64 && lh(u), cn(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && ih(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || ah(u), $l(
            a,
            u,
            l
          ), h && n === null && o & 4 && Wf(u), cn(u, u.return);
          break;
        case 6:
          ah(u);
          break;
        case 26:
          b = u.stateNode, u.memoizedState !== null || b === null || qe || Jo(
            gi(b.ownerDocument),
            u.type,
            b
          ), $l(
            a,
            u,
            l
          ), h && n === null && o & 4 && Wf(u), cn(u, u.return);
          break;
        case 12:
          $l(
            a,
            u,
            l
          );
          break;
        case 31:
          $l(
            a,
            u,
            l
          ), h && o & 4 && bh(a, u);
          break;
        case 13:
          $l(
            a,
            u,
            l
          ), h && o & 4 && Sh(a, u);
          break;
        case 22:
          u.memoizedState === null && $l(
            a,
            u,
            l
          ), cn(u, u.return);
          break;
        case 30:
          $l(
            a,
            u,
            l
          ), cn(u, u.return);
          break;
        case 7:
          cn(u, u.return);
        default:
          $l(
            a,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function oo(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Vu(l));
  }
  function so(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Vu(t));
  }
  function Yl(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Th(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else a && sh(e);
  }
  function Th(t, e, l, n) {
    var a = (l & 335544064) === l;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Uc(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Yl(
          t,
          e,
          l,
          n
        ), u & 2048 && ai(9, e);
        break;
      case 1:
        Yl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        Yl(
          t,
          e,
          l,
          n
        ), a && co && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Vu(u)));
        break;
      case 12:
        if (u & 2048) {
          Yl(
            t,
            e,
            l,
            n
          ), u = e.stateNode;
          try {
            var o = e.memoizedProps, h = o.id, b = o.onPostCommit;
            typeof b == "function" && b(
              h,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Wt(e, e.return, O);
          }
        } else
          Yl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        Yl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        Yl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, h = e.alternate, e.memoizedState !== null ? (a && h !== null && h.memoizedState === null && Uc(h), o._visibility & 2 ? Yl(
          t,
          e,
          l,
          n
        ) : ci(
          t,
          e
        )) : (a && h !== null && h.memoizedState !== null && Uc(e), o._visibility & 2 ? Yl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, iu(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && oo(h, e);
        break;
      case 24:
        Yl(
          t,
          e,
          l,
          n
        ), u & 2048 && so(e.alternate, e);
        break;
      case 30:
        a && (u = e.alternate, u !== null && (fn(u.child, !0), fn(e.child, !0))), Yl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        Yl(
          t,
          e,
          l,
          n
        );
    }
  }
  function iu(t, e, l, n, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, o = e, h = l, b = n, O = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          iu(
            u,
            o,
            h,
            b,
            a
          ), ai(8, o);
          break;
        case 23:
          break;
        case 22:
          var z = o.stateNode;
          o.memoizedState !== null ? z._visibility & 2 ? iu(
            u,
            o,
            h,
            b,
            a
          ) : ci(
            u,
            o
          ) : (z._visibility |= 2, iu(
            u,
            o,
            h,
            b,
            a
          )), a && O & 2048 && oo(
            o.alternate,
            o
          );
          break;
        case 24:
          iu(
            u,
            o,
            h,
            b,
            a
          ), a && O & 2048 && so(o.alternate, o);
          break;
        default:
          iu(
            u,
            o,
            h,
            b,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ci(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, a = n.flags;
        switch (n.tag) {
          case 22:
            ci(l, n), a & 2048 && oo(
              n.alternate,
              n
            );
            break;
          case 24:
            ci(l, n), a & 2048 && so(n.alternate, n);
            break;
          default:
            ci(l, n);
        }
        e = e.sibling;
      }
  }
  var xa = 8192;
  function Ma(t, e, l) {
    if (t.subtreeFlags & xa)
      for (t = t.child; t !== null; )
        Ch(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Ch(t, e, l) {
    switch (t.tag) {
      case 26:
        Ma(
          t,
          e,
          l
        ), t.flags & xa && (t.memoizedState !== null ? Nm(
          l,
          Jl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && z1(l, t)));
        break;
      case 5:
        Ma(
          t,
          e,
          l
        ), t.flags & xa && (t = t.stateNode, (e & 335544128) === e && z1(l, t));
        break;
      case 3:
      case 4:
        var n = Jl;
        Jl = gi(t.stateNode.containerInfo), Ma(
          t,
          e,
          l
        ), Jl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = xa, xa = 16777216, Ma(
          t,
          e,
          l
        ), xa = n) : Ma(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & xa) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Al === null && (Al = /* @__PURE__ */ new Map()), Al.set(n, a);
        }
        Ma(
          t,
          e,
          l
        );
        break;
      default:
        Ma(
          t,
          e,
          l
        );
    }
  }
  function Ah(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ri(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          He = n, Dh(
            n,
            t
          );
        }
      Ah(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Oh(t), t = t.sibling;
  }
  function Oh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ri(t), t.flags & 2048 && Jn(9, t, t.return);
        break;
      case 3:
        ri(t);
        break;
      case 12:
        ri(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Bc(t)) : ri(t);
        break;
      default:
        ri(t);
    }
  }
  function Bc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          He = n, Dh(
            n,
            t
          );
        }
      Ah(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Jn(8, e, e.return), Bc(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Bc(e));
          break;
        default:
          Bc(e);
      }
      t = t.sibling;
    }
  }
  function Dh(t, e) {
    for (; He !== null; ) {
      var l = He;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Jn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Vu(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, He = n;
      else
        t: for (l = t; He !== null; ) {
          n = He;
          var a = n.sibling, u = n.return;
          if (yh(n), n === l) {
            He = null;
            break t;
          }
          if (a !== null) {
            a.return = u, He = a;
            break t;
          }
          He = u;
        }
    }
  }
  var Ty = {
    getCacheForType: function(t) {
      var e = Ve(Ce), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Ve(Ce).controller.signal;
    }
  }, Cy = typeof WeakMap == "function" ? WeakMap : Map, Xt = 0, ee = null, Rt = null, Ut = 0, Ft = 0, Ol = null, Fn = !1, cu = !1, ho = !1, Dn = 0, ye = 0, Wn = 0, za = 0, Yc = 0, Dl = 0, ru = 0, fi = null, gl = null, vo = !1, Qc = 0, Nh = 0, Gc = 1 / 0, Kc = null, In = null, he = 0, Fl = null, Ra = null, hn = 0, go = 0, yo = null, xh = null, fu = null, ou = null, su = null, oi = 0, Xc = null;
  function Nl() {
    return (Xt & 2) !== 0 && Ut !== 0 ? Ut & -Ut : P.T !== null ? Oo() : Qi();
  }
  function Mh() {
    if (Dl === 0)
      if ((Ut & 536870912) === 0 || Mt) {
        var t = fe;
        fe <<= 1, (fe & 3932160) === 0 && (fe = 262144), Dl = t;
      } else Dl = 536870912;
    return t = Ze.current, t !== null && (t.flags |= 32), Dl;
  }
  function du(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = o1(
        mn(t.memoizedProps, l)
      )), ou === null && (ou = []), ou.push(e.bind(null, n));
    }
  }
  function yl(t, e, l) {
    (t === ee && (Ft === 2 || Ft === 9) || t.cancelPendingCommit !== null) && (hu(t, 0), Pn(
      t,
      Ut,
      Dl,
      !1
    )), wn(t, l), ((Xt & 2) === 0 || t !== ee) && (t === ee && ((Xt & 2) === 0 && (za |= l), ye === 4 && Pn(
      t,
      Ut,
      Dl,
      !1
    )), vn(t));
  }
  function zh(t, e, l) {
    if ((Xt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Rn(t, e), a = n ? Dy(t, e) : bo(t, e, !0), u = n;
    do {
      if (a === 0) {
        cu && !n && Pn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Ay(l)) {
          a = bo(t, e, !1), u = !1;
          continue;
        }
        if (a === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var h = t;
              a = fi;
              var b = h.current.memoizedState.isDehydrated;
              if (b && (hu(h, o).flags |= 256), o = bo(
                h,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (ho && !b) {
                  h.errorRecoveryDisabledLanes |= u, za |= u, a = 4;
                  break t;
                }
                u = gl, gl = a, u !== null && (gl === null ? gl = u : gl.push.apply(
                  gl,
                  u
                ));
              }
              a = o;
            }
            if (u = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          hu(t, 0), Pn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, u = a, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Pn(
                n,
                e,
                Dl,
                !Fn
              );
              break t;
            case 2:
              gl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (a = Qc + 300 - Ct(), 10 < a)) {
            if (Pn(
              n,
              e,
              Dl,
              !Fn
            ), da(n, 0, !0) !== 0) break t;
            hn = e, n.timeoutHandle = qo(
              Rh.bind(
                null,
                n,
                l,
                gl,
                Kc,
                vo,
                e,
                Dl,
                za,
                ru,
                Fn,
                u,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          Rh(
            n,
            l,
            gl,
            Kc,
            vo,
            e,
            Dl,
            za,
            ru,
            Fn,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    vn(t);
  }
  function Rh(t, e, l, n, a, u, o, h, b, O, z, H, C, x) {
    t.timeoutHandle = -1;
    var F = e.subtreeFlags, ut = (u & 335544064) === u;
    if (H = null, (ut || F & 8192 || (F & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: nn
    }, Al = null, Ch(
      e,
      u,
      H
    ), ut && (F = H, ut = t.containerInfo, ut = (ut.nodeType === 9 ? ut : ut.ownerDocument).__reactViewTransition, ut != null && (F.count++, F.waitingForViewTransition = !0, F = bi.bind(F), ut.finished.then(F, F))), F = (u & 62914560) === u ? Qc - Ct() : (u & 4194048) === u ? Nh - Ct() : 0, F = xm(
      H,
      F
    ), F !== null)) {
      hn = u, t.cancelPendingCommit = F(
        Yh.bind(
          null,
          t,
          e,
          u,
          l,
          n,
          a,
          o,
          h,
          b,
          O,
          z,
          H,
          null,
          C,
          x
        )
      ), Pn(t, u, o, !O);
      return;
    }
    Yh(
      t,
      e,
      u,
      l,
      n,
      a,
      o,
      h,
      b,
      O,
      z,
      H
    );
  }
  function Ay(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], u = a.getSnapshot;
          a = a.value;
          try {
            if (!Tl(u(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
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
  function Pn(t, e, l, n) {
    e = vt(t, e), e &= ~Yc, e &= ~za, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var u = 31 - Ht(a), o = 1 << u;
      n[u] = -1, a &= ~o;
    }
    l !== 0 && Bi(t, l, e);
  }
  function Vc() {
    return (Xt & 6) === 0 ? (si(0), !1) : !0;
  }
  function mo() {
    if (Rt !== null) {
      if (Ft === 0)
        var t = Rt.return;
      else
        t = Rt, _n = Sa = null, Cf(t), Pa = null, Ju = 0, t = Rt;
      for (; t !== null; )
        eh(t.alternate, t), t = t.return;
      Rt = null;
    }
  }
  function hu(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, $y(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), hn = 0, mo(), ee = t, Rt = l = Sn(t.current, null), Ut = e, Ft = 0, Ol = null, Fn = !1, cu = Rn(t, e), ho = !1, ru = Dl = Yc = za = Wn = ye = 0, gl = fi = null, vo = !1, Dn = vt(t, e), Pi(), l;
  }
  function wh(t, e) {
    At = null, P.H = Cc, e === Ia || e === oc ? (e = Y0(), Ft = 3) : e === sf ? (e = Y0(), Ft = 4) : Ft = e === Bf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ol = e, Rt === null && (ye = 1, Ac(
      t,
      jl(e, t.current)
    ));
  }
  function Lh() {
    var t = Ze.current;
    return t === null ? !0 : (Ut & 4194048) === Ut ? ll === null : (Ut & 62914560) === Ut || (Ut & 536870912) !== 0 ? t === ll : !1;
  }
  function Uh() {
    var t = P.H;
    return P.H = Cc, t === null ? Cc : t;
  }
  function jh() {
    var t = P.A;
    return P.A = Ty, t;
  }
  function Zc() {
    ye = 4, Fn || (Ut & 4194048) !== Ut && Ze.current !== null || (cu = !0), (Wn & 134217727) === 0 && (za & 134217727) === 0 || ee === null || Pn(
      ee,
      Ut,
      Dl,
      !1
    );
  }
  function bo(t, e, l) {
    var n = Xt;
    Xt |= 2;
    var a = Uh(), u = jh();
    (ee !== t || Ut !== e) && (Kc = null, hu(t, e)), e = !1;
    var o = ye;
    t: do
      try {
        if (Ft !== 0 && Rt !== null) {
          var h = Rt, b = Ol;
          switch (Ft) {
            case 8:
              mo(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ze.current === null && (e = !0);
              var O = Ft;
              if (Ft = 0, Ol = null, vu(t, h, b, O), l && cu) {
                o = 0;
                break t;
              }
              break;
            default:
              O = Ft, Ft = 0, Ol = null, vu(t, h, b, O);
          }
        }
        Oy(), o = ye;
        break;
      } catch (z) {
        wh(t, z);
      }
    while (!0);
    return e && t.shellSuspendCounter++, _n = Sa = null, Xt = n, P.H = a, P.A = u, Rt === null && (ee = null, Ut = 0, Pi()), o;
  }
  function Oy() {
    for (; Rt !== null; ) qh(Rt);
  }
  function Dy(t, e) {
    var l = Xt;
    Xt |= 2;
    var n = Uh(), a = jh();
    ee !== t || Ut !== e ? (Kc = null, Gc = Ct() + 500, hu(t, e)) : cu = Rn(
      t,
      e
    );
    t: do
      try {
        if (Ft !== 0 && Rt !== null) {
          e = Rt;
          var u = Ol;
          e: switch (Ft) {
            case 1:
              Ft = 0, Ol = null, vu(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (H0(u)) {
                Ft = 0, Ol = null, Hh(e);
                break;
              }
              e = function() {
                Ft !== 2 && Ft !== 9 || ee !== t || (Ft = 7), vn(t);
              }, u.then(e, e);
              break t;
            case 3:
              Ft = 7;
              break t;
            case 4:
              Ft = 5;
              break t;
            case 7:
              H0(u) ? (Ft = 0, Ol = null, Hh(e)) : (Ft = 0, Ol = null, vu(t, e, u, 7));
              break;
            case 5:
              var o = null;
              switch (Rt.tag) {
                case 26:
                  o = Rt.memoizedState;
                case 5:
                case 27:
                  var h = Rt;
                  if (o ? x1(o) : h.stateNode.complete) {
                    Ft = 0, Ol = null;
                    var b = h.sibling;
                    if (b !== null) Rt = b;
                    else {
                      var O = h.return;
                      O !== null ? (Rt = O, kc(O)) : Rt = null;
                    }
                    break e;
                  }
              }
              Ft = 0, Ol = null, vu(t, e, u, 5);
              break;
            case 6:
              Ft = 0, Ol = null, vu(t, e, u, 6);
              break;
            case 8:
              mo(), ye = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Ny();
        break;
      } catch (z) {
        wh(t, z);
      }
    while (!0);
    return _n = Sa = null, P.H = n, P.A = a, Xt = l, Rt !== null ? 0 : (ee = null, Ut = 0, Pi(), ye);
  }
  function Ny() {
    for (; Rt !== null && !Zt(); )
      qh(Rt);
  }
  function qh(t) {
    var e = Pd(t.alternate, t, Dn);
    t.memoizedProps = t.pendingProps, e === null ? kc(t) : Rt = e;
  }
  function Hh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Zd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Ut
        );
        break;
      case 11:
        e = Zd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Ut
        );
        break;
      case 5:
        Cf(e);
        var n = e;
        n === je && (Mt ? (uc(n), n.tag === 5 && n.stateNode != null && (ae = n.stateNode)) : (uc(n), Mt = !0));
      default:
        eh(l, e), e = Rt = D0(e, Dn), e = Pd(l, e, Dn);
    }
    t.memoizedProps = t.pendingProps, e === null ? kc(t) : Rt = e;
  }
  function vu(t, e, l, n) {
    _n = Sa = null, Cf(e), Pa = null, Ju = 0;
    var a = e.return;
    try {
      if (gy(
        t,
        a,
        e,
        l,
        Ut
      )) {
        ye = 1, Ac(
          t,
          jl(l, t.current)
        ), Rt = null;
        return;
      }
    } catch (u) {
      if (a !== null) throw Rt = a, u;
      ye = 1, Ac(
        t,
        jl(l, t.current)
      ), Rt = null;
      return;
    }
    e.flags & 32768 ? (Mt || n === 1 ? t = !0 : cu || (Ut & 536870912) !== 0 ? t = !1 : (Fn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Ze.current, n !== null && n.tag === 13 && (n.flags |= 16384))), Bh(e, t)) : kc(e);
  }
  function kc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Bh(
          e,
          Fn
        );
        return;
      }
      t = e.return;
      var l = Sy(
        e.alternate,
        e,
        Dn
      );
      if (l !== null) {
        Rt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Rt = e;
        return;
      }
      Rt = e = t;
    } while (e !== null);
    ye === 0 && (ye = 5);
  }
  function Bh(t, e) {
    do {
      var l = py(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Rt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Rt = t;
        return;
      }
      Rt = t = l;
    } while (t !== null);
    ye = 6, Rt = null;
  }
  function Yh(t, e, l, n, a, u, o, h, b, O, z, H) {
    t.cancelPendingCommit = null;
    do
      Jc();
    while (he !== 0);
    if ((Xt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === ee && (Rt = ee = null, Ut = 0), Ra = e, Fl = t, hn = l, yo = a, xh = n, xy(
        t,
        e,
        l,
        o,
        h,
        b,
        H
      );
    }
  }
  function xy(t, e, l, n, a, u, o) {
    var h = e.lanes | e.childLanes;
    if (go = h, h |= Wr, Dr(
      t,
      l,
      h,
      n,
      a,
      u
    ), ou = null, (l & 335544064) === l ? (su = ny(t), n = 10262) : (su = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Uy(ne, function() {
      return Eo(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), wc = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, a = at.p, at.p = 2, u = Xt, Xt |= 4;
      try {
        _y(t, e, l);
      } finally {
        Xt = u, at.p = a, P.T = n;
      }
    }
    he = 1, wc ? fu = em(
      o,
      t.containerInfo,
      su,
      So,
      po,
      zy,
      _o,
      Eo,
      My
    ) : (So(), po(), _o());
  }
  function My(t) {
    if (he !== 0) {
      var e = Fl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function zy() {
    he === 3 && (he = 0, Eh(Ra, Fl), he = 4);
  }
  function So() {
    if (he === 1) {
      he = 0;
      var t = Fl, e = Ra, l = hn, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var a = at.p;
        at.p = 2;
        var u = Xt;
        Xt |= 4;
        try {
          ii = jc = !1, ph(e, t, l), l = Lo;
          var o = m0(t.containerInfo), h = l.focusedElem, b = l.selectionRange;
          if (o !== h && h && h.ownerDocument && y0(
            h.ownerDocument.documentElement,
            h
          )) {
            if (b !== null && Zr(h)) {
              var O = b.start, z = b.end;
              if (z === void 0 && (z = O), "selectionStart" in h)
                h.selectionStart = O, h.selectionEnd = Math.min(
                  z,
                  h.value.length
                );
              else {
                var H = h.ownerDocument || document, C = H && H.defaultView || window;
                if (C.getSelection) {
                  var x = C.getSelection(), F = h.textContent.length, ut = Math.min(b.start, F), Ot = b.end === void 0 ? ut : Math.min(b.end, F);
                  !x.extend && ut > Ot && (o = Ot, Ot = ut, ut = o);
                  var A = g0(
                    h,
                    ut
                  ), _ = g0(
                    h,
                    Ot
                  );
                  if (A && _ && (x.rangeCount !== 1 || x.anchorNode !== A.node || x.anchorOffset !== A.offset || x.focusNode !== _.node || x.focusOffset !== _.offset)) {
                    var D = H.createRange();
                    D.setStart(A.node, A.offset), x.removeAllRanges(), ut > Ot ? (x.addRange(D), x.extend(_.node, _.offset)) : (D.setEnd(_.node, _.offset), x.addRange(D));
                  }
                }
              }
            }
            for (H = [], x = h; x = x.parentNode; )
              x.nodeType === 1 && H.push({
                element: x,
                left: x.scrollLeft,
                top: x.scrollTop
              });
            for (typeof h.focus == "function" && h.focus(), h = 0; h < H.length; h++) {
              var q = H[h];
              q.element.scrollLeft = q.left, q.element.scrollTop = q.top;
            }
          }
          Eu = !!wo, Lo = wo = null;
        } finally {
          Xt = u, at.p = a, P.T = n;
        }
      }
      t.current = e, he = 2;
    }
  }
  function po() {
    if (he === 2) {
      he = 0;
      var t = Fl, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = at.p;
        at.p = 2;
        var a = Xt;
        Xt |= 4;
        try {
          vh(t, e.alternate, e);
        } finally {
          Xt = a, at.p = n, P.T = l;
        }
      }
      he = 3;
    }
  }
  function _o() {
    if (he === 4 || he === 3) {
      he = 0;
      var t = fu;
      fu = null, ct();
      var e = Fl, l = Ra, n = hn, a = xh, u = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? he = 5 : (he = 0, Ra = Fl = null, Qh(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (In = null), Ru(n), l = l.stateNode, M && typeof M.onCommitFiberRoot == "function")
        try {
          M.onCommitFiberRoot(
            Le,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = P.T, u = at.p, at.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, h = 0; h < a.length; h++) {
            var b = a[h];
            o(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          P.T = l, at.p = u;
        }
      }
      if (a = ou, o = su, su = null, a !== null && (ou = null, o === null && (o = []), t !== null))
        for (b = 0; b < a.length; b++)
          l = (0, a[b])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (hn & 3) !== 0 && Jc(), vn(e), u = e.pendingLanes, (n & 261930) !== 0 && (u & 42) !== 0 ? e === Xc ? oi++ : (oi = 0, Xc = e) : (oi = 0, Xc = null), si(0);
    }
  }
  function Qh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Vu(e)));
  }
  function Jc() {
    return fu !== null && (fu.skipTransition(), fu = null), So(), po(), _o(), Eo();
  }
  function Eo() {
    if (he !== 5) return !1;
    var t = Fl, e = go;
    go = 0;
    var l = Ru(hn), n = P.T, a = at.p;
    try {
      at.p = 32 > l ? 32 : l, P.T = null, l = yo, yo = null;
      var u = Fl, o = hn;
      if (he = 0, Ra = Fl = null, hn = 0, (Xt & 6) !== 0) throw Error(f(331));
      var h = Xt;
      if (Xt |= 4, Oh(u.current), Th(
        u,
        u.current,
        o,
        l
      ), Xt = h, si(0, !1), M && typeof M.onPostCommitFiberRoot == "function")
        try {
          M.onPostCommitFiberRoot(Le, u);
        } catch {
        }
      return !0;
    } finally {
      at.p = a, P.T = n, Qh(t, e);
    }
  }
  function Gh(t, e, l) {
    e = jl(l, e), e = Hf(t.stateNode, e, 2), t = Xn(t, e, 2), t !== null && (wn(t, 2), vn(t));
  }
  function Wt(t, e, l) {
    if (t.tag === 3)
      Gh(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Gh(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (In === null || !In.has(n))) {
            t = jl(l, t), l = Hd(2), n = Xn(e, l, 2), n !== null && (Bd(
              l,
              n,
              e,
              t
            ), wn(n, 2), vn(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function To(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Cy();
      var a = /* @__PURE__ */ new Set();
      n.set(e, a);
    } else
      a = n.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(e, a));
    a.has(l) || (ho = !0, a.add(l), t = Ry.bind(null, t, e, l), e.then(t, t));
  }
  function Ry(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, ee === t && (Ut & l) === l && ((ye === 4 || ye === 3 && (Ut & 62914560) === Ut && 300 > Ct() - Qc) && (Xt & 2) === 0 ? hu(t, 0) : Yc |= l, ru === Ut && (ru = 0)), vn(t);
  }
  function Kh(t, e) {
    e === 0 && (e = xu()), t = ya(t, e), t !== null && (wn(t, e), vn(t));
  }
  function wy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Kh(t, l);
  }
  function Ly(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    n !== null && n.delete(e), Kh(t, l);
  }
  function Uy(t, e) {
    return Xl(t, e);
  }
  var gu = null, yu = null, Co = !1, $c = !1, Ao = !1, ta = 0;
  function vn(t) {
    t !== yu && t.next === null && (yu === null ? gu = yu = t : yu = yu.next = t), $c = !0, Co || (Co = !0, qy());
  }
  function si(t, e) {
    if (!Ao && $c) {
      Ao = !0;
      do
        for (var l = !1, n = gu; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var o = n.suspendedLanes, h = n.pingedLanes;
              u = (1 << 31 - Ht(42 | t) + 1) - 1, u &= a & ~(o & ~h), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, kh(n, u));
          } else
            u = Ut, u = da(
              n,
              n === ee ? u : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (u & 3) === 0 || Rn(n, u) || (l = !0, kh(n, u));
          n = n.next;
        }
      while (l);
      Ao = !1;
    }
  }
  function jy() {
    Xh();
  }
  function Xh() {
    $c = Co = !1;
    var t = 0;
    ta !== 0 && Jy() && (t = ta);
    for (var e = Ct(), l = null, n = gu; n !== null; ) {
      var a = n.next, u = Vh(n, e);
      u === 0 ? (n.next = null, l === null ? gu = a : l.next = a, a === null && (yu = l)) : (l = n, (t !== 0 || (u & 3) !== 0) && ($c = !0)), n = a;
    }
    he !== 0 && he !== 5 || si(t), ta !== 0 && (ta = 0);
  }
  function Vh(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var o = 31 - Ht(u), h = 1 << o, b = a[o];
      b === -1 ? ((h & l) === 0 || (h & n) !== 0) && (a[o] = Or(h, e)) : b <= e && (t.expiredLanes |= h), u &= ~h;
    }
    if (e = ee, l = Ut, l = da(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Ft === 2 || Ft === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && ln(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Rn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && ln(n), Ru(l)) {
        case 2:
        case 8:
          l = qt;
          break;
        case 32:
          l = ne;
          break;
        case 268435456:
          l = Sl;
          break;
        default:
          l = ne;
      }
      return n = Zh.bind(null, t), l = Xl(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && ln(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Zh(t, e) {
    if (he !== 0 && he !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Jc() && t.callbackNode !== l)
      return null;
    var n = Ut;
    return n = da(
      t,
      t === ee ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (zh(t, n, e), Vh(t, Ct()), t.callbackNode != null && t.callbackNode === l ? Zh.bind(null, t) : null);
  }
  function kh(t, e) {
    if (Jc()) return null;
    zh(t, e, !0);
  }
  function qy() {
    Fy(function() {
      (Xt & 6) !== 0 ? Xl(
        re,
        jy
      ) : Xh();
    });
  }
  function Oo() {
    if (ta === 0) {
      var t = Ea;
      t === 0 && (t = $t, $t <<= 1, ($t & 261888) === 0 && ($t = 256)), ta = t;
    }
    return ta;
  }
  function Jh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Vi(t);
  }
  function Hy(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var u = Jh(
        (a[el] || null).action
      ), o = n.submitter;
      o && (e = (e = o[el] || null) ? Jh(e.formAction) : o.getAttribute("formAction"), e !== null && (u = e, o = null));
      var h = new $i(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (ta !== 0) {
                  var b = new FormData(a, o);
                  wf(
                    l,
                    {
                      pending: !0,
                      data: b,
                      method: a.method,
                      action: u
                    },
                    null,
                    b
                  );
                }
              } else
                typeof u == "function" && (h.preventDefault(), b = new FormData(a, o), wf(
                  l,
                  {
                    pending: !0,
                    data: b,
                    method: a.method,
                    action: u
                  },
                  u,
                  b
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Do = 0; Do < Fr.length; Do++) {
    var No = Fr[Do], By = No.toLowerCase(), Yy = No[0].toUpperCase() + No.slice(1);
    Zl(
      By,
      "on" + Yy
    );
  }
  Zl(p0, "onAnimationEnd"), Zl(_0, "onAnimationIteration"), Zl(E0, "onAnimationStart"), Zl("dblclick", "onDoubleClick"), Zl("focusin", "onFocus"), Zl("focusout", "onBlur"), Zl($g, "onTransitionRun"), Zl(Fg, "onTransitionStart"), Zl(Wg, "onTransitionCancel"), Zl(T0, "onTransitionEnd"), Ha("onMouseEnter", ["mouseout", "mouseover"]), Ha("onMouseLeave", ["mouseout", "mouseover"]), Ha("onPointerEnter", ["pointerout", "pointerover"]), Ha("onPointerLeave", ["pointerout", "pointerover"]), ha(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ha(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ha("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ha(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ha(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ha(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var di = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Qy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(di)
  );
  function $h(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], a = n.event;
      n = n.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var h = n[o], b = h.instance, O = h.currentTarget;
            if (h = h.listener, b !== u && a.isPropagationStopped())
              break t;
            u = h, a.currentTarget = O;
            try {
              u(a);
            } catch (z) {
              Ii(z);
            }
            a.currentTarget = null, u = b;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (h = n[o], b = h.instance, O = h.currentTarget, h = h.listener, b !== u && a.isPropagationStopped())
              break t;
            u = h, a.currentTarget = O;
            try {
              u(a);
            } catch (z) {
              Ii(z);
            }
            a.currentTarget = null, u = b;
          }
      }
    }
  }
  function wt(t, e) {
    var l = e[wu];
    l === void 0 && (l = e[wu] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (Fh(e, t, 2, !1), l.add(n));
  }
  function xo(t, e, l) {
    var n = 0;
    e && (n |= 4), Fh(
      l,
      t,
      n,
      e
    );
  }
  var Fc = "_reactListening" + Math.random().toString(36).slice(2);
  function Mo(t) {
    if (!t[Fc]) {
      t[Fc] = !0, qs.forEach(function(l) {
        l !== "selectionchange" && (Qy.has(l) || xo(l, !1, t), xo(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Fc] || (e[Fc] = !0, xo("selectionchange", !1, e));
    }
  }
  function Fh(t, e, l, n) {
    switch (B1(e)) {
      case 2:
        var a = wm;
        break;
      case 8:
        a = Lm;
        break;
      default:
        a = Fo;
    }
    l = a.bind(
      null,
      e,
      l,
      t
    ), a = void 0, !jr || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
      passive: a
    }) : t.addEventListener(e, l, !1);
  }
  function zo(t, e, l, n, a) {
    var u = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var h = n.stateNode.containerInfo;
          if (h === a) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var b = o.tag;
              if ((b === 3 || b === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; h !== null; ) {
            if (o = rt(h), o === null) return;
            if (b = o.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              n = u = o;
              continue t;
            }
            h = h.parentNode;
          }
        }
        n = n.return;
      }
    Fs(function() {
      var O = u, z = Lr(l), H = [];
      t: {
        var C = C0.get(t);
        if (C !== void 0) {
          var x = $i, F = t;
          switch (t) {
            case "keypress":
              if (ki(l) === 0) break t;
            case "keydown":
            case "keyup":
              x = Ag;
              break;
            case "focusin":
              F = "focus", x = Yr;
              break;
            case "focusout":
              F = "blur", x = Yr;
              break;
            case "beforeblur":
            case "afterblur":
              x = Yr;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              x = Ps;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              x = hg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              x = Mg;
              break;
            case p0:
            case _0:
            case E0:
              x = yg;
              break;
            case T0:
              x = Rg;
              break;
            case "scroll":
            case "scrollend":
              x = sg;
              break;
            case "wheel":
              x = Lg;
              break;
            case "copy":
            case "cut":
            case "paste":
              x = bg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              x = e0;
              break;
            case "submit":
              x = Ng;
              break;
            case "toggle":
            case "beforetoggle":
              x = jg;
          }
          var ut = (e & 4) !== 0, Ot = !ut && (t === "scroll" || t === "scrollend"), A = ut ? C !== null ? C + "Capture" : null : C;
          ut = [];
          for (var _ = O, D; _ !== null; ) {
            var q = _;
            if (D = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || D === null || A === null || (q = Lu(_, A), q != null && ut.push(
              hi(_, q, D)
            )), Ot) break;
            _ = _.return;
          }
          0 < ut.length && (C = new x(
            C,
            F,
            null,
            l,
            z
          ), H.push({ event: C, listeners: ut }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (x = t === "mouseover" || t === "pointerover", C = t === "mouseout" || t === "pointerout", x && l !== wr && (F = l.relatedTarget || l.fromElement) && (rt(F) || F[Ln]))
            break t;
          (C || x) && (F = z.window === z ? z : (x = z.ownerDocument) ? x.defaultView || x.parentWindow : window, C ? (x = l.relatedTarget || l.toElement, C = O, x = x ? rt(x) : null, x !== null && (Ot = d(x), ut = x.tag, x !== Ot || ut !== 5 && ut !== 27 && ut !== 6) && (x = null)) : (C = null, x = O), C !== x && (ut = Ps, q = "onMouseLeave", A = "onMouseEnter", _ = "mouse", (t === "pointerout" || t === "pointerover") && (ut = e0, q = "onPointerLeave", A = "onPointerEnter", _ = "pointer"), Ot = C == null ? F : _l(C), D = x == null ? F : _l(x), F = new ut(
            q,
            _ + "leave",
            C,
            l,
            z
          ), F.target = Ot, F.relatedTarget = D, q = null, rt(z) === O && (ut = new ut(
            A,
            _ + "enter",
            x,
            l,
            z
          ), ut.target = D, ut.relatedTarget = Ot, q = ut), Ot = q, ut = C && x ? $(
            C,
            x,
            Gy
          ) : null, C !== null && Wh(
            H,
            F,
            C,
            ut,
            !1
          ), x !== null && Ot !== null && Wh(
            H,
            Ot,
            x,
            ut,
            !0
          )));
        }
        t: {
          if (C = O ? _l(O) : window, x = C.nodeName && C.nodeName.toLowerCase(), x === "select" || x === "input" && C.type === "file")
            var lt = f0;
          else if (c0(C))
            if (o0)
              lt = Zg;
            else {
              lt = Xg;
              var jt = Kg;
            }
          else
            x = C.nodeName, !x || x.toLowerCase() !== "input" || C.type !== "checkbox" && C.type !== "radio" ? O && Rr(O.elementType) && (lt = f0) : lt = Vg;
          if (lt && (lt = lt(t, O))) {
            r0(
              H,
              lt,
              l,
              z
            );
            break t;
          }
          jt && jt(t, C, O);
        }
        switch (jt = O ? _l(O) : window, t) {
          case "focusin":
            (c0(jt) || jt.contentEditable === "true") && (Xa = jt, kr = O, Gu = null);
            break;
          case "focusout":
            Gu = kr = Xa = null;
            break;
          case "mousedown":
            Jr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Jr = !1, b0(H, l, z);
            break;
          case "selectionchange":
            if (Jg) break;
          case "keydown":
          case "keyup":
            b0(H, l, z);
        }
        var gt;
        if (Gr)
          t: {
            switch (t) {
              case "compositionstart":
                var St = "onCompositionStart";
                break t;
              case "compositionend":
                St = "onCompositionEnd";
                break t;
              case "compositionupdate":
                St = "onCompositionUpdate";
                break t;
            }
            St = void 0;
          }
        else
          Ka ? u0(t, l) && (St = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (St = "onCompositionStart");
        St && (l0 && l.locale !== "ko" && (Ka || St !== "onCompositionStart" ? St === "onCompositionEnd" && Ka && (gt = Ws()) : (Un = z, qr = "value" in Un ? Un.value : Un.textContent, Ka = !0)), jt = Wc(O, St), 0 < jt.length && (St = new t0(
          St,
          t,
          null,
          l,
          z
        ), H.push({ event: St, listeners: jt }), gt ? St.data = gt : (gt = i0(l), gt !== null && (St.data = gt)))), (gt = Hg ? Bg(t, l) : Yg(t, l)) && (St = Wc(O, "onBeforeInput"), 0 < St.length && (jt = new t0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          z
        ), H.push({
          event: jt,
          listeners: St
        }), jt.data = gt)), Hy(
          H,
          t,
          O,
          l,
          z
        );
      }
      $h(H, e);
    });
  }
  function hi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Wc(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var a = t, u = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || u === null || (a = Lu(t, l), a != null && n.unshift(
        hi(t, a, u)
      ), a = Lu(t, e), a != null && n.push(
        hi(t, a, u)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function Gy(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Wh(t, e, l, n, a) {
    for (var u = e._reactName, o = []; l !== null && l !== n; ) {
      var h = l, b = h.alternate, O = h.stateNode;
      if (h = h.tag, b !== null && b === n) break;
      h !== 5 && h !== 26 && h !== 27 || O === null || (b = O, a ? (O = Lu(l, u), O != null && o.unshift(
        hi(l, O, b)
      )) : a || (O = Lu(l, u), O != null && o.push(
        hi(l, O, b)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var Ky = /\r\n?/g, Xy = /\u0000|\uFFFD/g;
  function Ih(t) {
    return (typeof t == "string" ? t : "" + t).replace(Ky, `
`).replace(Xy, "");
  }
  function Ph(t, e) {
    return e = Ih(e), Ih(t) === e;
  }
  function It(t, e, l, n, a, u) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Ya(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Ya(t, "" + n);
        else return;
        break;
      case "className":
        Xi(t, "class", n);
        break;
      case "tabIndex":
        Xi(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Xi(t, l, n);
        break;
      case "style":
        Js(t, n, u);
        return;
      case "data":
        if (e !== "object") {
          Xi(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Vi(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && It(t, e, "name", a.name, a, null), It(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), It(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), It(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (It(t, e, "encType", a.encType, a, null), It(t, e, "method", a.method, a, null), It(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Vi(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = nn);
        return;
      case "onScroll":
        n != null && wt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && wt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Vi(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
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
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        wt("beforetoggle", t), wt("toggle", t), Ki(t, "popover", n);
        break;
      case "xlinkActuate":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        gn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        gn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        gn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        gn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Ki(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = fg.get(l) || l, Ki(t, l, n);
        else return;
    }
    Gt = !0;
  }
  function Ro(t, e, l, n, a, u) {
    switch (l) {
      case "style":
        Js(t, n, u);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Ya(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Ya(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && wt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && wt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = nn);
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
        if (!Hs.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), u = l.slice(2, a ? l.length - 7 : void 0), e = t[el] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, n, a);
              break t;
            }
            Gt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Ki(t, l, n);
          }
        return;
    }
    Gt = !0;
  }
  function $e(t, e, l) {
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
        wt("error", t), wt("load", t);
        var n = !1, a = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var o = l[u];
            if (o != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  It(t, e, u, o, l, null);
              }
          }
        a && It(t, e, "srcSet", l.srcSet, l, null), n && It(t, e, "src", l.src, l, null);
        return;
      case "input":
        wt("invalid", t);
        var h = u = o = a = null, b = null, O = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var z = l[n];
            if (z != null)
              switch (n) {
                case "name":
                  a = z;
                  break;
                case "type":
                  o = z;
                  break;
                case "checked":
                  b = z;
                  break;
                case "defaultChecked":
                  O = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  h = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(f(137, e));
                  break;
                default:
                  It(t, e, n, z, l, null);
              }
          }
        Xs(
          t,
          u,
          h,
          b,
          O,
          o,
          a,
          !1
        );
        return;
      case "select":
        wt("invalid", t), n = o = u = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (h = l[a], h != null))
            switch (a) {
              case "value":
                u = h;
                break;
              case "defaultValue":
                o = h;
                break;
              case "multiple":
                n = h;
              default:
                It(t, e, a, h, l, null);
            }
        e = u, l = o, t.multiple = !!n, e != null ? Ba(t, !!n, e, !1) : l != null && Ba(t, !!n, l, !0);
        return;
      case "textarea":
        wt("invalid", t), u = a = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (h = l[o], h != null))
            switch (o) {
              case "value":
                n = h;
                break;
              case "defaultValue":
                a = h;
                break;
              case "children":
                u = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(f(91));
                break;
              default:
                It(t, e, o, h, l, null);
            }
        Zs(t, n, a, u);
        return;
      case "option":
        for (b in l)
          if (l.hasOwnProperty(b) && (n = l[b], n != null))
            switch (b) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                It(t, e, b, n, l, null);
            }
        return;
      case "dialog":
        wt("beforetoggle", t), wt("toggle", t), wt("cancel", t), wt("close", t);
        break;
      case "iframe":
      case "object":
        wt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < di.length; n++)
          wt(di[n], t);
        break;
      case "image":
        wt("error", t), wt("load", t);
        break;
      case "details":
        wt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        wt("error", t), wt("load", t);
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
        for (O in l)
          if (l.hasOwnProperty(O) && (n = l[O], n != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                It(t, e, O, n, l, null);
            }
        return;
      default:
        if (Rr(e)) {
          for (z in l)
            l.hasOwnProperty(z) && (n = l[z], n !== void 0 && Ro(
              t,
              e,
              z,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (h in l)
      l.hasOwnProperty(h) && (n = l[h], n != null && It(t, e, h, n, l, null));
  }
  var Vy = {};
  function Zy(t, e, l, n) {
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
        var a = null, u = null, o = null, h = null, b = null, O = null, z = null;
        for (x in l) {
          var H = l[x];
          if (l.hasOwnProperty(x) && H != null)
            switch (x) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = H;
              default:
                n.hasOwnProperty(x) || It(t, e, x, null, n, H);
            }
        }
        for (var C in n) {
          var x = n[C];
          if (H = l[C], n.hasOwnProperty(C) && (x != null || H != null))
            switch (C) {
              case "type":
                x !== H && (Gt = !0), u = x;
                break;
              case "name":
                x !== H && (Gt = !0), a = x;
                break;
              case "checked":
                x !== H && (Gt = !0), O = x;
                break;
              case "defaultChecked":
                x !== H && (Gt = !0), z = x;
                break;
              case "value":
                x !== H && (Gt = !0), o = x;
                break;
              case "defaultValue":
                x !== H && (Gt = !0), h = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(f(137, e));
                break;
              default:
                x !== H && It(
                  t,
                  e,
                  C,
                  x,
                  n,
                  H
                );
            }
        }
        Mr(
          t,
          o,
          h,
          b,
          O,
          z,
          u,
          a
        );
        return;
      case "select":
        x = o = h = C = null;
        for (u in l)
          if (b = l[u], l.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                x = b;
              default:
                n.hasOwnProperty(u) || It(
                  t,
                  e,
                  u,
                  null,
                  n,
                  b
                );
            }
        for (a in n)
          if (u = n[a], b = l[a], n.hasOwnProperty(a) && (u != null || b != null))
            switch (a) {
              case "value":
                u !== b && (Gt = !0), C = u;
                break;
              case "defaultValue":
                u !== b && (Gt = !0), h = u;
                break;
              case "multiple":
                u !== b && (Gt = !0), o = u;
              default:
                u !== b && It(
                  t,
                  e,
                  a,
                  u,
                  n,
                  b
                );
            }
        e = h, l = o, n = x, C != null ? Ba(t, !!l, C, !1) : !!n != !!l && (e != null ? Ba(t, !!l, e, !0) : Ba(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        x = C = null;
        for (h in l)
          if (a = l[h], l.hasOwnProperty(h) && a != null && !n.hasOwnProperty(h))
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                It(t, e, h, null, n, a);
            }
        for (o in n)
          if (a = n[o], u = l[o], n.hasOwnProperty(o) && (a != null || u != null))
            switch (o) {
              case "value":
                a !== u && (Gt = !0), C = a;
                break;
              case "defaultValue":
                a !== u && (Gt = !0), x = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(f(91));
                break;
              default:
                a !== u && It(t, e, o, a, n, u);
            }
        Vs(t, C, x);
        return;
      case "option":
        for (var F in l)
          if (C = l[F], l.hasOwnProperty(F) && C != null && !n.hasOwnProperty(F))
            switch (F) {
              case "selected":
                t.selected = !1;
                break;
              default:
                It(
                  t,
                  e,
                  F,
                  null,
                  n,
                  C
                );
            }
        for (b in n)
          if (C = n[b], x = l[b], n.hasOwnProperty(b) && C !== x && (C != null || x != null))
            switch (b) {
              case "selected":
                C !== x && (Gt = !0), t.selected = C && typeof C != "function" && typeof C != "symbol";
                break;
              default:
                It(
                  t,
                  e,
                  b,
                  C,
                  n,
                  x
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
        for (var ut in l)
          C = l[ut], l.hasOwnProperty(ut) && C != null && !n.hasOwnProperty(ut) && It(t, e, ut, null, n, C);
        for (O in n)
          if (C = n[O], x = l[O], n.hasOwnProperty(O) && C !== x && (C != null || x != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(f(137, e));
                break;
              default:
                It(
                  t,
                  e,
                  O,
                  C,
                  n,
                  x
                );
            }
        return;
      default:
        if (Rr(e)) {
          for (var Ot in l)
            C = l[Ot], l.hasOwnProperty(Ot) && C !== void 0 && !n.hasOwnProperty(Ot) && Ro(
              t,
              e,
              Ot,
              void 0,
              n,
              C
            );
          for (z in n)
            C = n[z], x = l[z], !n.hasOwnProperty(z) || C === x || C === void 0 && x === void 0 || Ro(
              t,
              e,
              z,
              C,
              n,
              x
            );
          return;
        }
    }
    for (var A in l)
      C = l[A], l.hasOwnProperty(A) && C != null && !n.hasOwnProperty(A) && It(t, e, A, null, n, C);
    for (H in n)
      C = n[H], x = l[H], !n.hasOwnProperty(H) || C === x || C == null && x == null || It(t, e, H, C, n, x);
  }
  function t1(t) {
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
  function ky() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var a = l[n], u = a.transferSize, o = a.initiatorType, h = a.duration;
        if (u && h && t1(o)) {
          for (o = 0, h = a.responseEnd, n += 1; n < l.length; n++) {
            var b = l[n], O = b.startTime;
            if (O > h) break;
            var z = b.transferSize, H = b.initiatorType;
            z && t1(H) && (b = b.responseEnd, o += z * (b < h ? 1 : (h - O) / (b - O)));
          }
          if (--n, e += 8 * (u + o) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var wo = null, Lo = null;
  function vi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function e1(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function l1(t, e) {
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
  function n1(t, e, l, n) {
    return l = vi(
      l
    ).createElement(t), l[pe] = n, l[el] = e, $e(l, t, e), Ue(l), l;
  }
  function Uo(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var jo = null;
  function Jy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === jo ? !1 : (jo = t, !0) : (jo = null, !1);
  }
  var qo = typeof setTimeout == "function" ? setTimeout : void 0, $y = typeof clearTimeout == "function" ? clearTimeout : void 0, a1 = typeof Promise == "function" ? Promise : void 0, u1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qo, Fy = typeof queueMicrotask == "function" ? queueMicrotask : typeof a1 < "u" ? function(t) {
    return a1.resolve(null).then(t).catch(Wy);
  } : qo;
  function Wy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ea(t) {
    return t === "head";
  }
  function i1(t, e) {
    var l = e, n = 0;
    do {
      var a = l.nextSibling;
      if (t.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(a), Tu(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          Vo(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Vo(l);
          for (var u = l.firstChild; u; ) {
            var o = u.nextSibling, h = u.nodeName;
            u[w] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = o;
          }
        } else
          l === "body" && Vo(t.ownerDocument.body);
      l = a;
    } while (l);
    Tu(e);
  }
  function c1(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function r1(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var a = n = 0; a < e.length; a++) {
          var u = e[a];
          0 < u.width && 0 < u.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function f1(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Iy(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Ho(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Iy(e, l, t);
  }
  function Py(t) {
    return t.documentElement.clientHeight;
  }
  function tm(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function em(t, e, l, n, a, u, o, h, b) {
    var O = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var z = O.startViewTransition({
        update: function() {
          var C = O.defaultView, x = C.navigation && C.navigation.transition, F = O.fonts.status;
          n();
          var ut = [];
          if (F === "loaded" && (Py(O), O.fonts.status === "loading" && ut.push(O.fonts.ready)), F = ut.length, t !== null)
            for (var Ot = t.suspenseyImages, A = 0, _ = 0; _ < Ot.length; _++) {
              var D = Ot[_];
              if (!D.complete) {
                var q = D.getBoundingClientRect();
                if (0 < q.bottom && 0 < q.right && q.top < C.innerHeight && q.left < C.innerWidth) {
                  if (A += M1(D), A > tr) {
                    ut.length = F;
                    break;
                  }
                  D = new Promise(
                    tm.bind(D)
                  ), ut.push(D);
                }
              }
            }
          if (0 < ut.length)
            return C = Promise.race([
              Promise.all(ut),
              new Promise(function(lt) {
                return setTimeout(lt, 500);
              })
            ]).then(a, a), (x ? Promise.allSettled([x.finished, C]) : C).then(u, u);
          if (a(), x)
            return x.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      O.__reactViewTransition = z;
      var H = [];
      return z.ready.then(
        function() {
          for (var C = O.documentElement.getAnimations({
            subtree: !0
          }), x = 0; x < C.length; x++) {
            var F = C[x], ut = F.effect, Ot = ut.pseudoElement;
            if (Ot != null && Ot.startsWith("::view-transition")) {
              H.push(F), F = ut.getKeyframes();
              for (var A = Ot = void 0, _ = !0, D = 0; D < F.length; D++) {
                var q = F[D], lt = q.width;
                if (Ot === void 0) Ot = lt;
                else if (Ot !== lt) {
                  _ = !1;
                  break;
                }
                if (lt = q.height, A === void 0) A = lt;
                else if (A !== lt) {
                  _ = !1;
                  break;
                }
                delete q.width, delete q.height, q.transform === "none" && delete q.transform;
              }
              _ && Ot !== void 0 && A !== void 0 && (ut.setKeyframes(F), _ = getComputedStyle(
                ut.target,
                ut.pseudoElement
              ), _.width !== Ot || _.height !== A) && (_ = F[0], _.width = Ot, _.height = A, _ = F[F.length - 1], _.width = Ot, _.height = A, ut.setKeyframes(F));
            }
          }
          o();
        },
        function(C) {
          O.__reactViewTransition === z && (O.__reactViewTransition = null);
          try {
            if (typeof C == "object" && C !== null)
              switch (C.name) {
                case "InvalidStateError":
                  (C.message === "View transition was skipped because document visibility state is hidden." || C.message === "Skipping view transition because document visibility state has become hidden." || C.message === "Skipping view transition because viewport size changed." || C.message === "Transition was aborted because of invalid state") && (C = null);
              }
            C !== null && b(C);
          } finally {
            n(), a(), o();
          }
        }
      ), z.finished.finally(function() {
        for (var C = 0; C < H.length; C++)
          H[C].cancel();
        O.__reactViewTransition === z && (O.__reactViewTransition = null), h();
      }), z;
    } catch {
      return n(), a(), o(), null;
    }
  }
  function wa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  wa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : K({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, wa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < l.length; a++) {
      var u = l[a].effect;
      u !== null && u.target === t && u.pseudoElement === e && n.push(l[a]);
    }
    return n;
  }, wa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function o1(t) {
    return {
      name: t,
      group: new wa("group", t),
      imagePair: new wa("image-pair", t),
      old: new wa("old", t),
      new: new wa("new", t)
    };
  }
  function xl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  xl.prototype.addEventListener = function(t, e, l) {
    var n = null, a = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (d1(u, t, e, l) === -1) {
        var o = this, h = e;
        l != null && typeof l != "boolean" && l.once === !0 && (h = function(b) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, b) : e.handleEvent(b);
        }), n !== null && (a = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = mu(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: h,
          cleanup: a
        }), m(
          this._fragmentFiber.child,
          !1,
          lm,
          t,
          h,
          n
        );
      }
      this._eventListeners = u;
    }
  };
  function lm(t, e, l, n) {
    return Q(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  xl.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = d1(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var u = a.cleanup;
      a = mu(a.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        nm,
        t,
        l,
        a
      ), n.splice(e, 1), u !== null && u();
    }
  };
  function nm(t, e, l, n) {
    return Q(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function mu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function s1(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function d1(t, e, l, n) {
    if (t.length === 0) return -1;
    n = s1(n);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === e && u.listener === l && s1(u.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  xl.prototype.dispatchEvent = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = Q(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var u = l[a];
          n.addEventListener(
            u.type,
            u.attachedListener,
            mu(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (a = 0; a < l.length; a++)
          u = l[a], n.removeEventListener(
            u.type,
            u.attachedListener,
            mu(u.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, xl.prototype.focus = function(t) {
    m(
      this._fragmentFiber.child,
      !0,
      h1,
      t,
      void 0,
      void 0
    );
  };
  function h1(t, e) {
    return t.tag === 6 ? !1 : (t = Q(t), gm(t, e));
  }
  xl.prototype.focusLast = function(t) {
    var e = [];
    m(
      this._fragmentFiber.child,
      !0,
      Bo,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !h1(e[l], t); l--) ;
  };
  function Bo(t, e) {
    return e.push(t), !1;
  }
  xl.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = Q(t), t = vi(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      am,
      t,
      void 0,
      void 0
    ));
  };
  function am(t, e) {
    return t.tag === 6 ? !1 : (t = Q(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  xl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      um,
      t,
      void 0,
      void 0
    );
  };
  function um(t, e) {
    return t.tag === 6 || (t = Q(t), e.observe(t)), !1;
  }
  xl.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        im,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Wl.length; l++) {
        var n = Wl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Wl[e++] = n;
      }
      Wl.length = e;
    }
  };
  function im(t, e) {
    return t.tag === 6 || (t = Q(t), e.unobserve(t)), !1;
  }
  var Wl = [], Yo = !1;
  function cm(t, e, l) {
    Wl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Yo || (Yo = !0, ym(function() {
      Yo = !1;
      var n = Wl;
      Wl = [];
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  xl.prototype.getClientRects = function() {
    var t = [];
    return m(
      this._fragmentFiber.child,
      !1,
      rm,
      t,
      void 0,
      void 0
    ), t;
  };
  function rm(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = Q(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  xl.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : Q(e).getRootNode(t);
  }, xl.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    m(
      this._fragmentFiber.child,
      !1,
      Bo,
      l,
      void 0,
      void 0
    );
    var n = Q(e);
    if (l.length === 0) {
      if (l = n, j(this._fragmentFiber)) {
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
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var a = n = l.compareDocumentPosition(t);
      return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = B(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = Q(l).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = Q(l[0]), a = Q(l[l.length - 1]);
    var u = j(this._fragmentFiber) ? e.parentElement : n;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), h = a.compareDocumentPosition(t), b = o & Node.DOCUMENT_POSITION_CONTAINED_BY || h & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return h = n && u && o & Node.DOCUMENT_POSITION_FOLLOWING && h & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || u && a === t || b || h ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !u && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || fm(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function fm(t, e, l, n, a) {
    var u = rt(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = a.ownerDocument, a === u || a === u.documentElement || a === u.body;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = $(
      l,
      u,
      nt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      W,
      u,
      l
    ), u = X, X = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === n) && (e = $(
      n,
      u,
      nt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      ot,
      u,
      n
    ), u = X, et = X = null, e = u !== null)), e) : !1;
  }
  function v1(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  xl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    m(
      this._fragmentFiber.child,
      !1,
      Bo,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = B(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || T(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = Q(n), v1(t, l);
        return;
      }
      if (n = Q(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var a = e[n];
      a.tag === 6 ? (a = Q(a), v1(a, l)) : Q(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function om(t, e) {
    return t = Q(t), g1(t, e), !1;
  }
  function g1(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function y1(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          mu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var o = 0, h = 0; h < Wl.length; h++) {
        var b = Wl[h];
        (b.fragmentInstance !== e || b.observer !== u || b.instance !== t) && (Wl[o++] = b);
      }
      Wl.length = o, u.observe(t);
    }), g1(t, e));
  }
  function sm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          mu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? cm(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Qo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Qo(l), ft(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function dm(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[w])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ql(t.nextSibling), t === null) break;
    }
    return null;
  }
  function hm(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ql(t.nextSibling), t === null)) return null;
    return t;
  }
  function m1(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ql(t.nextSibling), t === null)) return null;
    return t;
  }
  function Go(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ko(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function vm(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function Ql(t) {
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
  var Xo = null;
  function b1(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ql(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function S1(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function gm(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function ym(t) {
    u1(function() {
      u1(function(e) {
        return t(e);
      });
    });
  }
  function p1(t, e, l) {
    switch (e = vi(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function _1(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && It(t, e, n, null, Vy, a);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === nn && (t.onclick = null), ft(t);
  }
  function Vo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ft(t);
  }
  var Gl = /* @__PURE__ */ new Map(), E1 = /* @__PURE__ */ new Set();
  function gi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Nn = at.d;
  at.d = {
    f: mm,
    r: bm,
    D: Sm,
    C: pm,
    L: _m,
    m: Em,
    X: Cm,
    S: Tm,
    M: Am
  };
  function mm() {
    var t = Nn.f(), e = Vc();
    return t || e;
  }
  function bm(t) {
    var e = Lt(t);
    e !== null && e.tag === 5 && e.type === "form" ? Cd(e) : Nn.r(t);
  }
  var bu = typeof document > "u" ? null : document;
  function T1(t, e, l) {
    var n = bu;
    if (n && typeof e == "string" && e) {
      var a = Ll(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), E1.has(a) || (E1.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), $e(e, "link", t), Ue(e), n.head.appendChild(e)));
    }
  }
  function Sm(t) {
    Nn.D(t), T1("dns-prefetch", t, null);
  }
  function pm(t, e) {
    Nn.C(t, e), T1("preconnect", t, e);
  }
  function _m(t, e, l) {
    Nn.L(t, e, l);
    var n = bu;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + Ll(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + Ll(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + Ll(
        l.imageSizes
      ) + '"]')) : a += '[href="' + Ll(t) + '"]';
      var u = a;
      switch (e) {
        case "style":
          u = Su(t);
          break;
        case "script":
          u = pu(t);
      }
      if (!(Gl.has(u) || (t = K(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Gl.set(u, t), n.querySelector(a) !== null || e === "style" && n.querySelector(yi(u)) || e === "script" && n.querySelector(mi(u))))) {
        var o = n.createElement("link");
        $e(o, "link", t), e === "style" && (o[U] = !0, o.onload = o.onerror = function() {
          js(o);
        }), Ue(o), n.head.appendChild(o);
      }
    }
  }
  function Em(t, e) {
    Nn.m(t, e);
    var l = bu;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + Ll(n) + '"][href="' + Ll(t) + '"]', u = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = pu(t);
      }
      if (!Gl.has(u) && (t = K({ rel: "modulepreload", href: t }, e), Gl.set(u, t), l.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(mi(u)))
              return;
        }
        n = l.createElement("link"), $e(n, "link", t), Ue(n), l.head.appendChild(n);
      }
    }
  }
  function Tm(t, e, l) {
    Nn.S(t, e, l);
    var n = bu;
    if (n && t) {
      var a = Vl(n).hoistableStyles, u = Su(t);
      e = e || "default";
      var o = a.get(u);
      if (!o) {
        var h = { loading: 0, preload: null };
        if (o = n.querySelector(
          yi(u)
        ))
          h.loading = 5;
        else {
          t = K(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Gl.get(u)) && Zo(t, l);
          var b = o = n.createElement("link");
          Ue(b), $e(b, "link", t), b._p = new Promise(function(O, z) {
            b.onload = O, b.onerror = z;
          }), b.addEventListener("load", function() {
            h.loading |= 1;
          }), b.addEventListener("error", function() {
            h.loading |= 2;
          }), h.loading |= 4, Ic(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: h
        }, a.set(u, o);
      }
    }
  }
  function Cm(t, e) {
    Nn.X(t, e);
    var l = bu;
    if (l && t) {
      var n = Vl(l).hoistableScripts, a = pu(t), u = n.get(a);
      u || (u = l.querySelector(mi(a)), u || (t = K({ src: t, async: !0 }, e), (e = Gl.get(a)) && ko(t, e), u = l.createElement("script"), Ue(u), $e(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(a, u));
    }
  }
  function Am(t, e) {
    Nn.M(t, e);
    var l = bu;
    if (l && t) {
      var n = Vl(l).hoistableScripts, a = pu(t), u = n.get(a);
      u || (u = l.querySelector(mi(a)), u || (t = K({ src: t, async: !0, type: "module" }, e), (e = Gl.get(a)) && ko(t, e), u = l.createElement("script"), Ue(u), $e(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(a, u));
    }
  }
  function C1(t, e, l, n) {
    var a = (a = be.current) ? gi(a) : null;
    if (!a) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Su(l.href), e = Vl(
          a
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Su(l.href);
          var u = Vl(
            a
          ).hoistableStyles, o = u.get(t);
          if (o || (a = a.ownerDocument || a, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, o), (u = a.querySelector(
            yi(t)
          )) ? u._p || (o.instance = u, o.state.loading = 5) : (u = Gl.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Gl.set(t, u)), Om(
            a,
            t,
            u,
            o.state
          ))), e && n === null)
            throw Error(f(528, ""));
          return o;
        }
        if (e && n !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = pu(l), e = Vl(
          a
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function Su(t) {
    return 'href="' + Ll(t) + '"';
  }
  function yi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function A1(t) {
    return K({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Om(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[U] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[U] = !0, e.onload = e.onerror = js.bind(null, e), $e(e, "link", l), Ue(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function pu(t) {
    return '[src="' + Ll(t) + '"]';
  }
  function mi(t) {
    return "script[async]" + t;
  }
  function O1(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + Ll(l.href) + '"]'
          );
          if (n)
            return e.instance = n, Ue(n), n;
          var a = K({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), Ue(n), $e(n, "style", a), Ic(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = Su(l.href);
          var u = t.querySelector(
            yi(a)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Ue(u), u;
          n = A1(l), (a = Gl.get(a)) && Zo(n, a), u = (t.ownerDocument || t).createElement("link"), Ue(u);
          var o = u;
          return o._p = new Promise(function(h, b) {
            o.onload = h, o.onerror = b;
          }), $e(u, "link", n), e.state.loading |= 4, Ic(u, l.precedence, t), e.instance = u;
        case "script":
          return u = pu(l.src), (a = t.querySelector(
            mi(u)
          )) ? (e.instance = a, Ue(a), a) : (n = l, (a = Gl.get(u)) && (n = K({}, l), ko(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), Ue(a), $e(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Ic(n, l.precedence, t));
    return e.instance;
  }
  function Ic(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, u = a, o = 0; o < n.length; o++) {
      var h = n[o];
      if (h.dataset.precedence === e) u = h;
      else if (u !== a) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Zo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function ko(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Pc = null;
  function D1(t, e, l) {
    if (Pc === null) {
      var n = /* @__PURE__ */ new Map(), a = Pc = /* @__PURE__ */ new Map();
      a.set(l, n);
    } else
      a = Pc, n = a.get(l), n || (n = /* @__PURE__ */ new Map(), a.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
      var u = l[a];
      if (!(u[w] || u[pe] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = u.getAttribute(e) || "";
        o = t + o;
        var h = n.get(o);
        h ? h.push(u) : n.set(o, [u]);
      }
    }
    return n;
  }
  function Jo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Dm(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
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
  function N1(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function x1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function M1(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function z1(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += M1(e), t.suspenseyImages.push(e)), t = Mm.bind(t), e.decode().then(t, t));
  }
  function Nm(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var a = Su(n.href), u = e.querySelector(
          yi(a)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = bi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Ue(u);
          return;
        }
        u = e.ownerDocument || e, n = A1(n), (a = Gl.get(a)) && Zo(n, a), u = u.createElement("link"), Ue(u);
        var o = u;
        o._p = new Promise(function(h, b) {
          o.onload = h, o.onerror = b;
        }), $e(u, "link", n), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = bi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var tr = 0;
  function xm(t, e) {
    return t.stylesheets && t.count === 0 && lr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && lr(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && tr === 0 && (tr = 62500 * ky());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && lr(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > tr ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function R1(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) lr(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function bi() {
    this.count--, R1(this);
  }
  function Mm() {
    this.imgCount--, R1(this);
  }
  var er = null;
  function lr(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, er = /* @__PURE__ */ new Map(), e.forEach(zm, t), er = null, bi.call(t));
  }
  function zm(t, e) {
    if (!(e.state.loading & 4)) {
      var l = er.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), er.set(t, l);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < a.length; u++) {
          var o = a[u];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      a = e.instance, o = a.getAttribute("data-precedence"), u = l.get(o) || n, u === n && l.set(null, a), l.set(o, a), this.count++, n = bi.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), u ? u.parentNode.insertBefore(a, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var _u = {
    $$typeof: Yt,
    Provider: null,
    Consumer: null,
    _currentValue: Ie,
    _currentValue2: Ie,
    _threadCount: 0
  };
  function Rm(t, e, l, n, a, u, o, h, b) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Mu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mu(0), this.hiddenUpdates = Mu(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = u, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function w1(t, e, l, n, a, u, o, h, b, O, z, H) {
    return t = new Rm(
      t,
      e,
      l,
      o,
      b,
      O,
      z,
      H,
      h
    ), e = 1, u === !0 && (e |= 24), u = dl(3, null, null, e), t.current = u, u.stateNode = t, e = rf(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, df(u), t;
  }
  function L1(t) {
    return t ? (t = ka, t) : ka;
  }
  function U1(t, e, l, n, a, u) {
    a = L1(a), n.context === null ? n.context = a : n.pendingContext = a, n = Kn(e), n.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (n.callback = u), l = Xn(t, n, e), l !== null && (yl(l, t, e), $u(l, t, e));
  }
  function j1(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function $o(t, e) {
    j1(t, e), (t = t.alternate) && j1(t, e);
  }
  function q1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ya(t, 67108864);
      e !== null && yl(e, t, 67108864), $o(t, 67108864);
    }
  }
  function H1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Nl();
      e = qa(e);
      var l = ya(t, e);
      l !== null && yl(l, t, e), $o(t, e);
    }
  }
  var Eu = !0;
  function wm(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var u = at.p;
    try {
      at.p = 2, Fo(t, e, l, n);
    } finally {
      at.p = u, P.T = a;
    }
  }
  function Lm(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var u = at.p;
    try {
      at.p = 8, Fo(t, e, l, n);
    } finally {
      at.p = u, P.T = a;
    }
  }
  function Fo(t, e, l, n) {
    if (Eu) {
      var a = Wo(n);
      if (a === null)
        zo(
          t,
          e,
          n,
          nr,
          l
        ), Y1(t, n);
      else if (jm(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (Y1(t, n), e & 4 && -1 < Um.indexOf(t)) {
        for (; a !== null; ) {
          var u = Lt(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var o = oe(u.pendingLanes);
                  if (o !== 0) {
                    var h = u;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; o; ) {
                      var b = 1 << 31 - Ht(o);
                      h.entanglements[1] |= b, o &= ~b;
                    }
                    vn(u), (Xt & 6) === 0 && (Gc = Ct() + 500, si(0));
                  }
                }
                break;
              case 31:
              case 13:
                h = ya(u, 2), h !== null && yl(h, u, 2), Vc(), $o(u, 2);
            }
          if (u = Wo(n), u === null && zo(
            t,
            e,
            n,
            nr,
            l
          ), u === a) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else
        zo(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function Wo(t) {
    return t = Lr(t), Io(t);
  }
  var nr = null;
  function Io(t) {
    if (nr = null, t = rt(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = g(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = v(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return nr = t, null;
  }
  function B1(t) {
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
        switch (sl()) {
          case re:
            return 2;
          case qt:
            return 8;
          case ne:
          case Se:
            return 32;
          case Sl:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Po = !1, la = null, na = null, aa = null, Si = /* @__PURE__ */ new Map(), pi = /* @__PURE__ */ new Map(), ua = [], Um = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Y1(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        la = null;
        break;
      case "dragenter":
      case "dragleave":
        na = null;
        break;
      case "mouseover":
      case "mouseout":
        aa = null;
        break;
      case "pointerover":
      case "pointerout":
        Si.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pi.delete(e.pointerId);
    }
  }
  function _i(t, e, l, n, a, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: u,
      targetContainers: [a]
    }, e !== null && (e = Lt(e), e !== null && q1(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function jm(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return la = _i(
          la,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "dragenter":
        return na = _i(
          na,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "mouseover":
        return aa = _i(
          aa,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "pointerover":
        var u = a.pointerId;
        return Si.set(
          u,
          _i(
            Si.get(u) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return u = a.pointerId, pi.set(
          u,
          _i(
            pi.get(u) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Q1(t) {
    var e = rt(t.target);
    if (e !== null) {
      var l = d(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = g(l), e !== null) {
            t.blockedOn = e, Gi(t.priority, function() {
              H1(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = v(l), e !== null) {
            t.blockedOn = e, Gi(t.priority, function() {
              H1(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ar(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Wo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        wr = n, l.target.dispatchEvent(n), wr = null;
      } else
        return e = Lt(l), e !== null && q1(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function G1(t, e, l) {
    ar(t) && l.delete(e);
  }
  function qm() {
    Po = !1, la !== null && ar(la) && (la = null), na !== null && ar(na) && (na = null), aa !== null && ar(aa) && (aa = null), Si.forEach(G1), pi.forEach(G1);
  }
  function ur(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Po || (Po = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      qm
    )));
  }
  var ir = null;
  function K1(t) {
    ir !== t && (ir = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        ir === t && (ir = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], a = t[e + 2];
          if (typeof n != "function") {
            if (Io(n || l) === null)
              continue;
            break;
          }
          var u = Lt(l);
          u !== null && (t.splice(e, 3), e -= 3, wf(
            u,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function Tu(t) {
    function e(b) {
      return ur(b, t);
    }
    la !== null && ur(la, t), na !== null && ur(na, t), aa !== null && ur(aa, t), Si.forEach(e), pi.forEach(e);
    for (var l = 0; l < ua.length; l++) {
      var n = ua[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < ua.length && (l = ua[0], l.blockedOn === null); )
      Q1(l), l.blockedOn === null && ua.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], u = l[n + 1], o = a[el] || null;
        if (typeof u == "function")
          o || K1(l);
        else if (o) {
          var h = null;
          if (u && u.hasAttribute("formAction")) {
            if (a = u, o = u[el] || null)
              h = o.formAction;
            else if (Io(a) !== null) continue;
          } else h = o.action;
          typeof h == "function" ? l[n + 1] = h : (l.splice(n, 3), n -= 3), K1(l);
        }
      }
  }
  function X1() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(o) {
            return a = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function ts(t) {
    this._internalRoot = t;
  }
  cr.prototype.render = ts.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = Nl();
    U1(l, n, t, e, null, null);
  }, cr.prototype.unmount = ts.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      U1(t.current, 2, null, t, null, null), Vc(), e[Ln] = null;
    }
  };
  function cr(t) {
    this._internalRoot = t;
  }
  cr.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Qi();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ua.length && e !== 0 && e < ua[l].priority; l++) ;
      ua.splice(l, 0, t), l === 0 && Q1(t);
    }
  };
  var V1 = r.version;
  if (V1 !== "19.3.1")
    throw Error(
      f(
        527,
        V1,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = S(e), t = t !== null ? p(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Hm = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var rr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!rr.isDisabled && rr.supportsFiber)
      try {
        Le = rr.inject(
          Hm
        ), M = rr;
      } catch {
      }
  }
  return Ti.createRoot = function(t, e) {
    if (!s(t)) throw Error(f(299));
    var l = !1, n = "", a = Ld, u = Ud, o = jd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = w1(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      a,
      u,
      o,
      X1
    ), t[Ln] = e.current, Mo(t), new ts(e);
  }, Ti.hydrateRoot = function(t, e, l) {
    if (!s(t)) throw Error(f(299));
    var n = !1, a = "", u = Ld, o = Ud, h = jd, b = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (h = l.onRecoverableError), l.formState !== void 0 && (b = l.formState)), e = w1(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      a,
      b,
      u,
      o,
      h,
      X1
    ), e.context = L1(null), l = e.current, n = Nl(), n = qa(n), a = Kn(n), a.callback = null, Xn(l, a, n), l = n, e.current.lanes = l, wn(e, l), vn(e), t[Ln] = e.current, Mo(t), new cr(e);
  }, Ti.version = "19.3.1", Ti;
}
var ev;
function Fm() {
  if (ev) return ls.exports;
  ev = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (r) {
        console.error(r);
      }
  }
  return i(), ls.exports = $m(), ls.exports;
}
var Wm = Fm(), R = As();
const Ee = /* @__PURE__ */ Gm(R);
function Im(i) {
  return i !== null ? { comment: i, variations: [] } : { variations: [] };
}
function Pm(i, r, c, f, s) {
  const d = { move: i, variations: s };
  return r && (d.suffix = r), c && (d.nag = c), f !== null && (d.comment = f), d;
}
function t2(...i) {
  const [r, ...c] = i;
  let f = r;
  for (const s of c)
    s !== null && (f.variations = [s, ...s.variations], s.variations = [], f = s);
  return r;
}
function e2(i, r) {
  if (r.marker && r.marker.comment) {
    let c = r.root;
    for (; ; ) {
      const f = c.variations[0];
      if (!f) {
        c.comment = r.marker.comment;
        break;
      }
      c = f;
    }
  }
  return {
    headers: i,
    root: r.root,
    result: (r.marker && r.marker.result) ?? void 0
  };
}
function l2(i, r) {
  function c() {
    this.constructor = i;
  }
  c.prototype = r.prototype, i.prototype = new c();
}
function Au(i, r, c, f) {
  var s = Error.call(this, i);
  return Object.setPrototypeOf && Object.setPrototypeOf(s, Au.prototype), s.expected = r, s.found = c, s.location = f, s.name = "SyntaxError", s;
}
l2(Au, Error);
function cs(i, r, c) {
  return c = c || " ", i.length > r ? i : (r -= i.length, c += c.repeat(r), i + c.slice(0, r));
}
Au.prototype.format = function(i) {
  var r = "Error: " + this.message;
  if (this.location) {
    var c = null, f;
    for (f = 0; f < i.length; f++)
      if (i[f].source === this.location.source) {
        c = i[f].text.split(/\r\n|\n|\r/g);
        break;
      }
    var s = this.location.start, d = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(s) : s, g = this.location.source + ":" + d.line + ":" + d.column;
    if (c) {
      var v = this.location.end, y = cs("", d.line.toString().length, " "), S = c[s.line - 1], p = s.line === v.line ? v.column : S.length + 1, m = p - s.column || 1;
      r += `
 --> ` + g + `
` + y + ` |
` + d.line + " | " + S + `
` + y + " | " + cs("", s.column - 1, " ") + cs("", m, "^");
    } else
      r += `
 at ` + g;
  }
  return r;
};
Au.buildMessage = function(i, r) {
  var c = {
    literal: function(S) {
      return '"' + s(S.text) + '"';
    },
    class: function(S) {
      var p = S.parts.map(function(m) {
        return Array.isArray(m) ? d(m[0]) + "-" + d(m[1]) : d(m);
      });
      return "[" + (S.inverted ? "^" : "") + p.join("") + "]";
    },
    any: function() {
      return "any character";
    },
    end: function() {
      return "end of input";
    },
    other: function(S) {
      return S.description;
    }
  };
  function f(S) {
    return S.charCodeAt(0).toString(16).toUpperCase();
  }
  function s(S) {
    return S.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(p) {
      return "\\x0" + f(p);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(p) {
      return "\\x" + f(p);
    });
  }
  function d(S) {
    return S.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(p) {
      return "\\x0" + f(p);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(p) {
      return "\\x" + f(p);
    });
  }
  function g(S) {
    return c[S.type](S);
  }
  function v(S) {
    var p = S.map(g), m, T;
    if (p.sort(), p.length > 0) {
      for (m = 1, T = 1; m < p.length; m++)
        p[m - 1] !== p[m] && (p[T] = p[m], T++);
      p.length = T;
    }
    switch (p.length) {
      case 1:
        return p[0];
      case 2:
        return p[0] + " or " + p[1];
      default:
        return p.slice(0, -1).join(", ") + ", or " + p[p.length - 1];
    }
  }
  function y(S) {
    return S ? '"' + s(S) + '"' : "end of input";
  }
  return "Expected " + v(i) + " but " + y(r) + " found.";
};
function n2(i, r) {
  r = r !== void 0 ? r : {};
  var c = {}, f = r.grammarSource, s = { pgn: xu }, d = xu, g = "[", v = '"', y = "]", S = ".", p = "O-O-O", m = "O-O", T = "0-0-0", j = "0-0", B = "$", Y = "{", Q = "}", X = ";", et = "(", W = ")", ot = "1-0", nt = "0-1", $ = "1/2-1/2", K = "*", k = /^[a-zA-Z]/, yt = /^[^"]/, st = /^[0-9]/, dt = /^[.]/, xt = /^[a-zA-Z1-8\-=]/, it = /^[+#]/, Kt = /^[!?]/, Yt = /^[^}]/, J = /^[^\r\n]/, tt = /^[ \t\r\n]/, ht = oe("tag pair"), Tt = $t("[", !1), Dt = $t('"', !1), ve = $t("]", !1), te = oe("tag name"), Jt = fe([["a", "z"], ["A", "Z"]], !1, !1), E = oe("tag value"), G = fe(['"'], !0, !1), I = oe("move number"), V = fe([["0", "9"]], !1, !1), Nt = $t(".", !1), mt = fe(["."], !1, !1), bt = oe("standard algebraic notation"), P = $t("O-O-O", !1), at = $t("O-O", !1), Ie = $t("0-0-0", !1), Te = $t("0-0", !1), me = fe([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], !1, !1), ce = fe(["+", "#"], !1, !1), Vt = oe("suffix annotation"), zt = fe(["!", "?"], !1, !1), xe = oe("NAG"), de = $t("$", !1), be = oe("brace comment"), al = $t("{", !1), zl = fe(["}"], !0, !1), Qe = $t("}", !1), ml = oe("rest of line comment"), Pl = $t(";", !1), ul = fe(["\r", `
`], !0, !1), bl = oe("variation"), we = $t("(", !1), tn = $t(")", !1), Pe = oe("game termination marker"), Mn = $t("1-0", !1), zn = $t("0-1", !1), en = $t("1/2-1/2", !1), Xl = $t("*", !1), ln = oe("whitespace"), Zt = fe([" ", "	", "\r", `
`], !1, !1), ct = function(N, w) {
    return e2(N, w);
  }, Ct = function(N) {
    return Object.fromEntries(N);
  }, sl = function(N, w) {
    return [N, w];
  }, re = function(N, w) {
    return { root: N, marker: w };
  }, qt = function(N, w) {
    return t2(Im(N), ...w.flat());
  }, ne = function(N, w, U, ft, rt) {
    return Pm(N, w, U, ft, rt);
  }, Se = function(N) {
    return N;
  }, Sl = function(N) {
    return N.replace(/[\r\n]+/g, " ");
  }, tl = function(N) {
    return N.trim();
  }, Ge = function(N) {
    return N;
  }, Le = function(N, w) {
    return { result: N, comment: w };
  }, M = r.peg$currPos | 0, Qt = [{ line: 1, column: 1 }], Ht = M, Ke = r.peg$maxFailExpected || [], Z = r.peg$silentFails | 0, pl;
  if (r.startRule) {
    if (!(r.startRule in s))
      throw new Error(`Can't start parsing from rule "` + r.startRule + '".');
    d = s[r.startRule];
  }
  function $t(N, w) {
    return { type: "literal", text: N, ignoreCase: w };
  }
  function fe(N, w, U) {
    return { type: "class", parts: N, inverted: w, ignoreCase: U };
  }
  function Rl() {
    return { type: "end" };
  }
  function oe(N) {
    return { type: "other", description: N };
  }
  function da(N) {
    var w = Qt[N], U;
    if (w)
      return w;
    if (N >= Qt.length)
      U = Qt.length - 1;
    else
      for (U = N; !Qt[--U]; )
        ;
    for (w = Qt[U], w = {
      line: w.line,
      column: w.column
    }; U < N; )
      i.charCodeAt(U) === 10 ? (w.line++, w.column = 1) : w.column++, U++;
    return Qt[N] = w, w;
  }
  function Rn(N, w, U) {
    var ft = da(N), rt = da(w), Lt = {
      source: f,
      start: {
        offset: N,
        line: ft.line,
        column: ft.column
      },
      end: {
        offset: w,
        line: rt.line,
        column: rt.column
      }
    };
    return Lt;
  }
  function vt(N) {
    M < Ht || (M > Ht && (Ht = M, Ke = []), Ke.push(N));
  }
  function Or(N, w, U) {
    return new Au(
      Au.buildMessage(N, w),
      N,
      w,
      U
    );
  }
  function xu() {
    var N, w, U;
    return N = M, w = Mu(), U = Yi(), N = ct(w, U), N;
  }
  function Mu() {
    var N, w, U;
    for (N = M, w = [], U = wn(); U !== c; )
      w.push(U), U = wn();
    return U = Xe(), N = Ct(w), N;
  }
  function wn() {
    var N, w, U, ft, rt, Lt, _l;
    return Z++, N = M, Xe(), i.charCodeAt(M) === 91 ? (w = g, M++) : (w = c, Z === 0 && vt(Tt)), w !== c ? (Xe(), U = Dr(), U !== c ? (Xe(), i.charCodeAt(M) === 34 ? (ft = v, M++) : (ft = c, Z === 0 && vt(Dt)), ft !== c ? (rt = Bi(), i.charCodeAt(M) === 34 ? (Lt = v, M++) : (Lt = c, Z === 0 && vt(Dt)), Lt !== c ? (Xe(), i.charCodeAt(M) === 93 ? (_l = y, M++) : (_l = c, Z === 0 && vt(ve)), _l !== c ? N = sl(U, rt) : (M = N, N = c)) : (M = N, N = c)) : (M = N, N = c)) : (M = N, N = c)) : (M = N, N = c), Z--, N === c && Z === 0 && vt(ht), N;
  }
  function Dr() {
    var N, w, U;
    if (Z++, N = M, w = [], U = i.charAt(M), k.test(U) ? M++ : (U = c, Z === 0 && vt(Jt)), U !== c)
      for (; U !== c; )
        w.push(U), U = i.charAt(M), k.test(U) ? M++ : (U = c, Z === 0 && vt(Jt));
    else
      w = c;
    return w !== c ? N = i.substring(N, M) : N = w, Z--, N === c && (w = c, Z === 0 && vt(te)), N;
  }
  function Bi() {
    var N, w, U;
    for (Z++, N = M, w = [], U = i.charAt(M), yt.test(U) ? M++ : (U = c, Z === 0 && vt(G)); U !== c; )
      w.push(U), U = i.charAt(M), yt.test(U) ? M++ : (U = c, Z === 0 && vt(G));
    return N = i.substring(N, M), Z--, w = c, Z === 0 && vt(E), N;
  }
  function Yi() {
    var N, w, U;
    return N = M, w = zu(), Xe(), U = Nr(), U === c && (U = null), Xe(), N = re(w, U), N;
  }
  function zu() {
    var N, w, U, ft;
    for (N = M, w = pe(), w === c && (w = null), U = [], ft = qa(); ft !== c; )
      U.push(ft), ft = qa();
    return N = qt(w, U), N;
  }
  function qa() {
    var N, w, U, ft, rt, Lt, _l, Vl;
    if (N = M, Xe(), Ru(), Xe(), w = Qi(), w !== c) {
      for (U = Gi(), U === c && (U = null), ft = [], rt = wl(); rt !== c; )
        ft.push(rt), rt = wl();
      for (rt = Xe(), Lt = pe(), Lt === c && (Lt = null), _l = [], Vl = wu(); Vl !== c; )
        _l.push(Vl), Vl = wu();
      N = ne(w, U, ft, Lt, _l);
    } else
      M = N, N = c;
    return N;
  }
  function Ru() {
    var N, w, U, ft, rt, Lt;
    for (Z++, N = M, w = [], U = i.charAt(M), st.test(U) ? M++ : (U = c, Z === 0 && vt(V)); U !== c; )
      w.push(U), U = i.charAt(M), st.test(U) ? M++ : (U = c, Z === 0 && vt(V));
    if (i.charCodeAt(M) === 46 ? (U = S, M++) : (U = c, Z === 0 && vt(Nt)), U !== c) {
      for (ft = Xe(), rt = [], Lt = i.charAt(M), dt.test(Lt) ? M++ : (Lt = c, Z === 0 && vt(mt)); Lt !== c; )
        rt.push(Lt), Lt = i.charAt(M), dt.test(Lt) ? M++ : (Lt = c, Z === 0 && vt(mt));
      w = [w, U, ft, rt], N = w;
    } else
      M = N, N = c;
    return Z--, N === c && (w = c, Z === 0 && vt(I)), N;
  }
  function Qi() {
    var N, w, U, ft, rt, Lt;
    if (Z++, N = M, w = M, i.substr(M, 5) === p ? (U = p, M += 5) : (U = c, Z === 0 && vt(P)), U === c && (i.substr(M, 3) === m ? (U = m, M += 3) : (U = c, Z === 0 && vt(at)), U === c && (i.substr(M, 5) === T ? (U = T, M += 5) : (U = c, Z === 0 && vt(Ie)), U === c && (i.substr(M, 3) === j ? (U = j, M += 3) : (U = c, Z === 0 && vt(Te)), U === c))))
      if (U = M, ft = i.charAt(M), k.test(ft) ? M++ : (ft = c, Z === 0 && vt(Jt)), ft !== c) {
        if (rt = [], Lt = i.charAt(M), xt.test(Lt) ? M++ : (Lt = c, Z === 0 && vt(me)), Lt !== c)
          for (; Lt !== c; )
            rt.push(Lt), Lt = i.charAt(M), xt.test(Lt) ? M++ : (Lt = c, Z === 0 && vt(me));
        else
          rt = c;
        rt !== c ? (ft = [ft, rt], U = ft) : (M = U, U = c);
      } else
        M = U, U = c;
    return U !== c ? (ft = i.charAt(M), it.test(ft) ? M++ : (ft = c, Z === 0 && vt(ce)), ft === c && (ft = null), U = [U, ft], w = U) : (M = w, w = c), w !== c ? N = i.substring(N, M) : N = w, Z--, N === c && (w = c, Z === 0 && vt(bt)), N;
  }
  function Gi() {
    var N, w, U;
    for (Z++, N = M, w = [], U = i.charAt(M), Kt.test(U) ? M++ : (U = c, Z === 0 && vt(zt)); U !== c; )
      w.push(U), w.length >= 2 ? U = c : (U = i.charAt(M), Kt.test(U) ? M++ : (U = c, Z === 0 && vt(zt)));
    return w.length < 1 ? (M = N, N = c) : N = w, Z--, N === c && (w = c, Z === 0 && vt(Vt)), N;
  }
  function wl() {
    var N, w, U, ft, rt;
    if (Z++, N = M, Xe(), i.charCodeAt(M) === 36 ? (w = B, M++) : (w = c, Z === 0 && vt(de)), w !== c) {
      if (U = M, ft = [], rt = i.charAt(M), st.test(rt) ? M++ : (rt = c, Z === 0 && vt(V)), rt !== c)
        for (; rt !== c; )
          ft.push(rt), rt = i.charAt(M), st.test(rt) ? M++ : (rt = c, Z === 0 && vt(V));
      else
        ft = c;
      ft !== c ? U = i.substring(U, M) : U = ft, U !== c ? N = Se(U) : (M = N, N = c);
    } else
      M = N, N = c;
    return Z--, N === c && Z === 0 && vt(xe), N;
  }
  function pe() {
    var N;
    return N = el(), N === c && (N = Ln()), N;
  }
  function el() {
    var N, w, U, ft, rt;
    if (Z++, N = M, i.charCodeAt(M) === 123 ? (w = Y, M++) : (w = c, Z === 0 && vt(al)), w !== c) {
      for (U = M, ft = [], rt = i.charAt(M), Yt.test(rt) ? M++ : (rt = c, Z === 0 && vt(zl)); rt !== c; )
        ft.push(rt), rt = i.charAt(M), Yt.test(rt) ? M++ : (rt = c, Z === 0 && vt(zl));
      U = i.substring(U, M), i.charCodeAt(M) === 125 ? (ft = Q, M++) : (ft = c, Z === 0 && vt(Qe)), ft !== c ? N = Sl(U) : (M = N, N = c);
    } else
      M = N, N = c;
    return Z--, N === c && (w = c, Z === 0 && vt(be)), N;
  }
  function Ln() {
    var N, w, U, ft, rt;
    if (Z++, N = M, i.charCodeAt(M) === 59 ? (w = X, M++) : (w = c, Z === 0 && vt(Pl)), w !== c) {
      for (U = M, ft = [], rt = i.charAt(M), J.test(rt) ? M++ : (rt = c, Z === 0 && vt(ul)); rt !== c; )
        ft.push(rt), rt = i.charAt(M), J.test(rt) ? M++ : (rt = c, Z === 0 && vt(ul));
      U = i.substring(U, M), N = tl(U);
    } else
      M = N, N = c;
    return Z--, N === c && (w = c, Z === 0 && vt(ml)), N;
  }
  function wu() {
    var N, w, U, ft;
    return Z++, N = M, Xe(), i.charCodeAt(M) === 40 ? (w = et, M++) : (w = c, Z === 0 && vt(we)), w !== c ? (U = zu(), U !== c ? (Xe(), i.charCodeAt(M) === 41 ? (ft = W, M++) : (ft = c, Z === 0 && vt(tn)), ft !== c ? N = Ge(U) : (M = N, N = c)) : (M = N, N = c)) : (M = N, N = c), Z--, N === c && Z === 0 && vt(bl), N;
  }
  function Nr() {
    var N, w, U;
    return Z++, N = M, i.substr(M, 3) === ot ? (w = ot, M += 3) : (w = c, Z === 0 && vt(Mn)), w === c && (i.substr(M, 3) === nt ? (w = nt, M += 3) : (w = c, Z === 0 && vt(zn)), w === c && (i.substr(M, 7) === $ ? (w = $, M += 7) : (w = c, Z === 0 && vt(en)), w === c && (i.charCodeAt(M) === 42 ? (w = K, M++) : (w = c, Z === 0 && vt(Xl))))), w !== c ? (Xe(), U = pe(), U === c && (U = null), N = Le(w, U)) : (M = N, N = c), Z--, N === c && (w = c, Z === 0 && vt(Pe)), N;
  }
  function Xe() {
    var N, w;
    for (Z++, N = [], w = i.charAt(M), tt.test(w) ? M++ : (w = c, Z === 0 && vt(Zt)); w !== c; )
      N.push(w), w = i.charAt(M), tt.test(w) ? M++ : (w = c, Z === 0 && vt(Zt));
    return Z--, w = c, Z === 0 && vt(ln), N;
  }
  if (pl = d(), r.peg$library)
    return (
      /** @type {any} */
      {
        peg$result: pl,
        peg$currPos: M,
        peg$FAILED: c,
        peg$maxFailExpected: Ke,
        peg$maxFailPos: Ht
      }
    );
  if (pl !== c && M === i.length)
    return pl;
  throw pl !== c && M < i.length && vt(Rl()), Or(
    Ke,
    Ht < i.length ? i.charAt(Ht) : null,
    Ht < i.length ? Rn(Ht, Ht + 1) : Rn(Ht, Ht)
  );
}
/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */
const dr = 0xffffffffffffffffn;
function rs(i, r) {
  return (i << r | i >> 64n - r) & 0xffffffffffffffffn;
}
function lv(i, r) {
  return i * r & dr;
}
function a2(i) {
  return function() {
    let r = BigInt(i & dr), c = BigInt(i >> 64n & dr);
    const f = lv(rs(lv(r, 5n), 7n), 9n);
    return c ^= r, r = (rs(r, 24n) ^ c ^ c << 16n) & dr, c = rs(c, 37n), i = c << 64n | r, f;
  };
}
const pr = a2(0xa187eb39cdcaed8f31c4b365b102e01en), u2 = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => pr()))), i2 = Array.from({ length: 8 }, () => pr()), c2 = Array.from({ length: 16 }, () => pr()), fs = pr(), nl = "w", Ml = "b", Ne = "p", Ss = "n", hr = "b", Ai = "r", oa = "q", ze = "k", os = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
class fr {
  constructor(r, c) {
    ie(this, "color");
    ie(this, "from");
    ie(this, "to");
    ie(this, "piece");
    ie(this, "captured");
    ie(this, "promotion");
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    ie(this, "flags");
    ie(this, "san");
    ie(this, "lan");
    ie(this, "before");
    ie(this, "after");
    const { color: f, piece: s, from: d, to: g, flags: v, captured: y, promotion: S } = c, p = Be(d), m = Be(g);
    this.color = f, this.piece = s, this.from = p, this.to = m, this.san = r._moveToSan(c, r._moves({ legal: !0 })), this.lan = p + m, this.before = r.fen(), r._makeMove(c), this.after = r.fen(), r._undoMove(), this.flags = "";
    for (const T in Et)
      Et[T] & v && (this.flags += La[T]);
    y && (this.captured = y), S && (this.promotion = S, this.lan += S);
  }
  isCapture() {
    return this.flags.indexOf(La.CAPTURE) > -1;
  }
  isPromotion() {
    return this.flags.indexOf(La.PROMOTION) > -1;
  }
  isEnPassant() {
    return this.flags.indexOf(La.EP_CAPTURE) > -1;
  }
  isKingsideCastle() {
    return this.flags.indexOf(La.KSIDE_CASTLE) > -1;
  }
  isQueensideCastle() {
    return this.flags.indexOf(La.QSIDE_CASTLE) > -1;
  }
  isBigPawn() {
    return this.flags.indexOf(La.BIG_PAWN) > -1;
  }
}
const We = -1, La = {
  NORMAL: "n",
  CAPTURE: "c",
  BIG_PAWN: "b",
  EP_CAPTURE: "e",
  PROMOTION: "p",
  KSIDE_CASTLE: "k",
  QSIDE_CASTLE: "q",
  NULL_MOVE: "-"
}, Et = {
  NORMAL: 1,
  CAPTURE: 2,
  BIG_PAWN: 4,
  EP_CAPTURE: 8,
  PROMOTION: 16,
  KSIDE_CASTLE: 32,
  QSIDE_CASTLE: 64,
  NULL_MOVE: 128
}, ps = {
  Event: "?",
  Site: "?",
  Date: "????.??.??",
  Round: "?",
  White: "?",
  Black: "?",
  Result: "*"
}, r2 = {
  WhiteTitle: null,
  BlackTitle: null,
  WhiteElo: null,
  BlackElo: null,
  WhiteUSCF: null,
  BlackUSCF: null,
  WhiteNA: null,
  BlackNA: null,
  WhiteType: null,
  BlackType: null,
  EventDate: null,
  EventSponsor: null,
  Section: null,
  Stage: null,
  Board: null,
  Opening: null,
  Variation: null,
  SubVariation: null,
  ECO: null,
  NIC: null,
  Time: null,
  UTCTime: null,
  UTCDate: null,
  TimeControl: null,
  SetUp: null,
  FEN: null,
  Termination: null,
  Annotator: null,
  Mode: null,
  PlyCount: null
}, f2 = {
  ...ps,
  ...r2
}, pt = {
  a8: 0,
  b8: 1,
  c8: 2,
  d8: 3,
  e8: 4,
  f8: 5,
  g8: 6,
  h8: 7,
  a7: 16,
  b7: 17,
  c7: 18,
  d7: 19,
  e7: 20,
  f7: 21,
  g7: 22,
  h7: 23,
  a6: 32,
  b6: 33,
  c6: 34,
  d6: 35,
  e6: 36,
  f6: 37,
  g6: 38,
  h6: 39,
  a5: 48,
  b5: 49,
  c5: 50,
  d5: 51,
  e5: 52,
  f5: 53,
  g5: 54,
  h5: 55,
  a4: 64,
  b4: 65,
  c4: 66,
  d4: 67,
  e4: 68,
  f4: 69,
  g4: 70,
  h4: 71,
  a3: 80,
  b3: 81,
  c3: 82,
  d3: 83,
  e3: 84,
  f3: 85,
  g3: 86,
  h3: 87,
  a2: 96,
  b2: 97,
  c2: 98,
  d2: 99,
  e2: 100,
  f2: 101,
  g2: 102,
  h2: 103,
  a1: 112,
  b1: 113,
  c1: 114,
  d1: 115,
  e1: 116,
  f1: 117,
  g1: 118,
  h1: 119
}, ss = {
  b: [16, 32, 17, 15],
  w: [-16, -32, -17, -15]
}, nv = {
  n: [-18, -33, -31, -14, 18, 33, 31, 14],
  b: [-17, -15, 17, 15],
  r: [-16, 1, 16, -1],
  q: [-17, -16, -15, 1, 17, 16, 15, -1],
  k: [-17, -16, -15, 1, 17, 16, 15, -1]
}, o2 = [
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  24,
  24,
  24,
  24,
  24,
  56,
  0,
  56,
  24,
  24,
  24,
  24,
  24,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  2,
  53,
  56,
  53,
  2,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  2,
  24,
  2,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  24,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  20,
  0,
  0,
  20,
  0,
  0,
  0,
  0,
  0,
  0,
  24,
  0,
  0,
  0,
  0,
  0,
  0,
  20
], s2 = [
  17,
  0,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  0,
  16,
  0,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  0,
  16,
  0,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  0,
  16,
  0,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  17,
  16,
  15,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  -16,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  -16,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  -16,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  -17,
  0,
  0,
  -15,
  0,
  0,
  0,
  0,
  0,
  0,
  -16,
  0,
  0,
  0,
  0,
  0,
  0,
  -17
], d2 = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 }, h2 = "pnbrqkPNBRQK", av = [Ss, hr, Ai, oa], v2 = 7, g2 = 6, y2 = 1, m2 = 0, or = {
  [ze]: Et.KSIDE_CASTLE,
  [oa]: Et.QSIDE_CASTLE
}, ca = {
  w: [
    { square: pt.a1, flag: Et.QSIDE_CASTLE },
    { square: pt.h1, flag: Et.KSIDE_CASTLE }
  ],
  b: [
    { square: pt.a8, flag: Et.QSIDE_CASTLE },
    { square: pt.h8, flag: Et.KSIDE_CASTLE }
  ]
}, b2 = { b: y2, w: g2 }, ds = "--";
function ja(i) {
  return i >> 4;
}
function Mi(i) {
  return i & 15;
}
function Tv(i) {
  return "0123456789".indexOf(i) !== -1;
}
function Be(i) {
  const r = Mi(i), c = ja(i);
  return "abcdefgh".substring(r, r + 1) + "87654321".substring(c, c + 1);
}
function Ci(i) {
  return i === nl ? Ml : nl;
}
function S2(i) {
  const r = i.split(/\s+/);
  if (r.length !== 6)
    return {
      ok: !1,
      error: "Invalid FEN: must contain six space-delimited fields"
    };
  const c = parseInt(r[5], 10);
  if (isNaN(c) || c <= 0)
    return {
      ok: !1,
      error: "Invalid FEN: move number must be a positive integer"
    };
  const f = parseInt(r[4], 10);
  if (isNaN(f) || f < 0)
    return {
      ok: !1,
      error: "Invalid FEN: half move counter number must be a non-negative integer"
    };
  if (!/^(-|[abcdefgh][36])$/.test(r[3]))
    return { ok: !1, error: "Invalid FEN: en-passant square is invalid" };
  if (/[^kKqQ-]/.test(r[2]))
    return { ok: !1, error: "Invalid FEN: castling availability is invalid" };
  if (!/^(w|b)$/.test(r[1]))
    return { ok: !1, error: "Invalid FEN: side-to-move is invalid" };
  const s = r[0].split("/");
  if (s.length !== 8)
    return {
      ok: !1,
      error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
    };
  for (let g = 0; g < s.length; g++) {
    let v = 0, y = !1;
    for (let S = 0; S < s[g].length; S++)
      if (Tv(s[g][S])) {
        if (y)
          return {
            ok: !1,
            error: "Invalid FEN: piece data is invalid (consecutive number)"
          };
        v += parseInt(s[g][S], 10), y = !0;
      } else {
        if (!/^[prnbqkPRNBQK]$/.test(s[g][S]))
          return {
            ok: !1,
            error: "Invalid FEN: piece data is invalid (invalid piece)"
          };
        v += 1, y = !1;
      }
    if (v !== 8)
      return {
        ok: !1,
        error: "Invalid FEN: piece data is invalid (too many squares in rank)"
      };
  }
  if (r[3][1] == "3" && r[1] == "w" || r[3][1] == "6" && r[1] == "b")
    return { ok: !1, error: "Invalid FEN: illegal en-passant square" };
  const d = [
    { color: "white", regex: /K/g },
    { color: "black", regex: /k/g }
  ];
  for (const { color: g, regex: v } of d) {
    if (!v.test(r[0]))
      return { ok: !1, error: `Invalid FEN: missing ${g} king` };
    if ((r[0].match(v) || []).length > 1)
      return { ok: !1, error: `Invalid FEN: too many ${g} kings` };
  }
  return Array.from(s[0] + s[7]).some((g) => g.toUpperCase() === "P") ? {
    ok: !1,
    error: "Invalid FEN: some pawns are on the edge rows"
  } : { ok: !0 };
}
function p2(i, r) {
  const c = i.from, f = i.to, s = i.piece;
  let d = 0, g = 0, v = 0;
  for (let y = 0, S = r.length; y < S; y++) {
    const p = r[y].from, m = r[y].to, T = r[y].piece;
    s === T && c !== p && f === m && (d++, ja(c) === ja(p) && g++, Mi(c) === Mi(p) && v++);
  }
  return d > 0 ? g > 0 && v > 0 ? Be(c) : v > 0 ? Be(c).charAt(1) : Be(c).charAt(0) : "";
}
function ra(i, r, c, f, s, d = void 0, g = Et.NORMAL) {
  const v = ja(f);
  if (s === Ne && (v === v2 || v === m2))
    for (let y = 0; y < av.length; y++) {
      const S = av[y];
      i.push({
        color: r,
        from: c,
        to: f,
        piece: s,
        captured: d,
        promotion: S,
        flags: g | Et.PROMOTION
      });
    }
  else
    i.push({
      color: r,
      from: c,
      to: f,
      piece: s,
      captured: d,
      flags: g
    });
}
function uv(i) {
  let r = i.charAt(0);
  return r >= "a" && r <= "h" ? i.match(/[a-h]\d.*[a-h]\d/) ? void 0 : Ne : (r = r.toLowerCase(), r === "o" ? ze : r);
}
function hs(i) {
  return i.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
}
class _2 {
  constructor(r = os, { skipValidation: c = !1 } = {}) {
    ie(this, "_board", new Array(128));
    ie(this, "_turn", nl);
    ie(this, "_header", {});
    ie(this, "_kings", { w: We, b: We });
    ie(this, "_epSquare", -1);
    ie(this, "_halfMoves", 0);
    ie(this, "_moveNumber", 0);
    ie(this, "_history", []);
    ie(this, "_comments", {});
    ie(this, "_castling", { w: 0, b: 0 });
    ie(this, "_hash", 0n);
    // tracks number of times a position has been seen for repetition checking
    ie(this, "_positionCount", /* @__PURE__ */ new Map());
    this.load(r, { skipValidation: c });
  }
  clear({ preserveHeaders: r = !1 } = {}) {
    this._board = new Array(128), this._kings = { w: We, b: We }, this._turn = nl, this._castling = { w: 0, b: 0 }, this._epSquare = We, this._halfMoves = 0, this._moveNumber = 1, this._history = [], this._comments = {}, this._header = r ? this._header : { ...f2 }, this._hash = this._computeHash(), this._positionCount = /* @__PURE__ */ new Map(), this._header.SetUp = null, this._header.FEN = null;
  }
  load(r, { skipValidation: c = !1, preserveHeaders: f = !1 } = {}) {
    let s = r.split(/\s+/);
    if (s.length >= 2 && s.length < 6) {
      const v = ["-", "-", "0", "1"];
      r = s.concat(v.slice(-(6 - s.length))).join(" ");
    }
    if (s = r.split(/\s+/), !c) {
      const { ok: v, error: y } = S2(r);
      if (!v)
        throw new Error(y);
    }
    const d = s[0];
    let g = 0;
    this.clear({ preserveHeaders: f });
    for (let v = 0; v < d.length; v++) {
      const y = d.charAt(v);
      if (y === "/")
        g += 8;
      else if (Tv(y))
        g += parseInt(y, 10);
      else {
        const S = y < "a" ? nl : Ml;
        this._put({ type: y.toLowerCase(), color: S }, Be(g)), g++;
      }
    }
    this._turn = s[1], s[2].indexOf("K") > -1 && (this._castling.w |= Et.KSIDE_CASTLE), s[2].indexOf("Q") > -1 && (this._castling.w |= Et.QSIDE_CASTLE), s[2].indexOf("k") > -1 && (this._castling.b |= Et.KSIDE_CASTLE), s[2].indexOf("q") > -1 && (this._castling.b |= Et.QSIDE_CASTLE), this._epSquare = s[3] === "-" ? We : pt[s[3]], this._halfMoves = parseInt(s[4], 10), this._moveNumber = parseInt(s[5], 10), this._hash = this._computeHash(), this._updateSetup(r), this._incPositionCount();
  }
  fen({ forceEnpassantSquare: r = !1 } = {}) {
    var g, v;
    let c = 0, f = "";
    for (let y = pt.a8; y <= pt.h1; y++) {
      if (this._board[y]) {
        c > 0 && (f += c, c = 0);
        const { color: S, type: p } = this._board[y];
        f += S === nl ? p.toUpperCase() : p.toLowerCase();
      } else
        c++;
      y + 1 & 136 && (c > 0 && (f += c), y !== pt.h1 && (f += "/"), c = 0, y += 8);
    }
    let s = "";
    this._castling[nl] & Et.KSIDE_CASTLE && (s += "K"), this._castling[nl] & Et.QSIDE_CASTLE && (s += "Q"), this._castling[Ml] & Et.KSIDE_CASTLE && (s += "k"), this._castling[Ml] & Et.QSIDE_CASTLE && (s += "q"), s = s || "-";
    let d = "-";
    if (this._epSquare !== We)
      if (r)
        d = Be(this._epSquare);
      else {
        const y = this._epSquare + (this._turn === nl ? 16 : -16), S = [y + 1, y - 1];
        for (const p of S) {
          if (p & 136)
            continue;
          const m = this._turn;
          if (((g = this._board[p]) == null ? void 0 : g.color) === m && ((v = this._board[p]) == null ? void 0 : v.type) === Ne) {
            this._makeMove({
              color: m,
              from: p,
              to: this._epSquare,
              piece: Ne,
              captured: Ne,
              flags: Et.EP_CAPTURE
            });
            const T = !this._isKingAttacked(m);
            if (this._undoMove(), T) {
              d = Be(this._epSquare);
              break;
            }
          }
        }
      }
    return [
      f,
      this._turn,
      s,
      d,
      this._halfMoves,
      this._moveNumber
    ].join(" ");
  }
  _pieceKey(r) {
    if (!this._board[r])
      return 0n;
    const { color: c, type: f } = this._board[r], s = {
      w: 0,
      b: 1
    }[c], d = {
      p: 0,
      n: 1,
      b: 2,
      r: 3,
      q: 4,
      k: 5
    }[f];
    return u2[s][d][r];
  }
  _epKey() {
    return this._epSquare === We ? 0n : i2[this._epSquare & 7];
  }
  _castlingKey() {
    const r = this._castling.w >> 5 | this._castling.b >> 3;
    return c2[r];
  }
  _computeHash() {
    let r = 0n;
    for (let c = pt.a8; c <= pt.h1; c++) {
      if (c & 136) {
        c += 7;
        continue;
      }
      this._board[c] && (r ^= this._pieceKey(c));
    }
    return r ^= this._epKey(), r ^= this._castlingKey(), this._turn === "b" && (r ^= fs), r;
  }
  /*
   * Called when the initial board setup is changed with put() or remove().
   * modifies the SetUp and FEN properties of the header object. If the FEN
   * is equal to the default position, the SetUp and FEN are deleted the setup
   * is only updated if history.length is zero, ie moves haven't been made.
   */
  _updateSetup(r) {
    this._history.length > 0 || (r !== os ? (this._header.SetUp = "1", this._header.FEN = r) : (this._header.SetUp = null, this._header.FEN = null));
  }
  reset() {
    this.load(os);
  }
  get(r) {
    return this._board[pt[r]];
  }
  findPiece(r) {
    var f;
    const c = [];
    for (let s = pt.a8; s <= pt.h1; s++) {
      if (s & 136) {
        s += 7;
        continue;
      }
      !this._board[s] || ((f = this._board[s]) == null ? void 0 : f.color) !== r.color || this._board[s].color === r.color && this._board[s].type === r.type && c.push(Be(s));
    }
    return c;
  }
  put({ type: r, color: c }, f) {
    return this._put({ type: r, color: c }, f) ? (this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), !0) : !1;
  }
  _set(r, c) {
    this._hash ^= this._pieceKey(r), this._board[r] = c, this._hash ^= this._pieceKey(r);
  }
  _put({ type: r, color: c }, f) {
    if (h2.indexOf(r.toLowerCase()) === -1 || !(f in pt))
      return !1;
    const s = pt[f];
    if (r == ze && !(this._kings[c] == We || this._kings[c] == s))
      return !1;
    const d = this._board[s];
    return d && d.type === ze && (this._kings[d.color] = We), this._set(s, { type: r, color: c }), r === ze && (this._kings[c] = s), !0;
  }
  _clear(r) {
    this._hash ^= this._pieceKey(r), delete this._board[r];
  }
  remove(r) {
    const c = this.get(r);
    return this._clear(pt[r]), c && c.type === ze && (this._kings[c.color] = We), this._updateCastlingRights(), this._updateEnPassantSquare(), this._updateSetup(this.fen()), c;
  }
  _updateCastlingRights() {
    var f, s, d, g, v, y, S, p, m, T, j, B;
    this._hash ^= this._castlingKey();
    const r = ((f = this._board[pt.e1]) == null ? void 0 : f.type) === ze && ((s = this._board[pt.e1]) == null ? void 0 : s.color) === nl, c = ((d = this._board[pt.e8]) == null ? void 0 : d.type) === ze && ((g = this._board[pt.e8]) == null ? void 0 : g.color) === Ml;
    (!r || ((v = this._board[pt.a1]) == null ? void 0 : v.type) !== Ai || ((y = this._board[pt.a1]) == null ? void 0 : y.color) !== nl) && (this._castling.w &= -65), (!r || ((S = this._board[pt.h1]) == null ? void 0 : S.type) !== Ai || ((p = this._board[pt.h1]) == null ? void 0 : p.color) !== nl) && (this._castling.w &= -33), (!c || ((m = this._board[pt.a8]) == null ? void 0 : m.type) !== Ai || ((T = this._board[pt.a8]) == null ? void 0 : T.color) !== Ml) && (this._castling.b &= -65), (!c || ((j = this._board[pt.h8]) == null ? void 0 : j.type) !== Ai || ((B = this._board[pt.h8]) == null ? void 0 : B.color) !== Ml) && (this._castling.b &= -33), this._hash ^= this._castlingKey();
  }
  _updateEnPassantSquare() {
    var d, g;
    if (this._epSquare === We)
      return;
    const r = this._epSquare + (this._turn === nl ? -16 : 16), c = this._epSquare + (this._turn === nl ? 16 : -16), f = [c + 1, c - 1];
    if (this._board[r] !== null || this._board[this._epSquare] !== null || ((d = this._board[c]) == null ? void 0 : d.color) !== Ci(this._turn) || ((g = this._board[c]) == null ? void 0 : g.type) !== Ne) {
      this._hash ^= this._epKey(), this._epSquare = We;
      return;
    }
    const s = (v) => {
      var y, S;
      return !(v & 136) && ((y = this._board[v]) == null ? void 0 : y.color) === this._turn && ((S = this._board[v]) == null ? void 0 : S.type) === Ne;
    };
    f.some(s) || (this._hash ^= this._epKey(), this._epSquare = We);
  }
  _attacked(r, c, f) {
    const s = [];
    for (let d = pt.a8; d <= pt.h1; d++) {
      if (d & 136) {
        d += 7;
        continue;
      }
      if (this._board[d] === void 0 || this._board[d].color !== r)
        continue;
      const g = this._board[d], v = d - c;
      if (v === 0)
        continue;
      const y = v + 119;
      if (o2[y] & d2[g.type]) {
        if (g.type === Ne) {
          if (v > 0 && g.color === nl || v <= 0 && g.color === Ml)
            if (f)
              s.push(Be(d));
            else
              return !0;
          continue;
        }
        if (g.type === "n" || g.type === "k")
          if (f) {
            s.push(Be(d));
            continue;
          } else
            return !0;
        const S = s2[y];
        let p = d + S, m = !1;
        for (; p !== c; ) {
          if (this._board[p] != null) {
            m = !0;
            break;
          }
          p += S;
        }
        if (!m)
          if (f) {
            s.push(Be(d));
            continue;
          } else
            return !0;
      }
    }
    return f ? s : !1;
  }
  attackers(r, c) {
    return c ? this._attacked(c, pt[r], !0) : this._attacked(this._turn, pt[r], !0);
  }
  _isKingAttacked(r) {
    const c = this._kings[r];
    return c === -1 ? !1 : this._attacked(Ci(r), c);
  }
  hash() {
    return this._hash.toString(16);
  }
  isAttacked(r, c) {
    return this._attacked(c, pt[r]);
  }
  isCheck() {
    return this._isKingAttacked(this._turn);
  }
  inCheck() {
    return this.isCheck();
  }
  isCheckmate() {
    return this.isCheck() && this._moves().length === 0;
  }
  isStalemate() {
    return !this.isCheck() && this._moves().length === 0;
  }
  isInsufficientMaterial() {
    const r = {
      b: 0,
      n: 0,
      r: 0,
      q: 0,
      k: 0,
      p: 0
    }, c = [];
    let f = 0, s = 0;
    for (let d = pt.a8; d <= pt.h1; d++) {
      if (s = (s + 1) % 2, d & 136) {
        d += 7;
        continue;
      }
      const g = this._board[d];
      g && (r[g.type] = g.type in r ? r[g.type] + 1 : 1, g.type === hr && c.push(s), f++);
    }
    if (f === 2)
      return !0;
    if (
      // k vs. kn .... or .... k vs. kb
      f === 3 && (r[hr] === 1 || r[Ss] === 1)
    )
      return !0;
    if (f === r[hr] + 2) {
      let d = 0;
      const g = c.length;
      for (let v = 0; v < g; v++)
        d += c[v];
      if (d === 0 || d === g)
        return !0;
    }
    return !1;
  }
  isThreefoldRepetition() {
    return this._getPositionCount(this._hash) >= 3;
  }
  isDrawByFiftyMoves() {
    return this._halfMoves >= 100;
  }
  isDraw() {
    return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
  }
  isGameOver() {
    return this.isCheckmate() || this.isDraw();
  }
  moves({ verbose: r = !1, square: c = void 0, piece: f = void 0 } = {}) {
    const s = this._moves({ square: c, piece: f });
    return r ? s.map((d) => new fr(this, d)) : s.map((d) => this._moveToSan(d, s));
  }
  _moves({ legal: r = !0, piece: c = void 0, square: f = void 0 } = {}) {
    var j;
    const s = f ? f.toLowerCase() : void 0, d = c == null ? void 0 : c.toLowerCase(), g = [], v = this._turn, y = Ci(v);
    let S = pt.a8, p = pt.h1, m = !1;
    if (s)
      if (s in pt)
        S = p = pt[s], m = !0;
      else
        return [];
    for (let B = S; B <= p; B++) {
      if (B & 136) {
        B += 7;
        continue;
      }
      if (!this._board[B] || this._board[B].color === y)
        continue;
      const { type: Y } = this._board[B];
      let Q;
      if (Y === Ne) {
        if (d && d !== Y)
          continue;
        Q = B + ss[v][0], this._board[Q] || (ra(g, v, B, Q, Ne), Q = B + ss[v][1], b2[v] === ja(B) && !this._board[Q] && ra(g, v, B, Q, Ne, void 0, Et.BIG_PAWN));
        for (let X = 2; X < 4; X++)
          Q = B + ss[v][X], !(Q & 136) && (((j = this._board[Q]) == null ? void 0 : j.color) === y ? ra(g, v, B, Q, Ne, this._board[Q].type, Et.CAPTURE) : Q === this._epSquare && ra(g, v, B, Q, Ne, Ne, Et.EP_CAPTURE));
      } else {
        if (d && d !== Y)
          continue;
        for (let X = 0, et = nv[Y].length; X < et; X++) {
          const W = nv[Y][X];
          for (Q = B; Q += W, !(Q & 136); ) {
            if (!this._board[Q])
              ra(g, v, B, Q, Y);
            else {
              if (this._board[Q].color === v)
                break;
              ra(g, v, B, Q, Y, this._board[Q].type, Et.CAPTURE);
              break;
            }
            if (Y === Ss || Y === ze)
              break;
          }
        }
      }
    }
    if ((d === void 0 || d === ze) && (!m || p === this._kings[v])) {
      if (this._castling[v] & Et.KSIDE_CASTLE) {
        const B = this._kings[v], Y = B + 2;
        !this._board[B + 1] && !this._board[Y] && !this._attacked(y, this._kings[v]) && !this._attacked(y, B + 1) && !this._attacked(y, Y) && ra(g, v, this._kings[v], Y, ze, void 0, Et.KSIDE_CASTLE);
      }
      if (this._castling[v] & Et.QSIDE_CASTLE) {
        const B = this._kings[v], Y = B - 2;
        !this._board[B - 1] && !this._board[B - 2] && !this._board[B - 3] && !this._attacked(y, this._kings[v]) && !this._attacked(y, B - 1) && !this._attacked(y, Y) && ra(g, v, this._kings[v], Y, ze, void 0, Et.QSIDE_CASTLE);
      }
    }
    if (!r || this._kings[v] === -1)
      return g;
    const T = [];
    for (let B = 0, Y = g.length; B < Y; B++)
      this._makeMove(g[B]), this._isKingAttacked(v) || T.push(g[B]), this._undoMove();
    return T;
  }
  move(r, { strict: c = !1 } = {}) {
    let f = null;
    if (typeof r == "string")
      f = this._moveFromSan(r, c);
    else if (r === null)
      f = this._moveFromSan(ds, c);
    else if (typeof r == "object") {
      const d = this._moves();
      for (let g = 0, v = d.length; g < v; g++)
        if (r.from === Be(d[g].from) && r.to === Be(d[g].to) && (!("promotion" in d[g]) || r.promotion === d[g].promotion)) {
          f = d[g];
          break;
        }
    }
    if (!f)
      throw typeof r == "string" ? new Error(`Invalid move: ${r}`) : new Error(`Invalid move: ${JSON.stringify(r)}`);
    if (this.isCheck() && f.flags & Et.NULL_MOVE)
      throw new Error("Null move not allowed when in check");
    const s = new fr(this, f);
    return this._makeMove(f), this._incPositionCount(), s;
  }
  _push(r) {
    this._history.push({
      move: r,
      kings: { b: this._kings.b, w: this._kings.w },
      turn: this._turn,
      castling: { b: this._castling.b, w: this._castling.w },
      epSquare: this._epSquare,
      halfMoves: this._halfMoves,
      moveNumber: this._moveNumber
    });
  }
  _movePiece(r, c) {
    this._hash ^= this._pieceKey(r), this._board[c] = this._board[r], delete this._board[r], this._hash ^= this._pieceKey(c);
  }
  _makeMove(r) {
    var s, d, g, v;
    const c = this._turn, f = Ci(c);
    if (this._push(r), r.flags & Et.NULL_MOVE) {
      c === Ml && this._moveNumber++, this._halfMoves++, this._turn = f, this._epSquare = We;
      return;
    }
    if (this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), r.captured && (this._hash ^= this._pieceKey(r.to)), this._movePiece(r.from, r.to), r.flags & Et.EP_CAPTURE && (this._turn === Ml ? this._clear(r.to - 16) : this._clear(r.to + 16)), r.promotion && (this._clear(r.to), this._set(r.to, { type: r.promotion, color: c })), this._board[r.to].type === ze) {
      if (this._kings[c] = r.to, r.flags & Et.KSIDE_CASTLE) {
        const y = r.to - 1, S = r.to + 1;
        this._movePiece(S, y);
      } else if (r.flags & Et.QSIDE_CASTLE) {
        const y = r.to + 1, S = r.to - 2;
        this._movePiece(S, y);
      }
      this._castling[c] = 0;
    }
    if (this._castling[c]) {
      for (let y = 0, S = ca[c].length; y < S; y++)
        if (r.from === ca[c][y].square && this._castling[c] & ca[c][y].flag) {
          this._castling[c] ^= ca[c][y].flag;
          break;
        }
    }
    if (this._castling[f]) {
      for (let y = 0, S = ca[f].length; y < S; y++)
        if (r.to === ca[f][y].square && this._castling[f] & ca[f][y].flag) {
          this._castling[f] ^= ca[f][y].flag;
          break;
        }
    }
    if (this._hash ^= this._castlingKey(), r.flags & Et.BIG_PAWN) {
      let y;
      c === Ml ? y = r.to - 16 : y = r.to + 16, !(r.to - 1 & 136) && ((s = this._board[r.to - 1]) == null ? void 0 : s.type) === Ne && ((d = this._board[r.to - 1]) == null ? void 0 : d.color) === f || !(r.to + 1 & 136) && ((g = this._board[r.to + 1]) == null ? void 0 : g.type) === Ne && ((v = this._board[r.to + 1]) == null ? void 0 : v.color) === f ? (this._epSquare = y, this._hash ^= this._epKey()) : this._epSquare = We;
    } else
      this._epSquare = We;
    r.piece === Ne ? this._halfMoves = 0 : r.flags & (Et.CAPTURE | Et.EP_CAPTURE) ? this._halfMoves = 0 : this._halfMoves++, c === Ml && this._moveNumber++, this._turn = f, this._hash ^= fs;
  }
  undo() {
    const r = this._hash, c = this._undoMove();
    if (c) {
      const f = new fr(this, c);
      return this._decPositionCount(r), f;
    }
    return null;
  }
  _undoMove() {
    const r = this._history.pop();
    if (r === void 0)
      return null;
    this._hash ^= this._epKey(), this._hash ^= this._castlingKey();
    const c = r.move;
    this._kings = r.kings, this._turn = r.turn, this._castling = r.castling, this._epSquare = r.epSquare, this._halfMoves = r.halfMoves, this._moveNumber = r.moveNumber, this._hash ^= this._epKey(), this._hash ^= this._castlingKey(), this._hash ^= fs;
    const f = this._turn, s = Ci(f);
    if (c.flags & Et.NULL_MOVE)
      return c;
    if (this._movePiece(c.to, c.from), c.piece && (this._clear(c.from), this._set(c.from, { type: c.piece, color: f })), c.captured)
      if (c.flags & Et.EP_CAPTURE) {
        let d;
        f === Ml ? d = c.to - 16 : d = c.to + 16, this._set(d, { type: Ne, color: s });
      } else
        this._set(c.to, { type: c.captured, color: s });
    if (c.flags & (Et.KSIDE_CASTLE | Et.QSIDE_CASTLE)) {
      let d, g;
      c.flags & Et.KSIDE_CASTLE ? (d = c.to + 1, g = c.to - 1) : (d = c.to - 2, g = c.to + 1), this._movePiece(g, d);
    }
    return c;
  }
  pgn({ newline: r = `
`, maxWidth: c = 0 } = {}) {
    const f = [];
    let s = !1;
    for (const T in this._header)
      this._header[T] && f.push(`[${T} "${this._header[T]}"]` + r), s = !0;
    s && this._history.length && f.push(r);
    const d = (T) => {
      const j = this._comments[this.fen()];
      if (typeof j < "u") {
        const B = T.length > 0 ? " " : "";
        T = `${T}${B}{${j}}`;
      }
      return T;
    }, g = [];
    for (; this._history.length > 0; )
      g.push(this._undoMove());
    const v = [];
    let y = "";
    for (g.length === 0 && v.push(d("")); g.length > 0; ) {
      y = d(y);
      const T = g.pop();
      if (!T)
        break;
      if (!this._history.length && T.color === "b") {
        const j = `${this._moveNumber}. ...`;
        y = y ? `${y} ${j}` : j;
      } else T.color === "w" && (y.length && v.push(y), y = this._moveNumber + ".");
      y = y + " " + this._moveToSan(T, this._moves({ legal: !0 })), this._makeMove(T);
    }
    if (y.length && v.push(d(y)), v.push(this._header.Result || "*"), c === 0)
      return f.join("") + v.join(" ");
    const S = function() {
      return f.length > 0 && f[f.length - 1] === " " ? (f.pop(), !0) : !1;
    }, p = function(T, j) {
      for (const B of j.split(" "))
        if (B) {
          if (T + B.length > c) {
            for (; S(); )
              T--;
            f.push(r), T = 0;
          }
          f.push(B), T += B.length, f.push(" "), T++;
        }
      return S() && T--, T;
    };
    let m = 0;
    for (let T = 0; T < v.length; T++) {
      if (m + v[T].length > c && v[T].includes("{")) {
        m = p(m, v[T]);
        continue;
      }
      m + v[T].length > c && T !== 0 ? (f[f.length - 1] === " " && f.pop(), f.push(r), m = 0) : T !== 0 && (f.push(" "), m++), f.push(v[T]), m += v[T].length;
    }
    return f.join("");
  }
  /**
   * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
   */
  header(...r) {
    for (let c = 0; c < r.length; c += 2)
      typeof r[c] == "string" && typeof r[c + 1] == "string" && (this._header[r[c]] = r[c + 1]);
    return this._header;
  }
  // TODO: value validation per spec
  setHeader(r, c) {
    return this._header[r] = c ?? ps[r] ?? null, this.getHeaders();
  }
  removeHeader(r) {
    return r in this._header ? (this._header[r] = ps[r] || null, !0) : !1;
  }
  // return only non-null headers (omit placemarker nulls)
  getHeaders() {
    const r = {};
    for (const [c, f] of Object.entries(this._header))
      f !== null && (r[c] = f);
    return r;
  }
  loadPgn(r, { strict: c = !1, newlineChar: f = `\r?
` } = {}) {
    f !== `\r?
` && (r = r.replace(new RegExp(f, "g"), `
`));
    const s = n2(r);
    this.reset();
    const d = s.headers;
    let g = "";
    for (const S in d)
      S.toLowerCase() === "fen" && (g = d[S]), this.header(S, d[S]);
    if (!c)
      g && this.load(g, { preserveHeaders: !0 });
    else if (d.SetUp === "1") {
      if (!("FEN" in d))
        throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
      this.load(d.FEN, { preserveHeaders: !0 });
    }
    let v = s.root;
    for (; v; ) {
      if (v.move) {
        const S = this._moveFromSan(v.move, c);
        if (S == null)
          throw new Error(`Invalid move in PGN: ${v.move}`);
        this._makeMove(S), this._incPositionCount();
      }
      v.comment !== void 0 && (this._comments[this.fen()] = v.comment), v = v.variations[0];
    }
    const y = s.result;
    y && Object.keys(this._header).length && this._header.Result !== y && this.setHeader("Result", y);
  }
  /*
   * Convert a move from 0x88 coordinates to Standard Algebraic Notation
   * (SAN)
   *
   * @param {boolean} strict Use the strict SAN parser. It will throw errors
   * on overly disambiguated moves (see below):
   *
   * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
   * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
   * 4. ... Ne7 is technically the valid SAN
   */
  _moveToSan(r, c) {
    let f = "";
    if (r.flags & Et.KSIDE_CASTLE)
      f = "O-O";
    else if (r.flags & Et.QSIDE_CASTLE)
      f = "O-O-O";
    else {
      if (r.flags & Et.NULL_MOVE)
        return ds;
      if (r.piece !== Ne) {
        const s = p2(r, c);
        f += r.piece.toUpperCase() + s;
      }
      r.flags & (Et.CAPTURE | Et.EP_CAPTURE) && (r.piece === Ne && (f += Be(r.from)[0]), f += "x"), f += Be(r.to), r.promotion && (f += "=" + r.promotion.toUpperCase());
    }
    return this._makeMove(r), this.isCheck() && (this.isCheckmate() ? f += "#" : f += "+"), this._undoMove(), f;
  }
  // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
  _moveFromSan(r, c = !1) {
    let f = hs(r);
    if (c || (f === "0-0" ? f = "O-O" : f === "0-0-0" && (f = "O-O-O")), f == ds)
      return {
        color: this._turn,
        from: 0,
        to: 0,
        piece: "k",
        flags: Et.NULL_MOVE
      };
    let s = uv(f), d = this._moves({ legal: !0, piece: s });
    for (let T = 0, j = d.length; T < j; T++)
      if (f === hs(this._moveToSan(d[T], d)))
        return d[T];
    if (c)
      return null;
    let g, v, y, S, p, m = !1;
    if (v = f.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/), v ? (g = v[1], y = v[2], S = v[3], p = v[4], y.length == 1 && (m = !0)) : (v = f.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/), v && (g = v[1], y = v[2], S = v[3], p = v[4], y.length == 1 && (m = !0))), s = uv(f), d = this._moves({
      legal: !0,
      piece: g || s
    }), !S)
      return null;
    for (let T = 0, j = d.length; T < j; T++)
      if (y) {
        if ((!g || g.toLowerCase() == d[T].piece) && pt[y] == d[T].from && pt[S] == d[T].to && (!p || p.toLowerCase() == d[T].promotion))
          return d[T];
        if (m) {
          const B = Be(d[T].from);
          if ((!g || g.toLowerCase() == d[T].piece) && pt[S] == d[T].to && (y == B[0] || y == B[1]) && (!p || p.toLowerCase() == d[T].promotion))
            return d[T];
        }
      } else if (f === hs(this._moveToSan(d[T], d)).replace("x", ""))
        return d[T];
    return null;
  }
  ascii() {
    let r = `   +------------------------+
`;
    for (let c = pt.a8; c <= pt.h1; c++) {
      if (Mi(c) === 0 && (r += " " + "87654321"[ja(c)] + " |"), this._board[c]) {
        const f = this._board[c].type, d = this._board[c].color === nl ? f.toUpperCase() : f.toLowerCase();
        r += " " + d + " ";
      } else
        r += " . ";
      c + 1 & 136 && (r += `|
`, c += 8);
    }
    return r += `   +------------------------+
`, r += "     a  b  c  d  e  f  g  h", r;
  }
  perft(r) {
    const c = this._moves({ legal: !1 });
    let f = 0;
    const s = this._turn;
    for (let d = 0, g = c.length; d < g; d++)
      this._makeMove(c[d]), this._isKingAttacked(s) || (r - 1 > 0 ? f += this.perft(r - 1) : f++), this._undoMove();
    return f;
  }
  setTurn(r) {
    return this._turn == r ? !1 : (this.move("--"), !0);
  }
  turn() {
    return this._turn;
  }
  board() {
    const r = [];
    let c = [];
    for (let f = pt.a8; f <= pt.h1; f++)
      this._board[f] == null ? c.push(null) : c.push({
        square: Be(f),
        type: this._board[f].type,
        color: this._board[f].color
      }), f + 1 & 136 && (r.push(c), c = [], f += 8);
    return r;
  }
  squareColor(r) {
    if (r in pt) {
      const c = pt[r];
      return (ja(c) + Mi(c)) % 2 === 0 ? "light" : "dark";
    }
    return null;
  }
  history({ verbose: r = !1 } = {}) {
    const c = [], f = [];
    for (; this._history.length > 0; )
      c.push(this._undoMove());
    for (; ; ) {
      const s = c.pop();
      if (!s)
        break;
      r ? f.push(new fr(this, s)) : f.push(this._moveToSan(s, this._moves())), this._makeMove(s);
    }
    return f;
  }
  /*
   * Keeps track of position occurrence counts for the purpose of repetition
   * checking. Old positions are removed from the map if their counts are reduced to 0.
   */
  _getPositionCount(r) {
    return this._positionCount.get(r) ?? 0;
  }
  _incPositionCount() {
    this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
  }
  _decPositionCount(r) {
    const c = this._positionCount.get(r) ?? 0;
    c === 1 ? this._positionCount.delete(r) : this._positionCount.set(r, c - 1);
  }
  _pruneComments() {
    const r = [], c = {}, f = (s) => {
      s in this._comments && (c[s] = this._comments[s]);
    };
    for (; this._history.length > 0; )
      r.push(this._undoMove());
    for (f(this.fen()); ; ) {
      const s = r.pop();
      if (!s)
        break;
      this._makeMove(s), f(this.fen());
    }
    this._comments = c;
  }
  getComment() {
    return this._comments[this.fen()];
  }
  setComment(r) {
    this._comments[this.fen()] = r.replace("{", "[").replace("}", "]");
  }
  /**
   * @deprecated Renamed to `removeComment` for consistency
   */
  deleteComment() {
    return this.removeComment();
  }
  removeComment() {
    const r = this._comments[this.fen()];
    return delete this._comments[this.fen()], r;
  }
  getComments() {
    return this._pruneComments(), Object.keys(this._comments).map((r) => ({ fen: r, comment: this._comments[r] }));
  }
  /**
   * @deprecated Renamed to `removeComments` for consistency
   */
  deleteComments() {
    return this.removeComments();
  }
  removeComments() {
    return this._pruneComments(), Object.keys(this._comments).map((r) => {
      const c = this._comments[r];
      return delete this._comments[r], { fen: r, comment: c };
    });
  }
  setCastlingRights(r, c) {
    for (const s of [ze, oa])
      c[s] !== void 0 && (c[s] ? this._castling[r] |= or[s] : this._castling[r] &= ~or[s]);
    this._updateCastlingRights();
    const f = this.getCastlingRights(r);
    return (c[ze] === void 0 || c[ze] === f[ze]) && (c[oa] === void 0 || c[oa] === f[oa]);
  }
  getCastlingRights(r) {
    return {
      [ze]: (this._castling[r] & or[ze]) !== 0,
      [oa]: (this._castling[r] & or[oa]) !== 0
    };
  }
  moveNumber() {
    return this._moveNumber;
  }
}
var Oi = Ev();
const _r = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Ou(i) {
  const r = Object.prototype.toString.call(i);
  return r === "[object Window]" || // In Electron context the Window object serializes to [object global]
  r === "[object global]";
}
function Os(i) {
  return "nodeType" in i;
}
function ol(i) {
  var r, c;
  return i ? Ou(i) ? i : Os(i) && (r = (c = i.ownerDocument) == null ? void 0 : c.defaultView) != null ? r : window : window;
}
function Ds(i) {
  const {
    Document: r
  } = ol(i);
  return i instanceof r;
}
function Ui(i) {
  return Ou(i) ? !1 : i instanceof ol(i).HTMLElement;
}
function Cv(i) {
  return i instanceof ol(i).SVGElement;
}
function Du(i) {
  return i ? Ou(i) ? i.document : Os(i) ? Ds(i) ? i : Ui(i) || Cv(i) ? i.ownerDocument : document : document : document;
}
const xn = _r ? R.useLayoutEffect : R.useEffect;
function Er(i) {
  const r = R.useRef(i);
  return xn(() => {
    r.current = i;
  }), R.useCallback(function() {
    for (var c = arguments.length, f = new Array(c), s = 0; s < c; s++)
      f[s] = arguments[s];
    return r.current == null ? void 0 : r.current(...f);
  }, []);
}
function E2() {
  const i = R.useRef(null), r = R.useCallback((f, s) => {
    i.current = setInterval(f, s);
  }, []), c = R.useCallback(() => {
    i.current !== null && (clearInterval(i.current), i.current = null);
  }, []);
  return [r, c];
}
function zi(i, r) {
  r === void 0 && (r = [i]);
  const c = R.useRef(i);
  return xn(() => {
    c.current !== i && (c.current = i);
  }, r), c;
}
function ji(i, r) {
  const c = R.useRef();
  return R.useMemo(
    () => {
      const f = i(c.current);
      return c.current = f, f;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...r]
  );
}
function gr(i) {
  const r = Er(i), c = R.useRef(null), f = R.useCallback(
    (s) => {
      s !== c.current && (r == null || r(s, c.current)), c.current = s;
    },
    //eslint-disable-next-line
    []
  );
  return [c, f];
}
function yr(i) {
  const r = R.useRef();
  return R.useEffect(() => {
    r.current = i;
  }, [i]), r.current;
}
let vs = {};
function Tr(i, r) {
  return R.useMemo(() => {
    if (r)
      return r;
    const c = vs[i] == null ? 0 : vs[i] + 1;
    return vs[i] = c, i + "-" + c;
  }, [i, r]);
}
function Av(i) {
  return function(r) {
    for (var c = arguments.length, f = new Array(c > 1 ? c - 1 : 0), s = 1; s < c; s++)
      f[s - 1] = arguments[s];
    return f.reduce((d, g) => {
      const v = Object.entries(g);
      for (const [y, S] of v) {
        const p = d[y];
        p != null && (d[y] = p + i * S);
      }
      return d;
    }, {
      ...r
    });
  };
}
const Cu = /* @__PURE__ */ Av(1), mr = /* @__PURE__ */ Av(-1);
function T2(i) {
  return "clientX" in i && "clientY" in i;
}
function Ns(i) {
  if (!i)
    return !1;
  const {
    KeyboardEvent: r
  } = ol(i.target);
  return r && i instanceof r;
}
function C2(i) {
  if (!i)
    return !1;
  const {
    TouchEvent: r
  } = ol(i.target);
  return r && i instanceof r;
}
function Ri(i) {
  if (C2(i)) {
    if (i.touches && i.touches.length) {
      const {
        clientX: r,
        clientY: c
      } = i.touches[0];
      return {
        x: r,
        y: c
      };
    } else if (i.changedTouches && i.changedTouches.length) {
      const {
        clientX: r,
        clientY: c
      } = i.changedTouches[0];
      return {
        x: r,
        y: c
      };
    }
  }
  return T2(i) ? {
    x: i.clientX,
    y: i.clientY
  } : null;
}
const wi = /* @__PURE__ */ Object.freeze({
  Translate: {
    toString(i) {
      if (!i)
        return;
      const {
        x: r,
        y: c
      } = i;
      return "translate3d(" + (r ? Math.round(r) : 0) + "px, " + (c ? Math.round(c) : 0) + "px, 0)";
    }
  },
  Scale: {
    toString(i) {
      if (!i)
        return;
      const {
        scaleX: r,
        scaleY: c
      } = i;
      return "scaleX(" + r + ") scaleY(" + c + ")";
    }
  },
  Transform: {
    toString(i) {
      if (i)
        return [wi.Translate.toString(i), wi.Scale.toString(i)].join(" ");
    }
  },
  Transition: {
    toString(i) {
      let {
        property: r,
        duration: c,
        easing: f
      } = i;
      return r + " " + c + "ms " + f;
    }
  }
}), iv = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function A2(i) {
  return i.matches(iv) ? i : i.querySelector(iv);
}
const O2 = {
  display: "none"
};
function D2(i) {
  let {
    id: r,
    value: c
  } = i;
  return Ee.createElement("div", {
    id: r,
    style: O2
  }, c);
}
function N2(i) {
  let {
    id: r,
    announcement: c,
    ariaLiveType: f = "assertive"
  } = i;
  const s = {
    position: "fixed",
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    clipPath: "inset(100%)",
    whiteSpace: "nowrap"
  };
  return Ee.createElement("div", {
    id: r,
    style: s,
    role: "status",
    "aria-live": f,
    "aria-atomic": !0
  }, c);
}
function x2() {
  const [i, r] = R.useState("");
  return {
    announce: R.useCallback((f) => {
      f != null && r(f);
    }, []),
    announcement: i
  };
}
const Ov = /* @__PURE__ */ R.createContext(null);
function M2(i) {
  const r = R.useContext(Ov);
  R.useEffect(() => {
    if (!r)
      throw new Error("useDndMonitor must be used within a children of <DndContext>");
    return r(i);
  }, [i, r]);
}
function z2() {
  const [i] = R.useState(() => /* @__PURE__ */ new Set()), r = R.useCallback((f) => (i.add(f), () => i.delete(f)), [i]);
  return [R.useCallback((f) => {
    let {
      type: s,
      event: d
    } = f;
    i.forEach((g) => {
      var v;
      return (v = g[s]) == null ? void 0 : v.call(g, d);
    });
  }, [i]), r];
}
const R2 = {
  draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `
}, w2 = {
  onDragStart(i) {
    let {
      active: r
    } = i;
    return "Picked up draggable item " + r.id + ".";
  },
  onDragOver(i) {
    let {
      active: r,
      over: c
    } = i;
    return c ? "Draggable item " + r.id + " was moved over droppable area " + c.id + "." : "Draggable item " + r.id + " is no longer over a droppable area.";
  },
  onDragEnd(i) {
    let {
      active: r,
      over: c
    } = i;
    return c ? "Draggable item " + r.id + " was dropped over droppable area " + c.id : "Draggable item " + r.id + " was dropped.";
  },
  onDragCancel(i) {
    let {
      active: r
    } = i;
    return "Dragging was cancelled. Draggable item " + r.id + " was dropped.";
  }
};
function L2(i) {
  let {
    announcements: r = w2,
    container: c,
    hiddenTextDescribedById: f,
    screenReaderInstructions: s = R2
  } = i;
  const {
    announce: d,
    announcement: g
  } = x2(), v = Tr("DndLiveRegion"), [y, S] = R.useState(!1);
  if (R.useEffect(() => {
    S(!0);
  }, []), M2(R.useMemo(() => ({
    onDragStart(m) {
      let {
        active: T
      } = m;
      d(r.onDragStart({
        active: T
      }));
    },
    onDragMove(m) {
      let {
        active: T,
        over: j
      } = m;
      r.onDragMove && d(r.onDragMove({
        active: T,
        over: j
      }));
    },
    onDragOver(m) {
      let {
        active: T,
        over: j
      } = m;
      d(r.onDragOver({
        active: T,
        over: j
      }));
    },
    onDragEnd(m) {
      let {
        active: T,
        over: j
      } = m;
      d(r.onDragEnd({
        active: T,
        over: j
      }));
    },
    onDragCancel(m) {
      let {
        active: T,
        over: j
      } = m;
      d(r.onDragCancel({
        active: T,
        over: j
      }));
    }
  }), [d, r])), !y)
    return null;
  const p = Ee.createElement(Ee.Fragment, null, Ee.createElement(D2, {
    id: f,
    value: s.draggable
  }), Ee.createElement(N2, {
    id: v,
    announcement: g
  }));
  return c ? Oi.createPortal(p, c) : p;
}
var Re;
(function(i) {
  i.DragStart = "dragStart", i.DragMove = "dragMove", i.DragEnd = "dragEnd", i.DragCancel = "dragCancel", i.DragOver = "dragOver", i.RegisterDroppable = "registerDroppable", i.SetDroppableDisabled = "setDroppableDisabled", i.UnregisterDroppable = "unregisterDroppable";
})(Re || (Re = {}));
function br() {
}
function sr(i, r) {
  return R.useMemo(
    () => ({
      sensor: i,
      options: r ?? {}
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i, r]
  );
}
function U2() {
  for (var i = arguments.length, r = new Array(i), c = 0; c < i; c++)
    r[c] = arguments[c];
  return R.useMemo(
    () => [...r].filter((f) => f != null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [...r]
  );
}
const Il = /* @__PURE__ */ Object.freeze({
  x: 0,
  y: 0
});
function j2(i, r) {
  return Math.sqrt(Math.pow(i.x - r.x, 2) + Math.pow(i.y - r.y, 2));
}
function q2(i, r) {
  const c = Ri(i);
  if (!c)
    return "0 0";
  const f = {
    x: (c.x - r.left) / r.width * 100,
    y: (c.y - r.top) / r.height * 100
  };
  return f.x + "% " + f.y + "%";
}
function H2(i, r) {
  let {
    data: {
      value: c
    }
  } = i, {
    data: {
      value: f
    }
  } = r;
  return c - f;
}
function B2(i, r) {
  let {
    data: {
      value: c
    }
  } = i, {
    data: {
      value: f
    }
  } = r;
  return f - c;
}
function Y2(i) {
  let {
    left: r,
    top: c,
    height: f,
    width: s
  } = i;
  return [{
    x: r,
    y: c
  }, {
    x: r + s,
    y: c
  }, {
    x: r,
    y: c + f
  }, {
    x: r + s,
    y: c + f
  }];
}
function Q2(i, r) {
  if (!i || i.length === 0)
    return null;
  const [c] = i;
  return c[r];
}
function G2(i, r) {
  const c = Math.max(r.top, i.top), f = Math.max(r.left, i.left), s = Math.min(r.left + r.width, i.left + i.width), d = Math.min(r.top + r.height, i.top + i.height), g = s - f, v = d - c;
  if (f < s && c < d) {
    const y = r.width * r.height, S = i.width * i.height, p = g * v, m = p / (y + S - p);
    return Number(m.toFixed(4));
  }
  return 0;
}
const Dv = (i) => {
  let {
    collisionRect: r,
    droppableRects: c,
    droppableContainers: f
  } = i;
  const s = [];
  for (const d of f) {
    const {
      id: g
    } = d, v = c.get(g);
    if (v) {
      const y = G2(v, r);
      y > 0 && s.push({
        id: g,
        data: {
          droppableContainer: d,
          value: y
        }
      });
    }
  }
  return s.sort(B2);
};
function K2(i, r) {
  const {
    top: c,
    left: f,
    bottom: s,
    right: d
  } = r;
  return c <= i.y && i.y <= s && f <= i.x && i.x <= d;
}
const X2 = (i) => {
  let {
    droppableContainers: r,
    droppableRects: c,
    pointerCoordinates: f
  } = i;
  if (!f)
    return [];
  const s = [];
  for (const d of r) {
    const {
      id: g
    } = d, v = c.get(g);
    if (v && K2(f, v)) {
      const S = Y2(v).reduce((m, T) => m + j2(f, T), 0), p = Number((S / 4).toFixed(4));
      s.push({
        id: g,
        data: {
          droppableContainer: d,
          value: p
        }
      });
    }
  }
  return s.sort(H2);
};
function V2(i, r, c) {
  return {
    ...i,
    scaleX: r && c ? r.width / c.width : 1,
    scaleY: r && c ? r.height / c.height : 1
  };
}
function Nv(i, r) {
  return i && r ? {
    x: i.left - r.left,
    y: i.top - r.top
  } : Il;
}
function Z2(i) {
  return function(c) {
    for (var f = arguments.length, s = new Array(f > 1 ? f - 1 : 0), d = 1; d < f; d++)
      s[d - 1] = arguments[d];
    return s.reduce((g, v) => ({
      ...g,
      top: g.top + i * v.y,
      bottom: g.bottom + i * v.y,
      left: g.left + i * v.x,
      right: g.right + i * v.x
    }), {
      ...c
    });
  };
}
const k2 = /* @__PURE__ */ Z2(1);
function xv(i) {
  if (i.startsWith("matrix3d(")) {
    const r = i.slice(9, -1).split(/, /);
    return {
      x: +r[12],
      y: +r[13],
      scaleX: +r[0],
      scaleY: +r[5]
    };
  } else if (i.startsWith("matrix(")) {
    const r = i.slice(7, -1).split(/, /);
    return {
      x: +r[4],
      y: +r[5],
      scaleX: +r[0],
      scaleY: +r[3]
    };
  }
  return null;
}
function J2(i, r, c) {
  const f = xv(r);
  if (!f)
    return i;
  const {
    scaleX: s,
    scaleY: d,
    x: g,
    y: v
  } = f, y = i.left - g - (1 - s) * parseFloat(c), S = i.top - v - (1 - d) * parseFloat(c.slice(c.indexOf(" ") + 1)), p = s ? i.width / s : i.width, m = d ? i.height / d : i.height;
  return {
    width: p,
    height: m,
    top: S,
    right: y + p,
    bottom: S + m,
    left: y
  };
}
const $2 = {
  ignoreTransform: !1
};
function qi(i, r) {
  r === void 0 && (r = $2);
  let c = i.getBoundingClientRect();
  if (r.ignoreTransform) {
    const {
      transform: S,
      transformOrigin: p
    } = ol(i).getComputedStyle(i);
    S && (c = J2(c, S, p));
  }
  const {
    top: f,
    left: s,
    width: d,
    height: g,
    bottom: v,
    right: y
  } = c;
  return {
    top: f,
    left: s,
    width: d,
    height: g,
    bottom: v,
    right: y
  };
}
function cv(i) {
  return qi(i, {
    ignoreTransform: !0
  });
}
function F2(i) {
  const r = i.innerWidth, c = i.innerHeight;
  return {
    top: 0,
    left: 0,
    right: r,
    bottom: c,
    width: r,
    height: c
  };
}
function W2(i, r) {
  return r === void 0 && (r = ol(i).getComputedStyle(i)), r.position === "fixed";
}
function I2(i, r) {
  r === void 0 && (r = ol(i).getComputedStyle(i));
  const c = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((s) => {
    const d = r[s];
    return typeof d == "string" ? c.test(d) : !1;
  });
}
function xs(i, r) {
  const c = [];
  function f(s) {
    if (r != null && c.length >= r || !s)
      return c;
    if (Ds(s) && s.scrollingElement != null && !c.includes(s.scrollingElement))
      return c.push(s.scrollingElement), c;
    if (!Ui(s) || Cv(s) || c.includes(s))
      return c;
    const d = ol(i).getComputedStyle(s);
    return s !== i && I2(s, d) && c.push(s), W2(s, d) ? c : f(s.parentNode);
  }
  return i ? f(i) : c;
}
function Mv(i) {
  const [r] = xs(i, 1);
  return r ?? null;
}
function gs(i) {
  return !_r || !i ? null : Ou(i) ? i : Os(i) ? Ds(i) || i === Du(i).scrollingElement ? window : Ui(i) ? i : null : null;
}
function zv(i) {
  return Ou(i) ? i.scrollX : i.scrollLeft;
}
function Rv(i) {
  return Ou(i) ? i.scrollY : i.scrollTop;
}
function _s(i) {
  return {
    x: zv(i),
    y: Rv(i)
  };
}
var Ye;
(function(i) {
  i[i.Forward = 1] = "Forward", i[i.Backward = -1] = "Backward";
})(Ye || (Ye = {}));
function wv(i) {
  return !_r || !i ? !1 : i === document.scrollingElement;
}
function Lv(i) {
  const r = {
    x: 0,
    y: 0
  }, c = wv(i) ? {
    height: window.innerHeight,
    width: window.innerWidth
  } : {
    height: i.clientHeight,
    width: i.clientWidth
  }, f = {
    x: i.scrollWidth - c.width,
    y: i.scrollHeight - c.height
  }, s = i.scrollTop <= r.y, d = i.scrollLeft <= r.x, g = i.scrollTop >= f.y, v = i.scrollLeft >= f.x;
  return {
    isTop: s,
    isLeft: d,
    isBottom: g,
    isRight: v,
    maxScroll: f,
    minScroll: r
  };
}
const P2 = {
  x: 0.2,
  y: 0.2
};
function t3(i, r, c, f, s) {
  let {
    top: d,
    left: g,
    right: v,
    bottom: y
  } = c;
  f === void 0 && (f = 10), s === void 0 && (s = P2);
  const {
    isTop: S,
    isBottom: p,
    isLeft: m,
    isRight: T
  } = Lv(i), j = {
    x: 0,
    y: 0
  }, B = {
    x: 0,
    y: 0
  }, Y = {
    height: r.height * s.y,
    width: r.width * s.x
  };
  return !S && d <= r.top + Y.height ? (j.y = Ye.Backward, B.y = f * Math.abs((r.top + Y.height - d) / Y.height)) : !p && y >= r.bottom - Y.height && (j.y = Ye.Forward, B.y = f * Math.abs((r.bottom - Y.height - y) / Y.height)), !T && v >= r.right - Y.width ? (j.x = Ye.Forward, B.x = f * Math.abs((r.right - Y.width - v) / Y.width)) : !m && g <= r.left + Y.width && (j.x = Ye.Backward, B.x = f * Math.abs((r.left + Y.width - g) / Y.width)), {
    direction: j,
    speed: B
  };
}
function e3(i) {
  if (i === document.scrollingElement) {
    const {
      innerWidth: d,
      innerHeight: g
    } = window;
    return {
      top: 0,
      left: 0,
      right: d,
      bottom: g,
      width: d,
      height: g
    };
  }
  const {
    top: r,
    left: c,
    right: f,
    bottom: s
  } = i.getBoundingClientRect();
  return {
    top: r,
    left: c,
    right: f,
    bottom: s,
    width: i.clientWidth,
    height: i.clientHeight
  };
}
function Uv(i) {
  return i.reduce((r, c) => Cu(r, _s(c)), Il);
}
function l3(i) {
  return i.reduce((r, c) => r + zv(c), 0);
}
function n3(i) {
  return i.reduce((r, c) => r + Rv(c), 0);
}
function jv(i, r) {
  if (r === void 0 && (r = qi), !i)
    return;
  const {
    top: c,
    left: f,
    bottom: s,
    right: d
  } = r(i);
  Mv(i) && (s <= 0 || d <= 0 || c >= window.innerHeight || f >= window.innerWidth) && i.scrollIntoView({
    block: "center",
    inline: "center"
  });
}
const a3 = [["x", ["left", "right"], l3], ["y", ["top", "bottom"], n3]];
class Ms {
  constructor(r, c) {
    this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
    const f = xs(c), s = Uv(f);
    this.rect = {
      ...r
    }, this.width = r.width, this.height = r.height;
    for (const [d, g, v] of a3)
      for (const y of g)
        Object.defineProperty(this, y, {
          get: () => {
            const S = v(f), p = s[d] - S;
            return this.rect[y] + p;
          },
          enumerable: !0
        });
    Object.defineProperty(this, "rect", {
      enumerable: !1
    });
  }
}
class Di {
  constructor(r) {
    this.target = void 0, this.listeners = [], this.removeAll = () => {
      this.listeners.forEach((c) => {
        var f;
        return (f = this.target) == null ? void 0 : f.removeEventListener(...c);
      });
    }, this.target = r;
  }
  add(r, c, f) {
    var s;
    (s = this.target) == null || s.addEventListener(r, c, f), this.listeners.push([r, c, f]);
  }
}
function u3(i) {
  const {
    EventTarget: r
  } = ol(i);
  return i instanceof r ? i : Du(i);
}
function ys(i, r) {
  const c = Math.abs(i.x), f = Math.abs(i.y);
  return typeof r == "number" ? Math.sqrt(c ** 2 + f ** 2) > r : "x" in r && "y" in r ? c > r.x && f > r.y : "x" in r ? c > r.x : "y" in r ? f > r.y : !1;
}
var Kl;
(function(i) {
  i.Click = "click", i.DragStart = "dragstart", i.Keydown = "keydown", i.ContextMenu = "contextmenu", i.Resize = "resize", i.SelectionChange = "selectionchange", i.VisibilityChange = "visibilitychange";
})(Kl || (Kl = {}));
function rv(i) {
  i.preventDefault();
}
function i3(i) {
  i.stopPropagation();
}
var le;
(function(i) {
  i.Space = "Space", i.Down = "ArrowDown", i.Right = "ArrowRight", i.Left = "ArrowLeft", i.Up = "ArrowUp", i.Esc = "Escape", i.Enter = "Enter", i.Tab = "Tab";
})(le || (le = {}));
const qv = {
  start: [le.Space, le.Enter],
  cancel: [le.Esc],
  end: [le.Space, le.Enter, le.Tab]
}, c3 = (i, r) => {
  let {
    currentCoordinates: c
  } = r;
  switch (i.code) {
    case le.Right:
      return {
        ...c,
        x: c.x + 25
      };
    case le.Left:
      return {
        ...c,
        x: c.x - 25
      };
    case le.Down:
      return {
        ...c,
        y: c.y + 25
      };
    case le.Up:
      return {
        ...c,
        y: c.y - 25
      };
  }
};
class zs {
  constructor(r) {
    this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = r;
    const {
      event: {
        target: c
      }
    } = r;
    this.props = r, this.listeners = new Di(Du(c)), this.windowListeners = new Di(ol(c)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
  }
  attach() {
    this.handleStart(), this.windowListeners.add(Kl.Resize, this.handleCancel), this.windowListeners.add(Kl.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(Kl.Keydown, this.handleKeyDown));
  }
  handleStart() {
    const {
      activeNode: r,
      onStart: c
    } = this.props, f = r.node.current;
    f && jv(f), c(Il);
  }
  handleKeyDown(r) {
    if (Ns(r)) {
      const {
        active: c,
        context: f,
        options: s
      } = this.props, {
        keyboardCodes: d = qv,
        coordinateGetter: g = c3,
        scrollBehavior: v = "smooth"
      } = s, {
        code: y
      } = r;
      if (d.end.includes(y)) {
        this.handleEnd(r);
        return;
      }
      if (d.cancel.includes(y)) {
        this.handleCancel(r);
        return;
      }
      const {
        collisionRect: S
      } = f.current, p = S ? {
        x: S.left,
        y: S.top
      } : Il;
      this.referenceCoordinates || (this.referenceCoordinates = p);
      const m = g(r, {
        active: c,
        context: f.current,
        currentCoordinates: p
      });
      if (m) {
        const T = mr(m, p), j = {
          x: 0,
          y: 0
        }, {
          scrollableAncestors: B
        } = f.current;
        for (const Y of B) {
          const Q = r.code, {
            isTop: X,
            isRight: et,
            isLeft: W,
            isBottom: ot,
            maxScroll: nt,
            minScroll: $
          } = Lv(Y), K = e3(Y), k = {
            x: Math.min(Q === le.Right ? K.right - K.width / 2 : K.right, Math.max(Q === le.Right ? K.left : K.left + K.width / 2, m.x)),
            y: Math.min(Q === le.Down ? K.bottom - K.height / 2 : K.bottom, Math.max(Q === le.Down ? K.top : K.top + K.height / 2, m.y))
          }, yt = Q === le.Right && !et || Q === le.Left && !W, st = Q === le.Down && !ot || Q === le.Up && !X;
          if (yt && k.x !== m.x) {
            const dt = Y.scrollLeft + T.x, xt = Q === le.Right && dt <= nt.x || Q === le.Left && dt >= $.x;
            if (xt && !T.y) {
              Y.scrollTo({
                left: dt,
                behavior: v
              });
              return;
            }
            xt ? j.x = Y.scrollLeft - dt : j.x = Q === le.Right ? Y.scrollLeft - nt.x : Y.scrollLeft - $.x, j.x && Y.scrollBy({
              left: -j.x,
              behavior: v
            });
            break;
          } else if (st && k.y !== m.y) {
            const dt = Y.scrollTop + T.y, xt = Q === le.Down && dt <= nt.y || Q === le.Up && dt >= $.y;
            if (xt && !T.x) {
              Y.scrollTo({
                top: dt,
                behavior: v
              });
              return;
            }
            xt ? j.y = Y.scrollTop - dt : j.y = Q === le.Down ? Y.scrollTop - nt.y : Y.scrollTop - $.y, j.y && Y.scrollBy({
              top: -j.y,
              behavior: v
            });
            break;
          }
        }
        this.handleMove(r, Cu(mr(m, this.referenceCoordinates), j));
      }
    }
  }
  handleMove(r, c) {
    const {
      onMove: f
    } = this.props;
    r.preventDefault(), f(c);
  }
  handleEnd(r) {
    const {
      onEnd: c
    } = this.props;
    r.preventDefault(), this.detach(), c();
  }
  handleCancel(r) {
    const {
      onCancel: c
    } = this.props;
    r.preventDefault(), this.detach(), c();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll();
  }
}
zs.activators = [{
  eventName: "onKeyDown",
  handler: (i, r, c) => {
    let {
      keyboardCodes: f = qv,
      onActivation: s
    } = r, {
      active: d
    } = c;
    const {
      code: g
    } = i.nativeEvent;
    if (f.start.includes(g)) {
      const v = d.activatorNode.current;
      return v && i.target !== v ? !1 : (i.preventDefault(), s == null || s({
        event: i.nativeEvent
      }), !0);
    }
    return !1;
  }
}];
function fv(i) {
  return !!(i && "distance" in i);
}
function ov(i) {
  return !!(i && "delay" in i);
}
class Rs {
  constructor(r, c, f) {
    var s;
    f === void 0 && (f = u3(r.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = r, this.events = c;
    const {
      event: d
    } = r, {
      target: g
    } = d;
    this.props = r, this.events = c, this.document = Du(g), this.documentListeners = new Di(this.document), this.listeners = new Di(f), this.windowListeners = new Di(ol(g)), this.initialCoordinates = (s = Ri(d)) != null ? s : Il, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
  }
  attach() {
    const {
      events: r,
      props: {
        options: {
          activationConstraint: c,
          bypassActivationConstraint: f
        }
      }
    } = this;
    if (this.listeners.add(r.move.name, this.handleMove, {
      passive: !1
    }), this.listeners.add(r.end.name, this.handleEnd), r.cancel && this.listeners.add(r.cancel.name, this.handleCancel), this.windowListeners.add(Kl.Resize, this.handleCancel), this.windowListeners.add(Kl.DragStart, rv), this.windowListeners.add(Kl.VisibilityChange, this.handleCancel), this.windowListeners.add(Kl.ContextMenu, rv), this.documentListeners.add(Kl.Keydown, this.handleKeydown), c) {
      if (f != null && f({
        event: this.props.event,
        activeNode: this.props.activeNode,
        options: this.props.options
      }))
        return this.handleStart();
      if (ov(c)) {
        this.timeoutId = setTimeout(this.handleStart, c.delay), this.handlePending(c);
        return;
      }
      if (fv(c)) {
        this.handlePending(c);
        return;
      }
    }
    this.handleStart();
  }
  detach() {
    this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
  }
  handlePending(r, c) {
    const {
      active: f,
      onPending: s
    } = this.props;
    s(f, r, this.initialCoordinates, c);
  }
  handleStart() {
    const {
      initialCoordinates: r
    } = this, {
      onStart: c
    } = this.props;
    r && (this.activated = !0, this.documentListeners.add(Kl.Click, i3, {
      capture: !0
    }), this.removeTextSelection(), this.documentListeners.add(Kl.SelectionChange, this.removeTextSelection), c(r));
  }
  handleMove(r) {
    var c;
    const {
      activated: f,
      initialCoordinates: s,
      props: d
    } = this, {
      onMove: g,
      options: {
        activationConstraint: v
      }
    } = d;
    if (!s)
      return;
    const y = (c = Ri(r)) != null ? c : Il, S = mr(s, y);
    if (!f && v) {
      if (fv(v)) {
        if (v.tolerance != null && ys(S, v.tolerance))
          return this.handleCancel();
        if (ys(S, v.distance))
          return this.handleStart();
      }
      if (ov(v) && ys(S, v.tolerance))
        return this.handleCancel();
      this.handlePending(v, S);
      return;
    }
    r.cancelable && r.preventDefault(), g(y);
  }
  handleEnd() {
    const {
      onAbort: r,
      onEnd: c
    } = this.props;
    this.detach(), this.activated || r(this.props.active), c();
  }
  handleCancel() {
    const {
      onAbort: r,
      onCancel: c
    } = this.props;
    this.detach(), this.activated || r(this.props.active), c();
  }
  handleKeydown(r) {
    r.code === le.Esc && this.handleCancel();
  }
  removeTextSelection() {
    var r;
    (r = this.document.getSelection()) == null || r.removeAllRanges();
  }
}
const r3 = {
  cancel: {
    name: "pointercancel"
  },
  move: {
    name: "pointermove"
  },
  end: {
    name: "pointerup"
  }
};
class ws extends Rs {
  constructor(r) {
    const {
      event: c
    } = r, f = Du(c.target);
    super(r, r3, f);
  }
}
ws.activators = [{
  eventName: "onPointerDown",
  handler: (i, r) => {
    let {
      nativeEvent: c
    } = i, {
      onActivation: f
    } = r;
    return !c.isPrimary || c.button !== 0 ? !1 : (f == null || f({
      event: c
    }), !0);
  }
}];
const f3 = {
  move: {
    name: "mousemove"
  },
  end: {
    name: "mouseup"
  }
};
var Es;
(function(i) {
  i[i.RightClick = 2] = "RightClick";
})(Es || (Es = {}));
class Hv extends Rs {
  constructor(r) {
    super(r, f3, Du(r.event.target));
  }
}
Hv.activators = [{
  eventName: "onMouseDown",
  handler: (i, r) => {
    let {
      nativeEvent: c
    } = i, {
      onActivation: f
    } = r;
    return c.button === Es.RightClick ? !1 : (f == null || f({
      event: c
    }), !0);
  }
}];
const ms = {
  cancel: {
    name: "touchcancel"
  },
  move: {
    name: "touchmove"
  },
  end: {
    name: "touchend"
  }
};
class Bv extends Rs {
  constructor(r) {
    super(r, ms);
  }
  static setup() {
    return window.addEventListener(ms.move.name, r, {
      capture: !1,
      passive: !1
    }), function() {
      window.removeEventListener(ms.move.name, r);
    };
    function r() {
    }
  }
}
Bv.activators = [{
  eventName: "onTouchStart",
  handler: (i, r) => {
    let {
      nativeEvent: c
    } = i, {
      onActivation: f
    } = r;
    const {
      touches: s
    } = c;
    return s.length > 1 ? !1 : (f == null || f({
      event: c
    }), !0);
  }
}];
var Ni;
(function(i) {
  i[i.Pointer = 0] = "Pointer", i[i.DraggableRect = 1] = "DraggableRect";
})(Ni || (Ni = {}));
var Sr;
(function(i) {
  i[i.TreeOrder = 0] = "TreeOrder", i[i.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(Sr || (Sr = {}));
function o3(i) {
  let {
    acceleration: r,
    activator: c = Ni.Pointer,
    canScroll: f,
    draggingRect: s,
    enabled: d,
    interval: g = 5,
    order: v = Sr.TreeOrder,
    pointerCoordinates: y,
    scrollableAncestors: S,
    scrollableAncestorRects: p,
    delta: m,
    threshold: T
  } = i;
  const j = d3({
    delta: m,
    disabled: !d
  }), [B, Y] = E2(), Q = R.useRef({
    x: 0,
    y: 0
  }), X = R.useRef({
    x: 0,
    y: 0
  }), et = R.useMemo(() => {
    switch (c) {
      case Ni.Pointer:
        return y ? {
          top: y.y,
          bottom: y.y,
          left: y.x,
          right: y.x
        } : null;
      case Ni.DraggableRect:
        return s;
    }
  }, [c, s, y]), W = R.useRef(null), ot = R.useCallback(() => {
    const $ = W.current;
    if (!$)
      return;
    const K = Q.current.x * X.current.x, k = Q.current.y * X.current.y;
    $.scrollBy(K, k);
  }, []), nt = R.useMemo(() => v === Sr.TreeOrder ? [...S].reverse() : S, [v, S]);
  R.useEffect(
    () => {
      if (!d || !S.length || !et) {
        Y();
        return;
      }
      for (const $ of nt) {
        if ((f == null ? void 0 : f($)) === !1)
          continue;
        const K = S.indexOf($), k = p[K];
        if (!k)
          continue;
        const {
          direction: yt,
          speed: st
        } = t3($, k, et, r, T);
        for (const dt of ["x", "y"])
          j[dt][yt[dt]] || (st[dt] = 0, yt[dt] = 0);
        if (st.x > 0 || st.y > 0) {
          Y(), W.current = $, B(ot, g), Q.current = st, X.current = yt;
          return;
        }
      }
      Q.current = {
        x: 0,
        y: 0
      }, X.current = {
        x: 0,
        y: 0
      }, Y();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      r,
      ot,
      f,
      Y,
      d,
      g,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(et),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(j),
      B,
      S,
      nt,
      p,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      JSON.stringify(T)
    ]
  );
}
const s3 = {
  x: {
    [Ye.Backward]: !1,
    [Ye.Forward]: !1
  },
  y: {
    [Ye.Backward]: !1,
    [Ye.Forward]: !1
  }
};
function d3(i) {
  let {
    delta: r,
    disabled: c
  } = i;
  const f = yr(r);
  return ji((s) => {
    if (c || !f || !s)
      return s3;
    const d = {
      x: Math.sign(r.x - f.x),
      y: Math.sign(r.y - f.y)
    };
    return {
      x: {
        [Ye.Backward]: s.x[Ye.Backward] || d.x === -1,
        [Ye.Forward]: s.x[Ye.Forward] || d.x === 1
      },
      y: {
        [Ye.Backward]: s.y[Ye.Backward] || d.y === -1,
        [Ye.Forward]: s.y[Ye.Forward] || d.y === 1
      }
    };
  }, [c, r, f]);
}
function h3(i, r) {
  const c = r != null ? i.get(r) : void 0, f = c ? c.node.current : null;
  return ji((s) => {
    var d;
    return r == null ? null : (d = f ?? s) != null ? d : null;
  }, [f, r]);
}
function v3(i, r) {
  return R.useMemo(() => i.reduce((c, f) => {
    const {
      sensor: s
    } = f, d = s.activators.map((g) => ({
      eventName: g.eventName,
      handler: r(g.handler, f)
    }));
    return [...c, ...d];
  }, []), [i, r]);
}
var Li;
(function(i) {
  i[i.Always = 0] = "Always", i[i.BeforeDragging = 1] = "BeforeDragging", i[i.WhileDragging = 2] = "WhileDragging";
})(Li || (Li = {}));
var Ts;
(function(i) {
  i.Optimized = "optimized";
})(Ts || (Ts = {}));
const sv = /* @__PURE__ */ new Map();
function g3(i, r) {
  let {
    dragging: c,
    dependencies: f,
    config: s
  } = r;
  const [d, g] = R.useState(null), {
    frequency: v,
    measure: y,
    strategy: S
  } = s, p = R.useRef(i), m = Q(), T = zi(m), j = R.useCallback(function(X) {
    X === void 0 && (X = []), !T.current && g((et) => et === null ? X : et.concat(X.filter((W) => !et.includes(W))));
  }, [T]), B = R.useRef(null), Y = ji((X) => {
    if (m && !c)
      return sv;
    if (!X || X === sv || p.current !== i || d != null) {
      const et = /* @__PURE__ */ new Map();
      for (let W of i) {
        if (!W)
          continue;
        if (d && d.length > 0 && !d.includes(W.id) && W.rect.current) {
          et.set(W.id, W.rect.current);
          continue;
        }
        const ot = W.node.current, nt = ot ? new Ms(y(ot), ot) : null;
        W.rect.current = nt, nt && et.set(W.id, nt);
      }
      return et;
    }
    return X;
  }, [i, d, c, m, y]);
  return R.useEffect(() => {
    p.current = i;
  }, [i]), R.useEffect(
    () => {
      m || j();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c, m]
  ), R.useEffect(
    () => {
      d && d.length > 0 && g(null);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(d)]
  ), R.useEffect(
    () => {
      m || typeof v != "number" || B.current !== null || (B.current = setTimeout(() => {
        j(), B.current = null;
      }, v));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [v, m, j, ...f]
  ), {
    droppableRects: Y,
    measureDroppableContainers: j,
    measuringScheduled: d != null
  };
  function Q() {
    switch (S) {
      case Li.Always:
        return !1;
      case Li.BeforeDragging:
        return c;
      default:
        return !c;
    }
  }
}
function Ls(i, r) {
  return ji((c) => i ? c || (typeof r == "function" ? r(i) : i) : null, [r, i]);
}
function y3(i, r) {
  return Ls(i, r);
}
function m3(i) {
  let {
    callback: r,
    disabled: c
  } = i;
  const f = Er(r), s = R.useMemo(() => {
    if (c || typeof window > "u" || typeof window.MutationObserver > "u")
      return;
    const {
      MutationObserver: d
    } = window;
    return new d(f);
  }, [f, c]);
  return R.useEffect(() => () => s == null ? void 0 : s.disconnect(), [s]), s;
}
function Cr(i) {
  let {
    callback: r,
    disabled: c
  } = i;
  const f = Er(r), s = R.useMemo(
    () => {
      if (c || typeof window > "u" || typeof window.ResizeObserver > "u")
        return;
      const {
        ResizeObserver: d
      } = window;
      return new d(f);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [c]
  );
  return R.useEffect(() => () => s == null ? void 0 : s.disconnect(), [s]), s;
}
function b3(i) {
  return new Ms(qi(i), i);
}
function dv(i, r, c) {
  r === void 0 && (r = b3);
  const [f, s] = R.useState(null);
  function d() {
    s((y) => {
      if (!i)
        return null;
      if (i.isConnected === !1) {
        var S;
        return (S = y ?? c) != null ? S : null;
      }
      const p = r(i);
      return JSON.stringify(y) === JSON.stringify(p) ? y : p;
    });
  }
  const g = m3({
    callback(y) {
      if (i)
        for (const S of y) {
          const {
            type: p,
            target: m
          } = S;
          if (p === "childList" && m instanceof HTMLElement && m.contains(i)) {
            d();
            break;
          }
        }
    }
  }), v = Cr({
    callback: d
  });
  return xn(() => {
    d(), i ? (v == null || v.observe(i), g == null || g.observe(document.body, {
      childList: !0,
      subtree: !0
    })) : (v == null || v.disconnect(), g == null || g.disconnect());
  }, [i]), f;
}
function S3(i) {
  const r = Ls(i);
  return Nv(i, r);
}
const hv = [];
function p3(i) {
  const r = R.useRef(i), c = ji((f) => i ? f && f !== hv && i && r.current && i.parentNode === r.current.parentNode ? f : xs(i) : hv, [i]);
  return R.useEffect(() => {
    r.current = i;
  }, [i]), c;
}
function _3(i) {
  const [r, c] = R.useState(null), f = R.useRef(i), s = R.useCallback((d) => {
    const g = gs(d.target);
    g && c((v) => v ? (v.set(g, _s(g)), new Map(v)) : null);
  }, []);
  return R.useEffect(() => {
    const d = f.current;
    if (i !== d) {
      g(d);
      const v = i.map((y) => {
        const S = gs(y);
        return S ? (S.addEventListener("scroll", s, {
          passive: !0
        }), [S, _s(S)]) : null;
      }).filter((y) => y != null);
      c(v.length ? new Map(v) : null), f.current = i;
    }
    return () => {
      g(i), g(d);
    };
    function g(v) {
      v.forEach((y) => {
        const S = gs(y);
        S == null || S.removeEventListener("scroll", s);
      });
    }
  }, [s, i]), R.useMemo(() => i.length ? r ? Array.from(r.values()).reduce((d, g) => Cu(d, g), Il) : Uv(i) : Il, [i, r]);
}
function vv(i, r) {
  r === void 0 && (r = []);
  const c = R.useRef(null);
  return R.useEffect(
    () => {
      c.current = null;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    r
  ), R.useEffect(() => {
    const f = i !== Il;
    f && !c.current && (c.current = i), !f && c.current && (c.current = null);
  }, [i]), c.current ? mr(i, c.current) : Il;
}
function E3(i) {
  R.useEffect(
    () => {
      if (!_r)
        return;
      const r = i.map((c) => {
        let {
          sensor: f
        } = c;
        return f.setup == null ? void 0 : f.setup();
      });
      return () => {
        for (const c of r)
          c == null || c();
      };
    },
    // TO-DO: Sensors length could theoretically change which would not be a valid dependency
    // eslint-disable-next-line react-hooks/exhaustive-deps
    i.map((r) => {
      let {
        sensor: c
      } = r;
      return c;
    })
  );
}
function T3(i, r) {
  return R.useMemo(() => i.reduce((c, f) => {
    let {
      eventName: s,
      handler: d
    } = f;
    return c[s] = (g) => {
      d(g, r);
    }, c;
  }, {}), [i, r]);
}
function Yv(i) {
  return R.useMemo(() => i ? F2(i) : null, [i]);
}
const gv = [];
function C3(i, r) {
  r === void 0 && (r = qi);
  const [c] = i, f = Yv(c ? ol(c) : null), [s, d] = R.useState(gv);
  function g() {
    d(() => i.length ? i.map((y) => wv(y) ? f : new Ms(r(y), y)) : gv);
  }
  const v = Cr({
    callback: g
  });
  return xn(() => {
    v == null || v.disconnect(), g(), i.forEach((y) => v == null ? void 0 : v.observe(y));
  }, [i]), s;
}
function Qv(i) {
  if (!i)
    return null;
  if (i.children.length > 1)
    return i;
  const r = i.children[0];
  return Ui(r) ? r : i;
}
function A3(i) {
  let {
    measure: r
  } = i;
  const [c, f] = R.useState(null), s = R.useCallback((S) => {
    for (const {
      target: p
    } of S)
      if (Ui(p)) {
        f((m) => {
          const T = r(p);
          return m ? {
            ...m,
            width: T.width,
            height: T.height
          } : T;
        });
        break;
      }
  }, [r]), d = Cr({
    callback: s
  }), g = R.useCallback((S) => {
    const p = Qv(S);
    d == null || d.disconnect(), p && (d == null || d.observe(p)), f(p ? r(p) : null);
  }, [r, d]), [v, y] = gr(g);
  return R.useMemo(() => ({
    nodeRef: v,
    rect: c,
    setRef: y
  }), [c, v, y]);
}
const O3 = [{
  sensor: ws,
  options: {}
}, {
  sensor: zs,
  options: {}
}], D3 = {
  current: {}
}, vr = {
  draggable: {
    measure: cv
  },
  droppable: {
    measure: cv,
    strategy: Li.WhileDragging,
    frequency: Ts.Optimized
  },
  dragOverlay: {
    measure: qi
  }
};
class xi extends Map {
  get(r) {
    var c;
    return r != null && (c = super.get(r)) != null ? c : void 0;
  }
  toArray() {
    return Array.from(this.values());
  }
  getEnabled() {
    return this.toArray().filter((r) => {
      let {
        disabled: c
      } = r;
      return !c;
    });
  }
  getNodeFor(r) {
    var c, f;
    return (c = (f = this.get(r)) == null ? void 0 : f.node.current) != null ? c : void 0;
  }
}
const N3 = {
  activatorEvent: null,
  active: null,
  activeNode: null,
  activeNodeRect: null,
  collisions: null,
  containerNodeRect: null,
  draggableNodes: /* @__PURE__ */ new Map(),
  droppableRects: /* @__PURE__ */ new Map(),
  droppableContainers: /* @__PURE__ */ new xi(),
  over: null,
  dragOverlay: {
    nodeRef: {
      current: null
    },
    rect: null,
    setRef: br
  },
  scrollableAncestors: [],
  scrollableAncestorRects: [],
  measuringConfiguration: vr,
  measureDroppableContainers: br,
  windowRect: null,
  measuringScheduled: !1
}, Gv = {
  activatorEvent: null,
  activators: [],
  active: null,
  activeNodeRect: null,
  ariaDescribedById: {
    draggable: ""
  },
  dispatch: br,
  draggableNodes: /* @__PURE__ */ new Map(),
  over: null,
  measureDroppableContainers: br
}, Hi = /* @__PURE__ */ R.createContext(Gv), Kv = /* @__PURE__ */ R.createContext(N3);
function x3() {
  return {
    draggable: {
      active: null,
      initialCoordinates: {
        x: 0,
        y: 0
      },
      nodes: /* @__PURE__ */ new Map(),
      translate: {
        x: 0,
        y: 0
      }
    },
    droppable: {
      containers: new xi()
    }
  };
}
function M3(i, r) {
  switch (r.type) {
    case Re.DragStart:
      return {
        ...i,
        draggable: {
          ...i.draggable,
          initialCoordinates: r.initialCoordinates,
          active: r.active
        }
      };
    case Re.DragMove:
      return i.draggable.active == null ? i : {
        ...i,
        draggable: {
          ...i.draggable,
          translate: {
            x: r.coordinates.x - i.draggable.initialCoordinates.x,
            y: r.coordinates.y - i.draggable.initialCoordinates.y
          }
        }
      };
    case Re.DragEnd:
    case Re.DragCancel:
      return {
        ...i,
        draggable: {
          ...i.draggable,
          active: null,
          initialCoordinates: {
            x: 0,
            y: 0
          },
          translate: {
            x: 0,
            y: 0
          }
        }
      };
    case Re.RegisterDroppable: {
      const {
        element: c
      } = r, {
        id: f
      } = c, s = new xi(i.droppable.containers);
      return s.set(f, c), {
        ...i,
        droppable: {
          ...i.droppable,
          containers: s
        }
      };
    }
    case Re.SetDroppableDisabled: {
      const {
        id: c,
        key: f,
        disabled: s
      } = r, d = i.droppable.containers.get(c);
      if (!d || f !== d.key)
        return i;
      const g = new xi(i.droppable.containers);
      return g.set(c, {
        ...d,
        disabled: s
      }), {
        ...i,
        droppable: {
          ...i.droppable,
          containers: g
        }
      };
    }
    case Re.UnregisterDroppable: {
      const {
        id: c,
        key: f
      } = r, s = i.droppable.containers.get(c);
      if (!s || f !== s.key)
        return i;
      const d = new xi(i.droppable.containers);
      return d.delete(c), {
        ...i,
        droppable: {
          ...i.droppable,
          containers: d
        }
      };
    }
    default:
      return i;
  }
}
function z3(i) {
  let {
    disabled: r
  } = i;
  const {
    active: c,
    activatorEvent: f,
    draggableNodes: s
  } = R.useContext(Hi), d = yr(f), g = yr(c == null ? void 0 : c.id);
  return R.useEffect(() => {
    if (!r && !f && d && g != null) {
      if (!Ns(d) || document.activeElement === d.target)
        return;
      const v = s.get(g);
      if (!v)
        return;
      const {
        activatorNode: y,
        node: S
      } = v;
      if (!y.current && !S.current)
        return;
      requestAnimationFrame(() => {
        for (const p of [y.current, S.current]) {
          if (!p)
            continue;
          const m = A2(p);
          if (m) {
            m.focus();
            break;
          }
        }
      });
    }
  }, [f, r, s, g, d]), null;
}
function Xv(i, r) {
  let {
    transform: c,
    ...f
  } = r;
  return i != null && i.length ? i.reduce((s, d) => d({
    transform: s,
    ...f
  }), c) : c;
}
function R3(i) {
  return R.useMemo(
    () => ({
      draggable: {
        ...vr.draggable,
        ...i == null ? void 0 : i.draggable
      },
      droppable: {
        ...vr.droppable,
        ...i == null ? void 0 : i.droppable
      },
      dragOverlay: {
        ...vr.dragOverlay,
        ...i == null ? void 0 : i.dragOverlay
      }
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i == null ? void 0 : i.draggable, i == null ? void 0 : i.droppable, i == null ? void 0 : i.dragOverlay]
  );
}
function w3(i) {
  let {
    activeNode: r,
    measure: c,
    initialRect: f,
    config: s = !0
  } = i;
  const d = R.useRef(!1), {
    x: g,
    y: v
  } = typeof s == "boolean" ? {
    x: s,
    y: s
  } : s;
  xn(() => {
    if (!g && !v || !r) {
      d.current = !1;
      return;
    }
    if (d.current || !f)
      return;
    const S = r == null ? void 0 : r.node.current;
    if (!S || S.isConnected === !1)
      return;
    const p = c(S), m = Nv(p, f);
    if (g || (m.x = 0), v || (m.y = 0), d.current = !0, Math.abs(m.x) > 0 || Math.abs(m.y) > 0) {
      const T = Mv(S);
      T && T.scrollBy({
        top: m.y,
        left: m.x
      });
    }
  }, [r, g, v, f, c]);
}
const Ar = /* @__PURE__ */ R.createContext({
  ...Il,
  scaleX: 1,
  scaleY: 1
});
var sa;
(function(i) {
  i[i.Uninitialized = 0] = "Uninitialized", i[i.Initializing = 1] = "Initializing", i[i.Initialized = 2] = "Initialized";
})(sa || (sa = {}));
const L3 = /* @__PURE__ */ R.memo(function(r) {
  var c, f, s, d;
  let {
    id: g,
    accessibility: v,
    autoScroll: y = !0,
    children: S,
    sensors: p = O3,
    collisionDetection: m = Dv,
    measuring: T,
    modifiers: j,
    ...B
  } = r;
  const Y = R.useReducer(M3, void 0, x3), [Q, X] = Y, [et, W] = z2(), [ot, nt] = R.useState(sa.Uninitialized), $ = ot === sa.Initialized, {
    draggable: {
      active: K,
      nodes: k,
      translate: yt
    },
    droppable: {
      containers: st
    }
  } = Q, dt = K != null ? k.get(K) : null, xt = R.useRef({
    initial: null,
    translated: null
  }), it = R.useMemo(() => {
    var qt;
    return K != null ? {
      id: K,
      // It's possible for the active node to unmount while dragging
      data: (qt = dt == null ? void 0 : dt.data) != null ? qt : D3,
      rect: xt
    } : null;
  }, [K, dt]), Kt = R.useRef(null), [Yt, J] = R.useState(null), [tt, ht] = R.useState(null), Tt = zi(B, Object.values(B)), Dt = Tr("DndDescribedBy", g), ve = R.useMemo(() => st.getEnabled(), [st]), te = R3(T), {
    droppableRects: Jt,
    measureDroppableContainers: E,
    measuringScheduled: G
  } = g3(ve, {
    dragging: $,
    dependencies: [yt.x, yt.y],
    config: te.droppable
  }), I = h3(k, K), V = R.useMemo(() => tt ? Ri(tt) : null, [tt]), Nt = re(), mt = y3(I, te.draggable.measure);
  w3({
    activeNode: K != null ? k.get(K) : null,
    config: Nt.layoutShiftCompensation,
    initialRect: mt,
    measure: te.draggable.measure
  });
  const bt = dv(I, te.draggable.measure, mt), P = dv(I ? I.parentElement : null), at = R.useRef({
    activatorEvent: null,
    active: null,
    activeNode: I,
    collisionRect: null,
    collisions: null,
    droppableRects: Jt,
    draggableNodes: k,
    draggingNode: null,
    draggingNodeRect: null,
    droppableContainers: st,
    over: null,
    scrollableAncestors: [],
    scrollAdjustedTranslate: null
  }), Ie = st.getNodeFor((c = at.current.over) == null ? void 0 : c.id), Te = A3({
    measure: te.dragOverlay.measure
  }), me = (f = Te.nodeRef.current) != null ? f : I, ce = $ ? (s = Te.rect) != null ? s : bt : null, Vt = !!(Te.nodeRef.current && Te.rect), zt = S3(Vt ? null : bt), xe = Yv(me ? ol(me) : null), de = p3($ ? Ie ?? I : null), be = C3(de), al = Xv(j, {
    transform: {
      x: yt.x - zt.x,
      y: yt.y - zt.y,
      scaleX: 1,
      scaleY: 1
    },
    activatorEvent: tt,
    active: it,
    activeNodeRect: bt,
    containerNodeRect: P,
    draggingNodeRect: ce,
    over: at.current.over,
    overlayNodeRect: Te.rect,
    scrollableAncestors: de,
    scrollableAncestorRects: be,
    windowRect: xe
  }), zl = V ? Cu(V, yt) : null, Qe = _3(de), ml = vv(Qe), Pl = vv(Qe, [bt]), ul = Cu(al, ml), bl = ce ? k2(ce, al) : null, we = it && bl ? m({
    active: it,
    collisionRect: bl,
    droppableRects: Jt,
    droppableContainers: ve,
    pointerCoordinates: zl
  }) : null, tn = Q2(we, "id"), [Pe, Mn] = R.useState(null), zn = Vt ? al : Cu(al, Pl), en = V2(zn, (d = Pe == null ? void 0 : Pe.rect) != null ? d : null, bt), Xl = R.useRef(null), ln = R.useCallback(
    (qt, ne) => {
      let {
        sensor: Se,
        options: Sl
      } = ne;
      if (Kt.current == null)
        return;
      const tl = k.get(Kt.current);
      if (!tl)
        return;
      const Ge = qt.nativeEvent, Le = new Se({
        active: Kt.current,
        activeNode: tl,
        event: Ge,
        options: Sl,
        // Sensors need to be instantiated with refs for arguments that change over time
        // otherwise they are frozen in time with the stale arguments
        context: at,
        onAbort(Qt) {
          if (!k.get(Qt))
            return;
          const {
            onDragAbort: Ke
          } = Tt.current, Z = {
            id: Qt
          };
          Ke == null || Ke(Z), et({
            type: "onDragAbort",
            event: Z
          });
        },
        onPending(Qt, Ht, Ke, Z) {
          if (!k.get(Qt))
            return;
          const {
            onDragPending: $t
          } = Tt.current, fe = {
            id: Qt,
            constraint: Ht,
            initialCoordinates: Ke,
            offset: Z
          };
          $t == null || $t(fe), et({
            type: "onDragPending",
            event: fe
          });
        },
        onStart(Qt) {
          const Ht = Kt.current;
          if (Ht == null)
            return;
          const Ke = k.get(Ht);
          if (!Ke)
            return;
          const {
            onDragStart: Z
          } = Tt.current, pl = {
            activatorEvent: Ge,
            active: {
              id: Ht,
              data: Ke.data,
              rect: xt
            }
          };
          Oi.unstable_batchedUpdates(() => {
            Z == null || Z(pl), nt(sa.Initializing), X({
              type: Re.DragStart,
              initialCoordinates: Qt,
              active: Ht
            }), et({
              type: "onDragStart",
              event: pl
            }), J(Xl.current), ht(Ge);
          });
        },
        onMove(Qt) {
          X({
            type: Re.DragMove,
            coordinates: Qt
          });
        },
        onEnd: M(Re.DragEnd),
        onCancel: M(Re.DragCancel)
      });
      Xl.current = Le;
      function M(Qt) {
        return async function() {
          const {
            active: Ke,
            collisions: Z,
            over: pl,
            scrollAdjustedTranslate: $t
          } = at.current;
          let fe = null;
          if (Ke && $t) {
            const {
              cancelDrop: Rl
            } = Tt.current;
            fe = {
              activatorEvent: Ge,
              active: Ke,
              collisions: Z,
              delta: $t,
              over: pl
            }, Qt === Re.DragEnd && typeof Rl == "function" && await Promise.resolve(Rl(fe)) && (Qt = Re.DragCancel);
          }
          Kt.current = null, Oi.unstable_batchedUpdates(() => {
            X({
              type: Qt
            }), nt(sa.Uninitialized), Mn(null), J(null), ht(null), Xl.current = null;
            const Rl = Qt === Re.DragEnd ? "onDragEnd" : "onDragCancel";
            if (fe) {
              const oe = Tt.current[Rl];
              oe == null || oe(fe), et({
                type: Rl,
                event: fe
              });
            }
          });
        };
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [k]
  ), Zt = R.useCallback((qt, ne) => (Se, Sl) => {
    const tl = Se.nativeEvent, Ge = k.get(Sl);
    if (
      // Another sensor is already instantiating
      Kt.current !== null || // No active draggable
      !Ge || // Event has already been captured
      tl.dndKit || tl.defaultPrevented
    )
      return;
    const Le = {
      active: Ge
    };
    qt(Se, ne.options, Le) === !0 && (tl.dndKit = {
      capturedBy: ne.sensor
    }, Kt.current = Sl, ln(Se, ne));
  }, [k, ln]), ct = v3(p, Zt);
  E3(p), xn(() => {
    bt && ot === sa.Initializing && nt(sa.Initialized);
  }, [bt, ot]), R.useEffect(
    () => {
      const {
        onDragMove: qt
      } = Tt.current, {
        active: ne,
        activatorEvent: Se,
        collisions: Sl,
        over: tl
      } = at.current;
      if (!ne || !Se)
        return;
      const Ge = {
        active: ne,
        activatorEvent: Se,
        collisions: Sl,
        delta: {
          x: ul.x,
          y: ul.y
        },
        over: tl
      };
      Oi.unstable_batchedUpdates(() => {
        qt == null || qt(Ge), et({
          type: "onDragMove",
          event: Ge
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ul.x, ul.y]
  ), R.useEffect(
    () => {
      const {
        active: qt,
        activatorEvent: ne,
        collisions: Se,
        droppableContainers: Sl,
        scrollAdjustedTranslate: tl
      } = at.current;
      if (!qt || Kt.current == null || !ne || !tl)
        return;
      const {
        onDragOver: Ge
      } = Tt.current, Le = Sl.get(tn), M = Le && Le.rect.current ? {
        id: Le.id,
        rect: Le.rect.current,
        data: Le.data,
        disabled: Le.disabled
      } : null, Qt = {
        active: qt,
        activatorEvent: ne,
        collisions: Se,
        delta: {
          x: tl.x,
          y: tl.y
        },
        over: M
      };
      Oi.unstable_batchedUpdates(() => {
        Mn(M), Ge == null || Ge(Qt), et({
          type: "onDragOver",
          event: Qt
        });
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tn]
  ), xn(() => {
    at.current = {
      activatorEvent: tt,
      active: it,
      activeNode: I,
      collisionRect: bl,
      collisions: we,
      droppableRects: Jt,
      draggableNodes: k,
      draggingNode: me,
      draggingNodeRect: ce,
      droppableContainers: st,
      over: Pe,
      scrollableAncestors: de,
      scrollAdjustedTranslate: ul
    }, xt.current = {
      initial: ce,
      translated: bl
    };
  }, [it, I, we, bl, k, me, ce, Jt, st, Pe, de, ul]), o3({
    ...Nt,
    delta: yt,
    draggingRect: bl,
    pointerCoordinates: zl,
    scrollableAncestors: de,
    scrollableAncestorRects: be
  });
  const Ct = R.useMemo(() => ({
    active: it,
    activeNode: I,
    activeNodeRect: bt,
    activatorEvent: tt,
    collisions: we,
    containerNodeRect: P,
    dragOverlay: Te,
    draggableNodes: k,
    droppableContainers: st,
    droppableRects: Jt,
    over: Pe,
    measureDroppableContainers: E,
    scrollableAncestors: de,
    scrollableAncestorRects: be,
    measuringConfiguration: te,
    measuringScheduled: G,
    windowRect: xe
  }), [it, I, bt, tt, we, P, Te, k, st, Jt, Pe, E, de, be, te, G, xe]), sl = R.useMemo(() => ({
    activatorEvent: tt,
    activators: ct,
    active: it,
    activeNodeRect: bt,
    ariaDescribedById: {
      draggable: Dt
    },
    dispatch: X,
    draggableNodes: k,
    over: Pe,
    measureDroppableContainers: E
  }), [tt, ct, it, bt, X, Dt, k, Pe, E]);
  return Ee.createElement(Ov.Provider, {
    value: W
  }, Ee.createElement(Hi.Provider, {
    value: sl
  }, Ee.createElement(Kv.Provider, {
    value: Ct
  }, Ee.createElement(Ar.Provider, {
    value: en
  }, S)), Ee.createElement(z3, {
    disabled: (v == null ? void 0 : v.restoreFocus) === !1
  })), Ee.createElement(L2, {
    ...v,
    hiddenTextDescribedById: Dt
  }));
  function re() {
    const qt = (Yt == null ? void 0 : Yt.autoScrollEnabled) === !1, ne = typeof y == "object" ? y.enabled === !1 : y === !1, Se = $ && !qt && !ne;
    return typeof y == "object" ? {
      ...y,
      enabled: Se
    } : {
      enabled: Se
    };
  }
}), U3 = /* @__PURE__ */ R.createContext(null), yv = "button", j3 = "Draggable";
function q3(i) {
  let {
    id: r,
    data: c,
    disabled: f = !1,
    attributes: s
  } = i;
  const d = Tr(j3), {
    activators: g,
    activatorEvent: v,
    active: y,
    activeNodeRect: S,
    ariaDescribedById: p,
    draggableNodes: m,
    over: T
  } = R.useContext(Hi), {
    role: j = yv,
    roleDescription: B = "draggable",
    tabIndex: Y = 0
  } = s ?? {}, Q = (y == null ? void 0 : y.id) === r, X = R.useContext(Q ? Ar : U3), [et, W] = gr(), [ot, nt] = gr(), $ = T3(g, r), K = zi(c);
  xn(
    () => (m.set(r, {
      id: r,
      key: d,
      node: et,
      activatorNode: ot,
      data: K
    }), () => {
      const yt = m.get(r);
      yt && yt.key === d && m.delete(r);
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [m, r]
  );
  const k = R.useMemo(() => ({
    role: j,
    tabIndex: Y,
    "aria-disabled": f,
    "aria-pressed": Q && j === yv ? !0 : void 0,
    "aria-roledescription": B,
    "aria-describedby": p.draggable
  }), [f, j, Y, Q, B, p.draggable]);
  return {
    active: y,
    activatorEvent: v,
    activeNodeRect: S,
    attributes: k,
    isDragging: Q,
    listeners: f ? void 0 : $,
    node: et,
    over: T,
    setNodeRef: W,
    setActivatorNodeRef: nt,
    transform: X
  };
}
function H3() {
  return R.useContext(Kv);
}
const B3 = "Droppable", Y3 = {
  timeout: 25
};
function Q3(i) {
  let {
    data: r,
    disabled: c = !1,
    id: f,
    resizeObserverConfig: s
  } = i;
  const d = Tr(B3), {
    active: g,
    dispatch: v,
    over: y,
    measureDroppableContainers: S
  } = R.useContext(Hi), p = R.useRef({
    disabled: c
  }), m = R.useRef(!1), T = R.useRef(null), j = R.useRef(null), {
    disabled: B,
    updateMeasurementsFor: Y,
    timeout: Q
  } = {
    ...Y3,
    ...s
  }, X = zi(Y ?? f), et = R.useCallback(
    () => {
      if (!m.current) {
        m.current = !0;
        return;
      }
      j.current != null && clearTimeout(j.current), j.current = setTimeout(() => {
        S(Array.isArray(X.current) ? X.current : [X.current]), j.current = null;
      }, Q);
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [Q]
  ), W = Cr({
    callback: et,
    disabled: B || !g
  }), ot = R.useCallback((k, yt) => {
    W && (yt && (W.unobserve(yt), m.current = !1), k && W.observe(k));
  }, [W]), [nt, $] = gr(ot), K = zi(r);
  return R.useEffect(() => {
    !W || !nt.current || (W.disconnect(), m.current = !1, W.observe(nt.current));
  }, [nt, W]), R.useEffect(
    () => (v({
      type: Re.RegisterDroppable,
      element: {
        id: f,
        key: d,
        disabled: c,
        node: nt,
        rect: T,
        data: K
      }
    }), () => v({
      type: Re.UnregisterDroppable,
      key: d,
      id: f
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [f]
  ), R.useEffect(() => {
    c !== p.current.disabled && (v({
      type: Re.SetDroppableDisabled,
      id: f,
      key: d,
      disabled: c
    }), p.current.disabled = c);
  }, [f, d, c, v]), {
    active: g,
    rect: T,
    isOver: (y == null ? void 0 : y.id) === f,
    node: nt,
    over: y,
    setNodeRef: $
  };
}
function G3(i) {
  let {
    animation: r,
    children: c
  } = i;
  const [f, s] = R.useState(null), [d, g] = R.useState(null), v = yr(c);
  return !c && !f && v && s(v), xn(() => {
    if (!d)
      return;
    const y = f == null ? void 0 : f.key, S = f == null ? void 0 : f.props.id;
    if (y == null || S == null) {
      s(null);
      return;
    }
    Promise.resolve(r(S, d)).then(() => {
      s(null);
    });
  }, [r, f, d]), Ee.createElement(Ee.Fragment, null, c, f ? R.cloneElement(f, {
    ref: g
  }) : null);
}
const K3 = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1
};
function X3(i) {
  let {
    children: r
  } = i;
  return Ee.createElement(Hi.Provider, {
    value: Gv
  }, Ee.createElement(Ar.Provider, {
    value: K3
  }, r));
}
const V3 = {
  position: "fixed",
  touchAction: "none"
}, Z3 = (i) => Ns(i) ? "transform 250ms ease" : void 0, k3 = /* @__PURE__ */ R.forwardRef((i, r) => {
  let {
    as: c,
    activatorEvent: f,
    adjustScale: s,
    children: d,
    className: g,
    rect: v,
    style: y,
    transform: S,
    transition: p = Z3
  } = i;
  if (!v)
    return null;
  const m = s ? S : {
    ...S,
    scaleX: 1,
    scaleY: 1
  }, T = {
    ...V3,
    width: v.width,
    height: v.height,
    top: v.top,
    left: v.left,
    transform: wi.Transform.toString(m),
    transformOrigin: s && f ? q2(f, v) : void 0,
    transition: typeof p == "function" ? p(f) : p,
    ...y
  };
  return Ee.createElement(c, {
    className: g,
    style: T,
    ref: r
  }, d);
}), J3 = (i) => (r) => {
  let {
    active: c,
    dragOverlay: f
  } = r;
  const s = {}, {
    styles: d,
    className: g
  } = i;
  if (d != null && d.active)
    for (const [v, y] of Object.entries(d.active))
      y !== void 0 && (s[v] = c.node.style.getPropertyValue(v), c.node.style.setProperty(v, y));
  if (d != null && d.dragOverlay)
    for (const [v, y] of Object.entries(d.dragOverlay))
      y !== void 0 && f.node.style.setProperty(v, y);
  return g != null && g.active && c.node.classList.add(g.active), g != null && g.dragOverlay && f.node.classList.add(g.dragOverlay), function() {
    for (const [y, S] of Object.entries(s))
      c.node.style.setProperty(y, S);
    g != null && g.active && c.node.classList.remove(g.active);
  };
}, $3 = (i) => {
  let {
    transform: {
      initial: r,
      final: c
    }
  } = i;
  return [{
    transform: wi.Transform.toString(r)
  }, {
    transform: wi.Transform.toString(c)
  }];
}, F3 = {
  duration: 250,
  easing: "ease",
  keyframes: $3,
  sideEffects: /* @__PURE__ */ J3({
    styles: {
      active: {
        opacity: "0"
      }
    }
  })
};
function W3(i) {
  let {
    config: r,
    draggableNodes: c,
    droppableContainers: f,
    measuringConfiguration: s
  } = i;
  return Er((d, g) => {
    if (r === null)
      return;
    const v = c.get(d);
    if (!v)
      return;
    const y = v.node.current;
    if (!y)
      return;
    const S = Qv(g);
    if (!S)
      return;
    const {
      transform: p
    } = ol(g).getComputedStyle(g), m = xv(p);
    if (!m)
      return;
    const T = typeof r == "function" ? r : I3(r);
    return jv(y, s.draggable.measure), T({
      active: {
        id: d,
        data: v.data,
        node: y,
        rect: s.draggable.measure(y)
      },
      draggableNodes: c,
      dragOverlay: {
        node: g,
        rect: s.dragOverlay.measure(S)
      },
      droppableContainers: f,
      measuringConfiguration: s,
      transform: m
    });
  });
}
function I3(i) {
  const {
    duration: r,
    easing: c,
    sideEffects: f,
    keyframes: s
  } = {
    ...F3,
    ...i
  };
  return (d) => {
    let {
      active: g,
      dragOverlay: v,
      transform: y,
      ...S
    } = d;
    if (!r)
      return;
    const p = {
      x: v.rect.left - g.rect.left,
      y: v.rect.top - g.rect.top
    }, m = {
      scaleX: y.scaleX !== 1 ? g.rect.width * y.scaleX / v.rect.width : 1,
      scaleY: y.scaleY !== 1 ? g.rect.height * y.scaleY / v.rect.height : 1
    }, T = {
      x: y.x - p.x,
      y: y.y - p.y,
      ...m
    }, j = s({
      ...S,
      active: g,
      dragOverlay: v,
      transform: {
        initial: y,
        final: T
      }
    }), [B] = j, Y = j[j.length - 1];
    if (JSON.stringify(B) === JSON.stringify(Y))
      return;
    const Q = f == null ? void 0 : f({
      active: g,
      dragOverlay: v,
      ...S
    }), X = v.node.animate(j, {
      duration: r,
      easing: c,
      fill: "forwards"
    });
    return new Promise((et) => {
      X.onfinish = () => {
        Q == null || Q(), et();
      };
    });
  };
}
let mv = 0;
function P3(i) {
  return R.useMemo(() => {
    if (i != null)
      return mv++, mv;
  }, [i]);
}
const t5 = /* @__PURE__ */ Ee.memo((i) => {
  let {
    adjustScale: r = !1,
    children: c,
    dropAnimation: f,
    style: s,
    transition: d,
    modifiers: g,
    wrapperElement: v = "div",
    className: y,
    zIndex: S = 999
  } = i;
  const {
    activatorEvent: p,
    active: m,
    activeNodeRect: T,
    containerNodeRect: j,
    draggableNodes: B,
    droppableContainers: Y,
    dragOverlay: Q,
    over: X,
    measuringConfiguration: et,
    scrollableAncestors: W,
    scrollableAncestorRects: ot,
    windowRect: nt
  } = H3(), $ = R.useContext(Ar), K = P3(m == null ? void 0 : m.id), k = Xv(g, {
    activatorEvent: p,
    active: m,
    activeNodeRect: T,
    containerNodeRect: j,
    draggingNodeRect: Q.rect,
    over: X,
    overlayNodeRect: Q.rect,
    scrollableAncestors: W,
    scrollableAncestorRects: ot,
    transform: $,
    windowRect: nt
  }), yt = Ls(T), st = W3({
    config: f,
    draggableNodes: B,
    droppableContainers: Y,
    measuringConfiguration: et
  }), dt = yt ? Q.setRef : void 0;
  return Ee.createElement(X3, null, Ee.createElement(G3, {
    animation: st
  }, m && K ? Ee.createElement(k3, {
    key: K,
    id: m.id,
    ref: dt,
    as: v,
    activatorEvent: p,
    adjustScale: r,
    className: y,
    transition: d,
    rect: yt,
    style: {
      zIndex: S,
      ...s
    },
    transform: k
  }, c) : null));
}), e5 = (i) => {
  let {
    activatorEvent: r,
    draggingNodeRect: c,
    transform: f
  } = i;
  if (c && r) {
    const s = Ri(r);
    if (!s)
      return f;
    const d = s.x - c.left, g = s.y - c.top;
    return {
      ...f,
      x: f.x + d - c.width / 2,
      y: f.y + g - c.height / 2
    };
  }
  return f;
};
function l5(i, r, c) {
  const f = Array.from(Array(i), () => new Array(r));
  for (let s = 0; s < i; s++)
    for (let d = 0; d < r; d++)
      f[s][d] = {
        squareId: `${Us(d, r, c)}${Vv(s, i, c)}`,
        // e.g. "a8" for row 0, column 0 in white orientation
        isLightSquare: (s + d) % 2 === 0
      };
  return f;
}
function Vv(i, r, c) {
  return c === "white" ? (r - i).toString() : (i + 1).toString();
}
function Us(i, r, c) {
  return c === "white" ? String.fromCharCode(97 + i) : String.fromCharCode(97 + r - i - 1);
}
function Ua(i, r, c) {
  return c === "white" ? i.charCodeAt(0) - 97 : r - (i.charCodeAt(0) - 97) - 1;
}
function Cs(i, r, c) {
  return c === "white" ? r - Number(i) : Number(i) - 1;
}
function bs(i, r, c) {
  const f = {}, s = i.split(" ")[0].split("/");
  for (let d = 0; d < s.length; d++) {
    let g = 0;
    for (const v of s[d])
      if (isNaN(Number(v))) {
        const y = `${Us(g, c, "white")}${Vv(d, r, "white")}`;
        f[y] = {
          pieceType: n5(v)
        }, g++;
      } else
        g += Number(v);
  }
  return f;
}
function n5(i) {
  return i.toLowerCase() === i ? "b" + i.toUpperCase() : "w" + i.toUpperCase();
}
function a5(i, r, c, f) {
  var d, g, v, y, S, p, m, T, j, B, Y, Q;
  const s = {};
  for (const X in r) {
    const et = [];
    if (((d = i[X]) == null ? void 0 : d.pieceType) !== r[X].pieceType) {
      for (const W in i)
        i[W].pieceType === r[X].pieceType && W !== X && i[W].pieceType !== ((g = r[W]) == null ? void 0 : g.pieceType) && et.push(W);
      if (et.length === 1)
        s[et[0]] = X;
      else {
        for (const W of et) {
          const ot = i[W].pieceType[1], nt = Math.abs(Ua(((v = W.match(/^[a-z]+/)) == null ? void 0 : v[0]) ?? "", c, f) - Ua(((y = X.match(/^[a-z]+/)) == null ? void 0 : y[0]) ?? "", c, f)), $ = Math.abs(Number(((S = W.match(/\d+$/)) == null ? void 0 : S[0]) ?? "") - Number(((p = X.match(/\d+$/)) == null ? void 0 : p[0]) ?? "")), K = (Ua(((m = W.match(/^[a-z]+/)) == null ? void 0 : m[0]) ?? "", c, f) + Number(((T = W.match(/\d+$/)) == null ? void 0 : T[0]) ?? "")) % 2 === 0, k = (Ua(((j = X.match(/^[a-z]+/)) == null ? void 0 : j[0]) ?? "", c, f) + Number(((B = X.match(/\d+$/)) == null ? void 0 : B[0]) ?? "")) % 2 === 0;
          if (ot === "P" && ((Y = W.match(/^[a-z]+/)) == null ? void 0 : Y[0]) === ((Q = X.match(/^[a-z]+/)) == null ? void 0 : Q[0])) {
            s[W] = X;
            break;
          }
          if (ot === "N" && (nt === 2 && $ === 1 || nt === 1 && $ === 2)) {
            s[W] = X;
            break;
          }
          if (ot === "B" && nt === $ && K === k) {
            s[W] = X;
            break;
          }
          if (ot === "R" && (nt === 0 || $ === 0)) {
            s[W] = X;
            break;
          }
          if (ot === "Q" && (nt === 0 || $ === 0 || nt === $)) {
            s[W] = X;
            break;
          }
          if (ot === "K" && nt <= 1 && $ <= 1) {
            s[W] = X;
            break;
          }
        }
        if (!Object.values(s).includes(X) && et.length > 0) {
          for (const W of et)
            if (!Object.keys(s).includes(W)) {
              s[W] = X;
              break;
            }
        }
      }
    }
  }
  return s;
}
function u5(i, r, c, f) {
  var d, g;
  const s = {};
  for (const v in r)
    if (((d = i[v]) == null ? void 0 : d.pieceType) !== r[v].pieceType)
      for (const y in i)
        ((g = r[y]) == null ? void 0 : g.pieceType) !== i[y].pieceType && i5(i, r, y, v, c, f) && (s[y] = v);
  return s;
}
function i5(i, r, c, f, s, d) {
  const g = i[c].pieceType, v = r[f].pieceType, y = /* @__PURE__ */ new Set(["Q", "R", "B", "N"]);
  let S, p;
  if (g[1] === "P" && y.has(v[1]))
    S = c, p = f;
  else if (v[1] === "P" && y.has(g[1]))
    S = f, p = c;
  else
    return !1;
  if (Math.abs(Ua(S[0], d, "black") - Ua(p[0], d, "black")) > 1 || g[0] !== v[0])
    return !1;
  const T = Cs(S[1], s, "black"), j = Cs(p[1], s, "black");
  return g[0] === "b" && T === 1 && j === 0 ? !0 : g[0] === "w" && T === s - 2 && j === s - 1;
}
function bv(i, r, c, f, s) {
  var y, S;
  const d = r / c, g = Ua(((y = s.match(/^[a-z]+/)) == null ? void 0 : y[0]) ?? "", c, i) * d + d / 2, v = Cs(((S = s.match(/\d+$/)) == null ? void 0 : S[0]) ?? "", f, i) * d + d / 2;
  return { x: g, y: v };
}
function c5(i, r, c) {
  const f = document.getElementById(`${i}-square-${r}`).getBoundingClientRect(), s = c.changedTouches;
  let d = !1;
  for (let g = 0; g < s.length; g++) {
    const v = s[g].clientX, y = s[g].clientY;
    if (v >= f.left && v <= f.right && y >= f.top && y <= f.bottom) {
      d = !0;
      break;
    }
  }
  return d;
}
const r5 = {
  wP: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsx("path", { d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z", style: {
    opacity: "1",
    fill: (i == null ? void 0 : i.fill) ?? "#ffffff",
    fillOpacity: "1",
    fillRule: "nonzero",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "miter",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }) }),
  wR: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: (i == null ? void 0 : i.fill) ?? "#ffffff",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 34,14 L 31,17 L 14,17 L 11,14" }), L.jsx("path", { d: "M 31,17 L 31,29.5 L 14,29.5 L 14,17", style: { strokeLinecap: "butt", strokeLinejoin: "miter" } }), L.jsx("path", { d: "M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5" }), L.jsx("path", { d: "M 11,14 L 34,14", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } })] }) }),
  wN: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18", style: { fill: (i == null ? void 0 : i.fill) ?? "#ffffff", stroke: "#000000" } }), L.jsx("path", { d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10", style: { fill: (i == null ? void 0 : i.fill) ?? "#ffffff", stroke: "#000000" } }), L.jsx("path", { d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z", style: { fill: "#000000", stroke: "#000000" } }), L.jsx("path", { d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z", transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)", style: { fill: "#000000", stroke: "#000000" } })] }) }),
  wB: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: "none",
    fillRule: "evenodd",
    fillOpacity: "1",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsxs("g", { style: {
    fill: (i == null ? void 0 : i.fill) ?? "#ffffff",
    stroke: "#000000",
    strokeLinecap: "butt"
  }, children: [L.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }), L.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }), L.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })] }), L.jsx("path", { d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } })] }) }),
  wQ: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    fill: (i == null ? void 0 : i.fill) ?? "#ffffff",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  }, children: [L.jsx("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" }), L.jsx("path", { d: "M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z" }), L.jsx("path", { d: "M 11.5,30 C 15,29 30,29 33.5,30", style: { fill: "none" } }), L.jsx("path", { d: "M 12,33.5 C 18,32.5 27,32.5 33,33.5", style: { fill: "none" } }), L.jsx("circle", { cx: "6", cy: "12", r: "2" }), L.jsx("circle", { cx: "14", cy: "9", r: "2" }), L.jsx("circle", { cx: "22.5", cy: "8", r: "2" }), L.jsx("circle", { cx: "31", cy: "9", r: "2" }), L.jsx("circle", { cx: "39", cy: "12", r: "2" })] }) }),
  wK: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 22.5,11.63 L 22.5,6", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), L.jsx("path", { d: "M 20,8 L 25,8", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), L.jsx("path", { d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25", style: {
    fill: (i == null ? void 0 : i.fill) ?? "#ffffff",
    stroke: "#000000",
    strokeLinecap: "butt",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37", style: { fill: (i == null ? void 0 : i.fill) ?? "#ffffff", stroke: "#000000" } }), L.jsx("path", { d: "M 12.5,30 C 18,27 27,27 32.5,30", style: { fill: "none", stroke: "#000000" } }), L.jsx("path", { d: "M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5", style: { fill: "none", stroke: "#000000" } }), L.jsx("path", { d: "M 12.5,37 C 18,34 27,34 32.5,37", style: { fill: "none", stroke: "#000000" } })] }) }),
  bP: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsx("path", { d: "m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z", style: {
    opacity: "1",
    fill: (i == null ? void 0 : i.fill) ?? "#000000",
    fillOpacity: "1",
    fillRule: "nonzero",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "miter",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  } }) }),
  bR: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: (i == null ? void 0 : i.fill) ?? "#000000",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 12.5,32 L 14,29.5 L 31,29.5 L 32.5,32 L 12.5,32 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 14,29.5 L 14,16.5 L 31,16.5 L 31,29.5 L 14,29.5 z ", style: { strokeLinecap: "butt", strokeLinejoin: "miter" } }), L.jsx("path", { d: "M 14,16.5 L 11,14 L 34,14 L 31,16.5 L 14,16.5 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 z ", style: { strokeLinecap: "butt" } }), L.jsx("path", { d: "M 12,35.5 L 33,35.5 L 33,35.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 13,31.5 L 32,31.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 14,29.5 L 31,29.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 14,16.5 L 31,16.5", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 11,14 L 34,14", style: {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: "1",
    strokeLinejoin: "miter"
  } })] }) }),
  bN: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18", style: { fill: (i == null ? void 0 : i.fill) ?? "#000000", stroke: "#000000" } }), L.jsx("path", { d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10", style: { fill: (i == null ? void 0 : i.fill) ?? "#000000", stroke: "#000000" } }), L.jsx("path", { d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z", style: { fill: "#ffffff", stroke: "#ffffff" } }), L.jsx("path", { d: "M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z", transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)", style: { fill: "#ffffff", stroke: "#ffffff" } }), L.jsx("path", { d: "M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z ", style: { fill: "#ffffff", stroke: "none" } })] }) }),
  bB: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    opacity: "1",
    fill: "none",
    fillRule: "evenodd",
    fillOpacity: "1",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsxs("g", { style: {
    fill: (i == null ? void 0 : i.fill) ?? "#000000",
    stroke: "#000000",
    strokeLinecap: "butt"
  }, children: [L.jsx("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }), L.jsx("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }), L.jsx("path", { d: "M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z" })] }), L.jsx("path", { d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18", style: { fill: "none", stroke: "#ffffff", strokeLinejoin: "miter" } })] }) }),
  bQ: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    fill: (i == null ? void 0 : i.fill) ?? "#000000",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, children: [L.jsx("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z", style: { strokeLinecap: "butt", fill: (i == null ? void 0 : i.fill) ?? "#000000" } }), L.jsx("path", { d: "m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1,2.5 -1,2.5 -1.5,1.5 0,2.5 0,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0,-2.5 0,0 0.5,-1.5 -1,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4 -8.5,-1.5 -18.5,-1.5 -27,0 z" }), L.jsx("path", { d: "M 11.5,30 C 15,29 30,29 33.5,30" }), L.jsx("path", { d: "m 12,33.5 c 6,-1 15,-1 21,0" }), L.jsx("circle", { cx: "6", cy: "12", r: "2" }), L.jsx("circle", { cx: "14", cy: "9", r: "2" }), L.jsx("circle", { cx: "22.5", cy: "8", r: "2" }), L.jsx("circle", { cx: "31", cy: "9", r: "2" }), L.jsx("circle", { cx: "39", cy: "12", r: "2" }), L.jsx("path", { d: "M 11,38.5 A 35,35 1 0 0 34,38.5", style: { fill: "none", stroke: "#000000", strokeLinecap: "butt" } }), L.jsxs("g", { style: { fill: "none", stroke: "#ffffff" }, children: [L.jsx("path", { d: "M 11,29 A 35,35 1 0 1 34,29" }), L.jsx("path", { d: "M 12.5,31.5 L 32.5,31.5" }), L.jsx("path", { d: "M 11.5,34.5 A 35,35 1 0 0 33.5,34.5" }), L.jsx("path", { d: "M 10.5,37.5 A 35,35 1 0 0 34.5,37.5" })] })] }) }),
  bK: (i) => L.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 45 45", width: "100%", height: "100%", style: i == null ? void 0 : i.svgStyle, children: L.jsxs("g", { style: {
    fill: "none",
    fillOpacity: "1",
    fillRule: "evenodd",
    stroke: "#000000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: "4",
    strokeDasharray: "none",
    strokeOpacity: "1"
  }, children: [L.jsx("path", { d: "M 22.5,11.63 L 22.5,6", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" }, id: "path6570" }), L.jsx("path", { d: "M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25", style: {
    fill: (i == null ? void 0 : i.fill) ?? "#000000",
    fillOpacity: "1",
    strokeLinecap: "butt",
    strokeLinejoin: "miter"
  } }), L.jsx("path", { d: "M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37", style: { fill: (i == null ? void 0 : i.fill) ?? "#000000", stroke: "#000000" } }), L.jsx("path", { d: "M 20,8 L 25,8", style: { fill: "none", stroke: "#000000", strokeLinejoin: "miter" } }), L.jsx("path", { d: "M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,24.5 L 22.5,26.6 L 22.5,24.5 C 20,18 10.85,14 6.97,19.85 C 4.5,25.5 13,29.5 13,29.5", style: { fill: "none", stroke: "#ffffff" } }), L.jsx("path", { d: "M 12.5,30 C 18,27 27,27 32.5,30 M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5 M 12.5,37 C 18,34 27,34 32.5,37", style: { fill: "none", stroke: "#ffffff" } })] }) })
};
function Zv(i) {
  return {
    display: "grid",
    gridTemplateColumns: `repeat(${i}, 1fr)`,
    overflow: "hidden",
    width: "100%",
    height: "100%",
    position: "relative"
  };
}
const kv = {
  aspectRatio: "1/1",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative"
}, Jv = {
  backgroundColor: "#B58863"
}, $v = {
  backgroundColor: "#F0D9B5"
}, Fv = {
  boxShadow: "inset 0px 0px 0px 1px black"
}, Wv = {
  color: "#F0D9B5"
}, Iv = {
  color: "#B58863"
}, Pv = {
  fontSize: "13px",
  position: "absolute",
  bottom: 1,
  right: 4,
  userSelect: "none"
}, tg = {
  fontSize: "13px",
  position: "absolute",
  top: 2,
  left: 2,
  userSelect: "none"
}, eg = {
  transform: "scale(1.2)"
}, lg = {
  opacity: 0.5
}, f5 = {
  colors: {
    default: "#ffaa00",
    shift: "#4caf50",
    ctrl: "#f44336",
    alt: "#9c27b0",
    meta: "#fbbf24"
  },
  // TODO: remove support for legacy arrow color props in future breaking version
  /** @deprecated Use `colors.default` instead */
  color: "#ffaa00",
  // color if no modifiers are held down when drawing an arrow
  /** @deprecated Use `colors.shift` instead */
  secondaryColor: "#4caf50",
  // color if shift is held down when drawing an arrow
  /** @deprecated Use `colors.ctrl` instead */
  tertiaryColor: "#f44336",
  // color if control is held down when drawing an arrow
  arrowLengthReducerDenominator: 8,
  // the lower the denominator, the greater the arrow length reduction (e.g. 8 = 1/8 of a square width removed, 4 = 1/4 of a square width removed)
  sameTargetArrowLengthReducerDenominator: 4,
  // as above but for arrows targeting the same square (a greater reduction is used to avoid overlaps)
  arrowWidthDenominator: 5,
  // the lower the denominator, the greater the arrow width (e.g. 5 = 1/5 of a square width, 10 = 1/10 of a square width)
  activeArrowWidthMultiplier: 0.9,
  // the multiplier for the arrow width when it is being drawn
  opacity: 0.65,
  // opacity of arrow when not being drawn
  activeOpacity: 0.5,
  // opacity of arrow when it is being drawn
  arrowStartOffset: 0
  // how far from the center of the start square the arrow begins, as a fraction of square width (0 = center, 0.5 = edge). Values between 0.3-0.4 give a chess.com-like look where the arrow starts near the base of the piece. Values above 0.5 will start outside the square.
};
class o5 extends ws {
  constructor(c) {
    const f = {};
    super({
      ...c,
      onCancel: () => {
        var s;
        (s = f.current) == null || s.teardown(), c.onCancel();
      },
      onEnd: () => {
        var s;
        (s = f.current) == null || s.teardown(), c.onEnd();
      }
    });
    ie(this, "handleContextMenu", () => {
      this.teardown(), this.handleCancel();
    });
    f.current = this, typeof window < "u" && window.addEventListener("contextmenu", this.handleContextMenu, {
      passive: !1
    });
  }
  teardown() {
    typeof window < "u" && window.removeEventListener("contextmenu", this.handleContextMenu);
  }
}
const ng = R.createContext(null), Nu = () => R.use(ng);
function s5({ children: i, options: r }) {
  const {
    // id
    id: c = "chessboard",
    // pieces and position
    pieces: f = r5,
    position: s = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR",
    // board dimensions and orientation
    boardOrientation: d = "white",
    chessboardRows: g = 8,
    chessboardColumns: v = 8,
    // board and squares styles
    boardStyle: y = Zv(v),
    squareStyle: S = kv,
    squareStyles: p = {},
    darkSquareStyle: m = Jv,
    lightSquareStyle: T = $v,
    dropSquareStyle: j = Fv,
    draggingPieceStyle: B = eg,
    draggingPieceGhostStyle: Y = lg,
    // notation
    darkSquareNotationStyle: Q = Wv,
    lightSquareNotationStyle: X = Iv,
    alphaNotationStyle: et = Pv,
    numericNotationStyle: W = tg,
    showNotation: ot = !0,
    // animation
    animationDurationInMs: nt = 300,
    showAnimations: $ = !0,
    // drag and drop
    allowDragging: K = !0,
    allowDragOffBoard: k = !0,
    allowAutoScroll: yt = !1,
    dragActivationDistance: st = 1,
    // arrows
    allowDrawingArrows: dt = !0,
    arrows: xt = [],
    arrowOptions: it = f5,
    clearArrowsOnClick: Kt = !0,
    clearArrowsOnPositionChange: Yt = !0,
    // handlers
    canDragPiece: J,
    onArrowsChange: tt,
    onMouseOutSquare: ht,
    onMouseOverSquare: Tt,
    onPieceClick: Dt,
    onPieceDrag: ve,
    onPieceDragCancel: te,
    onPieceDrop: Jt,
    onSquareClick: E,
    onSquareMouseDown: G,
    onSquareMouseUp: I,
    onSquareRightClick: V,
    squareRenderer: Nt
  } = r || {}, [mt, bt] = R.useState(null), [P, at] = R.useState(typeof s == "string" ? bs(s, g, v) : s), [Ie, Te] = R.useState({}), [me, ce] = R.useState(null), [Vt, zt] = R.useState(null), [xe, de] = R.useState(null), [be, al] = R.useState([]), [zl, Qe] = R.useState(null), ml = R.useRef(null), Pl = `dnd-${c}`;
  R.useEffect(() => {
    const Zt = typeof s == "string" ? bs(s, g, v) : s;
    if (Yt && (al((qt) => qt.length > 0 ? [] : qt), zt(null), de(null)), !$) {
      at(Zt);
      return;
    }
    const ct = zl;
    ct && (at(ct), Qe(null));
    const Ct = a5(
      ct ?? P,
      // use the saved position if it exists, otherwise use the current position
      Zt,
      v,
      d
    ), sl = Object.keys(Ct).length > 1;
    if (me && sl) {
      const qt = { ...P };
      delete qt[me.sourceSquare], qt[me.targetSquare] = {
        pieceType: me.piece
      }, at(qt);
      const ne = { ...Ct };
      delete ne[me.sourceSquare], Te(ne);
      const Se = setTimeout(() => {
        at(Zt), Te({}), ce(null);
      }, nt);
      ml.current = Se;
      return;
    }
    if (me) {
      at(Zt), ce(null);
      return;
    }
    if (Object.keys(Ct).length === 0) {
      const qt = u5(ct ?? P, Zt, g, v);
      if (Object.keys(qt).length === 1) {
        Te(qt), Qe(Zt);
        const ne = setTimeout(() => {
          at(Zt), Te({}), Qe(null);
        }, nt);
        ml.current = ne;
        return;
      }
    }
    Te(Ct), Qe(Zt);
    const re = setTimeout(() => {
      at(Zt), Te({}), Qe(null);
    }, nt);
    return ml.current = re, () => {
      ml.current && clearTimeout(ml.current);
    };
  }, [s]), R.useEffect(() => {
    at(typeof s == "string" ? bs(s, g, v) : s);
  }, [g, v, d]), R.useEffect(() => {
    tt == null || tt({ arrows: be });
  }, [be]);
  const ul = R.useMemo(() => l5(g, v, d), [g, v, d]), bl = R.useCallback((Zt, ct) => {
    if (!dt)
      return;
    const Ct = be.findIndex((re) => re.startSquare === Vt && re.endSquare === Zt);
    if (xt.some((re) => re.startSquare === Vt && re.endSquare === Zt)) {
      zt(null), de(null);
      return;
    }
    if (Vt && Vt !== Zt) {
      let re = it.color;
      it.colors ? ct != null && ct.altKey && it.colors.alt ? re = it.colors.alt : ct != null && ct.shiftKey && it.colors.shift ? re = it.colors.shift : ct != null && ct.ctrlKey && it.colors.ctrl ? re = it.colors.ctrl : ct != null && ct.metaKey && it.colors.meta ? re = it.colors.meta : re = it.colors.default || it.color : re = ct != null && ct.shiftKey ? it.secondaryColor : ct != null && ct.ctrlKey ? it.tertiaryColor : it.color, al((qt) => Ct === -1 ? [
        ...qt,
        {
          startSquare: Vt,
          endSquare: Zt,
          color: re
        }
      ] : qt.filter((ne, Se) => Se !== Ct)), zt(null), de(null);
    }
  }, [
    dt,
    xt,
    // TODO : remove support for legacy arrow color props in future breaking version
    it.color,
    it.secondaryColor,
    it.tertiaryColor,
    be,
    Vt,
    xe
  ]), we = R.useCallback(() => {
    Kt && (al([]), zt(null), de(null));
  }, [Kt]), tn = R.useCallback((Zt, ct) => {
    let Ct = it.color;
    it.colors ? ct != null && ct.altKey && it.colors.alt ? Ct = it.colors.alt : ct != null && ct.shiftKey && it.colors.shift ? Ct = it.colors.shift : ct != null && ct.ctrlKey && it.colors.ctrl ? Ct = it.colors.ctrl : ct != null && ct.metaKey && it.colors.meta ? Ct = it.colors.meta : Ct = it.colors.default || it.color : Ct = ct != null && ct.shiftKey ? it.secondaryColor : ct != null && ct.ctrlKey ? it.tertiaryColor : it.color, de(Zt ? { square: Zt, color: Ct } : null);
  }, [it]), Pe = R.useCallback(() => {
    bt(null), te == null || te();
  }, [te]), Mn = R.useCallback(function(ct) {
    var sl;
    if (!mt)
      return;
    const Ct = (sl = ct.over) == null ? void 0 : sl.id.toString();
    if (!Ct) {
      (Jt == null ? void 0 : Jt({
        piece: mt,
        sourceSquare: mt.position,
        targetSquare: null
      })) && ce({
        piece: mt.pieceType,
        sourceSquare: mt.position,
        targetSquare: ""
      }), bt(null);
      return;
    }
    ct.over && (Jt != null && Jt({
      piece: mt,
      sourceSquare: mt.position,
      targetSquare: Ct
    }) && ce({
      piece: mt.pieceType,
      sourceSquare: mt.position,
      targetSquare: Ct
    }), bt(null));
  }, [mt]), zn = R.useCallback(
    // active.id is the id of the piece being dragged
    function({ active: ct }) {
      var sl;
      const Ct = (sl = ct.data.current) == null ? void 0 : sl.isSparePiece;
      ve == null || ve({
        isSparePiece: Ct,
        piece: Ct ? {
          pieceType: ct.id
        } : P[ct.id],
        square: Ct ? null : ct.id
      }), bt({
        isSparePiece: Ct,
        position: ct.id,
        pieceType: Ct ? ct.id : P[ct.id].pieceType
      });
    },
    [P]
  ), en = st > 0 ? {
    distance: st
  } : void 0, Xl = U2(sr(o5, {
    activationConstraint: en
  }), sr(zs), sr(Bv, {
    activationConstraint: en
  }), sr(Hv));
  function ln(Zt) {
    return Zt.pointerCoordinates ? X2(Zt) : Dv(Zt);
  }
  return L.jsx(ng.Provider, { value: {
    // chessboard options
    id: c,
    pieces: f,
    boardOrientation: d,
    chessboardRows: g,
    chessboardColumns: v,
    boardStyle: y,
    squareStyle: S,
    squareStyles: p,
    darkSquareStyle: m,
    lightSquareStyle: T,
    dropSquareStyle: j,
    draggingPieceStyle: B,
    draggingPieceGhostStyle: Y,
    darkSquareNotationStyle: Q,
    lightSquareNotationStyle: X,
    alphaNotationStyle: et,
    numericNotationStyle: W,
    showNotation: ot,
    animationDurationInMs: nt,
    showAnimations: $,
    allowDragging: K,
    allowDragOffBoard: k,
    allowDrawingArrows: dt,
    arrows: xt,
    arrowOptions: it,
    canDragPiece: J,
    onMouseOutSquare: ht,
    onMouseOverSquare: Tt,
    onPieceClick: Dt,
    onSquareClick: E,
    onSquareMouseDown: G,
    onSquareMouseUp: I,
    onSquareRightClick: V,
    squareRenderer: Nt,
    // internal state
    board: ul,
    isWrapped: !0,
    draggingPiece: mt,
    currentPosition: P,
    positionDifferences: Ie,
    newArrowStartSquare: Vt,
    newArrowOverSquare: xe,
    setNewArrowStartSquare: zt,
    setNewArrowOverSquare: tn,
    internalArrows: be,
    drawArrow: bl,
    clearArrows: we
  }, children: L.jsx(L3, { autoScroll: yt, collisionDetection: ln, onDragStart: zn, onDragEnd: Mn, onDragCancel: Pe, sensors: Xl, id: Pl, children: i }) });
}
function d5() {
  const { id: i, arrows: r, arrowOptions: c, boardOrientation: f, chessboardColumns: s, chessboardRows: d, internalArrows: g, newArrowStartSquare: v, newArrowOverSquare: y } = Nu(), S = 2048, p = S * (d / s), m = v && y && v !== y.square ? {
    startSquare: v,
    endSquare: y.square,
    color: y.color
  } : null, T = m ? [...r, ...g, m] : [...r, ...g];
  return L.jsx("svg", { viewBox: `0 0 ${S} ${p}`, style: {
    position: "absolute",
    top: "0",
    right: "0",
    bottom: "0",
    left: "0",
    pointerEvents: "none",
    zIndex: "20"
    // place above pieces
  }, children: T.map((j, B) => {
    const Y = bv(f, S, s, d, j.startSquare), Q = bv(f, S, s, d, j.endSquare), X = S / s;
    let et = X / c.arrowLengthReducerDenominator;
    const W = m && B === T.length - 1;
    T.some((yt) => yt.startSquare !== j.startSquare && yt.endSquare === j.endSquare) && !W && (et = X / c.sameTargetArrowLengthReducerDenominator);
    const ot = Q.x - Y.x, nt = Q.y - Y.y, $ = Math.hypot(nt, ot), K = X * c.arrowStartOffset;
    let k;
    if ($ === Math.hypot(1, 2) * X) {
      const yt = Math.abs(ot) < Math.abs(nt), st = yt ? { x: Y.x, y: Y.y + Math.sign(nt) * K } : { x: Y.x + Math.sign(ot) * K, y: Y.y }, dt = yt ? { x: Y.x, y: Q.y } : { x: Q.x, y: Y.y }, xt = Q.x - dt.x, it = Q.y - dt.y, Kt = X, Yt = {
        x: dt.x + xt * (Kt - et) / Kt,
        y: dt.y + it * (Kt - et) / Kt
      };
      k = `M${st.x},${st.y} L${dt.x},${dt.y} L${Yt.x},${Yt.y}`;
    } else {
      const yt = {
        x: Y.x + ot * K / $,
        y: Y.y + nt * K / $
      }, st = {
        x: Y.x + ot * ($ - et) / $,
        y: Y.y + nt * ($ - et) / $
      };
      k = `M${yt.x},${yt.y} L${st.x},${st.y}`;
    }
    return L.jsxs(R.Fragment, { children: [L.jsx("marker", { id: `${i}-arrowhead-${B}-${j.startSquare}-${j.endSquare}`, markerWidth: "2", markerHeight: "2.5", refX: "1.25", refY: "1.25", orient: "auto", children: L.jsx("polygon", { points: "0.3 0, 2 1.25, 0.3 2.5", fill: j.color }) }), L.jsx("path", { d: k, fill: "none", opacity: W ? c.activeOpacity : c.opacity, stroke: j.color, strokeWidth: W ? c.activeArrowWidthMultiplier * (X / c.arrowWidthDenominator) : X / c.arrowWidthDenominator, markerEnd: `url(#${i}-arrowhead-${B}-${j.startSquare}-${j.endSquare})` })] }, `${i}-arrow-${j.startSquare}-${j.endSquare}${W ? "-active" : ""}`);
  }) });
}
function h5({ children: i, isSparePiece: r = !1, pieceType: c, position: f }) {
  const { allowDragging: s, canDragPiece: d } = Nu(), { setNodeRef: g, attributes: v, listeners: y } = q3({
    id: f,
    data: {
      isSparePiece: r,
      pieceType: c
    },
    disabled: !s || d && !d({
      piece: { pieceType: c },
      isSparePiece: r,
      square: f
    })
  });
  return L.jsx("div", { ref: g, ...v, ...y, children: i });
}
function v5({ children: i, squareId: r }) {
  const { isOver: c, setNodeRef: f } = Q3({
    id: r
  });
  return L.jsx("div", { ref: f, children: i({ isOver: c }) });
}
const Sv = R.memo(function({ clone: r, isSparePiece: c = !1, position: f, pieceType: s }) {
  const { id: d, allowDragging: g, animationDurationInMs: v, boardOrientation: y, canDragPiece: S, draggingPiece: p, draggingPieceStyle: m, draggingPieceGhostStyle: T, pieces: j, positionDifferences: B, onPieceClick: Y } = Nu(), [Q, X] = R.useState({});
  let et = r ? "grabbing" : "grab";
  (!g || S && !S({ piece: { pieceType: s }, isSparePiece: c, square: f })) && (et = "pointer"), R.useEffect(() => {
    var ot;
    if (B[f]) {
      const nt = f, $ = B[f], K = (ot = document.querySelector(`#${d}-square-${nt}`)) == null ? void 0 : ot.getBoundingClientRect().width;
      if (!K)
        return;
      X({
        transform: `translate(${(y === "black" ? -1 : 1) * ($.charCodeAt(0) - nt.charCodeAt(0)) * K}px, ${(y === "black" ? -1 : 1) * (Number(nt[1]) - Number($[1])) * K}px)`,
        transition: `transform ${v}ms`,
        position: "relative",
        // creates a new stacking context so the piece stays above squares during animation
        zIndex: 10
      });
    } else
      X({});
  }, [B]);
  const W = j[s];
  return L.jsx("div", { id: `${d}-piece-${s}-${f}`, "data-piece": s, style: {
    ...Q,
    ...r ? { ...eg, ...m } : {},
    ...!r && (p == null ? void 0 : p.position) === f ? { ...lg, ...T } : {},
    width: "100%",
    height: "100%",
    cursor: et,
    touchAction: "none"
    // prevent zooming and scrolling on touch devices
  }, onClick: () => Y == null ? void 0 : Y({ isSparePiece: c, piece: { pieceType: s }, square: f }), children: L.jsx(W, { square: f }) });
}), g5 = R.memo(function({ children: r, squareId: c, isLightSquare: f, isOver: s }) {
  var G, I;
  const [d, g] = R.useState(!1), [v, y] = R.useState(!1), { id: S, allowDrawingArrows: p, boardOrientation: m, chessboardColumns: T, chessboardRows: j, currentPosition: B, draggingPiece: Y, squareStyle: Q, squareStyles: X, darkSquareStyle: et, lightSquareStyle: W, dropSquareStyle: ot, darkSquareNotationStyle: nt, lightSquareNotationStyle: $, alphaNotationStyle: K, numericNotationStyle: k, showNotation: yt, onMouseOutSquare: st, onMouseOverSquare: dt, onSquareClick: xt, onSquareMouseDown: it, onSquareMouseUp: Kt, onSquareRightClick: Yt, squareRenderer: J, newArrowStartSquare: tt, setNewArrowStartSquare: ht, setNewArrowOverSquare: Tt, drawArrow: Dt, clearArrows: ve } = Nu(), te = R.useRef(s);
  R.useEffect(() => {
    s && Y ? dt == null || dt({
      piece: B[c] ?? null,
      square: c
    }) : !s && Y && te.current && (st == null || st({
      piece: B[c] ?? null,
      square: c
    })), te.current = s;
  }, [B, Y, s, c]), R.useEffect(() => {
    Y && v && y(!1);
  }, [Y, v]);
  const Jt = (G = c.match(/^[a-z]+/)) == null ? void 0 : G[0], E = (I = c.match(/\d+$/)) == null ? void 0 : I[0];
  return L.jsxs("div", { id: `${S}-square-${c}`, style: {
    ...kv,
    ...Q,
    ...f ? { ...$v, ...W } : { ...Jv, ...et },
    ...s ? { ...Fv, ...ot } : {}
  }, "data-column": Jt, "data-row": E, "data-square": c, onClick: (V) => {
    V.button === 0 && (xt == null || xt({
      piece: B[c] ?? null,
      square: c
    }));
  }, onTouchStart: () => {
    y(!0);
  }, onTouchEnd: (V) => {
    V.preventDefault(), c5(S, c, V) && v && (xt == null || xt({
      piece: B[c] ?? null,
      square: c
    })), y(!1);
  }, onContextMenu: (V) => {
    V.preventDefault(), d || Yt == null || Yt({
      piece: B[c] ?? null,
      square: c
    }), g(!1);
  }, onMouseDown: (V) => {
    V.button === 0 && ve(), V.button === 2 && p && ht(c), it == null || it({
      piece: B[c] ?? null,
      square: c
    }, V);
  }, onMouseUp: (V) => {
    V.button === 2 && (p && tt && tt !== c ? (g(!0), Dt(c, {
      shiftKey: V.shiftKey,
      ctrlKey: V.ctrlKey,
      altKey: V.altKey,
      metaKey: V.metaKey
    })) : tt === c && (ht(null), Tt(null))), Kt == null || Kt({
      piece: B[c] ?? null,
      square: c
    }, V);
  }, onMouseOver: (V) => {
    V.buttons === 2 && p && tt && tt !== c ? Tt(c, {
      shiftKey: V.shiftKey,
      ctrlKey: V.ctrlKey,
      altKey: V.altKey,
      metaKey: V.metaKey
    }) : tt === c && Tt(null), Y || dt == null || dt({
      piece: B[c] ?? null,
      square: c
    });
  }, onMouseLeave: () => {
    Y || st == null || st({
      piece: B[c] ?? null,
      square: c
    });
  }, children: [yt ? L.jsxs("span", { style: f ? {
    ...Iv,
    ...$
  } : {
    ...Wv,
    ...nt
  }, children: [E === (m === "white" ? "1" : j.toString()) && L.jsx("span", { style: { ...Pv, ...K }, children: Jt }), Jt === (m === "white" ? "a" : Us(0, T, m)) && L.jsx("span", { style: {
    ...tg,
    ...k
  }, children: E })] }) : null, (J == null ? void 0 : J({
    piece: B[c] ?? null,
    square: c,
    children: r
  })) || L.jsx("div", { style: {
    width: "100%",
    height: "100%",
    ...X[c]
  }, children: r })] });
}), y5 = (i, r) => ({ transform: c }) => {
  const f = typeof document < "u" ? document.getElementById(`${i}-board`) : null;
  if (!f)
    return c;
  const s = f.getBoundingClientRect(), d = f.querySelector('[data-column="a"][data-row="1"]');
  if (!d)
    return c;
  const v = d.getBoundingClientRect().width / 2, y = r.match(/^([a-zA-Z]+)(\d+)$/);
  if (!y)
    return c;
  const [, S, p] = y, m = f.querySelector(`[data-column="${S}"][data-row="${p}"]`);
  if (!m)
    return c;
  const T = m.getBoundingClientRect(), j = T.left + v - s.left, B = T.top + v - s.top, Y = -j, Q = s.width - j, X = -B, et = s.height - B, W = Math.min(Math.max(c.x, Y), Q), ot = Math.min(Math.max(c.y, X), et);
  return {
    ...c,
    x: W,
    y: ot
  };
};
function pv() {
  const { allowDragOffBoard: i, board: r, boardStyle: c, chessboardColumns: f, currentPosition: s, draggingPiece: d, id: g } = Nu();
  return L.jsxs(L.Fragment, { children: [L.jsxs("div", { id: `${g}-board`, style: { ...Zv(f), ...c }, children: [r.map((v) => v.map((y) => {
    const S = s[y.squareId];
    return L.jsx(v5, { squareId: y.squareId, children: ({ isOver: p }) => L.jsx(g5, { isOver: p, ...y, children: S ? L.jsx(h5, { isSparePiece: !1, position: y.squareId, pieceType: S.pieceType, children: L.jsx(Sv, { ...S, position: y.squareId }) }) : null }) }, y.squareId);
  })), L.jsx(d5, {})] }), L.jsx(t5, { dropAnimation: null, modifiers: [
    e5,
    ...i ? [] : [y5(g, (d == null ? void 0 : d.position) || "")]
  ], children: d ? L.jsx(Sv, { clone: !0, position: d.position, pieceType: d.pieceType }) : null })] });
}
function m5({ options: i }) {
  const { isWrapped: r } = Nu() ?? { isWrapped: !1 };
  return r ? L.jsx(pv, {}) : L.jsx(s5, { options: i, children: L.jsx(pv, {}) });
}
const fa = [
  {
    name: "Philidor's Legacy",
    mateIn: 4,
    fen: "5r1k/6pp/8/6N1/8/1Q6/8/6K1 w - - 0 1",
    line: [
      { p: ["g5", "f7"], r: ["h8", "g8"] },
      { p: ["f7", "h6"], r: ["g8", "h8"] },
      { p: ["b3", "g8"], r: ["f8", "g8"] },
      { p: ["h6", "f7"], r: null }
    ]
  },
  {
    name: "The Diagonal Mate",
    mateIn: 2,
    fen: "6k1/5p1p/6p1/8/2B5/8/8/5QK1 w - - 0 1",
    line: [
      { p: ["f1", "f7"], r: ["g8", "h8"] },
      { p: ["f7", "f8"], r: null }
    ]
  },
  {
    name: "Boden's Mate",
    mateIn: 2,
    fen: "2kr4/1p1p4/2n5/1B6/5B2/8/2Q5/6K1 w - - 0 1",
    line: [
      { p: ["c2", "c6"], r: ["b7", "c6"] },
      { p: ["b5", "a6"], r: null }
    ]
  },
  {
    name: "Légal's Mate",
    mateIn: 3,
    fen: "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
    line: [
      { p: ["f3", "e5"], r: ["g4", "d1"] },
      { p: ["c4", "f7"], r: ["e8", "e7"] },
      { p: ["c3", "d5"], r: null }
    ]
  }
], b5 = () => {
  const i = R.useRef(new _2(fa[0].fen)), r = R.useRef(0), c = R.useRef(null), [f, s] = R.useState(0), [d, g] = R.useState(fa[0].fen), [v, y] = R.useState("idle"), [S, p] = R.useState(null), [m, T] = R.useState({}), j = fa[f], B = f === fa.length - 1, Y = ($) => {
    if (v === "solved" || i.current.turn() !== "w") return !1;
    const K = i.current.get($);
    if (!K || K.color !== "w") return !1;
    const k = i.current.moves({ square: $, verbose: !0 });
    if (!k.length) return !1;
    const yt = {};
    return k.forEach((st) => {
      yt[st.to] = i.current.get(st.to) ? { background: "radial-gradient(circle, rgba(29,19,12,0.3) 78%, transparent 80%)" } : { background: "radial-gradient(circle, rgba(29,19,12,0.32) 20%, transparent 22%)", borderRadius: "50%" };
    }), yt[$] = { background: "rgba(194,159,116,0.5)" }, T(yt), !0;
  }, Q = () => {
    y("wrong"), clearTimeout(c.current), c.current = setTimeout(() => y(r.current === 0 ? "idle" : "progress"), 1500);
  }, X = ($, K) => {
    var dt;
    if (v === "solved") return !1;
    const k = (dt = j.line[r.current]) == null ? void 0 : dt.p;
    if (!k || $ !== k[0] || K !== k[1])
      return Q(), !1;
    i.current.move({ from: $, to: K, promotion: "q" });
    const yt = j.line[r.current], st = r.current === j.line.length - 1;
    return r.current += 1, g(i.current.fen()), y(st ? "solved" : "progress"), st && f < fa.length - 1 && setTimeout(() => ot(f + 1), 1500), yt.r && setTimeout(() => {
      i.current.move({ from: yt.r[0], to: yt.r[1], promotion: "q" }), g(i.current.fen());
    }, 380), !0;
  }, et = ({ sourceSquare: $, targetSquare: K }) => (p(null), T({}), K ? X($, K) : !1), W = ({ square: $ }) => {
    if (v !== "solved") {
      if (S) {
        const K = X(S, $);
        p(null), T({}), !K && Y($) && p($);
        return;
      }
      Y($) && p($);
    }
  }, ot = ($) => {
    clearTimeout(c.current), i.current.load(fa[$].fen), r.current = 0, s($), g(fa[$].fen), y("idle"), p(null), T({});
  }, nt = v === "solved" ? B ? "All four solved you cooked ☺︎" : "Solved next puzzle…♕" : v === "wrong" ? "not the move — try again" : v === "progress" ? "nice — keep the attack going" : `${j.name} · mate in ${j.mateIn}`;
  return /* @__PURE__ */ L.jsxs("div", { className: "shrink-0 mx-auto md:mx-0 w-[252px] sm:w-[272px] -mt-12", children: [
    /* @__PURE__ */ L.jsxs("div", { className: "flex items-end justify-between gap-3 mb-2", children: [
      /* @__PURE__ */ L.jsx("p", { className: "font-script text-[13px] leading-[1.15] text-brand-medium/70 text-left", children: "I enjoy solving problems — some just happen to have 64 squares. Now it's your turn, haha" }),
      /* @__PURE__ */ L.jsxs("p", { className: "text-[9px] uppercase tracking-[0.15em] text-brand-accent font-bold shrink-0 whitespace-nowrap", children: [
        "Puzzle ",
        f + 1,
        "/",
        fa.length
      ] })
    ] }),
    /* @__PURE__ */ L.jsx("div", { className: "rounded-xl overflow-hidden shadow-[0_18px_40px_rgba(29,19,12,0.18)] border border-black/10", children: /* @__PURE__ */ L.jsx(
      m5,
      {
        options: {
          id: "chess-puzzle",
          position: d,
          onPieceDrop: et,
          onSquareClick: W,
          squareStyles: m,
          allowDragging: v !== "solved",
          showNotation: !1,
          animationDurationInMs: 220,
          darkSquareStyle: { backgroundColor: "#b08d63" },
          lightSquareStyle: { backgroundColor: "#efe4cf" }
        }
      },
      f
    ) }),
    /* @__PURE__ */ L.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ L.jsx(
        "p",
        {
          className: `text-xs font-bold transition-colors ${v === "solved" ? "text-brand-dark" : v === "wrong" ? "text-red-500" : "text-brand-medium"}`,
          children: nt
        }
      ),
      /* @__PURE__ */ L.jsx(
        "button",
        {
          onClick: () => ot(f),
          className: "text-[10px] uppercase tracking-wider font-bold text-black/40 hover:text-black transition-colors shrink-0",
          children: "Reset"
        }
      )
    ] }),
    /* @__PURE__ */ L.jsx("p", { className: "font-script text-sm text-brand-medium/60 text-center md:text-right mt-1", children: "drag or tap — find the mate ✌︎" })
  ] });
};
function S5(i) {
  Wm.createRoot(i).render(/* @__PURE__ */ L.jsx(b5, {}));
}
const _v = document.getElementById("chess-puzzle-root");
_v && S5(_v);
export {
  S5 as mountChessPuzzle
};
