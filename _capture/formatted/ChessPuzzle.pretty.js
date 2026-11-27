import { a as e, n as t, r as n, t as r } from "./index-ygGEYp1N.js";
var i = e(n(), 1);
function a(e) {
  return e === null ? { variations: [] } : { comment: e, variations: [] };
}
function o(e, t, n, r, i) {
  let a = { move: e, variations: i };
  return (
    t && (a.suffix = t), n && (a.nag = n), r !== null && (a.comment = r), a
  );
}
function s(...e) {
  let [t, ...n] = e,
    r = t;
  for (let e of n)
    e !== null &&
      ((r.variations = [e, ...e.variations]), (e.variations = []), (r = e));
  return t;
}
function c(e, t) {
  if (t.marker && t.marker.comment) {
    let e = t.root;
    for (;;) {
      let n = e.variations[0];
      if (!n) {
        e.comment = t.marker.comment;
        break;
      }
      e = n;
    }
  }
  return {
    headers: e,
    root: t.root,
    result: (t.marker && t.marker.result) ?? void 0,
  };
}
function l(e, t) {
  function n() {
    this.constructor = e;
  }
  (n.prototype = t.prototype), (e.prototype = new n());
}
function u(e, t, n, r) {
  var i = Error.call(this, e);
  return (
    Object.setPrototypeOf && Object.setPrototypeOf(i, u.prototype),
    (i.expected = t),
    (i.found = n),
    (i.location = r),
    (i.name = `SyntaxError`),
    i
  );
}
l(u, Error);
function d(e, t, n) {
  return (
    (n ||= ` `),
    e.length > t ? e : ((t -= e.length), (n += n.repeat(t)), e + n.slice(0, t))
  );
}
(u.prototype.format = function (e) {
  var t = `Error: ` + this.message;
  if (this.location) {
    var n = null,
      r;
    for (r = 0; r < e.length; r++)
      if (e[r].source === this.location.source) {
        n = e[r].text.split(/\r\n|\n|\r/g);
        break;
      }
    var i = this.location.start,
      a =
        this.location.source && typeof this.location.source.offset == `function`
          ? this.location.source.offset(i)
          : i,
      o = this.location.source + `:` + a.line + `:` + a.column;
    if (n) {
      var s = this.location.end,
        c = d(``, a.line.toString().length, ` `),
        l = n[i.line - 1],
        u = (i.line === s.line ? s.column : l.length + 1) - i.column || 1;
      t +=
        `
 --> ` +
        o +
        `
` +
        c +
        ` |
` +
        a.line +
        ` | ` +
        l +
        `
` +
        c +
        ` | ` +
        d(``, i.column - 1, ` `) +
        d(``, u, `^`);
    } else
      t +=
        `
 at ` + o;
  }
  return t;
}),
  (u.buildMessage = function (e, t) {
    var n = {
      literal: function (e) {
        return `"` + i(e.text) + `"`;
      },
      class: function (e) {
        var t = e.parts.map(function (e) {
          return Array.isArray(e) ? a(e[0]) + `-` + a(e[1]) : a(e);
        });
        return `[` + (e.inverted ? `^` : ``) + t.join(``) + `]`;
      },
      any: function () {
        return `any character`;
      },
      end: function () {
        return `end of input`;
      },
      other: function (e) {
        return e.description;
      },
    };
    function r(e) {
      return e.charCodeAt(0).toString(16).toUpperCase();
    }
    function i(e) {
      return e
        .replace(/\\/g, `\\\\`)
        .replace(/"/g, `\\"`)
        .replace(/\0/g, `\\0`)
        .replace(/\t/g, `\\t`)
        .replace(/\n/g, `\\n`)
        .replace(/\r/g, `\\r`)
        .replace(/[\x00-\x0F]/g, function (e) {
          return `\\x0` + r(e);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
          return `\\x` + r(e);
        });
    }
    function a(e) {
      return e
        .replace(/\\/g, `\\\\`)
        .replace(/\]/g, `\\]`)
        .replace(/\^/g, `\\^`)
        .replace(/-/g, `\\-`)
        .replace(/\0/g, `\\0`)
        .replace(/\t/g, `\\t`)
        .replace(/\n/g, `\\n`)
        .replace(/\r/g, `\\r`)
        .replace(/[\x00-\x0F]/g, function (e) {
          return `\\x0` + r(e);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
          return `\\x` + r(e);
        });
    }
    function o(e) {
      return n[e.type](e);
    }
    function s(e) {
      var t = e.map(o),
        n,
        r;
      if ((t.sort(), t.length > 0)) {
        for (n = 1, r = 1; n < t.length; n++)
          t[n - 1] !== t[n] && ((t[r] = t[n]), r++);
        t.length = r;
      }
      switch (t.length) {
        case 1:
          return t[0];
        case 2:
          return t[0] + ` or ` + t[1];
        default:
          return t.slice(0, -1).join(`, `) + `, or ` + t[t.length - 1];
      }
    }
    function c(e) {
      return e ? `"` + i(e) + `"` : `end of input`;
    }
    return `Expected ` + s(e) + ` but ` + c(t) + ` found.`;
  });
function f(e, t) {
  t = t === void 0 ? {} : t;
  var n = {},
    r = t.grammarSource,
    i = { pgn: $e },
    l = $e,
    d = `[`,
    f = `"`,
    p = `]`,
    m = `.`,
    h = `O-O-O`,
    g = `O-O`,
    _ = `0-0-0`,
    v = `0-0`,
    y = `$`,
    b = `{`,
    x = `}`,
    S = `;`,
    ee = `(`,
    C = `)`,
    w = `1-0`,
    T = `0-1`,
    te = `1/2-1/2`,
    E = `*`,
    ne = /^[a-zA-Z]/,
    D = /^[^"]/,
    re = /^[0-9]/,
    ie = /^[.]/,
    O = /^[a-zA-Z1-8\-=]/,
    ae = /^[+#]/,
    oe = /^[!?]/,
    se = /^[^}]/,
    k = /^[^\r\n]/,
    ce = /^[ \t\r\n]/,
    le = Ye(`tag pair`),
    ue = J(`[`, !1),
    A = J(`"`, !1),
    de = J(`]`, !1),
    j = Ye(`tag name`),
    fe = Y(
      [
        [`a`, `z`],
        [`A`, `Z`],
      ],
      !1,
      !1,
    ),
    M = Ye(`tag value`),
    N = Y([`"`], !0, !1),
    P = Ye(`move number`),
    F = Y([[`0`, `9`]], !1, !1),
    I = J(`.`, !1),
    L = Y([`.`], !1, !1),
    R = Ye(`standard algebraic notation`),
    pe = J(`O-O-O`, !1),
    z = J(`O-O`, !1),
    me = J(`0-0-0`, !1),
    he = J(`0-0`, !1),
    ge = Y([[`a`, `z`], [`A`, `Z`], [`1`, `8`], `-`, `=`], !1, !1),
    B = Y([`+`, `#`], !1, !1),
    _e = Ye(`suffix annotation`),
    V = Y([`!`, `?`], !1, !1),
    H = Ye(`NAG`),
    U = J(`$`, !1),
    W = Ye(`brace comment`),
    ve = J(`{`, !1),
    G = Y([`}`], !0, !1),
    ye = J(`}`, !1),
    be = Ye(`rest of line comment`),
    xe = J(`;`, !1),
    Se = Y(
      [
        `\r`,
        `
`,
      ],
      !0,
      !1,
    ),
    Ce = Ye(`variation`),
    we = J(`(`, !1),
    Te = J(`)`, !1),
    Ee = Ye(`game termination marker`),
    De = J(`1-0`, !1),
    Oe = J(`0-1`, !1),
    ke = J(`1/2-1/2`, !1),
    Ae = J(`*`, !1),
    je = Ye(`whitespace`),
    Me = Y(
      [
        ` `,
        `	`,
        `\r`,
        `
`,
      ],
      !1,
      !1,
    ),
    Ne = function (e, t) {
      return c(e, t);
    },
    Pe = function (e) {
      return Object.fromEntries(e);
    },
    Fe = function (e, t) {
      return [e, t];
    },
    Ie = function (e, t) {
      return { root: e, marker: t };
    },
    Le = function (e, t) {
      return s(a(e), ...t.flat());
    },
    Re = function (e, t, n, r, i) {
      return o(e, t, n, r, i);
    },
    ze = function (e) {
      return e;
    },
    Be = function (e) {
      return e.replace(/[\r\n]+/g, ` `);
    },
    Ve = function (e) {
      return e.trim();
    },
    He = function (e) {
      return e;
    },
    Ue = function (e, t) {
      return { result: e, comment: t };
    },
    K = t.peg$currPos | 0,
    We = [{ line: 1, column: 1 }],
    Ge = K,
    Ke = t.peg$maxFailExpected || [],
    q = t.peg$silentFails | 0,
    qe;
  if (t.startRule) {
    if (!(t.startRule in i))
      throw Error(`Can't start parsing from rule "` + t.startRule + `".`);
    l = i[t.startRule];
  }
  function J(e, t) {
    return { type: `literal`, text: e, ignoreCase: t };
  }
  function Y(e, t, n) {
    return { type: `class`, parts: e, inverted: t, ignoreCase: n };
  }
  function Je() {
    return { type: `end` };
  }
  function Ye(e) {
    return { type: `other`, description: e };
  }
  function Xe(t) {
    var n = We[t],
      r;
    if (n) return n;
    if (t >= We.length) r = We.length - 1;
    else for (r = t; !We[--r]; );
    for (n = We[r], n = { line: n.line, column: n.column }; r < t; )
      e.charCodeAt(r) === 10 ? (n.line++, (n.column = 1)) : n.column++, r++;
    return (We[t] = n), n;
  }
  function Ze(e, t, n) {
    var i = Xe(e),
      a = Xe(t);
    return {
      source: r,
      start: { offset: e, line: i.line, column: i.column },
      end: { offset: t, line: a.line, column: a.column },
    };
  }
  function X(e) {
    K < Ge || (K > Ge && ((Ge = K), (Ke = [])), Ke.push(e));
  }
  function Qe(e, t, n) {
    return new u(u.buildMessage(e, t), e, t, n);
  }
  function $e() {
    var e = K;
    return (e = Ne(et(), it())), e;
  }
  function et() {
    for (var e = K, t = [], r = tt(); r !== n; ) t.push(r), (r = tt());
    return (r = Z()), (e = Pe(t)), e;
  }
  function tt() {
    var t, r, i, a, o, s, c;
    return (
      q++,
      (t = K),
      Z(),
      e.charCodeAt(K) === 91 ? ((r = d), K++) : ((r = n), q === 0 && X(ue)),
      r === n
        ? ((K = t), (t = n))
        : (Z(),
          (i = nt()),
          i === n
            ? ((K = t), (t = n))
            : (Z(),
              e.charCodeAt(K) === 34
                ? ((a = f), K++)
                : ((a = n), q === 0 && X(A)),
              a === n
                ? ((K = t), (t = n))
                : ((o = rt()),
                  e.charCodeAt(K) === 34
                    ? ((s = f), K++)
                    : ((s = n), q === 0 && X(A)),
                  s === n
                    ? ((K = t), (t = n))
                    : (Z(),
                      e.charCodeAt(K) === 93
                        ? ((c = p), K++)
                        : ((c = n), q === 0 && X(de)),
                      c === n ? ((K = t), (t = n)) : (t = Fe(i, o)))))),
      q--,
      t === n && q === 0 && X(le),
      t
    );
  }
  function nt() {
    var t, r, i;
    if (
      (q++,
      (t = K),
      (r = []),
      (i = e.charAt(K)),
      ne.test(i) ? K++ : ((i = n), q === 0 && X(fe)),
      i !== n)
    )
      for (; i !== n; )
        r.push(i),
          (i = e.charAt(K)),
          ne.test(i) ? K++ : ((i = n), q === 0 && X(fe));
    else r = n;
    return (
      (t = r === n ? r : e.substring(t, K)),
      q--,
      t === n && ((r = n), q === 0 && X(j)),
      t
    );
  }
  function rt() {
    var t, r, i;
    for (
      q++,
        t = K,
        r = [],
        i = e.charAt(K),
        D.test(i) ? K++ : ((i = n), q === 0 && X(N));
      i !== n;

    )
      r.push(i),
        (i = e.charAt(K)),
        D.test(i) ? K++ : ((i = n), q === 0 && X(N));
    return (t = e.substring(t, K)), q--, (r = n), q === 0 && X(M), t;
  }
  function it() {
    var e = K,
      t = at(),
      r;
    return Z(), (r = ht()), r === n && (r = null), Z(), (e = Ie(t, r)), e;
  }
  function at() {
    var e = K,
      t = dt(),
      r,
      i;
    for (t === n && (t = null), r = [], i = ot(); i !== n; )
      r.push(i), (i = ot());
    return (e = Le(t, r)), e;
  }
  function ot() {
    var e = K,
      t,
      r,
      i,
      a,
      o,
      s,
      c;
    if ((Z(), st(), Z(), (t = ct()), t !== n)) {
      for (r = lt(), r === n && (r = null), i = [], a = ut(); a !== n; )
        i.push(a), (a = ut());
      for (
        a = Z(), o = dt(), o === n && (o = null), s = [], c = mt();
        c !== n;

      )
        s.push(c), (c = mt());
      e = Re(t, r, i, o, s);
    } else (K = e), (e = n);
    return e;
  }
  function st() {
    var t, r, i, a, o, s;
    for (
      q++,
        t = K,
        r = [],
        i = e.charAt(K),
        re.test(i) ? K++ : ((i = n), q === 0 && X(F));
      i !== n;

    )
      r.push(i),
        (i = e.charAt(K)),
        re.test(i) ? K++ : ((i = n), q === 0 && X(F));
    if (
      (e.charCodeAt(K) === 46 ? ((i = m), K++) : ((i = n), q === 0 && X(I)),
      i !== n)
    ) {
      for (
        a = Z(),
          o = [],
          s = e.charAt(K),
          ie.test(s) ? K++ : ((s = n), q === 0 && X(L));
        s !== n;

      )
        o.push(s),
          (s = e.charAt(K)),
          ie.test(s) ? K++ : ((s = n), q === 0 && X(L));
      (r = [r, i, a, o]), (t = r);
    } else (K = t), (t = n);
    return q--, t === n && ((r = n), q === 0 && X(P)), t;
  }
  function ct() {
    var t, r, i, a, o, s;
    if (
      (q++,
      (t = K),
      (r = K),
      e.substr(K, 5) === h ? ((i = h), (K += 5)) : ((i = n), q === 0 && X(pe)),
      i === n &&
        (e.substr(K, 3) === g
          ? ((i = g), (K += 3))
          : ((i = n), q === 0 && X(z)),
        i === n &&
          (e.substr(K, 5) === _
            ? ((i = _), (K += 5))
            : ((i = n), q === 0 && X(me)),
          i === n &&
            (e.substr(K, 3) === v
              ? ((i = v), (K += 3))
              : ((i = n), q === 0 && X(he)),
            i === n))))
    )
      if (
        ((i = K),
        (a = e.charAt(K)),
        ne.test(a) ? K++ : ((a = n), q === 0 && X(fe)),
        a !== n)
      ) {
        if (
          ((o = []),
          (s = e.charAt(K)),
          O.test(s) ? K++ : ((s = n), q === 0 && X(ge)),
          s !== n)
        )
          for (; s !== n; )
            o.push(s),
              (s = e.charAt(K)),
              O.test(s) ? K++ : ((s = n), q === 0 && X(ge));
        else o = n;
        o === n ? ((K = i), (i = n)) : ((a = [a, o]), (i = a));
      } else (K = i), (i = n);
    return (
      i === n
        ? ((K = r), (r = n))
        : ((a = e.charAt(K)),
          ae.test(a) ? K++ : ((a = n), q === 0 && X(B)),
          a === n && (a = null),
          (i = [i, a]),
          (r = i)),
      (t = r === n ? r : e.substring(t, K)),
      q--,
      t === n && ((r = n), q === 0 && X(R)),
      t
    );
  }
  function lt() {
    var t, r, i;
    for (
      q++,
        t = K,
        r = [],
        i = e.charAt(K),
        oe.test(i) ? K++ : ((i = n), q === 0 && X(V));
      i !== n;

    )
      r.push(i),
        r.length >= 2
          ? (i = n)
          : ((i = e.charAt(K)), oe.test(i) ? K++ : ((i = n), q === 0 && X(V)));
    return (
      r.length < 1 ? ((K = t), (t = n)) : (t = r),
      q--,
      t === n && ((r = n), q === 0 && X(_e)),
      t
    );
  }
  function ut() {
    var t, r, i, a, o;
    if (
      (q++,
      (t = K),
      Z(),
      e.charCodeAt(K) === 36 ? ((r = y), K++) : ((r = n), q === 0 && X(U)),
      r !== n)
    ) {
      if (
        ((i = K),
        (a = []),
        (o = e.charAt(K)),
        re.test(o) ? K++ : ((o = n), q === 0 && X(F)),
        o !== n)
      )
        for (; o !== n; )
          a.push(o),
            (o = e.charAt(K)),
            re.test(o) ? K++ : ((o = n), q === 0 && X(F));
      else a = n;
      (i = a === n ? a : e.substring(i, K)),
        i === n ? ((K = t), (t = n)) : (t = ze(i));
    } else (K = t), (t = n);
    return q--, t === n && q === 0 && X(H), t;
  }
  function dt() {
    var e = ft();
    return e === n && (e = pt()), e;
  }
  function ft() {
    var t, r, i, a, o;
    if (
      (q++,
      (t = K),
      e.charCodeAt(K) === 123 ? ((r = b), K++) : ((r = n), q === 0 && X(ve)),
      r !== n)
    ) {
      for (
        i = K,
          a = [],
          o = e.charAt(K),
          se.test(o) ? K++ : ((o = n), q === 0 && X(G));
        o !== n;

      )
        a.push(o),
          (o = e.charAt(K)),
          se.test(o) ? K++ : ((o = n), q === 0 && X(G));
      (i = e.substring(i, K)),
        e.charCodeAt(K) === 125 ? ((a = x), K++) : ((a = n), q === 0 && X(ye)),
        a === n ? ((K = t), (t = n)) : (t = Be(i));
    } else (K = t), (t = n);
    return q--, t === n && ((r = n), q === 0 && X(W)), t;
  }
  function pt() {
    var t, r, i, a, o;
    if (
      (q++,
      (t = K),
      e.charCodeAt(K) === 59 ? ((r = S), K++) : ((r = n), q === 0 && X(xe)),
      r !== n)
    ) {
      for (
        i = K,
          a = [],
          o = e.charAt(K),
          k.test(o) ? K++ : ((o = n), q === 0 && X(Se));
        o !== n;

      )
        a.push(o),
          (o = e.charAt(K)),
          k.test(o) ? K++ : ((o = n), q === 0 && X(Se));
      (i = e.substring(i, K)), (t = Ve(i));
    } else (K = t), (t = n);
    return q--, t === n && ((r = n), q === 0 && X(be)), t;
  }
  function mt() {
    var t, r, i, a;
    return (
      q++,
      (t = K),
      Z(),
      e.charCodeAt(K) === 40 ? ((r = ee), K++) : ((r = n), q === 0 && X(we)),
      r === n
        ? ((K = t), (t = n))
        : ((i = at()),
          i === n
            ? ((K = t), (t = n))
            : (Z(),
              e.charCodeAt(K) === 41
                ? ((a = C), K++)
                : ((a = n), q === 0 && X(Te)),
              a === n ? ((K = t), (t = n)) : (t = He(i)))),
      q--,
      t === n && q === 0 && X(Ce),
      t
    );
  }
  function ht() {
    var t, r, i;
    return (
      q++,
      (t = K),
      e.substr(K, 3) === w ? ((r = w), (K += 3)) : ((r = n), q === 0 && X(De)),
      r === n &&
        (e.substr(K, 3) === T
          ? ((r = T), (K += 3))
          : ((r = n), q === 0 && X(Oe)),
        r === n &&
          (e.substr(K, 7) === te
            ? ((r = te), (K += 7))
            : ((r = n), q === 0 && X(ke)),
          r === n &&
            (e.charCodeAt(K) === 42
              ? ((r = E), K++)
              : ((r = n), q === 0 && X(Ae))))),
      r === n
        ? ((K = t), (t = n))
        : (Z(), (i = dt()), i === n && (i = null), (t = Ue(r, i))),
      q--,
      t === n && ((r = n), q === 0 && X(Ee)),
      t
    );
  }
  function Z() {
    var t, r;
    for (
      q++,
        t = [],
        r = e.charAt(K),
        ce.test(r) ? K++ : ((r = n), q === 0 && X(Me));
      r !== n;

    )
      t.push(r),
        (r = e.charAt(K)),
        ce.test(r) ? K++ : ((r = n), q === 0 && X(Me));
    return q--, (r = n), q === 0 && X(je), t;
  }
  if (((qe = l()), t.peg$library))
    return {
      peg$result: qe,
      peg$currPos: K,
      peg$FAILED: n,
      peg$maxFailExpected: Ke,
      peg$maxFailPos: Ge,
    };
  if (qe !== n && K === e.length) return qe;
  throw (
    (qe !== n && K < e.length && X(Je()),
    Qe(
      Ke,
      Ge < e.length ? e.charAt(Ge) : null,
      Ge < e.length ? Ze(Ge, Ge + 1) : Ze(Ge, Ge),
    ))
  );
}
var p = 18446744073709551615n;
function m(e, t) {
  return ((e << t) | (e >> (64n - t))) & 18446744073709551615n;
}
function h(e, t) {
  return (e * t) & p;
}
function g(e) {
  return function () {
    let t = BigInt(e & p),
      n = BigInt((e >> 64n) & p),
      r = h(m(h(t, 5n), 7n), 9n);
    return (
      (n ^= t),
      (t = (m(t, 24n) ^ n ^ (n << 16n)) & p),
      (n = m(n, 37n)),
      (e = (n << 64n) | t),
      r
    );
  };
}
var _ = g(214711438343225530594246349426526445598n),
  v = Array.from({ length: 2 }, () =>
    Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => _())),
  ),
  y = Array.from({ length: 8 }, () => _()),
  b = Array.from({ length: 16 }, () => _()),
  x = _(),
  S = `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`,
  ee = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    flags;
    san;
    lan;
    before;
    after;
    constructor(e, t) {
      let {
          color: n,
          piece: r,
          from: i,
          to: a,
          flags: o,
          captured: s,
          promotion: c,
        } = t,
        l = I(i),
        u = I(a);
      (this.color = n),
        (this.piece = r),
        (this.from = l),
        (this.to = u),
        (this.san = e._moveToSan(t, e._moves({ legal: !0 }))),
        (this.lan = l + u),
        (this.before = e.fen()),
        e._makeMove(t),
        (this.after = e.fen()),
        e._undoMove(),
        (this.flags = ``);
      for (let e in T) T[e] & o && (this.flags += w[e]);
      s && (this.captured = s), c && ((this.promotion = c), (this.lan += c));
    }
    isCapture() {
      return this.flags.indexOf(w.CAPTURE) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(w.PROMOTION) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(w.EP_CAPTURE) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(w.KSIDE_CASTLE) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(w.QSIDE_CASTLE) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(w.BIG_PAWN) > -1;
    }
  },
  C = -1,
  w = {
    NORMAL: `n`,
    CAPTURE: `c`,
    BIG_PAWN: `b`,
    EP_CAPTURE: `e`,
    PROMOTION: `p`,
    KSIDE_CASTLE: `k`,
    QSIDE_CASTLE: `q`,
    NULL_MOVE: `-`,
  },
  T = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128,
  },
  te = {
    Event: `?`,
    Site: `?`,
    Date: `????.??.??`,
    Round: `?`,
    White: `?`,
    Black: `?`,
    Result: `*`,
  },
  E = {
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
    PlyCount: null,
  },
  ne = { ...te, ...E },
  D = {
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
    h1: 119,
  },
  re = { b: [16, 32, 17, 15], w: [-16, -32, -17, -15] },
  ie = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1],
  },
  O = [
    20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0, 0, 0, 0, 24,
    0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0,
    0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 24,
    0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0, 24, 24, 24, 24, 24, 24,
    56, 0, 56, 24, 24, 24, 24, 24, 24, 0, 0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0,
    20, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0, 0, 0, 0, 20, 0,
    0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0,
    0, 0, 0, 20,
  ],
  ae = [
    17, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 15, 0, 0, 17, 0, 0, 0, 0, 0, 16,
    0, 0, 0, 0, 0, 15, 0, 0, 0, 0, 17, 0, 0, 0, 0, 16, 0, 0, 0, 0, 15, 0, 0, 0,
    0, 0, 0, 17, 0, 0, 0, 16, 0, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0, 17, 0, 0, 16,
    0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 0, 16, 0, 15, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 17, 16, 15, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0,
    -1, -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, -15, -16, -17, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, -15, 0, -16, 0, -17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    -15, 0, 0, -16, 0, 0, -17, 0, 0, 0, 0, 0, 0, 0, 0, -15, 0, 0, 0, -16, 0, 0,
    0, -17, 0, 0, 0, 0, 0, 0, -15, 0, 0, 0, 0, -16, 0, 0, 0, 0, -17, 0, 0, 0, 0,
    -15, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, -17, 0, 0, -15, 0, 0, 0, 0, 0, 0,
    -16, 0, 0, 0, 0, 0, 0, -17,
  ],
  oe = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 },
  se = `pnbrqkPNBRQK`,
  k = [`n`, `b`, `r`, `q`],
  ce = 7,
  le = 6,
  ue = 1,
  A = 0,
  de = { k: T.KSIDE_CASTLE, q: T.QSIDE_CASTLE },
  j = {
    w: [
      { square: D.a1, flag: T.QSIDE_CASTLE },
      { square: D.h1, flag: T.KSIDE_CASTLE },
    ],
    b: [
      { square: D.a8, flag: T.QSIDE_CASTLE },
      { square: D.h8, flag: T.KSIDE_CASTLE },
    ],
  },
  fe = { b: ue, w: le },
  M = `--`;
function N(e) {
  return e >> 4;
}
function P(e) {
  return e & 15;
}
function F(e) {
  return `0123456789`.indexOf(e) !== -1;
}
function I(e) {
  let t = P(e),
    n = N(e);
  return `abcdefgh`.substring(t, t + 1) + `87654321`.substring(n, n + 1);
}
function L(e) {
  return e === `w` ? `b` : `w`;
}
function R(e) {
  let t = e.split(/\s+/);
  if (t.length !== 6)
    return {
      ok: !1,
      error: `Invalid FEN: must contain six space-delimited fields`,
    };
  let n = parseInt(t[5], 10);
  if (isNaN(n) || n <= 0)
    return {
      ok: !1,
      error: `Invalid FEN: move number must be a positive integer`,
    };
  let r = parseInt(t[4], 10);
  if (isNaN(r) || r < 0)
    return {
      ok: !1,
      error: `Invalid FEN: half move counter number must be a non-negative integer`,
    };
  if (!/^(-|[abcdefgh][36])$/.test(t[3]))
    return { ok: !1, error: `Invalid FEN: en-passant square is invalid` };
  if (/[^kKqQ-]/.test(t[2]))
    return { ok: !1, error: `Invalid FEN: castling availability is invalid` };
  if (!/^(w|b)$/.test(t[1]))
    return { ok: !1, error: `Invalid FEN: side-to-move is invalid` };
  let i = t[0].split(`/`);
  if (i.length !== 8)
    return {
      ok: !1,
      error: `Invalid FEN: piece data does not contain 8 '/'-delimited rows`,
    };
  for (let e = 0; e < i.length; e++) {
    let t = 0,
      n = !1;
    for (let r = 0; r < i[e].length; r++)
      if (F(i[e][r])) {
        if (n)
          return {
            ok: !1,
            error: `Invalid FEN: piece data is invalid (consecutive number)`,
          };
        (t += parseInt(i[e][r], 10)), (n = !0);
      } else {
        if (!/^[prnbqkPRNBQK]$/.test(i[e][r]))
          return {
            ok: !1,
            error: `Invalid FEN: piece data is invalid (invalid piece)`,
          };
        (t += 1), (n = !1);
      }
    if (t !== 8)
      return {
        ok: !1,
        error: `Invalid FEN: piece data is invalid (too many squares in rank)`,
      };
  }
  if ((t[3][1] == `3` && t[1] == `w`) || (t[3][1] == `6` && t[1] == `b`))
    return { ok: !1, error: `Invalid FEN: illegal en-passant square` };
  for (let { color: e, regex: n } of [
    { color: `white`, regex: /K/g },
    { color: `black`, regex: /k/g },
  ]) {
    if (!n.test(t[0]))
      return { ok: !1, error: `Invalid FEN: missing ${e} king` };
    if ((t[0].match(n) || []).length > 1)
      return { ok: !1, error: `Invalid FEN: too many ${e} kings` };
  }
  return Array.from(i[0] + i[7]).some((e) => e.toUpperCase() === `P`)
    ? { ok: !1, error: `Invalid FEN: some pawns are on the edge rows` }
    : { ok: !0 };
}
function pe(e, t) {
  let n = e.from,
    r = e.to,
    i = e.piece,
    a = 0,
    o = 0,
    s = 0;
  for (let e = 0, c = t.length; e < c; e++) {
    let c = t[e].from,
      l = t[e].to;
    i === t[e].piece &&
      n !== c &&
      r === l &&
      (a++, N(n) === N(c) && o++, P(n) === P(c) && s++);
  }
  return a > 0
    ? o > 0 && s > 0
      ? I(n)
      : s > 0
        ? I(n).charAt(1)
        : I(n).charAt(0)
    : ``;
}
function z(e, t, n, r, i, a = void 0, o = T.NORMAL) {
  let s = N(r);
  if (i === `p` && (s === ce || s === A))
    for (let s = 0; s < k.length; s++) {
      let c = k[s];
      e.push({
        color: t,
        from: n,
        to: r,
        piece: i,
        captured: a,
        promotion: c,
        flags: o | T.PROMOTION,
      });
    }
  else e.push({ color: t, from: n, to: r, piece: i, captured: a, flags: o });
}
function me(e) {
  let t = e.charAt(0);
  return t >= `a` && t <= `h`
    ? e.match(/[a-h]\d.*[a-h]\d/)
      ? void 0
      : `p`
    : ((t = t.toLowerCase()), t === `o` ? `k` : t);
}
function he(e) {
  return e.replace(/=/, ``).replace(/[+#]?[?!]*$/, ``);
}
var ge = class {
    _board = Array(128);
    _turn = `w`;
    _header = {};
    _kings = { w: C, b: C };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    _positionCount = new Map();
    constructor(e = S, { skipValidation: t = !1 } = {}) {
      this.load(e, { skipValidation: t });
    }
    clear({ preserveHeaders: e = !1 } = {}) {
      (this._board = Array(128)),
        (this._kings = { w: C, b: C }),
        (this._turn = `w`),
        (this._castling = { w: 0, b: 0 }),
        (this._epSquare = C),
        (this._halfMoves = 0),
        (this._moveNumber = 1),
        (this._history = []),
        (this._comments = {}),
        (this._header = e ? this._header : { ...ne }),
        (this._hash = this._computeHash()),
        (this._positionCount = new Map()),
        (this._header.SetUp = null),
        (this._header.FEN = null);
    }
    load(e, { skipValidation: t = !1, preserveHeaders: n = !1 } = {}) {
      let r = e.split(/\s+/);
      if (
        (r.length >= 2 &&
          r.length < 6 &&
          (e = r.concat([`-`, `-`, `0`, `1`].slice(-(6 - r.length))).join(` `)),
        (r = e.split(/\s+/)),
        !t)
      ) {
        let { ok: t, error: n } = R(e);
        if (!t) throw Error(n);
      }
      let i = r[0],
        a = 0;
      this.clear({ preserveHeaders: n });
      for (let e = 0; e < i.length; e++) {
        let t = i.charAt(e);
        if (t === `/`) a += 8;
        else if (F(t)) a += parseInt(t, 10);
        else {
          let e = t < `a` ? `w` : `b`;
          this._put({ type: t.toLowerCase(), color: e }, I(a)), a++;
        }
      }
      (this._turn = r[1]),
        r[2].indexOf(`K`) > -1 && (this._castling.w |= T.KSIDE_CASTLE),
        r[2].indexOf(`Q`) > -1 && (this._castling.w |= T.QSIDE_CASTLE),
        r[2].indexOf(`k`) > -1 && (this._castling.b |= T.KSIDE_CASTLE),
        r[2].indexOf(`q`) > -1 && (this._castling.b |= T.QSIDE_CASTLE),
        (this._epSquare = r[3] === `-` ? C : D[r[3]]),
        (this._halfMoves = parseInt(r[4], 10)),
        (this._moveNumber = parseInt(r[5], 10)),
        (this._hash = this._computeHash()),
        this._updateSetup(e),
        this._incPositionCount();
    }
    fen({ forceEnpassantSquare: e = !1 } = {}) {
      let t = 0,
        n = ``;
      for (let e = D.a8; e <= D.h1; e++) {
        if (this._board[e]) {
          t > 0 && ((n += t), (t = 0));
          let { color: r, type: i } = this._board[e];
          n += r === `w` ? i.toUpperCase() : i.toLowerCase();
        } else t++;
        (e + 1) & 136 &&
          (t > 0 && (n += t), e !== D.h1 && (n += `/`), (t = 0), (e += 8));
      }
      let r = ``;
      this._castling.w & T.KSIDE_CASTLE && (r += `K`),
        this._castling.w & T.QSIDE_CASTLE && (r += `Q`),
        this._castling.b & T.KSIDE_CASTLE && (r += `k`),
        this._castling.b & T.QSIDE_CASTLE && (r += `q`),
        (r ||= `-`);
      let i = `-`;
      if (this._epSquare !== C)
        if (e) i = I(this._epSquare);
        else {
          let e = this._epSquare + (this._turn === `w` ? 16 : -16),
            t = [e + 1, e - 1];
          for (let e of t) {
            if (e & 136) continue;
            let t = this._turn;
            if (this._board[e]?.color === t && this._board[e]?.type === `p`) {
              this._makeMove({
                color: t,
                from: e,
                to: this._epSquare,
                piece: `p`,
                captured: `p`,
                flags: T.EP_CAPTURE,
              });
              let n = !this._isKingAttacked(t);
              if ((this._undoMove(), n)) {
                i = I(this._epSquare);
                break;
              }
            }
          }
        }
      return [n, this._turn, r, i, this._halfMoves, this._moveNumber].join(` `);
    }
    _pieceKey(e) {
      if (!this._board[e]) return 0n;
      let { color: t, type: n } = this._board[e],
        r = { w: 0, b: 1 }[t],
        i = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 }[n];
      return v[r][i][e];
    }
    _epKey() {
      return this._epSquare === C ? 0n : y[this._epSquare & 7];
    }
    _castlingKey() {
      return b[(this._castling.w >> 5) | (this._castling.b >> 3)];
    }
    _computeHash() {
      let e = 0n;
      for (let t = D.a8; t <= D.h1; t++) {
        if (t & 136) {
          t += 7;
          continue;
        }
        this._board[t] && (e ^= this._pieceKey(t));
      }
      return (
        (e ^= this._epKey()),
        (e ^= this._castlingKey()),
        this._turn === `b` && (e ^= x),
        e
      );
    }
    _updateSetup(e) {
      this._history.length > 0 ||
        (e === `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`
          ? ((this._header.SetUp = null), (this._header.FEN = null))
          : ((this._header.SetUp = `1`), (this._header.FEN = e)));
    }
    reset() {
      this.load(S);
    }
    get(e) {
      return this._board[D[e]];
    }
    findPiece(e) {
      let t = [];
      for (let n = D.a8; n <= D.h1; n++) {
        if (n & 136) {
          n += 7;
          continue;
        }
        !this._board[n] ||
          this._board[n]?.color !== e.color ||
          (this._board[n].color === e.color &&
            this._board[n].type === e.type &&
            t.push(I(n)));
      }
      return t;
    }
    put({ type: e, color: t }, n) {
      return this._put({ type: e, color: t }, n)
        ? (this._updateCastlingRights(),
          this._updateEnPassantSquare(),
          this._updateSetup(this.fen()),
          !0)
        : !1;
    }
    _set(e, t) {
      (this._hash ^= this._pieceKey(e)),
        (this._board[e] = t),
        (this._hash ^= this._pieceKey(e));
    }
    _put({ type: e, color: t }, n) {
      if (se.indexOf(e.toLowerCase()) === -1 || !(n in D)) return !1;
      let r = D[n];
      if (e == `k` && !(this._kings[t] == C || this._kings[t] == r)) return !1;
      let i = this._board[r];
      return (
        i && i.type === `k` && (this._kings[i.color] = C),
        this._set(r, { type: e, color: t }),
        e === `k` && (this._kings[t] = r),
        !0
      );
    }
    _clear(e) {
      (this._hash ^= this._pieceKey(e)), delete this._board[e];
    }
    remove(e) {
      let t = this.get(e);
      return (
        this._clear(D[e]),
        t && t.type === `k` && (this._kings[t.color] = C),
        this._updateCastlingRights(),
        this._updateEnPassantSquare(),
        this._updateSetup(this.fen()),
        t
      );
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      let e =
          this._board[D.e1]?.type === `k` && this._board[D.e1]?.color === `w`,
        t = this._board[D.e8]?.type === `k` && this._board[D.e8]?.color === `b`;
      (!e ||
        this._board[D.a1]?.type !== `r` ||
        this._board[D.a1]?.color !== `w`) &&
        (this._castling.w &= -65),
        (!e ||
          this._board[D.h1]?.type !== `r` ||
          this._board[D.h1]?.color !== `w`) &&
          (this._castling.w &= -33),
        (!t ||
          this._board[D.a8]?.type !== `r` ||
          this._board[D.a8]?.color !== `b`) &&
          (this._castling.b &= -65),
        (!t ||
          this._board[D.h8]?.type !== `r` ||
          this._board[D.h8]?.color !== `b`) &&
          (this._castling.b &= -33),
        (this._hash ^= this._castlingKey());
    }
    _updateEnPassantSquare() {
      if (this._epSquare === C) return;
      let e = this._epSquare + (this._turn === `w` ? -16 : 16),
        t = this._epSquare + (this._turn === `w` ? 16 : -16),
        n = [t + 1, t - 1];
      if (
        this._board[e] !== null ||
        this._board[this._epSquare] !== null ||
        this._board[t]?.color !== L(this._turn) ||
        this._board[t]?.type !== `p`
      ) {
        (this._hash ^= this._epKey()), (this._epSquare = C);
        return;
      }
      n.some(
        (e) =>
          !(e & 136) &&
          this._board[e]?.color === this._turn &&
          this._board[e]?.type === `p`,
      ) || ((this._hash ^= this._epKey()), (this._epSquare = C));
    }
    _attacked(e, t, n) {
      let r = [];
      for (let i = D.a8; i <= D.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== e) continue;
        let a = this._board[i],
          o = i - t;
        if (o === 0) continue;
        let s = o + 119;
        if (O[s] & oe[a.type]) {
          if (a.type === `p`) {
            if ((o > 0 && a.color === `w`) || (o <= 0 && a.color === `b`))
              if (n) r.push(I(i));
              else return !0;
            continue;
          }
          if (a.type === `n` || a.type === `k`)
            if (n) {
              r.push(I(i));
              continue;
            } else return !0;
          let e = ae[s],
            c = i + e,
            l = !1;
          for (; c !== t; ) {
            if (this._board[c] != null) {
              l = !0;
              break;
            }
            c += e;
          }
          if (!l)
            if (n) {
              r.push(I(i));
              continue;
            } else return !0;
        }
      }
      return n ? r : !1;
    }
    attackers(e, t) {
      return t
        ? this._attacked(t, D[e], !0)
        : this._attacked(this._turn, D[e], !0);
    }
    _isKingAttacked(e) {
      let t = this._kings[e];
      return t === -1 ? !1 : this._attacked(L(e), t);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(e, t) {
      return this._attacked(t, D[e]);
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
      let e = { b: 0, n: 0, r: 0, q: 0, k: 0, p: 0 },
        t = [],
        n = 0,
        r = 0;
      for (let i = D.a8; i <= D.h1; i++) {
        if (((r = (r + 1) % 2), i & 136)) {
          i += 7;
          continue;
        }
        let a = this._board[i];
        a &&
          ((e[a.type] = a.type in e ? e[a.type] + 1 : 1),
          a.type === `b` && t.push(r),
          n++);
      }
      if (n === 2 || (n === 3 && (e.b === 1 || e.n === 1))) return !0;
      if (n === e.b + 2) {
        let e = 0,
          n = t.length;
        for (let r = 0; r < n; r++) e += t[r];
        if (e === 0 || e === n) return !0;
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
      return (
        this.isDrawByFiftyMoves() ||
        this.isStalemate() ||
        this.isInsufficientMaterial() ||
        this.isThreefoldRepetition()
      );
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose: e = !1, square: t = void 0, piece: n = void 0 } = {}) {
      let r = this._moves({ square: t, piece: n });
      return e
        ? r.map((e) => new ee(this, e))
        : r.map((e) => this._moveToSan(e, r));
    }
    _moves({ legal: e = !0, piece: t = void 0, square: n = void 0 } = {}) {
      let r = n ? n.toLowerCase() : void 0,
        i = t?.toLowerCase(),
        a = [],
        o = this._turn,
        s = L(o),
        c = D.a8,
        l = D.h1,
        u = !1;
      if (r)
        if (r in D) (c = l = D[r]), (u = !0);
        else return [];
      for (let e = c; e <= l; e++) {
        if (e & 136) {
          e += 7;
          continue;
        }
        if (!this._board[e] || this._board[e].color === s) continue;
        let { type: t } = this._board[e],
          n;
        if (t === `p`) {
          if (i && i !== t) continue;
          (n = e + re[o][0]),
            this._board[n] ||
              (z(a, o, e, n, `p`),
              (n = e + re[o][1]),
              fe[o] === N(e) &&
                !this._board[n] &&
                z(a, o, e, n, `p`, void 0, T.BIG_PAWN));
          for (let t = 2; t < 4; t++)
            (n = e + re[o][t]),
              !(n & 136) &&
                (this._board[n]?.color === s
                  ? z(a, o, e, n, `p`, this._board[n].type, T.CAPTURE)
                  : n === this._epSquare &&
                    z(a, o, e, n, `p`, `p`, T.EP_CAPTURE));
        } else {
          if (i && i !== t) continue;
          for (let r = 0, i = ie[t].length; r < i; r++) {
            let i = ie[t][r];
            for (n = e; (n += i), !(n & 136); ) {
              if (!this._board[n]) z(a, o, e, n, t);
              else {
                if (this._board[n].color === o) break;
                z(a, o, e, n, t, this._board[n].type, T.CAPTURE);
                break;
              }
              if (t === `n` || t === `k`) break;
            }
          }
        }
      }
      if ((i === void 0 || i === `k`) && (!u || l === this._kings[o])) {
        if (this._castling[o] & T.KSIDE_CASTLE) {
          let e = this._kings[o],
            t = e + 2;
          !this._board[e + 1] &&
            !this._board[t] &&
            !this._attacked(s, this._kings[o]) &&
            !this._attacked(s, e + 1) &&
            !this._attacked(s, t) &&
            z(a, o, this._kings[o], t, `k`, void 0, T.KSIDE_CASTLE);
        }
        if (this._castling[o] & T.QSIDE_CASTLE) {
          let e = this._kings[o],
            t = e - 2;
          !this._board[e - 1] &&
            !this._board[e - 2] &&
            !this._board[e - 3] &&
            !this._attacked(s, this._kings[o]) &&
            !this._attacked(s, e - 1) &&
            !this._attacked(s, t) &&
            z(a, o, this._kings[o], t, `k`, void 0, T.QSIDE_CASTLE);
        }
      }
      if (!e || this._kings[o] === -1) return a;
      let d = [];
      for (let e = 0, t = a.length; e < t; e++)
        this._makeMove(a[e]),
          this._isKingAttacked(o) || d.push(a[e]),
          this._undoMove();
      return d;
    }
    move(e, { strict: t = !1 } = {}) {
      let n = null;
      if (typeof e == `string`) n = this._moveFromSan(e, t);
      else if (e === null) n = this._moveFromSan(M, t);
      else if (typeof e == `object`) {
        let t = this._moves();
        for (let r = 0, i = t.length; r < i; r++)
          if (
            e.from === I(t[r].from) &&
            e.to === I(t[r].to) &&
            (!(`promotion` in t[r]) || e.promotion === t[r].promotion)
          ) {
            n = t[r];
            break;
          }
      }
      if (!n)
        throw Error(
          typeof e == `string`
            ? `Invalid move: ${e}`
            : `Invalid move: ${JSON.stringify(e)}`,
        );
      if (this.isCheck() && n.flags & T.NULL_MOVE)
        throw Error(`Null move not allowed when in check`);
      let r = new ee(this, n);
      return this._makeMove(n), this._incPositionCount(), r;
    }
    _push(e) {
      this._history.push({
        move: e,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber,
      });
    }
    _movePiece(e, t) {
      (this._hash ^= this._pieceKey(e)),
        (this._board[t] = this._board[e]),
        delete this._board[e],
        (this._hash ^= this._pieceKey(t));
    }
    _makeMove(e) {
      let t = this._turn,
        n = L(t);
      if ((this._push(e), e.flags & T.NULL_MOVE)) {
        t === `b` && this._moveNumber++,
          this._halfMoves++,
          (this._turn = n),
          (this._epSquare = C);
        return;
      }
      if (
        ((this._hash ^= this._epKey()),
        (this._hash ^= this._castlingKey()),
        e.captured && (this._hash ^= this._pieceKey(e.to)),
        this._movePiece(e.from, e.to),
        e.flags & T.EP_CAPTURE &&
          (this._turn === `b`
            ? this._clear(e.to - 16)
            : this._clear(e.to + 16)),
        e.promotion &&
          (this._clear(e.to), this._set(e.to, { type: e.promotion, color: t })),
        this._board[e.to].type === `k`)
      ) {
        if (((this._kings[t] = e.to), e.flags & T.KSIDE_CASTLE)) {
          let t = e.to - 1,
            n = e.to + 1;
          this._movePiece(n, t);
        } else if (e.flags & T.QSIDE_CASTLE) {
          let t = e.to + 1,
            n = e.to - 2;
          this._movePiece(n, t);
        }
        this._castling[t] = 0;
      }
      if (this._castling[t]) {
        for (let n = 0, r = j[t].length; n < r; n++)
          if (e.from === j[t][n].square && this._castling[t] & j[t][n].flag) {
            this._castling[t] ^= j[t][n].flag;
            break;
          }
      }
      if (this._castling[n]) {
        for (let t = 0, r = j[n].length; t < r; t++)
          if (e.to === j[n][t].square && this._castling[n] & j[n][t].flag) {
            this._castling[n] ^= j[n][t].flag;
            break;
          }
      }
      if (((this._hash ^= this._castlingKey()), e.flags & T.BIG_PAWN)) {
        let r;
        (r = t === `b` ? e.to - 16 : e.to + 16),
          (!((e.to - 1) & 136) &&
            this._board[e.to - 1]?.type === `p` &&
            this._board[e.to - 1]?.color === n) ||
          (!((e.to + 1) & 136) &&
            this._board[e.to + 1]?.type === `p` &&
            this._board[e.to + 1]?.color === n)
            ? ((this._epSquare = r), (this._hash ^= this._epKey()))
            : (this._epSquare = C);
      } else this._epSquare = C;
      e.piece === `p` || e.flags & (T.CAPTURE | T.EP_CAPTURE)
        ? (this._halfMoves = 0)
        : this._halfMoves++,
        t === `b` && this._moveNumber++,
        (this._turn = n),
        (this._hash ^= x);
    }
    undo() {
      let e = this._hash,
        t = this._undoMove();
      if (t) {
        let n = new ee(this, t);
        return this._decPositionCount(e), n;
      }
      return null;
    }
    _undoMove() {
      let e = this._history.pop();
      if (e === void 0) return null;
      (this._hash ^= this._epKey()), (this._hash ^= this._castlingKey());
      let t = e.move;
      (this._kings = e.kings),
        (this._turn = e.turn),
        (this._castling = e.castling),
        (this._epSquare = e.epSquare),
        (this._halfMoves = e.halfMoves),
        (this._moveNumber = e.moveNumber),
        (this._hash ^= this._epKey()),
        (this._hash ^= this._castlingKey()),
        (this._hash ^= x);
      let n = this._turn,
        r = L(n);
      if (t.flags & T.NULL_MOVE) return t;
      if (
        (this._movePiece(t.to, t.from),
        t.piece &&
          (this._clear(t.from), this._set(t.from, { type: t.piece, color: n })),
        t.captured)
      )
        if (t.flags & T.EP_CAPTURE) {
          let e;
          (e = n === `b` ? t.to - 16 : t.to + 16),
            this._set(e, { type: `p`, color: r });
        } else this._set(t.to, { type: t.captured, color: r });
      if (t.flags & (T.KSIDE_CASTLE | T.QSIDE_CASTLE)) {
        let e, n;
        t.flags & T.KSIDE_CASTLE
          ? ((e = t.to + 1), (n = t.to - 1))
          : ((e = t.to - 2), (n = t.to + 1)),
          this._movePiece(n, e);
      }
      return t;
    }
    pgn({
      newline: e = `
`,
      maxWidth: t = 0,
    } = {}) {
      let n = [],
        r = !1;
      for (let t in this._header)
        this._header[t] && n.push(`[${t} "${this._header[t]}"]` + e), (r = !0);
      r && this._history.length && n.push(e);
      let i = (e) => {
          let t = this._comments[this.fen()];
          if (t !== void 0) {
            let n = e.length > 0 ? ` ` : ``;
            e = `${e}${n}{${t}}`;
          }
          return e;
        },
        a = [];
      for (; this._history.length > 0; ) a.push(this._undoMove());
      let o = [],
        s = ``;
      for (a.length === 0 && o.push(i(``)); a.length > 0; ) {
        s = i(s);
        let e = a.pop();
        if (!e) break;
        if (!this._history.length && e.color === `b`) {
          let e = `${this._moveNumber}. ...`;
          s = s ? `${s} ${e}` : e;
        } else
          e.color === `w` &&
            (s.length && o.push(s), (s = this._moveNumber + `.`));
        (s = s + ` ` + this._moveToSan(e, this._moves({ legal: !0 }))),
          this._makeMove(e);
      }
      if (
        (s.length && o.push(i(s)), o.push(this._header.Result || `*`), t === 0)
      )
        return n.join(``) + o.join(` `);
      let c = function () {
          return n.length > 0 && n[n.length - 1] === ` ` ? (n.pop(), !0) : !1;
        },
        l = function (r, i) {
          for (let a of i.split(` `))
            if (a) {
              if (r + a.length > t) {
                for (; c(); ) r--;
                n.push(e), (r = 0);
              }
              n.push(a), (r += a.length), n.push(` `), r++;
            }
          return c() && r--, r;
        },
        u = 0;
      for (let r = 0; r < o.length; r++) {
        if (u + o[r].length > t && o[r].includes(`{`)) {
          u = l(u, o[r]);
          continue;
        }
        u + o[r].length > t && r !== 0
          ? (n[n.length - 1] === ` ` && n.pop(), n.push(e), (u = 0))
          : r !== 0 && (n.push(` `), u++),
          n.push(o[r]),
          (u += o[r].length);
      }
      return n.join(``);
    }
    header(...e) {
      for (let t = 0; t < e.length; t += 2)
        typeof e[t] == `string` &&
          typeof e[t + 1] == `string` &&
          (this._header[e[t]] = e[t + 1]);
      return this._header;
    }
    setHeader(e, t) {
      return (this._header[e] = t ?? te[e] ?? null), this.getHeaders();
    }
    removeHeader(e) {
      return e in this._header ? ((this._header[e] = te[e] || null), !0) : !1;
    }
    getHeaders() {
      let e = {};
      for (let [t, n] of Object.entries(this._header)) n !== null && (e[t] = n);
      return e;
    }
    loadPgn(
      e,
      {
        strict: t = !1,
        newlineChar: n = `\r?
`,
      } = {},
    ) {
      n !==
        `\r?
` &&
        (e = e.replace(
          new RegExp(n, `g`),
          `
`,
        ));
      let r = f(e);
      this.reset();
      let i = r.headers,
        a = ``;
      for (let e in i)
        e.toLowerCase() === `fen` && (a = i[e]), this.header(e, i[e]);
      if (!t) a && this.load(a, { preserveHeaders: !0 });
      else if (i.SetUp === `1`) {
        if (!(`FEN` in i))
          throw Error(`Invalid PGN: FEN tag must be supplied with SetUp tag`);
        this.load(i.FEN, { preserveHeaders: !0 });
      }
      let o = r.root;
      for (; o; ) {
        if (o.move) {
          let e = this._moveFromSan(o.move, t);
          if (e == null) throw Error(`Invalid move in PGN: ${o.move}`);
          this._makeMove(e), this._incPositionCount();
        }
        o.comment !== void 0 && (this._comments[this.fen()] = o.comment),
          (o = o.variations[0]);
      }
      let s = r.result;
      s &&
        Object.keys(this._header).length &&
        this._header.Result !== s &&
        this.setHeader(`Result`, s);
    }
    _moveToSan(e, t) {
      let n = ``;
      if (e.flags & T.KSIDE_CASTLE) n = `O-O`;
      else if (e.flags & T.QSIDE_CASTLE) n = `O-O-O`;
      else if (e.flags & T.NULL_MOVE) return M;
      else {
        if (e.piece !== `p`) {
          let r = pe(e, t);
          n += e.piece.toUpperCase() + r;
        }
        e.flags & (T.CAPTURE | T.EP_CAPTURE) &&
          (e.piece === `p` && (n += I(e.from)[0]), (n += `x`)),
          (n += I(e.to)),
          e.promotion && (n += `=` + e.promotion.toUpperCase());
      }
      return (
        this._makeMove(e),
        this.isCheck() && (this.isCheckmate() ? (n += `#`) : (n += `+`)),
        this._undoMove(),
        n
      );
    }
    _moveFromSan(e, t = !1) {
      let n = he(e);
      if (
        (t || (n === `0-0` ? (n = `O-O`) : n === `0-0-0` && (n = `O-O-O`)),
        n == M)
      )
        return {
          color: this._turn,
          from: 0,
          to: 0,
          piece: `k`,
          flags: T.NULL_MOVE,
        };
      let r = me(n),
        i = this._moves({ legal: !0, piece: r });
      for (let e = 0, t = i.length; e < t; e++)
        if (n === he(this._moveToSan(i[e], i))) return i[e];
      if (t) return null;
      let a,
        o,
        s,
        c,
        l,
        u = !1;
      if (
        ((o = n.match(
          /([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/,
        )),
        o
          ? ((a = o[1]),
            (s = o[2]),
            (c = o[3]),
            (l = o[4]),
            s.length == 1 && (u = !0))
          : ((o = n.match(
              /([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/,
            )),
            o &&
              ((a = o[1]),
              (s = o[2]),
              (c = o[3]),
              (l = o[4]),
              s.length == 1 && (u = !0))),
        (r = me(n)),
        (i = this._moves({ legal: !0, piece: a || r })),
        !c)
      )
        return null;
      for (let e = 0, t = i.length; e < t; e++)
        if (!s) {
          if (n === he(this._moveToSan(i[e], i)).replace(`x`, ``)) return i[e];
        } else if (
          (!a || a.toLowerCase() == i[e].piece) &&
          D[s] == i[e].from &&
          D[c] == i[e].to &&
          (!l || l.toLowerCase() == i[e].promotion)
        )
          return i[e];
        else if (u) {
          let t = I(i[e].from);
          if (
            (!a || a.toLowerCase() == i[e].piece) &&
            D[c] == i[e].to &&
            (s == t[0] || s == t[1]) &&
            (!l || l.toLowerCase() == i[e].promotion)
          )
            return i[e];
        }
      return null;
    }
    ascii() {
      let e = `   +------------------------+
`;
      for (let t = D.a8; t <= D.h1; t++) {
        if (
          (P(t) === 0 && (e += ` ` + `87654321`[N(t)] + ` |`), this._board[t])
        ) {
          let n = this._board[t].type,
            r =
              this._board[t].color === `w` ? n.toUpperCase() : n.toLowerCase();
          e += ` ` + r + ` `;
        } else e += ` . `;
        (t + 1) & 136 &&
          ((e += `|
`),
          (t += 8));
      }
      return (
        (e += `   +------------------------+
`),
        (e += `     a  b  c  d  e  f  g  h`),
        e
      );
    }
    perft(e) {
      let t = this._moves({ legal: !1 }),
        n = 0,
        r = this._turn;
      for (let i = 0, a = t.length; i < a; i++)
        this._makeMove(t[i]),
          this._isKingAttacked(r) ||
            (e - 1 > 0 ? (n += this.perft(e - 1)) : n++),
          this._undoMove();
      return n;
    }
    setTurn(e) {
      return this._turn == e ? !1 : (this.move(`--`), !0);
    }
    turn() {
      return this._turn;
    }
    board() {
      let e = [],
        t = [];
      for (let n = D.a8; n <= D.h1; n++)
        this._board[n] == null
          ? t.push(null)
          : t.push({
              square: I(n),
              type: this._board[n].type,
              color: this._board[n].color,
            }),
          (n + 1) & 136 && (e.push(t), (t = []), (n += 8));
      return e;
    }
    squareColor(e) {
      if (e in D) {
        let t = D[e];
        return (N(t) + P(t)) % 2 == 0 ? `light` : `dark`;
      }
      return null;
    }
    history({ verbose: e = !1 } = {}) {
      let t = [],
        n = [];
      for (; this._history.length > 0; ) t.push(this._undoMove());
      for (;;) {
        let r = t.pop();
        if (!r) break;
        e ? n.push(new ee(this, r)) : n.push(this._moveToSan(r, this._moves())),
          this._makeMove(r);
      }
      return n;
    }
    _getPositionCount(e) {
      return this._positionCount.get(e) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(
        this._hash,
        (this._positionCount.get(this._hash) ?? 0) + 1,
      );
    }
    _decPositionCount(e) {
      let t = this._positionCount.get(e) ?? 0;
      t === 1
        ? this._positionCount.delete(e)
        : this._positionCount.set(e, t - 1);
    }
    _pruneComments() {
      let e = [],
        t = {},
        n = (e) => {
          e in this._comments && (t[e] = this._comments[e]);
        };
      for (; this._history.length > 0; ) e.push(this._undoMove());
      for (n(this.fen()); ; ) {
        let t = e.pop();
        if (!t) break;
        this._makeMove(t), n(this.fen());
      }
      this._comments = t;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(e) {
      this._comments[this.fen()] = e.replace(`{`, `[`).replace(`}`, `]`);
    }
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      let e = this._comments[this.fen()];
      return delete this._comments[this.fen()], e;
    }
    getComments() {
      return (
        this._pruneComments(),
        Object.keys(this._comments).map((e) => ({
          fen: e,
          comment: this._comments[e],
        }))
      );
    }
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      return (
        this._pruneComments(),
        Object.keys(this._comments).map((e) => {
          let t = this._comments[e];
          return delete this._comments[e], { fen: e, comment: t };
        })
      );
    }
    setCastlingRights(e, t) {
      for (let n of [`k`, `q`])
        t[n] !== void 0 &&
          (t[n] ? (this._castling[e] |= de[n]) : (this._castling[e] &= ~de[n]));
      this._updateCastlingRights();
      let n = this.getCastlingRights(e);
      return (t.k === void 0 || t.k === n.k) && (t.q === void 0 || t.q === n.q);
    }
    getCastlingRights(e) {
      return {
        k: (this._castling[e] & de.k) !== 0,
        q: (this._castling[e] & de.q) !== 0,
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  },
  B = r(),
  _e = t(),
  V =
    typeof window < `u` &&
    window.document !== void 0 &&
    window.document.createElement !== void 0;
function H(e) {
  let t = Object.prototype.toString.call(e);
  return t === `[object Window]` || t === `[object global]`;
}
function U(e) {
  return `nodeType` in e;
}
function W(e) {
  return e
    ? H(e)
      ? e
      : U(e)
        ? (e.ownerDocument?.defaultView ?? window)
        : window
    : window;
}
function ve(e) {
  let { Document: t } = W(e);
  return e instanceof t;
}
function G(e) {
  return H(e) ? !1 : e instanceof W(e).HTMLElement;
}
function ye(e) {
  return e instanceof W(e).SVGElement;
}
function be(e) {
  return e
    ? H(e)
      ? e.document
      : U(e)
        ? ve(e)
          ? e
          : G(e) || ye(e)
            ? e.ownerDocument
            : document
        : document
    : document;
}
var xe = V ? i.useLayoutEffect : i.useEffect;
function Se(e) {
  let t = (0, i.useRef)(e);
  return (
    xe(() => {
      t.current = e;
    }),
    (0, i.useCallback)(function () {
      var e = [...arguments];
      return t.current == null ? void 0 : t.current(...e);
    }, [])
  );
}
function Ce() {
  let e = (0, i.useRef)(null);
  return [
    (0, i.useCallback)((t, n) => {
      e.current = setInterval(t, n);
    }, []),
    (0, i.useCallback)(() => {
      e.current !== null && (clearInterval(e.current), (e.current = null));
    }, []),
  ];
}
function we(e, t) {
  t === void 0 && (t = [e]);
  let n = (0, i.useRef)(e);
  return (
    xe(() => {
      n.current !== e && (n.current = e);
    }, t),
    n
  );
}
function Te(e, t) {
  let n = (0, i.useRef)();
  return (0, i.useMemo)(() => {
    let t = e(n.current);
    return (n.current = t), t;
  }, [...t]);
}
function Ee(e) {
  let t = Se(e),
    n = (0, i.useRef)(null);
  return [
    n,
    (0, i.useCallback)((e) => {
      e !== n.current && t?.(e, n.current), (n.current = e);
    }, []),
  ];
}
function De(e) {
  let t = (0, i.useRef)();
  return (
    (0, i.useEffect)(() => {
      t.current = e;
    }, [e]),
    t.current
  );
}
var Oe = {};
function ke(e, t) {
  return (0, i.useMemo)(() => {
    if (t) return t;
    let n = Oe[e] == null ? 0 : Oe[e] + 1;
    return (Oe[e] = n), e + `-` + n;
  }, [e, t]);
}
function Ae(e) {
  return function (t) {
    return [...arguments].slice(1).reduce(
      (t, n) => {
        let r = Object.entries(n);
        for (let [n, i] of r) {
          let r = t[n];
          r != null && (t[n] = r + e * i);
        }
        return t;
      },
      { ...t },
    );
  };
}
var je = Ae(1),
  Me = Ae(-1);
function Ne(e) {
  return `clientX` in e && `clientY` in e;
}
function Pe(e) {
  if (!e) return !1;
  let { KeyboardEvent: t } = W(e.target);
  return t && e instanceof t;
}
function Fe(e) {
  if (!e) return !1;
  let { TouchEvent: t } = W(e.target);
  return t && e instanceof t;
}
function Ie(e) {
  if (Fe(e)) {
    if (e.touches && e.touches.length) {
      let { clientX: t, clientY: n } = e.touches[0];
      return { x: t, y: n };
    } else if (e.changedTouches && e.changedTouches.length) {
      let { clientX: t, clientY: n } = e.changedTouches[0];
      return { x: t, y: n };
    }
  }
  return Ne(e) ? { x: e.clientX, y: e.clientY } : null;
}
var Le = Object.freeze({
    Translate: {
      toString(e) {
        if (!e) return;
        let { x: t, y: n } = e;
        return (
          `translate3d(` +
          (t ? Math.round(t) : 0) +
          `px, ` +
          (n ? Math.round(n) : 0) +
          `px, 0)`
        );
      },
    },
    Scale: {
      toString(e) {
        if (!e) return;
        let { scaleX: t, scaleY: n } = e;
        return `scaleX(` + t + `) scaleY(` + n + `)`;
      },
    },
    Transform: {
      toString(e) {
        if (e)
          return [Le.Translate.toString(e), Le.Scale.toString(e)].join(` `);
      },
    },
    Transition: {
      toString(e) {
        let { property: t, duration: n, easing: r } = e;
        return t + ` ` + n + `ms ` + r;
      },
    },
  }),
  Re = `a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]`;
function ze(e) {
  return e.matches(Re) ? e : e.querySelector(Re);
}
var Be = { display: `none` };
function Ve(e) {
  let { id: t, value: n } = e;
  return i.createElement(`div`, { id: t, style: Be }, n);
}
function He(e) {
  let { id: t, announcement: n, ariaLiveType: r = `assertive` } = e;
  return i.createElement(
    `div`,
    {
      id: t,
      style: {
        position: `fixed`,
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        margin: -1,
        border: 0,
        padding: 0,
        overflow: `hidden`,
        clip: `rect(0 0 0 0)`,
        clipPath: `inset(100%)`,
        whiteSpace: `nowrap`,
      },
      role: `status`,
      "aria-live": r,
      "aria-atomic": !0,
    },
    n,
  );
}
function Ue() {
  let [e, t] = (0, i.useState)(``);
  return {
    announce: (0, i.useCallback)((e) => {
      e != null && t(e);
    }, []),
    announcement: e,
  };
}
var K = (0, i.createContext)(null);
function We(e) {
  let t = (0, i.useContext)(K);
  (0, i.useEffect)(() => {
    if (!t)
      throw Error(
        `useDndMonitor must be used within a children of <DndContext>`,
      );
    return t(e);
  }, [e, t]);
}
function Ge() {
  let [e] = (0, i.useState)(() => new Set()),
    t = (0, i.useCallback)((t) => (e.add(t), () => e.delete(t)), [e]);
  return [
    (0, i.useCallback)(
      (t) => {
        let { type: n, event: r } = t;
        e.forEach((e) => e[n]?.call(e, r));
      },
      [e],
    ),
    t,
  ];
}
var Ke = {
    draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `,
  },
  q = {
    onDragStart(e) {
      let { active: t } = e;
      return `Picked up draggable item ` + t.id + `.`;
    },
    onDragOver(e) {
      let { active: t, over: n } = e;
      return n
        ? `Draggable item ` +
            t.id +
            ` was moved over droppable area ` +
            n.id +
            `.`
        : `Draggable item ` + t.id + ` is no longer over a droppable area.`;
    },
    onDragEnd(e) {
      let { active: t, over: n } = e;
      return n
        ? `Draggable item ` + t.id + ` was dropped over droppable area ` + n.id
        : `Draggable item ` + t.id + ` was dropped.`;
    },
    onDragCancel(e) {
      let { active: t } = e;
      return `Dragging was cancelled. Draggable item ` + t.id + ` was dropped.`;
    },
  };
function qe(e) {
  let {
      announcements: t = q,
      container: n,
      hiddenTextDescribedById: r,
      screenReaderInstructions: a = Ke,
    } = e,
    { announce: o, announcement: s } = Ue(),
    c = ke(`DndLiveRegion`),
    [l, u] = (0, i.useState)(!1);
  if (
    ((0, i.useEffect)(() => {
      u(!0);
    }, []),
    We(
      (0, i.useMemo)(
        () => ({
          onDragStart(e) {
            let { active: n } = e;
            o(t.onDragStart({ active: n }));
          },
          onDragMove(e) {
            let { active: n, over: r } = e;
            t.onDragMove && o(t.onDragMove({ active: n, over: r }));
          },
          onDragOver(e) {
            let { active: n, over: r } = e;
            o(t.onDragOver({ active: n, over: r }));
          },
          onDragEnd(e) {
            let { active: n, over: r } = e;
            o(t.onDragEnd({ active: n, over: r }));
          },
          onDragCancel(e) {
            let { active: n, over: r } = e;
            o(t.onDragCancel({ active: n, over: r }));
          },
        }),
        [o, t],
      ),
    ),
    !l)
  )
    return null;
  let d = i.createElement(
    i.Fragment,
    null,
    i.createElement(Ve, { id: r, value: a.draggable }),
    i.createElement(He, { id: c, announcement: s }),
  );
  return n ? (0, _e.createPortal)(d, n) : d;
}
var J;
(function (e) {
  (e.DragStart = `dragStart`),
    (e.DragMove = `dragMove`),
    (e.DragEnd = `dragEnd`),
    (e.DragCancel = `dragCancel`),
    (e.DragOver = `dragOver`),
    (e.RegisterDroppable = `registerDroppable`),
    (e.SetDroppableDisabled = `setDroppableDisabled`),
    (e.UnregisterDroppable = `unregisterDroppable`);
})((J ||= {}));
function Y() {}
function Je(e, t) {
  return (0, i.useMemo)(() => ({ sensor: e, options: t ?? {} }), [e, t]);
}
function Ye() {
  var e = [...arguments];
  return (0, i.useMemo)(() => [...e].filter((e) => e != null), [...e]);
}
var Xe = Object.freeze({ x: 0, y: 0 });
function Ze(e, t) {
  return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function X(e, t) {
  let n = Ie(e);
  if (!n) return `0 0`;
  let r = {
    x: ((n.x - t.left) / t.width) * 100,
    y: ((n.y - t.top) / t.height) * 100,
  };
  return r.x + `% ` + r.y + `%`;
}
function Qe(e, t) {
  let {
      data: { value: n },
    } = e,
    {
      data: { value: r },
    } = t;
  return n - r;
}
function $e(e, t) {
  let {
      data: { value: n },
    } = e,
    {
      data: { value: r },
    } = t;
  return r - n;
}
function et(e) {
  let { left: t, top: n, height: r, width: i } = e;
  return [
    { x: t, y: n },
    { x: t + i, y: n },
    { x: t, y: n + r },
    { x: t + i, y: n + r },
  ];
}
function tt(e, t) {
  if (!e || e.length === 0) return null;
  let [n] = e;
  return n[t];
}
function nt(e, t) {
  let n = Math.max(t.top, e.top),
    r = Math.max(t.left, e.left),
    i = Math.min(t.left + t.width, e.left + e.width),
    a = Math.min(t.top + t.height, e.top + e.height),
    o = i - r,
    s = a - n;
  if (r < i && n < a) {
    let n = t.width * t.height,
      r = e.width * e.height,
      i = o * s,
      a = i / (n + r - i);
    return Number(a.toFixed(4));
  }
  return 0;
}
var rt = (e) => {
  let { collisionRect: t, droppableRects: n, droppableContainers: r } = e,
    i = [];
  for (let e of r) {
    let { id: r } = e,
      a = n.get(r);
    if (a) {
      let n = nt(a, t);
      n > 0 && i.push({ id: r, data: { droppableContainer: e, value: n } });
    }
  }
  return i.sort($e);
};
function it(e, t) {
  let { top: n, left: r, bottom: i, right: a } = t;
  return n <= e.y && e.y <= i && r <= e.x && e.x <= a;
}
var at = (e) => {
  let { droppableContainers: t, droppableRects: n, pointerCoordinates: r } = e;
  if (!r) return [];
  let i = [];
  for (let e of t) {
    let { id: t } = e,
      a = n.get(t);
    if (a && it(r, a)) {
      let n = et(a).reduce((e, t) => e + Ze(r, t), 0),
        o = Number((n / 4).toFixed(4));
      i.push({ id: t, data: { droppableContainer: e, value: o } });
    }
  }
  return i.sort(Qe);
};
function ot(e, t, n) {
  return {
    ...e,
    scaleX: t && n ? t.width / n.width : 1,
    scaleY: t && n ? t.height / n.height : 1,
  };
}
function st(e, t) {
  return e && t ? { x: e.left - t.left, y: e.top - t.top } : Xe;
}
function ct(e) {
  return function (t) {
    return [...arguments]
      .slice(1)
      .reduce(
        (t, n) => ({
          ...t,
          top: t.top + e * n.y,
          bottom: t.bottom + e * n.y,
          left: t.left + e * n.x,
          right: t.right + e * n.x,
        }),
        { ...t },
      );
  };
}
var lt = ct(1);
function ut(e) {
  if (e.startsWith(`matrix3d(`)) {
    let t = e.slice(9, -1).split(/, /);
    return { x: +t[12], y: +t[13], scaleX: +t[0], scaleY: +t[5] };
  } else if (e.startsWith(`matrix(`)) {
    let t = e.slice(7, -1).split(/, /);
    return { x: +t[4], y: +t[5], scaleX: +t[0], scaleY: +t[3] };
  }
  return null;
}
function dt(e, t, n) {
  let r = ut(t);
  if (!r) return e;
  let { scaleX: i, scaleY: a, x: o, y: s } = r,
    c = e.left - o - (1 - i) * parseFloat(n),
    l = e.top - s - (1 - a) * parseFloat(n.slice(n.indexOf(` `) + 1)),
    u = i ? e.width / i : e.width,
    d = a ? e.height / a : e.height;
  return { width: u, height: d, top: l, right: c + u, bottom: l + d, left: c };
}
var ft = { ignoreTransform: !1 };
function pt(e, t) {
  t === void 0 && (t = ft);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    let { transform: t, transformOrigin: r } = W(e).getComputedStyle(e);
    t && (n = dt(n, t, r));
  }
  let { top: r, left: i, width: a, height: o, bottom: s, right: c } = n;
  return { top: r, left: i, width: a, height: o, bottom: s, right: c };
}
function mt(e) {
  return pt(e, { ignoreTransform: !0 });
}
function ht(e) {
  let t = e.innerWidth,
    n = e.innerHeight;
  return { top: 0, left: 0, right: t, bottom: n, width: t, height: n };
}
function Z(e, t) {
  return t === void 0 && (t = W(e).getComputedStyle(e)), t.position === `fixed`;
}
function gt(e, t) {
  t === void 0 && (t = W(e).getComputedStyle(e));
  let n = /(auto|scroll|overlay)/;
  return [`overflow`, `overflowX`, `overflowY`].some((e) => {
    let r = t[e];
    return typeof r == `string` ? n.test(r) : !1;
  });
}
function _t(e, t) {
  let n = [];
  function r(i) {
    if ((t != null && n.length >= t) || !i) return n;
    if (ve(i) && i.scrollingElement != null && !n.includes(i.scrollingElement))
      return n.push(i.scrollingElement), n;
    if (!G(i) || ye(i) || n.includes(i)) return n;
    let a = W(e).getComputedStyle(i);
    return i !== e && gt(i, a) && n.push(i), Z(i, a) ? n : r(i.parentNode);
  }
  return e ? r(e) : n;
}
function vt(e) {
  let [t] = _t(e, 1);
  return t ?? null;
}
function yt(e) {
  return !V || !e
    ? null
    : H(e)
      ? e
      : U(e)
        ? ve(e) || e === be(e).scrollingElement
          ? window
          : G(e)
            ? e
            : null
        : null;
}
function bt(e) {
  return H(e) ? e.scrollX : e.scrollLeft;
}
function xt(e) {
  return H(e) ? e.scrollY : e.scrollTop;
}
function St(e) {
  return { x: bt(e), y: xt(e) };
}
var Q;
(function (e) {
  (e[(e.Forward = 1)] = `Forward`), (e[(e.Backward = -1)] = `Backward`);
})((Q ||= {}));
function Ct(e) {
  return !V || !e ? !1 : e === document.scrollingElement;
}
function wt(e) {
  let t = { x: 0, y: 0 },
    n = Ct(e)
      ? { height: window.innerHeight, width: window.innerWidth }
      : { height: e.clientHeight, width: e.clientWidth },
    r = { x: e.scrollWidth - n.width, y: e.scrollHeight - n.height };
  return {
    isTop: e.scrollTop <= t.y,
    isLeft: e.scrollLeft <= t.x,
    isBottom: e.scrollTop >= r.y,
    isRight: e.scrollLeft >= r.x,
    maxScroll: r,
    minScroll: t,
  };
}
var Tt = { x: 0.2, y: 0.2 };
function Et(e, t, n, r, i) {
  let { top: a, left: o, right: s, bottom: c } = n;
  r === void 0 && (r = 10), i === void 0 && (i = Tt);
  let { isTop: l, isBottom: u, isLeft: d, isRight: f } = wt(e),
    p = { x: 0, y: 0 },
    m = { x: 0, y: 0 },
    h = { height: t.height * i.y, width: t.width * i.x };
  return (
    !l && a <= t.top + h.height
      ? ((p.y = Q.Backward),
        (m.y = r * Math.abs((t.top + h.height - a) / h.height)))
      : !u &&
        c >= t.bottom - h.height &&
        ((p.y = Q.Forward),
        (m.y = r * Math.abs((t.bottom - h.height - c) / h.height))),
    !f && s >= t.right - h.width
      ? ((p.x = Q.Forward),
        (m.x = r * Math.abs((t.right - h.width - s) / h.width)))
      : !d &&
        o <= t.left + h.width &&
        ((p.x = Q.Backward),
        (m.x = r * Math.abs((t.left + h.width - o) / h.width))),
    { direction: p, speed: m }
  );
}
function Dt(e) {
  if (e === document.scrollingElement) {
    let { innerWidth: e, innerHeight: t } = window;
    return { top: 0, left: 0, right: e, bottom: t, width: e, height: t };
  }
  let { top: t, left: n, right: r, bottom: i } = e.getBoundingClientRect();
  return {
    top: t,
    left: n,
    right: r,
    bottom: i,
    width: e.clientWidth,
    height: e.clientHeight,
  };
}
function Ot(e) {
  return e.reduce((e, t) => je(e, St(t)), Xe);
}
function kt(e) {
  return e.reduce((e, t) => e + bt(t), 0);
}
function At(e) {
  return e.reduce((e, t) => e + xt(t), 0);
}
function jt(e, t) {
  if ((t === void 0 && (t = pt), !e)) return;
  let { top: n, left: r, bottom: i, right: a } = t(e);
  vt(e) &&
    (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) &&
    e.scrollIntoView({ block: `center`, inline: `center` });
}
var Mt = [
    [`x`, [`left`, `right`], kt],
    [`y`, [`top`, `bottom`], At],
  ],
  Nt = class {
    constructor(e, t) {
      (this.rect = void 0),
        (this.width = void 0),
        (this.height = void 0),
        (this.top = void 0),
        (this.bottom = void 0),
        (this.right = void 0),
        (this.left = void 0);
      let n = _t(t),
        r = Ot(n);
      (this.rect = { ...e }), (this.width = e.width), (this.height = e.height);
      for (let [e, t, i] of Mt)
        for (let a of t)
          Object.defineProperty(this, a, {
            get: () => {
              let t = i(n),
                o = r[e] - t;
              return this.rect[a] + o;
            },
            enumerable: !0,
          });
      Object.defineProperty(this, "rect", { enumerable: !1 });
    }
  },
  Pt = class {
    constructor(e) {
      (this.target = void 0),
        (this.listeners = []),
        (this.removeAll = () => {
          this.listeners.forEach((e) => this.target?.removeEventListener(...e));
        }),
        (this.target = e);
    }
    add(e, t, n) {
      var r;
      (r = this.target) == null || r.addEventListener(e, t, n),
        this.listeners.push([e, t, n]);
    }
  };
function Ft(e) {
  let { EventTarget: t } = W(e);
  return e instanceof t ? e : be(e);
}
function It(e, t) {
  let n = Math.abs(e.x),
    r = Math.abs(e.y);
  return typeof t == `number`
    ? Math.sqrt(n ** 2 + r ** 2) > t
    : `x` in t && `y` in t
      ? n > t.x && r > t.y
      : `x` in t
        ? n > t.x
        : `y` in t
          ? r > t.y
          : !1;
}
var Lt;
(function (e) {
  (e.Click = `click`),
    (e.DragStart = `dragstart`),
    (e.Keydown = `keydown`),
    (e.ContextMenu = `contextmenu`),
    (e.Resize = `resize`),
    (e.SelectionChange = `selectionchange`),
    (e.VisibilityChange = `visibilitychange`);
})((Lt ||= {}));
function Rt(e) {
  e.preventDefault();
}
function zt(e) {
  e.stopPropagation();
}
var $;
(function (e) {
  (e.Space = `Space`),
    (e.Down = `ArrowDown`),
    (e.Right = `ArrowRight`),
    (e.Left = `ArrowLeft`),
    (e.Up = `ArrowUp`),
    (e.Esc = `Escape`),
    (e.Enter = `Enter`),
    (e.Tab = `Tab`);
})(($ ||= {}));
var Bt = {
    start: [$.Space, $.Enter],
    cancel: [$.Esc],
    end: [$.Space, $.Enter, $.Tab],
  },
  Vt = (e, t) => {
    let { currentCoordinates: n } = t;
    switch (e.code) {
      case $.Right:
        return { ...n, x: n.x + 25 };
      case $.Left:
        return { ...n, x: n.x - 25 };
      case $.Down:
        return { ...n, y: n.y + 25 };
      case $.Up:
        return { ...n, y: n.y - 25 };
    }
  },
  Ht = class {
    constructor(e) {
      (this.props = void 0),
        (this.autoScrollEnabled = !1),
        (this.referenceCoordinates = void 0),
        (this.listeners = void 0),
        (this.windowListeners = void 0),
        (this.props = e);
      let {
        event: { target: t },
      } = e;
      (this.props = e),
        (this.listeners = new Pt(be(t))),
        (this.windowListeners = new Pt(W(t))),
        (this.handleKeyDown = this.handleKeyDown.bind(this)),
        (this.handleCancel = this.handleCancel.bind(this)),
        this.attach();
    }
    attach() {
      this.handleStart(),
        this.windowListeners.add(Lt.Resize, this.handleCancel),
        this.windowListeners.add(Lt.VisibilityChange, this.handleCancel),
        setTimeout(() => this.listeners.add(Lt.Keydown, this.handleKeyDown));
    }
    handleStart() {
      let { activeNode: e, onStart: t } = this.props,
        n = e.node.current;
      n && jt(n), t(Xe);
    }
    handleKeyDown(e) {
      if (Pe(e)) {
        let { active: t, context: n, options: r } = this.props,
          {
            keyboardCodes: i = Bt,
            coordinateGetter: a = Vt,
            scrollBehavior: o = `smooth`,
          } = r,
          { code: s } = e;
        if (i.end.includes(s)) {
          this.handleEnd(e);
          return;
        }
        if (i.cancel.includes(s)) {
          this.handleCancel(e);
          return;
        }
        let { collisionRect: c } = n.current,
          l = c ? { x: c.left, y: c.top } : Xe;
        this.referenceCoordinates ||= l;
        let u = a(e, { active: t, context: n.current, currentCoordinates: l });
        if (u) {
          let t = Me(u, l),
            r = { x: 0, y: 0 },
            { scrollableAncestors: i } = n.current;
          for (let n of i) {
            let i = e.code,
              {
                isTop: a,
                isRight: s,
                isLeft: c,
                isBottom: l,
                maxScroll: d,
                minScroll: f,
              } = wt(n),
              p = Dt(n),
              m = {
                x: Math.min(
                  i === $.Right ? p.right - p.width / 2 : p.right,
                  Math.max(i === $.Right ? p.left : p.left + p.width / 2, u.x),
                ),
                y: Math.min(
                  i === $.Down ? p.bottom - p.height / 2 : p.bottom,
                  Math.max(i === $.Down ? p.top : p.top + p.height / 2, u.y),
                ),
              },
              h = (i === $.Right && !s) || (i === $.Left && !c),
              g = (i === $.Down && !l) || (i === $.Up && !a);
            if (h && m.x !== u.x) {
              let e = n.scrollLeft + t.x,
                a = (i === $.Right && e <= d.x) || (i === $.Left && e >= f.x);
              if (a && !t.y) {
                n.scrollTo({ left: e, behavior: o });
                return;
              }
              a
                ? (r.x = n.scrollLeft - e)
                : (r.x =
                    i === $.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x),
                r.x && n.scrollBy({ left: -r.x, behavior: o });
              break;
            } else if (g && m.y !== u.y) {
              let e = n.scrollTop + t.y,
                a = (i === $.Down && e <= d.y) || (i === $.Up && e >= f.y);
              if (a && !t.x) {
                n.scrollTo({ top: e, behavior: o });
                return;
              }
              a
                ? (r.y = n.scrollTop - e)
                : (r.y = i === $.Down ? n.scrollTop - d.y : n.scrollTop - f.y),
                r.y && n.scrollBy({ top: -r.y, behavior: o });
              break;
            }
          }
          this.handleMove(e, je(Me(u, this.referenceCoordinates), r));
        }
      }
    }
    handleMove(e, t) {
      let { onMove: n } = this.props;
      e.preventDefault(), n(t);
    }
    handleEnd(e) {
      let { onEnd: t } = this.props;
      e.preventDefault(), this.detach(), t();
    }
    handleCancel(e) {
      let { onCancel: t } = this.props;
      e.preventDefault(), this.detach(), t();
    }
    detach() {
      this.listeners.removeAll(), this.windowListeners.removeAll();
    }
  };
Ht.activators = [
  {
    eventName: `onKeyDown`,
    handler: (e, t, n) => {
      let { keyboardCodes: r = Bt, onActivation: i } = t,
        { active: a } = n,
        { code: o } = e.nativeEvent;
      if (r.start.includes(o)) {
        let t = a.activatorNode.current;
        return t && e.target !== t
          ? !1
          : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
      }
      return !1;
    },
  },
];
function Ut(e) {
  return !!(e && `distance` in e);
}
function Wt(e) {
  return !!(e && `delay` in e);
}
var Gt = class {
    constructor(e, t, n) {
      n === void 0 && (n = Ft(e.event.target)),
        (this.props = void 0),
        (this.events = void 0),
        (this.autoScrollEnabled = !0),
        (this.document = void 0),
        (this.activated = !1),
        (this.initialCoordinates = void 0),
        (this.timeoutId = null),
        (this.listeners = void 0),
        (this.documentListeners = void 0),
        (this.windowListeners = void 0),
        (this.props = e),
        (this.events = t);
      let { event: r } = e,
        { target: i } = r;
      (this.props = e),
        (this.events = t),
        (this.document = be(i)),
        (this.documentListeners = new Pt(this.document)),
        (this.listeners = new Pt(n)),
        (this.windowListeners = new Pt(W(i))),
        (this.initialCoordinates = Ie(r) ?? Xe),
        (this.handleStart = this.handleStart.bind(this)),
        (this.handleMove = this.handleMove.bind(this)),
        (this.handleEnd = this.handleEnd.bind(this)),
        (this.handleCancel = this.handleCancel.bind(this)),
        (this.handleKeydown = this.handleKeydown.bind(this)),
        (this.removeTextSelection = this.removeTextSelection.bind(this)),
        this.attach();
    }
    attach() {
      let {
        events: e,
        props: {
          options: { activationConstraint: t, bypassActivationConstraint: n },
        },
      } = this;
      if (
        (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }),
        this.listeners.add(e.end.name, this.handleEnd),
        e.cancel && this.listeners.add(e.cancel.name, this.handleCancel),
        this.windowListeners.add(Lt.Resize, this.handleCancel),
        this.windowListeners.add(Lt.DragStart, Rt),
        this.windowListeners.add(Lt.VisibilityChange, this.handleCancel),
        this.windowListeners.add(Lt.ContextMenu, Rt),
        this.documentListeners.add(Lt.Keydown, this.handleKeydown),
        t)
      ) {
        if (
          n != null &&
          n({
            event: this.props.event,
            activeNode: this.props.activeNode,
            options: this.props.options,
          })
        )
          return this.handleStart();
        if (Wt(t)) {
          (this.timeoutId = setTimeout(this.handleStart, t.delay)),
            this.handlePending(t);
          return;
        }
        if (Ut(t)) {
          this.handlePending(t);
          return;
        }
      }
      this.handleStart();
    }
    detach() {
      this.listeners.removeAll(),
        this.windowListeners.removeAll(),
        setTimeout(this.documentListeners.removeAll, 50),
        this.timeoutId !== null &&
          (clearTimeout(this.timeoutId), (this.timeoutId = null));
    }
    handlePending(e, t) {
      let { active: n, onPending: r } = this.props;
      r(n, e, this.initialCoordinates, t);
    }
    handleStart() {
      let { initialCoordinates: e } = this,
        { onStart: t } = this.props;
      e &&
        ((this.activated = !0),
        this.documentListeners.add(Lt.Click, zt, { capture: !0 }),
        this.removeTextSelection(),
        this.documentListeners.add(
          Lt.SelectionChange,
          this.removeTextSelection,
        ),
        t(e));
    }
    handleMove(e) {
      let { activated: t, initialCoordinates: n, props: r } = this,
        {
          onMove: i,
          options: { activationConstraint: a },
        } = r;
      if (!n) return;
      let o = Ie(e) ?? Xe,
        s = Me(n, o);
      if (!t && a) {
        if (Ut(a)) {
          if (a.tolerance != null && It(s, a.tolerance))
            return this.handleCancel();
          if (It(s, a.distance)) return this.handleStart();
        }
        if (Wt(a) && It(s, a.tolerance)) return this.handleCancel();
        this.handlePending(a, s);
        return;
      }
      e.cancelable && e.preventDefault(), i(o);
    }
    handleEnd() {
      let { onAbort: e, onEnd: t } = this.props;
      this.detach(), this.activated || e(this.props.active), t();
    }
    handleCancel() {
      let { onAbort: e, onCancel: t } = this.props;
      this.detach(), this.activated || e(this.props.active), t();
    }
    handleKeydown(e) {
      e.code === $.Esc && this.handleCancel();
    }
    removeTextSelection() {
      var e;
      (e = this.document.getSelection()) == null || e.removeAllRanges();
    }
  },
  Kt = {
    cancel: { name: `pointercancel` },
    move: { name: `pointermove` },
    end: { name: `pointerup` },
  },
  qt = class extends Gt {
    constructor(e) {
      let { event: t } = e,
        n = be(t.target);
      super(e, Kt, n);
    }
  };
qt.activators = [
  {
    eventName: `onPointerDown`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t;
      return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
    },
  },
];
var Jt = { move: { name: `mousemove` }, end: { name: `mouseup` } },
  Yt;
(function (e) {
  e[(e.RightClick = 2)] = `RightClick`;
})((Yt ||= {}));
var Xt = class extends Gt {
  constructor(e) {
    super(e, Jt, be(e.event.target));
  }
};
Xt.activators = [
  {
    eventName: `onMouseDown`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t;
      return n.button === Yt.RightClick ? !1 : (r?.({ event: n }), !0);
    },
  },
];
var Zt = {
    cancel: { name: `touchcancel` },
    move: { name: `touchmove` },
    end: { name: `touchend` },
  },
  Qt = class extends Gt {
    constructor(e) {
      super(e, Zt);
    }
    static setup() {
      return (
        window.addEventListener(Zt.move.name, e, { capture: !1, passive: !1 }),
        function () {
          window.removeEventListener(Zt.move.name, e);
        }
      );
      function e() {}
    }
  };
Qt.activators = [
  {
    eventName: `onTouchStart`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t,
        { touches: i } = n;
      return i.length > 1 ? !1 : (r?.({ event: n }), !0);
    },
  },
];
var $t;
(function (e) {
  (e[(e.Pointer = 0)] = `Pointer`),
    (e[(e.DraggableRect = 1)] = `DraggableRect`);
})(($t ||= {}));
var en;
(function (e) {
  (e[(e.TreeOrder = 0)] = `TreeOrder`),
    (e[(e.ReversedTreeOrder = 1)] = `ReversedTreeOrder`);
})((en ||= {}));
function tn(e) {
  let {
      acceleration: t,
      activator: n = $t.Pointer,
      canScroll: r,
      draggingRect: a,
      enabled: o,
      interval: s = 5,
      order: c = en.TreeOrder,
      pointerCoordinates: l,
      scrollableAncestors: u,
      scrollableAncestorRects: d,
      delta: f,
      threshold: p,
    } = e,
    m = rn({ delta: f, disabled: !o }),
    [h, g] = Ce(),
    _ = (0, i.useRef)({ x: 0, y: 0 }),
    v = (0, i.useRef)({ x: 0, y: 0 }),
    y = (0, i.useMemo)(() => {
      switch (n) {
        case $t.Pointer:
          return l ? { top: l.y, bottom: l.y, left: l.x, right: l.x } : null;
        case $t.DraggableRect:
          return a;
      }
    }, [n, a, l]),
    b = (0, i.useRef)(null),
    x = (0, i.useCallback)(() => {
      let e = b.current;
      if (!e) return;
      let t = _.current.x * v.current.x,
        n = _.current.y * v.current.y;
      e.scrollBy(t, n);
    }, []),
    S = (0, i.useMemo)(
      () => (c === en.TreeOrder ? [...u].reverse() : u),
      [c, u],
    );
  (0, i.useEffect)(() => {
    if (!o || !u.length || !y) {
      g();
      return;
    }
    for (let e of S) {
      if (r?.(e) === !1) continue;
      let n = d[u.indexOf(e)];
      if (!n) continue;
      let { direction: i, speed: a } = Et(e, n, y, t, p);
      for (let e of [`x`, `y`]) m[e][i[e]] || ((a[e] = 0), (i[e] = 0));
      if (a.x > 0 || a.y > 0) {
        g(), (b.current = e), h(x, s), (_.current = a), (v.current = i);
        return;
      }
    }
    (_.current = { x: 0, y: 0 }), (v.current = { x: 0, y: 0 }), g();
  }, [
    t,
    x,
    r,
    g,
    o,
    s,
    JSON.stringify(y),
    JSON.stringify(m),
    h,
    u,
    S,
    d,
    JSON.stringify(p),
  ]);
}
var nn = {
  x: { [Q.Backward]: !1, [Q.Forward]: !1 },
  y: { [Q.Backward]: !1, [Q.Forward]: !1 },
};
function rn(e) {
  let { delta: t, disabled: n } = e,
    r = De(t);
  return Te(
    (e) => {
      if (n || !r || !e) return nn;
      let i = { x: Math.sign(t.x - r.x), y: Math.sign(t.y - r.y) };
      return {
        x: {
          [Q.Backward]: e.x[Q.Backward] || i.x === -1,
          [Q.Forward]: e.x[Q.Forward] || i.x === 1,
        },
        y: {
          [Q.Backward]: e.y[Q.Backward] || i.y === -1,
          [Q.Forward]: e.y[Q.Forward] || i.y === 1,
        },
      };
    },
    [n, t, r],
  );
}
function an(e, t) {
  let n = t == null ? void 0 : e.get(t),
    r = n ? n.node.current : null;
  return Te((e) => (t == null ? null : (r ?? e ?? null)), [r, t]);
}
function on(e, t) {
  return (0, i.useMemo)(
    () =>
      e.reduce((e, n) => {
        let { sensor: r } = n,
          i = r.activators.map((e) => ({
            eventName: e.eventName,
            handler: t(e.handler, n),
          }));
        return [...e, ...i];
      }, []),
    [e, t],
  );
}
var sn;
(function (e) {
  (e[(e.Always = 0)] = `Always`),
    (e[(e.BeforeDragging = 1)] = `BeforeDragging`),
    (e[(e.WhileDragging = 2)] = `WhileDragging`);
})((sn ||= {}));
var cn;
(function (e) {
  e.Optimized = `optimized`;
})((cn ||= {}));
var ln = new Map();
function un(e, t) {
  let { dragging: n, dependencies: r, config: a } = t,
    [o, s] = (0, i.useState)(null),
    { frequency: c, measure: l, strategy: u } = a,
    d = (0, i.useRef)(e),
    f = _(),
    p = we(f),
    m = (0, i.useCallback)(
      function (e) {
        e === void 0 && (e = []),
          !p.current &&
            s((t) =>
              t === null ? e : t.concat(e.filter((e) => !t.includes(e))),
            );
      },
      [p],
    ),
    h = (0, i.useRef)(null),
    g = Te(
      (t) => {
        if (f && !n) return ln;
        if (!t || t === ln || d.current !== e || o != null) {
          let t = new Map();
          for (let n of e) {
            if (!n) continue;
            if (o && o.length > 0 && !o.includes(n.id) && n.rect.current) {
              t.set(n.id, n.rect.current);
              continue;
            }
            let e = n.node.current,
              r = e ? new Nt(l(e), e) : null;
            (n.rect.current = r), r && t.set(n.id, r);
          }
          return t;
        }
        return t;
      },
      [e, o, n, f, l],
    );
  return (
    (0, i.useEffect)(() => {
      d.current = e;
    }, [e]),
    (0, i.useEffect)(() => {
      f || m();
    }, [n, f]),
    (0, i.useEffect)(() => {
      o && o.length > 0 && s(null);
    }, [JSON.stringify(o)]),
    (0, i.useEffect)(() => {
      f ||
        typeof c != `number` ||
        h.current !== null ||
        (h.current = setTimeout(() => {
          m(), (h.current = null);
        }, c));
    }, [c, f, m, ...r]),
    {
      droppableRects: g,
      measureDroppableContainers: m,
      measuringScheduled: o != null,
    }
  );
  function _() {
    switch (u) {
      case sn.Always:
        return !1;
      case sn.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function dn(e, t) {
  return Te(
    (n) => (e ? n || (typeof t == `function` ? t(e) : e) : null),
    [t, e],
  );
}
function fn(e, t) {
  return dn(e, t);
}
function pn(e) {
  let { callback: t, disabled: n } = e,
    r = Se(t),
    a = (0, i.useMemo)(() => {
      if (n || typeof window > `u` || window.MutationObserver === void 0)
        return;
      let { MutationObserver: e } = window;
      return new e(r);
    }, [r, n]);
  return (0, i.useEffect)(() => () => a?.disconnect(), [a]), a;
}
function mn(e) {
  let { callback: t, disabled: n } = e,
    r = Se(t),
    a = (0, i.useMemo)(() => {
      if (n || typeof window > `u` || window.ResizeObserver === void 0) return;
      let { ResizeObserver: e } = window;
      return new e(r);
    }, [n]);
  return (0, i.useEffect)(() => () => a?.disconnect(), [a]), a;
}
function hn(e) {
  return new Nt(pt(e), e);
}
function gn(e, t, n) {
  t === void 0 && (t = hn);
  let [r, a] = (0, i.useState)(null);
  function o() {
    a((r) => {
      if (!e) return null;
      if (e.isConnected === !1) return r ?? n ?? null;
      let i = t(e);
      return JSON.stringify(r) === JSON.stringify(i) ? r : i;
    });
  }
  let s = pn({
      callback(t) {
        if (e)
          for (let n of t) {
            let { type: t, target: r } = n;
            if (
              t === `childList` &&
              r instanceof HTMLElement &&
              r.contains(e)
            ) {
              o();
              break;
            }
          }
      },
    }),
    c = mn({ callback: o });
  return (
    xe(() => {
      o(),
        e
          ? (c?.observe(e),
            s?.observe(document.body, { childList: !0, subtree: !0 }))
          : (c?.disconnect(), s?.disconnect());
    }, [e]),
    r
  );
}
function _n(e) {
  return st(e, dn(e));
}
var vn = [];
function yn(e) {
  let t = (0, i.useRef)(e),
    n = Te(
      (n) =>
        e
          ? n &&
            n !== vn &&
            e &&
            t.current &&
            e.parentNode === t.current.parentNode
            ? n
            : _t(e)
          : vn,
      [e],
    );
  return (
    (0, i.useEffect)(() => {
      t.current = e;
    }, [e]),
    n
  );
}
function bn(e) {
  let [t, n] = (0, i.useState)(null),
    r = (0, i.useRef)(e),
    a = (0, i.useCallback)((e) => {
      let t = yt(e.target);
      t && n((e) => (e ? (e.set(t, St(t)), new Map(e)) : null));
    }, []);
  return (
    (0, i.useEffect)(() => {
      let t = r.current;
      if (e !== t) {
        i(t);
        let o = e
          .map((e) => {
            let t = yt(e);
            return t
              ? (t.addEventListener(`scroll`, a, { passive: !0 }), [t, St(t)])
              : null;
          })
          .filter((e) => e != null);
        n(o.length ? new Map(o) : null), (r.current = e);
      }
      return () => {
        i(e), i(t);
      };
      function i(e) {
        e.forEach((e) => {
          yt(e)?.removeEventListener(`scroll`, a);
        });
      }
    }, [a, e]),
    (0, i.useMemo)(
      () =>
        e.length
          ? t
            ? Array.from(t.values()).reduce((e, t) => je(e, t), Xe)
            : Ot(e)
          : Xe,
      [e, t],
    )
  );
}
function xn(e, t) {
  t === void 0 && (t = []);
  let n = (0, i.useRef)(null);
  return (
    (0, i.useEffect)(() => {
      n.current = null;
    }, t),
    (0, i.useEffect)(() => {
      let t = e !== Xe;
      t && !n.current && (n.current = e), !t && n.current && (n.current = null);
    }, [e]),
    n.current ? Me(e, n.current) : Xe
  );
}
function Sn(e) {
  (0, i.useEffect)(
    () => {
      if (!V) return;
      let t = e.map((e) => {
        let { sensor: t } = e;
        return t.setup == null ? void 0 : t.setup();
      });
      return () => {
        for (let e of t) e?.();
      };
    },
    e.map((e) => {
      let { sensor: t } = e;
      return t;
    }),
  );
}
function Cn(e, t) {
  return (0, i.useMemo)(
    () =>
      e.reduce((e, n) => {
        let { eventName: r, handler: i } = n;
        return (
          (e[r] = (e) => {
            i(e, t);
          }),
          e
        );
      }, {}),
    [e, t],
  );
}
function wn(e) {
  return (0, i.useMemo)(() => (e ? ht(e) : null), [e]);
}
var Tn = [];
function En(e, t) {
  t === void 0 && (t = pt);
  let [n] = e,
    r = wn(n ? W(n) : null),
    [a, o] = (0, i.useState)(Tn);
  function s() {
    o(() => (e.length ? e.map((e) => (Ct(e) ? r : new Nt(t(e), e))) : Tn));
  }
  let c = mn({ callback: s });
  return (
    xe(() => {
      c?.disconnect(), s(), e.forEach((e) => c?.observe(e));
    }, [e]),
    a
  );
}
function Dn(e) {
  if (!e) return null;
  if (e.children.length > 1) return e;
  let t = e.children[0];
  return G(t) ? t : e;
}
function On(e) {
  let { measure: t } = e,
    [n, r] = (0, i.useState)(null),
    a = mn({
      callback: (0, i.useCallback)(
        (e) => {
          for (let { target: n } of e)
            if (G(n)) {
              r((e) => {
                let r = t(n);
                return e ? { ...e, width: r.width, height: r.height } : r;
              });
              break;
            }
        },
        [t],
      ),
    }),
    [o, s] = Ee(
      (0, i.useCallback)(
        (e) => {
          let n = Dn(e);
          a?.disconnect(), n && a?.observe(n), r(n ? t(n) : null);
        },
        [t, a],
      ),
    );
  return (0, i.useMemo)(() => ({ nodeRef: o, rect: n, setRef: s }), [n, o, s]);
}
var kn = [
    { sensor: qt, options: {} },
    { sensor: Ht, options: {} },
  ],
  An = { current: {} },
  jn = {
    draggable: { measure: mt },
    droppable: {
      measure: mt,
      strategy: sn.WhileDragging,
      frequency: cn.Optimized,
    },
    dragOverlay: { measure: pt },
  },
  Mn = class extends Map {
    get(e) {
      return e == null ? void 0 : (super.get(e) ?? void 0);
    }
    toArray() {
      return Array.from(this.values());
    }
    getEnabled() {
      return this.toArray().filter((e) => {
        let { disabled: t } = e;
        return !t;
      });
    }
    getNodeFor(e) {
      return this.get(e)?.node.current ?? void 0;
    }
  },
  Nn = {
    activatorEvent: null,
    active: null,
    activeNode: null,
    activeNodeRect: null,
    collisions: null,
    containerNodeRect: null,
    draggableNodes: new Map(),
    droppableRects: new Map(),
    droppableContainers: new Mn(),
    over: null,
    dragOverlay: { nodeRef: { current: null }, rect: null, setRef: Y },
    scrollableAncestors: [],
    scrollableAncestorRects: [],
    measuringConfiguration: jn,
    measureDroppableContainers: Y,
    windowRect: null,
    measuringScheduled: !1,
  },
  Pn = {
    activatorEvent: null,
    activators: [],
    active: null,
    activeNodeRect: null,
    ariaDescribedById: { draggable: `` },
    dispatch: Y,
    draggableNodes: new Map(),
    over: null,
    measureDroppableContainers: Y,
  },
  Fn = (0, i.createContext)(Pn),
  In = (0, i.createContext)(Nn);
function Ln() {
  return {
    draggable: {
      active: null,
      initialCoordinates: { x: 0, y: 0 },
      nodes: new Map(),
      translate: { x: 0, y: 0 },
    },
    droppable: { containers: new Mn() },
  };
}
function Rn(e, t) {
  switch (t.type) {
    case J.DragStart:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          initialCoordinates: t.initialCoordinates,
          active: t.active,
        },
      };
    case J.DragMove:
      return e.draggable.active == null
        ? e
        : {
            ...e,
            draggable: {
              ...e.draggable,
              translate: {
                x: t.coordinates.x - e.draggable.initialCoordinates.x,
                y: t.coordinates.y - e.draggable.initialCoordinates.y,
              },
            },
          };
    case J.DragEnd:
    case J.DragCancel:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          active: null,
          initialCoordinates: { x: 0, y: 0 },
          translate: { x: 0, y: 0 },
        },
      };
    case J.RegisterDroppable: {
      let { element: n } = t,
        { id: r } = n,
        i = new Mn(e.droppable.containers);
      return (
        i.set(r, n), { ...e, droppable: { ...e.droppable, containers: i } }
      );
    }
    case J.SetDroppableDisabled: {
      let { id: n, key: r, disabled: i } = t,
        a = e.droppable.containers.get(n);
      if (!a || r !== a.key) return e;
      let o = new Mn(e.droppable.containers);
      return (
        o.set(n, { ...a, disabled: i }),
        { ...e, droppable: { ...e.droppable, containers: o } }
      );
    }
    case J.UnregisterDroppable: {
      let { id: n, key: r } = t,
        i = e.droppable.containers.get(n);
      if (!i || r !== i.key) return e;
      let a = new Mn(e.droppable.containers);
      return (
        a.delete(n), { ...e, droppable: { ...e.droppable, containers: a } }
      );
    }
    default:
      return e;
  }
}
function zn(e) {
  let { disabled: t } = e,
    { active: n, activatorEvent: r, draggableNodes: a } = (0, i.useContext)(Fn),
    o = De(r),
    s = De(n?.id);
  return (
    (0, i.useEffect)(() => {
      if (!t && !r && o && s != null) {
        if (!Pe(o) || document.activeElement === o.target) return;
        let e = a.get(s);
        if (!e) return;
        let { activatorNode: t, node: n } = e;
        if (!t.current && !n.current) return;
        requestAnimationFrame(() => {
          for (let e of [t.current, n.current]) {
            if (!e) continue;
            let t = ze(e);
            if (t) {
              t.focus();
              break;
            }
          }
        });
      }
    }, [r, t, a, s, o]),
    null
  );
}
function Bn(e, t) {
  let { transform: n, ...r } = t;
  return e != null && e.length
    ? e.reduce((e, t) => t({ transform: e, ...r }), n)
    : n;
}
function Vn(e) {
  return (0, i.useMemo)(
    () => ({
      draggable: { ...jn.draggable, ...e?.draggable },
      droppable: { ...jn.droppable, ...e?.droppable },
      dragOverlay: { ...jn.dragOverlay, ...e?.dragOverlay },
    }),
    [e?.draggable, e?.droppable, e?.dragOverlay],
  );
}
function Hn(e) {
  let { activeNode: t, measure: n, initialRect: r, config: a = !0 } = e,
    o = (0, i.useRef)(!1),
    { x: s, y: c } = typeof a == `boolean` ? { x: a, y: a } : a;
  xe(() => {
    if ((!s && !c) || !t) {
      o.current = !1;
      return;
    }
    if (o.current || !r) return;
    let e = t?.node.current;
    if (!e || e.isConnected === !1) return;
    let i = st(n(e), r);
    if (
      (s || (i.x = 0),
      c || (i.y = 0),
      (o.current = !0),
      Math.abs(i.x) > 0 || Math.abs(i.y) > 0)
    ) {
      let t = vt(e);
      t && t.scrollBy({ top: i.y, left: i.x });
    }
  }, [t, s, c, r, n]);
}
var Un = (0, i.createContext)({ ...Xe, scaleX: 1, scaleY: 1 }),
  Wn;
(function (e) {
  (e[(e.Uninitialized = 0)] = `Uninitialized`),
    (e[(e.Initializing = 1)] = `Initializing`),
    (e[(e.Initialized = 2)] = `Initialized`);
})((Wn ||= {}));
var Gn = (0, i.memo)(function (e) {
    let {
        id: t,
        accessibility: n,
        autoScroll: r = !0,
        children: a,
        sensors: o = kn,
        collisionDetection: s = rt,
        measuring: c,
        modifiers: l,
        ...u
      } = e,
      [d, f] = (0, i.useReducer)(Rn, void 0, Ln),
      [p, m] = Ge(),
      [h, g] = (0, i.useState)(Wn.Uninitialized),
      _ = h === Wn.Initialized,
      {
        draggable: { active: v, nodes: y, translate: b },
        droppable: { containers: x },
      } = d,
      S = v == null ? null : y.get(v),
      ee = (0, i.useRef)({ initial: null, translated: null }),
      C = (0, i.useMemo)(
        () => (v == null ? null : { id: v, data: S?.data ?? An, rect: ee }),
        [v, S],
      ),
      w = (0, i.useRef)(null),
      [T, te] = (0, i.useState)(null),
      [E, ne] = (0, i.useState)(null),
      D = we(u, Object.values(u)),
      re = ke(`DndDescribedBy`, t),
      ie = (0, i.useMemo)(() => x.getEnabled(), [x]),
      O = Vn(c),
      {
        droppableRects: ae,
        measureDroppableContainers: oe,
        measuringScheduled: se,
      } = un(ie, {
        dragging: _,
        dependencies: [b.x, b.y],
        config: O.droppable,
      }),
      k = an(y, v),
      ce = (0, i.useMemo)(() => (E ? Ie(E) : null), [E]),
      le = Oe(),
      ue = fn(k, O.draggable.measure);
    Hn({
      activeNode: v == null ? null : y.get(v),
      config: le.layoutShiftCompensation,
      initialRect: ue,
      measure: O.draggable.measure,
    });
    let A = gn(k, O.draggable.measure, ue),
      de = gn(k ? k.parentElement : null),
      j = (0, i.useRef)({
        activatorEvent: null,
        active: null,
        activeNode: k,
        collisionRect: null,
        collisions: null,
        droppableRects: ae,
        draggableNodes: y,
        draggingNode: null,
        draggingNodeRect: null,
        droppableContainers: x,
        over: null,
        scrollableAncestors: [],
        scrollAdjustedTranslate: null,
      }),
      fe = x.getNodeFor(j.current.over?.id),
      M = On({ measure: O.dragOverlay.measure }),
      N = M.nodeRef.current ?? k,
      P = _ ? (M.rect ?? A) : null,
      F = !!(M.nodeRef.current && M.rect),
      I = _n(F ? null : A),
      L = wn(N ? W(N) : null),
      R = yn(_ ? (fe ?? k) : null),
      pe = En(R),
      z = Bn(l, {
        transform: { x: b.x - I.x, y: b.y - I.y, scaleX: 1, scaleY: 1 },
        activatorEvent: E,
        active: C,
        activeNodeRect: A,
        containerNodeRect: de,
        draggingNodeRect: P,
        over: j.current.over,
        overlayNodeRect: M.rect,
        scrollableAncestors: R,
        scrollableAncestorRects: pe,
        windowRect: L,
      }),
      me = ce ? je(ce, b) : null,
      he = bn(R),
      ge = xn(he),
      B = xn(he, [A]),
      V = je(z, ge),
      H = P ? lt(P, z) : null,
      U =
        C && H
          ? s({
              active: C,
              collisionRect: H,
              droppableRects: ae,
              droppableContainers: ie,
              pointerCoordinates: me,
            })
          : null,
      ve = tt(U, `id`),
      [G, ye] = (0, i.useState)(null),
      be = ot(F ? z : je(z, B), G?.rect ?? null, A),
      Se = (0, i.useRef)(null),
      Ce = (0, i.useCallback)(
        (e, t) => {
          let { sensor: n, options: r } = t;
          if (w.current == null) return;
          let i = y.get(w.current);
          if (!i) return;
          let a = e.nativeEvent;
          Se.current = new n({
            active: w.current,
            activeNode: i,
            event: a,
            options: r,
            context: j,
            onAbort(e) {
              if (!y.get(e)) return;
              let { onDragAbort: t } = D.current,
                n = { id: e };
              t?.(n), p({ type: `onDragAbort`, event: n });
            },
            onPending(e, t, n, r) {
              if (!y.get(e)) return;
              let { onDragPending: i } = D.current,
                a = { id: e, constraint: t, initialCoordinates: n, offset: r };
              i?.(a), p({ type: `onDragPending`, event: a });
            },
            onStart(e) {
              let t = w.current;
              if (t == null) return;
              let n = y.get(t);
              if (!n) return;
              let { onDragStart: r } = D.current,
                i = {
                  activatorEvent: a,
                  active: { id: t, data: n.data, rect: ee },
                };
              (0, _e.unstable_batchedUpdates)(() => {
                r?.(i),
                  g(Wn.Initializing),
                  f({ type: J.DragStart, initialCoordinates: e, active: t }),
                  p({ type: `onDragStart`, event: i }),
                  te(Se.current),
                  ne(a);
              });
            },
            onMove(e) {
              f({ type: J.DragMove, coordinates: e });
            },
            onEnd: o(J.DragEnd),
            onCancel: o(J.DragCancel),
          });
          function o(e) {
            return async function () {
              let {
                  active: t,
                  collisions: n,
                  over: r,
                  scrollAdjustedTranslate: i,
                } = j.current,
                o = null;
              if (t && i) {
                let { cancelDrop: s } = D.current;
                (o = {
                  activatorEvent: a,
                  active: t,
                  collisions: n,
                  delta: i,
                  over: r,
                }),
                  e === J.DragEnd &&
                    typeof s == `function` &&
                    (await Promise.resolve(s(o))) &&
                    (e = J.DragCancel);
              }
              (w.current = null),
                (0, _e.unstable_batchedUpdates)(() => {
                  f({ type: e }),
                    g(Wn.Uninitialized),
                    ye(null),
                    te(null),
                    ne(null),
                    (Se.current = null);
                  let t = e === J.DragEnd ? `onDragEnd` : `onDragCancel`;
                  if (o) {
                    let e = D.current[t];
                    e?.(o), p({ type: t, event: o });
                  }
                });
            };
          }
        },
        [y],
      ),
      Te = on(
        o,
        (0, i.useCallback)(
          (e, t) => (n, r) => {
            let i = n.nativeEvent,
              a = y.get(r);
            if (w.current !== null || !a || i.dndKit || i.defaultPrevented)
              return;
            let o = { active: a };
            e(n, t.options, o) === !0 &&
              ((i.dndKit = { capturedBy: t.sensor }),
              (w.current = r),
              Ce(n, t));
          },
          [y, Ce],
        ),
      );
    Sn(o),
      xe(() => {
        A && h === Wn.Initializing && g(Wn.Initialized);
      }, [A, h]),
      (0, i.useEffect)(() => {
        let { onDragMove: e } = D.current,
          { active: t, activatorEvent: n, collisions: r, over: i } = j.current;
        if (!t || !n) return;
        let a = {
          active: t,
          activatorEvent: n,
          collisions: r,
          delta: { x: V.x, y: V.y },
          over: i,
        };
        (0, _e.unstable_batchedUpdates)(() => {
          e?.(a), p({ type: `onDragMove`, event: a });
        });
      }, [V.x, V.y]),
      (0, i.useEffect)(() => {
        let {
          active: e,
          activatorEvent: t,
          collisions: n,
          droppableContainers: r,
          scrollAdjustedTranslate: i,
        } = j.current;
        if (!e || w.current == null || !t || !i) return;
        let { onDragOver: a } = D.current,
          o = r.get(ve),
          s =
            o && o.rect.current
              ? {
                  id: o.id,
                  rect: o.rect.current,
                  data: o.data,
                  disabled: o.disabled,
                }
              : null,
          c = {
            active: e,
            activatorEvent: t,
            collisions: n,
            delta: { x: i.x, y: i.y },
            over: s,
          };
        (0, _e.unstable_batchedUpdates)(() => {
          ye(s), a?.(c), p({ type: `onDragOver`, event: c });
        });
      }, [ve]),
      xe(() => {
        (j.current = {
          activatorEvent: E,
          active: C,
          activeNode: k,
          collisionRect: H,
          collisions: U,
          droppableRects: ae,
          draggableNodes: y,
          draggingNode: N,
          draggingNodeRect: P,
          droppableContainers: x,
          over: G,
          scrollableAncestors: R,
          scrollAdjustedTranslate: V,
        }),
          (ee.current = { initial: P, translated: H });
      }, [C, k, U, H, y, N, P, ae, x, G, R, V]),
      tn({
        ...le,
        delta: b,
        draggingRect: H,
        pointerCoordinates: me,
        scrollableAncestors: R,
        scrollableAncestorRects: pe,
      });
    let Ee = (0, i.useMemo)(
        () => ({
          active: C,
          activeNode: k,
          activeNodeRect: A,
          activatorEvent: E,
          collisions: U,
          containerNodeRect: de,
          dragOverlay: M,
          draggableNodes: y,
          droppableContainers: x,
          droppableRects: ae,
          over: G,
          measureDroppableContainers: oe,
          scrollableAncestors: R,
          scrollableAncestorRects: pe,
          measuringConfiguration: O,
          measuringScheduled: se,
          windowRect: L,
        }),
        [C, k, A, E, U, de, M, y, x, ae, G, oe, R, pe, O, se, L],
      ),
      De = (0, i.useMemo)(
        () => ({
          activatorEvent: E,
          activators: Te,
          active: C,
          activeNodeRect: A,
          ariaDescribedById: { draggable: re },
          dispatch: f,
          draggableNodes: y,
          over: G,
          measureDroppableContainers: oe,
        }),
        [E, Te, C, A, f, re, y, G, oe],
      );
    return i.createElement(
      K.Provider,
      { value: m },
      i.createElement(
        Fn.Provider,
        { value: De },
        i.createElement(
          In.Provider,
          { value: Ee },
          i.createElement(Un.Provider, { value: be }, a),
        ),
        i.createElement(zn, { disabled: n?.restoreFocus === !1 }),
      ),
      i.createElement(qe, { ...n, hiddenTextDescribedById: re }),
    );
    function Oe() {
      let e = T?.autoScrollEnabled === !1,
        t = typeof r == `object` ? r.enabled === !1 : r === !1,
        n = _ && !e && !t;
      return typeof r == `object` ? { ...r, enabled: n } : { enabled: n };
    }
  }),
  Kn = (0, i.createContext)(null),
  qn = `button`,
  Jn = `Draggable`;
function Yn(e) {
  let { id: t, data: n, disabled: r = !1, attributes: a } = e,
    o = ke(Jn),
    {
      activators: s,
      activatorEvent: c,
      active: l,
      activeNodeRect: u,
      ariaDescribedById: d,
      draggableNodes: f,
      over: p,
    } = (0, i.useContext)(Fn),
    {
      role: m = qn,
      roleDescription: h = `draggable`,
      tabIndex: g = 0,
    } = a ?? {},
    _ = l?.id === t,
    v = (0, i.useContext)(_ ? Un : Kn),
    [y, b] = Ee(),
    [x, S] = Ee(),
    ee = Cn(s, t),
    C = we(n);
  return (
    xe(
      () => (
        f.set(t, { id: t, key: o, node: y, activatorNode: x, data: C }),
        () => {
          let e = f.get(t);
          e && e.key === o && f.delete(t);
        }
      ),
      [f, t],
    ),
    {
      active: l,
      activatorEvent: c,
      activeNodeRect: u,
      attributes: (0, i.useMemo)(
        () => ({
          role: m,
          tabIndex: g,
          "aria-disabled": r,
          "aria-pressed": _ && m === qn ? !0 : void 0,
          "aria-roledescription": h,
          "aria-describedby": d.draggable,
        }),
        [r, m, g, _, h, d.draggable],
      ),
      isDragging: _,
      listeners: r ? void 0 : ee,
      node: y,
      over: p,
      setNodeRef: b,
      setActivatorNodeRef: S,
      transform: v,
    }
  );
}
function Xn() {
  return (0, i.useContext)(In);
}
var Zn = `Droppable`,
  Qn = { timeout: 25 };
function $n(e) {
  let { data: t, disabled: n = !1, id: r, resizeObserverConfig: a } = e,
    o = ke(Zn),
    {
      active: s,
      dispatch: c,
      over: l,
      measureDroppableContainers: u,
    } = (0, i.useContext)(Fn),
    d = (0, i.useRef)({ disabled: n }),
    f = (0, i.useRef)(!1),
    p = (0, i.useRef)(null),
    m = (0, i.useRef)(null),
    { disabled: h, updateMeasurementsFor: g, timeout: _ } = { ...Qn, ...a },
    v = we(g ?? r),
    y = mn({
      callback: (0, i.useCallback)(() => {
        if (!f.current) {
          f.current = !0;
          return;
        }
        m.current != null && clearTimeout(m.current),
          (m.current = setTimeout(() => {
            u(Array.isArray(v.current) ? v.current : [v.current]),
              (m.current = null);
          }, _));
      }, [_]),
      disabled: h || !s,
    }),
    [b, x] = Ee(
      (0, i.useCallback)(
        (e, t) => {
          y && (t && (y.unobserve(t), (f.current = !1)), e && y.observe(e));
        },
        [y],
      ),
    ),
    S = we(t);
  return (
    (0, i.useEffect)(() => {
      !y ||
        !b.current ||
        (y.disconnect(), (f.current = !1), y.observe(b.current));
    }, [b, y]),
    (0, i.useEffect)(
      () => (
        c({
          type: J.RegisterDroppable,
          element: { id: r, key: o, disabled: n, node: b, rect: p, data: S },
        }),
        () => c({ type: J.UnregisterDroppable, key: o, id: r })
      ),
      [r],
    ),
    (0, i.useEffect)(() => {
      n !== d.current.disabled &&
        (c({ type: J.SetDroppableDisabled, id: r, key: o, disabled: n }),
        (d.current.disabled = n));
    }, [r, o, n, c]),
    { active: s, rect: p, isOver: l?.id === r, node: b, over: l, setNodeRef: x }
  );
}
function er(e) {
  let { animation: t, children: n } = e,
    [r, a] = (0, i.useState)(null),
    [o, s] = (0, i.useState)(null),
    c = De(n);
  return (
    !n && !r && c && a(c),
    xe(() => {
      if (!o) return;
      let e = r?.key,
        n = r?.props.id;
      if (e == null || n == null) {
        a(null);
        return;
      }
      Promise.resolve(t(n, o)).then(() => {
        a(null);
      });
    }, [t, r, o]),
    i.createElement(
      i.Fragment,
      null,
      n,
      r ? (0, i.cloneElement)(r, { ref: s }) : null,
    )
  );
}
var tr = { x: 0, y: 0, scaleX: 1, scaleY: 1 };
function nr(e) {
  let { children: t } = e;
  return i.createElement(
    Fn.Provider,
    { value: Pn },
    i.createElement(Un.Provider, { value: tr }, t),
  );
}
var rr = { position: `fixed`, touchAction: `none` },
  ir = (e) => (Pe(e) ? `transform 250ms ease` : void 0),
  ar = (0, i.forwardRef)((e, t) => {
    let {
      as: n,
      activatorEvent: r,
      adjustScale: a,
      children: o,
      className: s,
      rect: c,
      style: l,
      transform: u,
      transition: d = ir,
    } = e;
    if (!c) return null;
    let f = a ? u : { ...u, scaleX: 1, scaleY: 1 },
      p = {
        ...rr,
        width: c.width,
        height: c.height,
        top: c.top,
        left: c.left,
        transform: Le.Transform.toString(f),
        transformOrigin: a && r ? X(r, c) : void 0,
        transition: typeof d == `function` ? d(r) : d,
        ...l,
      };
    return i.createElement(n, { className: s, style: p, ref: t }, o);
  }),
  or = {
    duration: 250,
    easing: `ease`,
    keyframes: (e) => {
      let {
        transform: { initial: t, final: n },
      } = e;
      return [
        { transform: Le.Transform.toString(t) },
        { transform: Le.Transform.toString(n) },
      ];
    },
    sideEffects: ((e) => (t) => {
      let { active: n, dragOverlay: r } = t,
        i = {},
        { styles: a, className: o } = e;
      if (a != null && a.active)
        for (let [e, t] of Object.entries(a.active))
          t !== void 0 &&
            ((i[e] = n.node.style.getPropertyValue(e)),
            n.node.style.setProperty(e, t));
      if (a != null && a.dragOverlay)
        for (let [e, t] of Object.entries(a.dragOverlay))
          t !== void 0 && r.node.style.setProperty(e, t);
      return (
        o != null && o.active && n.node.classList.add(o.active),
        o != null && o.dragOverlay && r.node.classList.add(o.dragOverlay),
        function () {
          for (let [e, t] of Object.entries(i)) n.node.style.setProperty(e, t);
          o != null && o.active && n.node.classList.remove(o.active);
        }
      );
    })({ styles: { active: { opacity: `0` } } }),
  };
function sr(e) {
  let {
    config: t,
    draggableNodes: n,
    droppableContainers: r,
    measuringConfiguration: i,
  } = e;
  return Se((e, a) => {
    if (t === null) return;
    let o = n.get(e);
    if (!o) return;
    let s = o.node.current;
    if (!s) return;
    let c = Dn(a);
    if (!c) return;
    let { transform: l } = W(a).getComputedStyle(a),
      u = ut(l);
    if (!u) return;
    let d = typeof t == `function` ? t : cr(t);
    return (
      jt(s, i.draggable.measure),
      d({
        active: { id: e, data: o.data, node: s, rect: i.draggable.measure(s) },
        draggableNodes: n,
        dragOverlay: { node: a, rect: i.dragOverlay.measure(c) },
        droppableContainers: r,
        measuringConfiguration: i,
        transform: u,
      })
    );
  });
}
function cr(e) {
  let {
    duration: t,
    easing: n,
    sideEffects: r,
    keyframes: i,
  } = { ...or, ...e };
  return (e) => {
    let { active: a, dragOverlay: o, transform: s, ...c } = e;
    if (!t) return;
    let l = { x: o.rect.left - a.rect.left, y: o.rect.top - a.rect.top },
      u = {
        scaleX: s.scaleX === 1 ? 1 : (a.rect.width * s.scaleX) / o.rect.width,
        scaleY: s.scaleY === 1 ? 1 : (a.rect.height * s.scaleY) / o.rect.height,
      },
      d = { x: s.x - l.x, y: s.y - l.y, ...u },
      f = i({
        ...c,
        active: a,
        dragOverlay: o,
        transform: { initial: s, final: d },
      }),
      [p] = f,
      m = f[f.length - 1];
    if (JSON.stringify(p) === JSON.stringify(m)) return;
    let h = r?.({ active: a, dragOverlay: o, ...c }),
      g = o.node.animate(f, { duration: t, easing: n, fill: `forwards` });
    return new Promise((e) => {
      g.onfinish = () => {
        h?.(), e();
      };
    });
  };
}
var lr = 0;
function ur(e) {
  return (0, i.useMemo)(() => {
    if (e != null) return lr++, lr;
  }, [e]);
}
var dr = i.memo((e) => {
    let {
        adjustScale: t = !1,
        children: n,
        dropAnimation: r,
        style: a,
        transition: o,
        modifiers: s,
        wrapperElement: c = `div`,
        className: l,
        zIndex: u = 999,
      } = e,
      {
        activatorEvent: d,
        active: f,
        activeNodeRect: p,
        containerNodeRect: m,
        draggableNodes: h,
        droppableContainers: g,
        dragOverlay: _,
        over: v,
        measuringConfiguration: y,
        scrollableAncestors: b,
        scrollableAncestorRects: x,
        windowRect: S,
      } = Xn(),
      ee = (0, i.useContext)(Un),
      C = ur(f?.id),
      w = Bn(s, {
        activatorEvent: d,
        active: f,
        activeNodeRect: p,
        containerNodeRect: m,
        draggingNodeRect: _.rect,
        over: v,
        overlayNodeRect: _.rect,
        scrollableAncestors: b,
        scrollableAncestorRects: x,
        transform: ee,
        windowRect: S,
      }),
      T = dn(p),
      te = sr({
        config: r,
        draggableNodes: h,
        droppableContainers: g,
        measuringConfiguration: y,
      }),
      E = T ? _.setRef : void 0;
    return i.createElement(
      nr,
      null,
      i.createElement(
        er,
        { animation: te },
        f && C
          ? i.createElement(
              ar,
              {
                key: C,
                id: f.id,
                ref: E,
                as: c,
                activatorEvent: d,
                adjustScale: t,
                className: l,
                transition: o,
                rect: T,
                style: { zIndex: u, ...a },
                transform: w,
              },
              n,
            )
          : null,
      ),
    );
  }),
  fr = (e) => {
    let { activatorEvent: t, draggingNodeRect: n, transform: r } = e;
    if (n && t) {
      let e = Ie(t);
      if (!e) return r;
      let i = e.x - n.left,
        a = e.y - n.top;
      return { ...r, x: r.x + i - n.width / 2, y: r.y + a - n.height / 2 };
    }
    return r;
  };
function pr(e, t, n) {
  let r = Array.from(Array(e), () => Array(t));
  for (let i = 0; i < e; i++)
    for (let a = 0; a < t; a++)
      r[i][a] = {
        squareId: `${hr(a, t, n)}${mr(i, e, n)}`,
        isLightSquare: (i + a) % 2 == 0,
      };
  return r;
}
function mr(e, t, n) {
  return n === `white` ? (t - e).toString() : (e + 1).toString();
}
function hr(e, t, n) {
  return n === `white`
    ? String.fromCharCode(97 + e)
    : String.fromCharCode(97 + t - e - 1);
}
function gr(e, t, n) {
  return n === `white` ? e.charCodeAt(0) - 97 : t - (e.charCodeAt(0) - 97) - 1;
}
function _r(e, t, n) {
  return n === `white` ? t - Number(e) : Number(e) - 1;
}
function vr(e, t, n) {
  let r = {},
    i = e.split(` `)[0].split(`/`);
  for (let e = 0; e < i.length; e++) {
    let a = 0;
    for (let o of i[e])
      if (isNaN(Number(o))) {
        let i = `${hr(a, n, `white`)}${mr(e, t, `white`)}`;
        (r[i] = { pieceType: yr(o) }), a++;
      } else a += Number(o);
  }
  return r;
}
function yr(e) {
  return e.toLowerCase() === e ? `b` + e.toUpperCase() : `w` + e.toUpperCase();
}
function br(e, t, n, r) {
  let i = {};
  for (let a in t) {
    let o = [];
    if (e[a]?.pieceType !== t[a].pieceType) {
      for (let n in e)
        e[n].pieceType === t[a].pieceType &&
          n !== a &&
          e[n].pieceType !== t[n]?.pieceType &&
          o.push(n);
      if (o.length === 1) i[o[0]] = a;
      else {
        for (let t of o) {
          let o = e[t].pieceType[1],
            s = Math.abs(
              gr(t.match(/^[a-z]+/)?.[0] ?? ``, n, r) -
                gr(a.match(/^[a-z]+/)?.[0] ?? ``, n, r),
            ),
            c = Math.abs(
              Number(t.match(/\d+$/)?.[0] ?? ``) -
                Number(a.match(/\d+$/)?.[0] ?? ``),
            ),
            l =
              (gr(t.match(/^[a-z]+/)?.[0] ?? ``, n, r) +
                Number(t.match(/\d+$/)?.[0] ?? ``)) %
                2 ==
              0,
            u =
              (gr(a.match(/^[a-z]+/)?.[0] ?? ``, n, r) +
                Number(a.match(/\d+$/)?.[0] ?? ``)) %
                2 ==
              0;
          if (
            o === `P` &&
            t.match(/^[a-z]+/)?.[0] === a.match(/^[a-z]+/)?.[0]
          ) {
            i[t] = a;
            break;
          }
          if (o === `N` && ((s === 2 && c === 1) || (s === 1 && c === 2))) {
            i[t] = a;
            break;
          }
          if (o === `B` && s === c && l === u) {
            i[t] = a;
            break;
          }
          if (o === `R` && (s === 0 || c === 0)) {
            i[t] = a;
            break;
          }
          if (o === `Q` && (s === 0 || c === 0 || s === c)) {
            i[t] = a;
            break;
          }
          if (o === `K` && s <= 1 && c <= 1) {
            i[t] = a;
            break;
          }
        }
        if (!Object.values(i).includes(a) && o.length > 0) {
          for (let e of o)
            if (!Object.keys(i).includes(e)) {
              i[e] = a;
              break;
            }
        }
      }
    }
  }
  return i;
}
function xr(e, t, n, r) {
  let i = {};
  for (let a in t)
    if (e[a]?.pieceType !== t[a].pieceType)
      for (let o in e)
        t[o]?.pieceType !== e[o].pieceType &&
          Sr(e, t, o, a, n, r) &&
          (i[o] = a);
  return i;
}
function Sr(e, t, n, r, i, a) {
  let o = e[n].pieceType,
    s = t[r].pieceType,
    c = new Set([`Q`, `R`, `B`, `N`]),
    l,
    u;
  if (o[1] === `P` && c.has(s[1])) (l = n), (u = r);
  else if (s[1] === `P` && c.has(o[1])) (l = r), (u = n);
  else return !1;
  if (
    Math.abs(gr(l[0], a, `black`) - gr(u[0], a, `black`)) > 1 ||
    o[0] !== s[0]
  )
    return !1;
  let d = _r(l[1], i, `black`),
    f = _r(u[1], i, `black`);
  return o[0] === `b` && d === 1 && f === 0
    ? !0
    : o[0] === `w` && d === i - 2 && f === i - 1;
}
function Cr(e, t, n, r, i) {
  let a = t / n;
  return {
    x: gr(i.match(/^[a-z]+/)?.[0] ?? ``, n, e) * a + a / 2,
    y: _r(i.match(/\d+$/)?.[0] ?? ``, r, e) * a + a / 2,
  };
}
function wr(e, t, n) {
  let r = document.getElementById(`${e}-square-${t}`).getBoundingClientRect(),
    i = n.changedTouches,
    a = !1;
  for (let e = 0; e < i.length; e++) {
    let t = i[e].clientX,
      n = i[e].clientY;
    if (t >= r.left && t <= r.right && n >= r.top && n <= r.bottom) {
      a = !0;
      break;
    }
  }
  return a;
}
var Tr = {
  wP: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsx)(`path`, {
        d: `m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z`,
        style: {
          opacity: `1`,
          fill: e?.fill ?? `#ffffff`,
          fillOpacity: `1`,
          fillRule: `nonzero`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `miter`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
      }),
    }),
  wR: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: e?.fill ?? `#ffffff`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14`,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, { d: `M 34,14 L 31,17 L 14,17 L 11,14` }),
          (0, B.jsx)(`path`, {
            d: `M 31,17 L 31,29.5 L 14,29.5 L 14,17`,
            style: { strokeLinecap: `butt`, strokeLinejoin: `miter` },
          }),
          (0, B.jsx)(`path`, { d: `M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5` }),
          (0, B.jsx)(`path`, {
            d: `M 11,14 L 34,14`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
          }),
        ],
      }),
    }),
  wN: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: `none`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18`,
            style: { fill: e?.fill ?? `#ffffff`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10`,
            style: { fill: e?.fill ?? `#ffffff`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z`,
            style: { fill: `#000000`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z`,
            transform: `matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)`,
            style: { fill: `#000000`, stroke: `#000000` },
          }),
        ],
      }),
    }),
  wB: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: `none`,
          fillRule: `evenodd`,
          fillOpacity: `1`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsxs)(`g`, {
            style: {
              fill: e?.fill ?? `#ffffff`,
              stroke: `#000000`,
              strokeLinecap: `butt`,
            },
            children: [
              (0, B.jsx)(`path`, {
                d: `M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z`,
              }),
              (0, B.jsx)(`path`, {
                d: `M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z`,
              }),
              (0, B.jsx)(`path`, {
                d: `M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z`,
              }),
            ],
          }),
          (0, B.jsx)(`path`, {
            d: `M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
          }),
        ],
      }),
    }),
  wQ: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          fill: e?.fill ?? `#ffffff`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinejoin: `round`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z`,
          }),
          (0, B.jsx)(`path`, {
            d: `M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z`,
          }),
          (0, B.jsx)(`path`, {
            d: `M 11.5,30 C 15,29 30,29 33.5,30`,
            style: { fill: `none` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12,33.5 C 18,32.5 27,32.5 33,33.5`,
            style: { fill: `none` },
          }),
          (0, B.jsx)(`circle`, { cx: `6`, cy: `12`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `14`, cy: `9`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `22.5`, cy: `8`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `31`, cy: `9`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `39`, cy: `12`, r: `2` }),
        ],
      }),
    }),
  wK: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          fill: `none`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 22.5,11.63 L 22.5,6`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 20,8 L 25,8`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25`,
            style: {
              fill: e?.fill ?? `#ffffff`,
              stroke: `#000000`,
              strokeLinecap: `butt`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37`,
            style: { fill: e?.fill ?? `#ffffff`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,30 C 18,27 27,27 32.5,30`,
            style: { fill: `none`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5`,
            style: { fill: `none`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,37 C 18,34 27,34 32.5,37`,
            style: { fill: `none`, stroke: `#000000` },
          }),
        ],
      }),
    }),
  bP: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsx)(`path`, {
        d: `m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z`,
        style: {
          opacity: `1`,
          fill: e?.fill ?? `#000000`,
          fillOpacity: `1`,
          fillRule: `nonzero`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `miter`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
      }),
    }),
  bR: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: e?.fill ?? `#000000`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,32 L 14,29.5 L 31,29.5 L 32.5,32 L 12.5,32 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 14,29.5 L 14,16.5 L 31,16.5 L 31,29.5 L 14,29.5 z `,
            style: { strokeLinecap: `butt`, strokeLinejoin: `miter` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 14,16.5 L 11,14 L 34,14 L 31,16.5 L 14,16.5 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14 L 11,14 z `,
            style: { strokeLinecap: `butt` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12,35.5 L 33,35.5 L 33,35.5`,
            style: {
              fill: `none`,
              stroke: `#ffffff`,
              strokeWidth: `1`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 13,31.5 L 32,31.5`,
            style: {
              fill: `none`,
              stroke: `#ffffff`,
              strokeWidth: `1`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 14,29.5 L 31,29.5`,
            style: {
              fill: `none`,
              stroke: `#ffffff`,
              strokeWidth: `1`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 14,16.5 L 31,16.5`,
            style: {
              fill: `none`,
              stroke: `#ffffff`,
              strokeWidth: `1`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 11,14 L 34,14`,
            style: {
              fill: `none`,
              stroke: `#ffffff`,
              strokeWidth: `1`,
              strokeLinejoin: `miter`,
            },
          }),
        ],
      }),
    }),
  bN: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: `none`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18`,
            style: { fill: e?.fill ?? `#000000`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10`,
            style: { fill: e?.fill ?? `#000000`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z`,
            style: { fill: `#ffffff`, stroke: `#ffffff` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 15 15.5 A 0.5 1.5 0 1 1  14,15.5 A 0.5 1.5 0 1 1  15 15.5 z`,
            transform: `matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)`,
            style: { fill: `#ffffff`, stroke: `#ffffff` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z `,
            style: { fill: `#ffffff`, stroke: `none` },
          }),
        ],
      }),
    }),
  bB: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          opacity: `1`,
          fill: `none`,
          fillRule: `evenodd`,
          fillOpacity: `1`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsxs)(`g`, {
            style: {
              fill: e?.fill ?? `#000000`,
              stroke: `#000000`,
              strokeLinecap: `butt`,
            },
            children: [
              (0, B.jsx)(`path`, {
                d: `M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z`,
              }),
              (0, B.jsx)(`path`, {
                d: `M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z`,
              }),
              (0, B.jsx)(`path`, {
                d: `M 25 8 A 2.5 2.5 0 1 1  20,8 A 2.5 2.5 0 1 1  25 8 z`,
              }),
            ],
          }),
          (0, B.jsx)(`path`, {
            d: `M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18`,
            style: { fill: `none`, stroke: `#ffffff`, strokeLinejoin: `miter` },
          }),
        ],
      }),
    }),
  bQ: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          fill: e?.fill ?? `#000000`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z`,
            style: { strokeLinecap: `butt`, fill: e?.fill ?? `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1,2.5 -1,2.5 -1.5,1.5 0,2.5 0,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0,-2.5 0,0 0.5,-1.5 -1,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4 -8.5,-1.5 -18.5,-1.5 -27,0 z`,
          }),
          (0, B.jsx)(`path`, { d: `M 11.5,30 C 15,29 30,29 33.5,30` }),
          (0, B.jsx)(`path`, { d: `m 12,33.5 c 6,-1 15,-1 21,0` }),
          (0, B.jsx)(`circle`, { cx: `6`, cy: `12`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `14`, cy: `9`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `22.5`, cy: `8`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `31`, cy: `9`, r: `2` }),
          (0, B.jsx)(`circle`, { cx: `39`, cy: `12`, r: `2` }),
          (0, B.jsx)(`path`, {
            d: `M 11,38.5 A 35,35 1 0 0 34,38.5`,
            style: { fill: `none`, stroke: `#000000`, strokeLinecap: `butt` },
          }),
          (0, B.jsxs)(`g`, {
            style: { fill: `none`, stroke: `#ffffff` },
            children: [
              (0, B.jsx)(`path`, { d: `M 11,29 A 35,35 1 0 1 34,29` }),
              (0, B.jsx)(`path`, { d: `M 12.5,31.5 L 32.5,31.5` }),
              (0, B.jsx)(`path`, { d: `M 11.5,34.5 A 35,35 1 0 0 33.5,34.5` }),
              (0, B.jsx)(`path`, { d: `M 10.5,37.5 A 35,35 1 0 0 34.5,37.5` }),
            ],
          }),
        ],
      }),
    }),
  bK: (e) =>
    (0, B.jsx)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      version: `1.1`,
      viewBox: `0 0 45 45`,
      width: `100%`,
      height: `100%`,
      style: e?.svgStyle,
      children: (0, B.jsxs)(`g`, {
        style: {
          fill: `none`,
          fillOpacity: `1`,
          fillRule: `evenodd`,
          stroke: `#000000`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeMiterlimit: `4`,
          strokeDasharray: `none`,
          strokeOpacity: `1`,
        },
        children: [
          (0, B.jsx)(`path`, {
            d: `M 22.5,11.63 L 22.5,6`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
            id: `path6570`,
          }),
          (0, B.jsx)(`path`, {
            d: `M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25`,
            style: {
              fill: e?.fill ?? `#000000`,
              fillOpacity: `1`,
              strokeLinecap: `butt`,
              strokeLinejoin: `miter`,
            },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,37 C 18,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 12.5,37`,
            style: { fill: e?.fill ?? `#000000`, stroke: `#000000` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 20,8 L 25,8`,
            style: { fill: `none`, stroke: `#000000`, strokeLinejoin: `miter` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,24.5 L 22.5,26.6 L 22.5,24.5 C 20,18 10.85,14 6.97,19.85 C 4.5,25.5 13,29.5 13,29.5`,
            style: { fill: `none`, stroke: `#ffffff` },
          }),
          (0, B.jsx)(`path`, {
            d: `M 12.5,30 C 18,27 27,27 32.5,30 M 12.5,33.5 C 18,30.5 27,30.5 32.5,33.5 M 12.5,37 C 18,34 27,34 32.5,37`,
            style: { fill: `none`, stroke: `#ffffff` },
          }),
        ],
      }),
    }),
};
function Er(e) {
  return {
    display: `grid`,
    gridTemplateColumns: `repeat(${e}, 1fr)`,
    overflow: `hidden`,
    width: `100%`,
    height: `100%`,
    position: `relative`,
  };
}
var Dr = {
    aspectRatio: `1/1`,
    display: `flex`,
    justifyContent: `center`,
    alignItems: `center`,
    position: `relative`,
  },
  Or = { backgroundColor: `#B58863` },
  kr = { backgroundColor: `#F0D9B5` },
  Ar = { boxShadow: `inset 0px 0px 0px 1px black` },
  jr = { color: `#F0D9B5` },
  Mr = { color: `#B58863` },
  Nr = {
    fontSize: `13px`,
    position: `absolute`,
    bottom: 1,
    right: 4,
    userSelect: `none`,
  },
  Pr = {
    fontSize: `13px`,
    position: `absolute`,
    top: 2,
    left: 2,
    userSelect: `none`,
  },
  Fr = { transform: `scale(1.2)` },
  Ir = { opacity: 0.5 },
  Lr = {
    color: `#ffaa00`,
    secondaryColor: `#4caf50`,
    tertiaryColor: `#f44336`,
    arrowLengthReducerDenominator: 8,
    sameTargetArrowLengthReducerDenominator: 4,
    arrowWidthDenominator: 5,
    activeArrowWidthMultiplier: 0.9,
    opacity: 0.65,
    activeOpacity: 0.5,
    arrowStartOffset: 0,
  },
  Rr = class extends qt {
    handleContextMenu = () => {
      this.props &&
        typeof this.props.onCancel == `function` &&
        this.props.onCancel();
    };
    constructor(e) {
      super(e),
        typeof window < `u` &&
          window.addEventListener(`contextmenu`, this.handleContextMenu, {
            passive: !1,
          });
    }
    teardown() {
      typeof window < `u` &&
        window.removeEventListener(`contextmenu`, this.handleContextMenu);
    }
  },
  zr = (0, i.createContext)(null),
  Br = () => (0, i.use)(zr);
function Vr({ children: e, options: t }) {
  let {
      id: n = `chessboard`,
      pieces: r = Tr,
      position: a = `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR`,
      boardOrientation: o = `white`,
      chessboardRows: s = 8,
      chessboardColumns: c = 8,
      boardStyle: l = Er(c),
      squareStyle: u = Dr,
      squareStyles: d = {},
      darkSquareStyle: f = Or,
      lightSquareStyle: p = kr,
      dropSquareStyle: m = Ar,
      draggingPieceStyle: h = Fr,
      draggingPieceGhostStyle: g = Ir,
      darkSquareNotationStyle: _ = jr,
      lightSquareNotationStyle: v = Mr,
      alphaNotationStyle: y = Nr,
      numericNotationStyle: b = Pr,
      showNotation: x = !0,
      animationDurationInMs: S = 300,
      showAnimations: ee = !0,
      allowDragging: C = !0,
      allowDragOffBoard: w = !0,
      allowAutoScroll: T = !1,
      dragActivationDistance: te = 1,
      allowDrawingArrows: E = !0,
      arrows: ne = [],
      arrowOptions: D = Lr,
      clearArrowsOnClick: re = !0,
      clearArrowsOnPositionChange: ie = !0,
      canDragPiece: O,
      onArrowsChange: ae,
      onMouseOutSquare: oe,
      onMouseOverSquare: se,
      onPieceClick: k,
      onPieceDrag: ce,
      onPieceDrop: le,
      onSquareClick: ue,
      onSquareMouseDown: A,
      onSquareMouseUp: de,
      onSquareRightClick: j,
      squareRenderer: fe,
    } = t || {},
    [M, N] = (0, i.useState)(null),
    [P, F] = (0, i.useState)(typeof a == `string` ? vr(a, s, c) : a),
    [I, L] = (0, i.useState)({}),
    [R, pe] = (0, i.useState)(null),
    [z, me] = (0, i.useState)(null),
    [he, ge] = (0, i.useState)(null),
    [_e, V] = (0, i.useState)([]),
    [H, U] = (0, i.useState)(null),
    W = (0, i.useRef)(null),
    ve = `dnd-${n}`;
  (0, i.useEffect)(() => {
    let e = typeof a == `string` ? vr(a, s, c) : a;
    if ((ie && be(), !ee)) {
      F(e);
      return;
    }
    let t = H;
    t && (F(t), U(null));
    let n = br(t ?? P, e, c, o),
      r = Object.keys(n).length > 1;
    if (R && r) {
      let t = { ...P };
      delete t[R.sourceSquare],
        (t[R.targetSquare] = { pieceType: R.piece }),
        F(t);
      let r = { ...n };
      delete r[R.sourceSquare],
        L(r),
        (W.current = setTimeout(() => {
          F(e), L({}), pe(null);
        }, S));
      return;
    }
    if (R) {
      F(e), pe(null);
      return;
    }
    if (Object.keys(n).length === 0) {
      let n = xr(t ?? P, e, s, c);
      if (Object.keys(n).length === 1) {
        L(n),
          U(e),
          (W.current = setTimeout(() => {
            F(e), L({}), U(null);
          }, S));
        return;
      }
    }
    return (
      L(n),
      U(e),
      (W.current = setTimeout(() => {
        F(e), L({}), U(null);
      }, S)),
      () => {
        W.current && clearTimeout(W.current);
      }
    );
  }, [a]),
    (0, i.useEffect)(() => {
      F(typeof a == `string` ? vr(a, s, c) : a);
    }, [s, c, o]),
    (0, i.useEffect)(() => {
      ae?.({ arrows: _e });
    }, [_e]);
  let G = (0, i.useMemo)(() => pr(s, c, o), [s, c, o]),
    ye = (0, i.useCallback)(
      (e, t) => {
        if (!E) return;
        let n = _e.findIndex((t) => t.startSquare === z && t.endSquare === e);
        if (ne.some((t) => t.startSquare === z && t.endSquare === e)) {
          me(null), ge(null);
          return;
        }
        if (z && z !== e) {
          let r = t?.shiftKey
            ? D.secondaryColor
            : t?.ctrlKey
              ? D.tertiaryColor
              : D.color;
          V((t) =>
            n === -1
              ? [...t, { startSquare: z, endSquare: e, color: r }]
              : t.filter((e, t) => t !== n),
          ),
            me(null),
            ge(null);
        }
      },
      [E, ne, D.color, D.secondaryColor, D.tertiaryColor, _e, z, he],
    ),
    be = (0, i.useCallback)(() => {
      re && (V([]), me(null), ge(null));
    }, [re]),
    xe = (0, i.useCallback)(
      (e, t) => {
        let n = t?.shiftKey
          ? D.secondaryColor
          : t?.ctrlKey
            ? D.tertiaryColor
            : D.color;
        ge(e ? { square: e, color: n } : null);
      },
      [D],
    ),
    Se = (0, i.useCallback)(() => {
      N(null);
    }, []),
    Ce = (0, i.useCallback)(
      function (e) {
        if (!M) return;
        let t = e.over?.id.toString();
        if (!t) {
          le?.({ piece: M, sourceSquare: M.position, targetSquare: null }),
            pe({
              piece: M.pieceType,
              sourceSquare: M.position,
              targetSquare: ``,
            }),
            N(null);
          return;
        }
        e.over &&
          (le?.({ piece: M, sourceSquare: M.position, targetSquare: t }) &&
            pe({
              piece: M.pieceType,
              sourceSquare: M.position,
              targetSquare: t,
            }),
          N(null));
      },
      [M],
    ),
    we = (0, i.useCallback)(
      function ({ active: e }) {
        let t = e.data.current?.isSparePiece;
        ce?.({
          isSparePiece: t,
          piece: t ? { pieceType: e.id } : P[e.id],
          square: t ? null : e.id,
        }),
          N({
            isSparePiece: t,
            position: e.id,
            pieceType: t ? e.id : P[e.id].pieceType,
          });
      },
      [P],
    ),
    Te = Ye(
      Je(Rr, { activationConstraint: te > 0 ? { distance: te } : void 0 }),
      Je(Ht),
      Je(Qt),
      Je(Xt),
    );
  function Ee(e) {
    return e.pointerCoordinates ? at(e) : rt(e);
  }
  return (0, B.jsx)(zr.Provider, {
    value: {
      id: n,
      pieces: r,
      boardOrientation: o,
      chessboardRows: s,
      chessboardColumns: c,
      boardStyle: l,
      squareStyle: u,
      squareStyles: d,
      darkSquareStyle: f,
      lightSquareStyle: p,
      dropSquareStyle: m,
      draggingPieceStyle: h,
      draggingPieceGhostStyle: g,
      darkSquareNotationStyle: _,
      lightSquareNotationStyle: v,
      alphaNotationStyle: y,
      numericNotationStyle: b,
      showNotation: x,
      animationDurationInMs: S,
      showAnimations: ee,
      allowDragging: C,
      allowDragOffBoard: w,
      allowDrawingArrows: E,
      arrows: ne,
      arrowOptions: D,
      canDragPiece: O,
      onMouseOutSquare: oe,
      onMouseOverSquare: se,
      onPieceClick: k,
      onSquareClick: ue,
      onSquareMouseDown: A,
      onSquareMouseUp: de,
      onSquareRightClick: j,
      squareRenderer: fe,
      board: G,
      isWrapped: !0,
      draggingPiece: M,
      currentPosition: P,
      positionDifferences: I,
      newArrowStartSquare: z,
      newArrowOverSquare: he,
      setNewArrowStartSquare: me,
      setNewArrowOverSquare: xe,
      internalArrows: _e,
      drawArrow: ye,
      clearArrows: be,
    },
    children: (0, B.jsx)(Gn, {
      autoScroll: T,
      collisionDetection: Ee,
      onDragStart: we,
      onDragEnd: Ce,
      onDragCancel: Se,
      sensors: Te,
      id: ve,
      children: e,
    }),
  });
}
function Hr() {
  let {
      id: e,
      arrows: t,
      arrowOptions: n,
      boardOrientation: r,
      chessboardColumns: a,
      chessboardRows: o,
      internalArrows: s,
      newArrowStartSquare: c,
      newArrowOverSquare: l,
    } = Br(),
    u = 2048,
    d = (o / a) * u,
    f =
      c && l && c !== l.square
        ? { startSquare: c, endSquare: l.square, color: l.color }
        : null,
    p = f ? [...t, ...s, f] : [...t, ...s];
  return (0, B.jsx)(`svg`, {
    viewBox: `0 0 ${u} ${d}`,
    style: {
      position: `absolute`,
      top: `0`,
      right: `0`,
      bottom: `0`,
      left: `0`,
      pointerEvents: `none`,
      zIndex: `20`,
    },
    children: p.map((t, s) => {
      let c = Cr(r, u, a, o, t.startSquare),
        l = Cr(r, u, a, o, t.endSquare),
        d = u / a,
        m = d / n.arrowLengthReducerDenominator,
        h = f && s === p.length - 1;
      p.some(
        (e) => e.startSquare !== t.startSquare && e.endSquare === t.endSquare,
      ) &&
        !h &&
        (m = d / n.sameTargetArrowLengthReducerDenominator);
      let g = l.x - c.x,
        _ = l.y - c.y,
        v = Math.hypot(_, g),
        y = d * n.arrowStartOffset,
        b;
      if (v === Math.hypot(1, 2) * d) {
        let e = Math.abs(g) < Math.abs(_),
          t = e
            ? { x: c.x, y: c.y + Math.sign(_) * y }
            : { x: c.x + Math.sign(g) * y, y: c.y },
          n = e ? { x: c.x, y: l.y } : { x: l.x, y: c.y },
          r = l.x - n.x,
          i = l.y - n.y,
          a = d,
          o = { x: n.x + (r * (a - m)) / a, y: n.y + (i * (a - m)) / a };
        b = `M${t.x},${t.y} L${n.x},${n.y} L${o.x},${o.y}`;
      } else {
        let e = { x: c.x + (g * y) / v, y: c.y + (_ * y) / v },
          t = { x: c.x + (g * (v - m)) / v, y: c.y + (_ * (v - m)) / v };
        b = `M${e.x},${e.y} L${t.x},${t.y}`;
      }
      return (0, B.jsxs)(
        i.Fragment,
        {
          children: [
            (0, B.jsx)(`marker`, {
              id: `${e}-arrowhead-${s}-${t.startSquare}-${t.endSquare}`,
              markerWidth: `2`,
              markerHeight: `2.5`,
              refX: `1.25`,
              refY: `1.25`,
              orient: `auto`,
              children: (0, B.jsx)(`polygon`, {
                points: `0.3 0, 2 1.25, 0.3 2.5`,
                fill: t.color,
              }),
            }),
            (0, B.jsx)(`path`, {
              d: b,
              fill: `none`,
              opacity: h ? n.activeOpacity : n.opacity,
              stroke: t.color,
              strokeWidth: h
                ? n.activeArrowWidthMultiplier * (d / n.arrowWidthDenominator)
                : d / n.arrowWidthDenominator,
              markerEnd: `url(#${e}-arrowhead-${s}-${t.startSquare}-${t.endSquare})`,
            }),
          ],
        },
        `${e}-arrow-${t.startSquare}-${t.endSquare}${h ? `-active` : ``}`,
      );
    }),
  });
}
function Ur({ children: e, isSparePiece: t = !1, pieceType: n, position: r }) {
  let { allowDragging: i, canDragPiece: a } = Br(),
    {
      setNodeRef: o,
      attributes: s,
      listeners: c,
    } = Yn({
      id: r,
      data: { isSparePiece: t, pieceType: n },
      disabled:
        !i ||
        (a && !a({ piece: { pieceType: n }, isSparePiece: t, square: r })),
    });
  return (0, B.jsx)(`div`, { ref: o, ...s, ...c, children: e });
}
function Wr({ children: e, squareId: t }) {
  let { isOver: n, setNodeRef: r } = $n({ id: t });
  return (0, B.jsx)(`div`, { ref: r, children: e({ isOver: n }) });
}
var Gr = (0, i.memo)(function ({
    clone: e,
    isSparePiece: t = !1,
    position: n,
    pieceType: r,
  }) {
    let {
        id: a,
        allowDragging: o,
        animationDurationInMs: s,
        boardOrientation: c,
        canDragPiece: l,
        draggingPiece: u,
        draggingPieceStyle: d,
        draggingPieceGhostStyle: f,
        pieces: p,
        positionDifferences: m,
        onPieceClick: h,
      } = Br(),
      [g, _] = (0, i.useState)({}),
      v = e ? `grabbing` : `grab`;
    (!o ||
      (l && !l({ piece: { pieceType: r }, isSparePiece: t, square: n }))) &&
      (v = `pointer`),
      (0, i.useEffect)(() => {
        if (m[n]) {
          let e = n,
            t = m[n],
            r = document
              .querySelector(`#${a}-square-${e}`)
              ?.getBoundingClientRect().width;
          if (!r) throw Error(`Square width not found`);
          _({
            transform: `translate(${(c === `black` ? -1 : 1) * (t.charCodeAt(0) - e.charCodeAt(0)) * r}px, ${(c === `black` ? -1 : 1) * (Number(e[1]) - Number(t[1])) * r}px)`,
            transition: `transform ${s}ms`,
            position: `relative`,
            zIndex: 10,
          });
        } else _({});
      }, [m]);
    let y = p[r];
    return (0, B.jsx)(`div`, {
      id: `${a}-piece-${r}-${n}`,
      "data-piece": r,
      style: {
        ...g,
        ...(e ? { ...Fr, ...d } : {}),
        ...(!e && u?.position === n ? { ...Ir, ...f } : {}),
        width: `100%`,
        height: `100%`,
        cursor: v,
        touchAction: `none`,
      },
      onClick: () =>
        h?.({ isSparePiece: t, piece: { pieceType: r }, square: n }),
      children: (0, B.jsx)(y, { square: n }),
    });
  }),
  Kr = (0, i.memo)(function ({
    children: e,
    squareId: t,
    isLightSquare: n,
    isOver: r,
  }) {
    let [a, o] = (0, i.useState)(!1),
      [s, c] = (0, i.useState)(!1),
      {
        id: l,
        allowDrawingArrows: u,
        boardOrientation: d,
        chessboardColumns: f,
        chessboardRows: p,
        currentPosition: m,
        draggingPiece: h,
        squareStyle: g,
        squareStyles: _,
        darkSquareStyle: v,
        lightSquareStyle: y,
        dropSquareStyle: b,
        darkSquareNotationStyle: x,
        lightSquareNotationStyle: S,
        alphaNotationStyle: ee,
        numericNotationStyle: C,
        showNotation: w,
        onMouseOutSquare: T,
        onMouseOverSquare: te,
        onSquareClick: E,
        onSquareMouseDown: ne,
        onSquareMouseUp: D,
        onSquareRightClick: re,
        squareRenderer: ie,
        newArrowStartSquare: O,
        setNewArrowStartSquare: ae,
        setNewArrowOverSquare: oe,
        drawArrow: se,
        clearArrows: k,
      } = Br(),
      ce = (0, i.useRef)(r);
    (0, i.useEffect)(() => {
      r && h
        ? te?.({ piece: m[t] ?? null, square: t })
        : !r && h && ce.current && T?.({ piece: m[t] ?? null, square: t }),
        (ce.current = r);
    }, [m, h, r, t]),
      (0, i.useEffect)(() => {
        h && s && c(!1);
      }, [h, s]);
    let le = t.match(/^[a-z]+/)?.[0],
      ue = t.match(/\d+$/)?.[0];
    return (0, B.jsxs)(`div`, {
      id: `${l}-square-${t}`,
      style: {
        ...Dr,
        ...g,
        ...(n ? { ...kr, ...y } : { ...Or, ...v }),
        ...(r ? { ...Ar, ...b } : {}),
      },
      "data-column": le,
      "data-row": ue,
      "data-square": t,
      onClick: (e) => {
        e.button === 0 && E?.({ piece: m[t] ?? null, square: t });
      },
      onTouchStart: () => {
        c(!0);
      },
      onTouchEnd: (e) => {
        e.preventDefault(),
          wr(l, t, e) && s && E?.({ piece: m[t] ?? null, square: t }),
          c(!1);
      },
      onContextMenu: (e) => {
        e.preventDefault(),
          a || re?.({ piece: m[t] ?? null, square: t }),
          o(!1);
      },
      onMouseDown: (e) => {
        e.button === 0 && k(),
          e.button === 2 && u && ae(t),
          ne?.({ piece: m[t] ?? null, square: t }, e);
      },
      onMouseUp: (e) => {
        e.button === 2 &&
          (u && O && O !== t
            ? (o(!0), se(t, { shiftKey: e.shiftKey, ctrlKey: e.ctrlKey }))
            : O === t && (ae(null), oe(null))),
          D?.({ piece: m[t] ?? null, square: t }, e);
      },
      onMouseOver: (e) => {
        e.buttons === 2 && u && O && O !== t
          ? oe(t, { shiftKey: e.shiftKey, ctrlKey: e.ctrlKey })
          : O === t && oe(null),
          h || te?.({ piece: m[t] ?? null, square: t });
      },
      onMouseLeave: () => {
        h || T?.({ piece: m[t] ?? null, square: t });
      },
      children: [
        w
          ? (0, B.jsxs)(`span`, {
              style: n ? { ...Mr, ...S } : { ...jr, ...x },
              children: [
                ue === (d === `white` ? `1` : p.toString()) &&
                  (0, B.jsx)(`span`, { style: { ...Nr, ...ee }, children: le }),
                le === (d === `white` ? `a` : hr(0, f, d)) &&
                  (0, B.jsx)(`span`, { style: { ...Pr, ...C }, children: ue }),
              ],
            })
          : null,
        ie?.({ piece: m[t] ?? null, square: t, children: e }) ||
          (0, B.jsx)(`div`, {
            style: { width: `100%`, height: `100%`, ..._[t] },
            children: e,
          }),
      ],
    });
  }),
  qr =
    (e, t) =>
    ({ transform: n }) => {
      let r =
        typeof document < `u` ? document.getElementById(`${e}-board`) : null;
      if (!r) return n;
      let i = r.getBoundingClientRect(),
        a = r.querySelector(`[data-column="a"][data-row="1"]`);
      if (!a) return n;
      let o = a.getBoundingClientRect().width / 2,
        s = t.match(/^([a-zA-Z]+)(\d+)$/);
      if (!s) return n;
      let [, c, l] = s,
        u = r.querySelector(`[data-column="${c}"][data-row="${l}"]`);
      if (!u) return n;
      let d = u.getBoundingClientRect(),
        f = d.left + o - i.left,
        p = d.top + o - i.top,
        m = -f,
        h = i.width - f,
        g = -p,
        _ = i.height - p,
        v = Math.min(Math.max(n.x, m), h),
        y = Math.min(Math.max(n.y, g), _);
      return { ...n, x: v, y };
    };
function Jr() {
  let {
    allowDragOffBoard: e,
    board: t,
    boardStyle: n,
    chessboardColumns: r,
    currentPosition: i,
    draggingPiece: a,
    id: o,
  } = Br();
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsxs)(`div`, {
        id: `${o}-board`,
        style: { ...Er(r), ...n },
        children: [
          t.map((e) =>
            e.map((e) => {
              let t = i[e.squareId];
              return (0, B.jsx)(
                Wr,
                {
                  squareId: e.squareId,
                  children: ({ isOver: n }) =>
                    (0, B.jsx)(Kr, {
                      isOver: n,
                      ...e,
                      children: t
                        ? (0, B.jsx)(Ur, {
                            isSparePiece: !1,
                            position: e.squareId,
                            pieceType: t.pieceType,
                            children: (0, B.jsx)(Gr, {
                              ...t,
                              position: e.squareId,
                            }),
                          })
                        : null,
                    }),
                },
                e.squareId,
              );
            }),
          ),
          (0, B.jsx)(Hr, {}),
        ],
      }),
      (0, B.jsx)(dr, {
        dropAnimation: null,
        modifiers: [fr, ...(e ? [] : [qr(o, a?.position || ``)])],
        children: a
          ? (0, B.jsx)(Gr, {
              clone: !0,
              position: a.position,
              pieceType: a.pieceType,
            })
          : null,
      }),
    ],
  });
}
function Yr({ options: e }) {
  let { isWrapped: t } = Br() ?? { isWrapped: !1 };
  return t
    ? (0, B.jsx)(Jr, {})
    : (0, B.jsx)(Vr, { options: e, children: (0, B.jsx)(Jr, {}) });
}
var Xr = [
    {
      name: `Philidor's Legacy`,
      mateIn: 4,
      fen: `5r1k/6pp/8/6N1/8/1Q6/8/6K1 w - - 0 1`,
      line: [
        { p: [`g5`, `f7`], r: [`h8`, `g8`] },
        { p: [`f7`, `h6`], r: [`g8`, `h8`] },
        { p: [`b3`, `g8`], r: [`f8`, `g8`] },
        { p: [`h6`, `f7`], r: null },
      ],
    },
    {
      name: `The Diagonal Mate`,
      mateIn: 2,
      fen: `6k1/5p1p/6p1/8/2B5/8/8/5QK1 w - - 0 1`,
      line: [
        { p: [`f1`, `f7`], r: [`g8`, `h8`] },
        { p: [`f7`, `f8`], r: null },
      ],
    },
    {
      name: `Boden's Mate`,
      mateIn: 2,
      fen: `2kr4/1p1p4/2n5/1B6/5B2/8/2Q5/6K1 w - - 0 1`,
      line: [
        { p: [`c2`, `c6`], r: [`b7`, `c6`] },
        { p: [`b5`, `a6`], r: null },
      ],
    },
    {
      name: `Légal's Mate`,
      mateIn: 3,
      fen: `rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5`,
      line: [
        { p: [`f3`, `e5`], r: [`g4`, `d1`] },
        { p: [`c4`, `f7`], r: [`e8`, `e7`] },
        { p: [`c3`, `d5`], r: null },
      ],
    },
  ],
  Zr = () => {
    let e = (0, i.useRef)(new ge(Xr[0].fen)),
      t = (0, i.useRef)(0),
      n = (0, i.useRef)(null),
      [r, a] = (0, i.useState)(0),
      [o, s] = (0, i.useState)(Xr[0].fen),
      [c, l] = (0, i.useState)(`idle`),
      [u, d] = (0, i.useState)(null),
      [f, p] = (0, i.useState)({}),
      m = Xr[r],
      h = r === Xr.length - 1,
      g = (t) => {
        if (c === `solved` || e.current.turn() !== `w`) return !1;
        let n = e.current.get(t);
        if (!n || n.color !== `w`) return !1;
        let r = e.current.moves({ square: t, verbose: !0 });
        if (!r.length) return !1;
        let i = {};
        return (
          r.forEach((t) => {
            i[t.to] = e.current.get(t.to)
              ? {
                  background: `radial-gradient(circle, rgba(29,19,12,0.3) 78%, transparent 80%)`,
                }
              : {
                  background: `radial-gradient(circle, rgba(29,19,12,0.32) 20%, transparent 22%)`,
                  borderRadius: `50%`,
                };
          }),
          (i[t] = { background: `rgba(194,159,116,0.5)` }),
          p(i),
          !0
        );
      },
      _ = () => {
        l(`wrong`),
          clearTimeout(n.current),
          (n.current = setTimeout(
            () => l(t.current === 0 ? `idle` : `progress`),
            1500,
          ));
      },
      v = (n, i) => {
        if (c === `solved`) return !1;
        let a = m.line[t.current]?.p;
        if (!a || n !== a[0] || i !== a[1]) return _(), !1;
        e.current.move({ from: n, to: i, promotion: `q` });
        let o = m.line[t.current],
          u = t.current === m.line.length - 1;
        return (
          (t.current += 1),
          s(e.current.fen()),
          l(u ? `solved` : `progress`),
          u && r < Xr.length - 1 && setTimeout(() => x(r + 1), 1500),
          o.r &&
            setTimeout(() => {
              e.current.move({ from: o.r[0], to: o.r[1], promotion: `q` }),
                s(e.current.fen());
            }, 380),
          !0
        );
      },
      y = ({ sourceSquare: e, targetSquare: t }) => (
        d(null), p({}), t ? v(e, t) : !1
      ),
      b = ({ square: e }) => {
        if (c !== `solved`) {
          if (u) {
            let t = v(u, e);
            d(null), p({}), !t && g(e) && d(e);
            return;
          }
          g(e) && d(e);
        }
      },
      x = (r) => {
        clearTimeout(n.current),
          e.current.load(Xr[r].fen),
          (t.current = 0),
          a(r),
          s(Xr[r].fen),
          l(`idle`),
          d(null),
          p({});
      },
      S =
        c === `solved`
          ? h
            ? `All four solved you cooked ☺︎`
            : `Solved next puzzle…♕`
          : c === `wrong`
            ? `not the move — try again`
            : c === `progress`
              ? `nice — keep the attack going`
              : `${m.name} · mate in ${m.mateIn}`;
    return (0, B.jsxs)(`div`, {
      className: `shrink-0 mx-auto md:mx-0 w-[252px] sm:w-[272px] -mt-12`,
      children: [
        (0, B.jsxs)(`div`, {
          className: `flex items-end justify-between gap-3 mb-2`,
          children: [
            (0, B.jsx)(`p`, {
              className: `font-script text-[13px] leading-[1.15] text-brand-medium/70 text-left`,
              children: `I enjoy solving problems — some just happen to have 64 squares. Now it's your turn, haha`,
            }),
            (0, B.jsxs)(`p`, {
              className: `text-[9px] uppercase tracking-[0.15em] text-brand-accent font-bold shrink-0 whitespace-nowrap`,
              children: [`Puzzle `, r + 1, `/`, Xr.length],
            }),
          ],
        }),
        (0, B.jsx)(`div`, {
          className: `rounded-xl overflow-hidden shadow-[0_18px_40px_rgba(29,19,12,0.18)] border border-black/10`,
          children: (0, B.jsx)(
            Yr,
            {
              options: {
                id: `chess-puzzle`,
                position: o,
                onPieceDrop: y,
                onSquareClick: b,
                squareStyles: f,
                allowDragging: c !== `solved`,
                showNotation: !1,
                animationDurationInMs: 220,
                darkSquareStyle: { backgroundColor: `#b08d63` },
                lightSquareStyle: { backgroundColor: `#efe4cf` },
              },
            },
            r,
          ),
        }),
        (0, B.jsxs)(`div`, {
          className: `mt-3 flex items-center justify-between gap-2`,
          children: [
            (0, B.jsx)(`p`, {
              className: `text-xs font-bold transition-colors ${c === `solved` ? `text-brand-dark` : c === `wrong` ? `text-red-500` : `text-brand-medium`}`,
              children: S,
            }),
            (0, B.jsx)(`button`, {
              onClick: () => x(r),
              className: `text-[10px] uppercase tracking-wider font-bold text-black/40 hover:text-black transition-colors shrink-0`,
              children: `Reset`,
            }),
          ],
        }),
        (0, B.jsx)(`p`, {
          className: `font-script text-sm text-brand-medium/60 text-center md:text-right mt-1`,
          children: `drag or tap — find the mate ✌︎`,
        }),
      ],
    });
  };
export { Zr as default };
