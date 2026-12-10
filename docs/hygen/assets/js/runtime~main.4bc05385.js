(() => {
  'use strict';
  var e = {};
  const t = {};
  function r(n) {
    const o = t[n];
    if (void 0 !== o) return o.exports;
    const a = (t[n] = { exports: {} });
    return e[n].call(a.exports, a, a.exports, r), a.exports;
  }
  (r.m = e),
    (() => {
      const e = [];
      r.O = (t, n, o) => {
        if (!n) {
          for (var a = 0; a < e.length; a++) {
            let [n, o] = e[a],
              f = !0;
            for (var c = 0; c < n.length; c++)
              Object.keys(r.O).every((e) => r.O[e](n[c])) ? n.splice(c--, 1) : (f = !1);
            if (f) {
              e.splice(a--, 1);
              const r = o();
              void 0 !== r && (t = r);
            }
          }
          return t;
        }
        e.push([n, o]);
      };
    })(),
    (r.n = (e) => {
      const t = e && e.__esModule ? () => e.default : () => e;
      return r.d(t, { a: t }), t;
    }),
    (r.cw = (e) => {
      var t;
      return () => {
        if (e) {
          var r = e;
          (e = 0), (t = { exports: {} }), r.call(t.exports, t, t.exports);
        }
        return t.exports;
      };
    }),
    (() => {
      const e = Object.getPrototypeOf;
      let t;
      r.t = function (n, o) {
        if ((1 & o && (n = this(n)), 8 & o)) return n;
        if ('object' == typeof n && n) {
          if (4 & o && n.__esModule) return n;
          if (16 & o && 'function' == typeof n.then) return n;
        }
        const a = Object.create(null);
        r.r(a);
        const c = {};
        t = t || [null, e({}), e([]), e(e)];
        for (
          var f = 2 & o && n;
          ('object' == typeof f || 'function' == typeof f) && !~t.indexOf(f);
          f = e(f)
        )
          Object.getOwnPropertyNames(f).forEach((e) => (c[e] = () => n[e]));
        return (c.default = () => n), r.d(a, c), a;
      };
    })(),
    (r.d = (e, t) => {
      if (Array.isArray(t))
        for (var n = 0; n < t.length; ) {
          var o = t[n++],
            a = t[n++],
            c = 0 === a ? { enumerable: !0, value: t[n++] } : { enumerable: !0, get: a };
          r.o(e, o) || Object.defineProperty(e, o, c);
        }
      else
        for (var o in t)
          r.o(t, o) &&
            !r.o(e, o) &&
            Object.defineProperty(e, o, { enumerable: !0, get: t[o] });
    }),
    (r.f = {}),
    (r.e = (e) => Promise.all(Object.keys(r.f).reduce((t, n) => (r.f[n](e, t), t), []))),
    (r.u = (e) =>
      'assets/js/' +
      ({
        9: '12e141dd',
        48: 'a94703ab',
        98: 'a7bd4aaa',
        99: '3d70cde6',
        189: '347f7030',
        229: 'abec451a',
        235: 'a7456010',
        338: '56a8b04e',
        393: '1948972b',
        401: '17896441',
        435: '2605654f',
        481: '50037f41',
        577: '9972b359',
        583: '1df93b7f',
        594: '1c568be9',
        647: '5e95c892',
        726: '2d1977f1',
        742: 'aba21aa0',
        777: '0422a2f9',
        778: 'c38d0ac7',
        807: 'e96c62ed',
        810: 'f369a9c8',
        875: '2cb93357',
        879: '22f85d81',
        993: '409e5977',
      }[e] || e) +
      '.' +
      {
        9: '7e101159',
        48: 'db57e0b1',
        98: 'a838fffa',
        99: '09c743e7',
        189: '522d7c64',
        211: 'c3b8cbb1',
        229: 'ea7ce9fb',
        235: 'e59197f6',
        338: '9d0df7e0',
        393: '634fc501',
        401: '226f9daa',
        435: '3b116ab2',
        481: '6c9f4907',
        577: '0559898c',
        583: '369ba45a',
        594: '522aadd9',
        647: '6d3d6751',
        726: 'a365db06',
        742: '5c6a7532',
        777: '0250ad70',
        778: '49dbc56c',
        807: '62c88487',
        810: '065a4f47',
        821: '5045b770',
        842: '5439ac90',
        875: '8e06c763',
        879: '27c0d079',
        993: '56d65f0e',
      }[e] +
      '.js'),
    (r.miniCssF = (e) => {}),
    (r.g = (function () {
      if ('object' == typeof globalThis) return globalThis;
      try {
        return this || new Function('return this')();
      } catch (e) {
        if ('object' == typeof window) return window;
      }
    })()),
    (r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      const e = {},
        t = 'hygen-docs-site:';
      r.l = (n, o, a, c) => {
        if (e[n]) return void e[n].push(o);
        let f, d;
        if (void 0 !== a) {
          const e = document.getElementsByTagName('script');
          for (var s = 0; s < e.length; s++) {
            const r = e[s];
            if (r.getAttribute('src') == n || r.getAttribute('data-webpack') == t + a) {
              f = r;
              break;
            }
          }
        }
        f ||
          ((d = !0),
          (f = document.createElement('script')),
          (f.charset = 'utf-8'),
          r.nc && f.setAttribute('nonce', r.nc),
          f.setAttribute('data-webpack', t + a),
          (f.src = n)),
          (e[n] = [o]);
        const i = (t, r) => {
            (f.onerror = f.onload = null), clearTimeout(b);
            const o = e[n];
            if ((delete e[n], f.parentNode?.removeChild(f), o?.forEach((e) => e(r)), t))
              return t(r);
          },
          b = setTimeout(i.bind(null, void 0, { type: 'timeout', target: f }), 12e4);
        (f.onerror = i.bind(null, f.onerror)),
          (f.onload = i.bind(null, f.onload)),
          d && document.head.appendChild(f);
      };
    })(),
    (r.r = (e) => {
      Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
        Object.defineProperty(e, '__esModule', { value: !0 });
    }),
    (r.dn = (e) => {
      var t = Object.getOwnPropertyDescriptor(e, 'name');
      (!t || (!t.writable && t.configurable)) &&
        Object.defineProperty(e, 'name', { value: 'default', configurable: !0 });
    }),
    (r.p = '/core/hygen/'),
    (r.gca = function (e) {
      return (
        (e =
          {
            17896441: '401',
            '12e141dd': '9',
            a94703ab: '48',
            a7bd4aaa: '98',
            '3d70cde6': '99',
            '347f7030': '189',
            abec451a: '229',
            a7456010: '235',
            '56a8b04e': '338',
            '1948972b': '393',
            '2605654f': '435',
            '50037f41': '481',
            '9972b359': '577',
            '1df93b7f': '583',
            '1c568be9': '594',
            '5e95c892': '647',
            '2d1977f1': '726',
            aba21aa0: '742',
            '0422a2f9': '777',
            c38d0ac7: '778',
            e96c62ed: '807',
            f369a9c8: '810',
            '2cb93357': '875',
            '22f85d81': '879',
            '409e5977': '993',
          }[e] || e),
        r.p + r.u(e)
      );
    }),
    (() => {
      const e = { 354: 0, 869: 0 };
      (r.f.j = (t, n) => {
        let o = r.o(e, t) ? e[t] : void 0;
        if (0 !== o)
          if (o) n.push(o[2]);
          else if (/^(354|869)$/.test(t)) e[t] = 0;
          else {
            const a = new Promise((r, n) => (o = e[t] = [r, n]));
            n.push((o[2] = a));
            const c = new Error(),
              f = (n) => {
                if (r.o(e, t) && ((o = e[t]), 0 !== o && (e[t] = void 0), o)) {
                  const e = n && ('load' === n.type ? 'missing' : n.type),
                    r = n && n.target && n.target.src;
                  (c.message = 'Loading chunk ' + t + ' failed.\n(' + e + ': ' + r + ')'),
                    (c.name = 'ChunkLoadError'),
                    (c.type = e),
                    (c.request = r),
                    (c.event = n),
                    o[1](c);
                }
              };
            r.l(r.p + r.u(t), f, 'chunk-' + t, t);
          }
      }),
        (r.O.j = (t) => 0 === e[t]);
      const t = (t, n) => {
          let [o, a, c] = n;
          var f,
            d,
            s = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (f in a) r.o(a, f) && (r.m[f] = a[f]);
            if (c) var i = c(r);
          }
          for (t && t(n); s < o.length; s++)
            (d = o[s]), r.o(e, d) && e[d] && e[d][0](), (e[d] = 0);
          return r.O(i);
        },
        n = (self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []);
      n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n)));
    })();
})();
