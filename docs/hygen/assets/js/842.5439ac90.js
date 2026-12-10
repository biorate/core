/*! For license information please see 842.5439ac90.js.LICENSE.txt */
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [842],
  {
    3842(e, t, n) {
      'use strict';
      n.d(t, { A: () => xe });
      var r = n(1463),
        a = n(8101),
        s = n(2310),
        o = n(3526),
        c = n(6813),
        i = n(6262);
      function u() {
        var e = (0, i.p)().prism,
          t = (0, c.G)().colorMode,
          n = e.theme,
          r = e.darkTheme || n;
        return 'dark' === t ? r : n;
      }
      var l = n(6567),
        d = n(2670),
        f = n(4809),
        m = n.n(f),
        p = n(306),
        v = n(5105),
        b = (0, d.A)(/title=(["'])(.*?)\1/, { quote: 1, title: 2 }),
        h = (0, d.A)(/\{([\d,-]+)\}/, { range: 1 }),
        g = {
          js: { start: '\\/\\/', end: '' },
          jsBlock: { start: '\\/\\*', end: '\\*\\/' },
          jsx: { start: '\\{\\s*\\/\\*', end: '\\*\\/\\s*\\}' },
          bash: { start: '#', end: '' },
          html: { start: '\x3c!--', end: '--\x3e' },
        },
        j = Object.assign({}, g, {
          lua: { start: '--', end: '' },
          wasm: { start: '\\;\\;', end: '' },
          tex: { start: '%', end: '' },
          vb: { start: "['\u2018\u2019]", end: '' },
          vbnet: { start: "(?:_\\s*)?['\u2018\u2019]", end: '' },
          rem: { start: '[Rr][Ee][Mm]\\b', end: '' },
          f90: { start: '!', end: '' },
          ml: { start: '\\(\\*', end: '\\*\\)' },
          cobol: { start: '\\*>', end: '' },
        }),
        y = Object.keys(g);
      function N(e, t) {
        var n = e
          .map(function (e) {
            var n = j[e],
              r = n.start,
              a = n.end;
            return (
              '(?:' +
              r +
              '\\s*(' +
              t
                .flatMap(function (e) {
                  var t, n;
                  return [
                    e.line,
                    null == (t = e.block) ? void 0 : t.start,
                    null == (n = e.block) ? void 0 : n.end,
                  ].filter(Boolean);
                })
                .join('|') +
              ')\\s*' +
              a +
              ')'
            );
          })
          .join('|');
        return new RegExp('^\\s*(?:' + n + ')\\s*$');
      }
      function x(e) {
        var t = e.showLineNumbers,
          n = e.metastring;
        return 'boolean' == typeof t
          ? t
            ? 1
            : void 0
          : 'number' == typeof t
          ? t
          : (function (e) {
              var t =
                null == e
                  ? void 0
                  : e.split(' ').find(function (e) {
                      return e.startsWith('showLineNumbers');
                    });
              if (t) {
                if (t.startsWith('showLineNumbers=')) {
                  var n = t.replace('showLineNumbers=', '');
                  return parseInt(n, 10);
                }
                return 1;
              }
            })(n);
      }
      function w(e, t) {
        var n = t.language,
          r = t.magicComments;
        if (void 0 === n) return { lineClassNames: {}, code: e };
        for (
          var a = (function (e, t) {
              switch (e) {
                case 'js':
                case 'javascript':
                case 'ts':
                case 'typescript':
                  return N(['js', 'jsBlock'], t);
                case 'jsx':
                case 'tsx':
                  return N(['js', 'jsBlock', 'jsx'], t);
                case 'html':
                  return N(['js', 'jsBlock', 'html'], t);
                case 'python':
                case 'py':
                case 'bash':
                  return N(['bash'], t);
                case 'markdown':
                case 'md':
                  return N(['html', 'jsx', 'bash'], t);
                case 'tex':
                case 'latex':
                case 'matlab':
                  return N(['tex'], t);
                case 'lua':
                case 'haskell':
                  return N(['lua'], t);
                case 'sql':
                  return N(['lua', 'jsBlock'], t);
                case 'wasm':
                  return N(['wasm'], t);
                case 'vb':
                case 'vba':
                case 'visual-basic':
                  return N(['vb', 'rem'], t);
                case 'vbnet':
                  return N(['vbnet', 'rem'], t);
                case 'batch':
                  return N(['rem'], t);
                case 'basic':
                  return N(['rem', 'f90'], t);
                case 'fsharp':
                  return N(['js', 'ml'], t);
                case 'ocaml':
                case 'sml':
                  return N(['ml'], t);
                case 'fortran':
                  return N(['f90'], t);
                case 'cobol':
                  return N(['cobol'], t);
                default:
                  return N(y, t);
              }
            })(n, r),
            s = e.split(/\r?\n/),
            o = Object.fromEntries(
              r.map(function (e) {
                return [e.className, { start: 0, range: '' }];
              }),
            ),
            c = Object.fromEntries(
              r
                .filter(function (e) {
                  return e.line;
                })
                .map(function (e) {
                  var t = e.className;
                  return [e.line, t];
                }),
            ),
            i = Object.fromEntries(
              r
                .filter(function (e) {
                  return e.block;
                })
                .map(function (e) {
                  var t = e.className;
                  return [e.block.start, t];
                }),
            ),
            u = Object.fromEntries(
              r
                .filter(function (e) {
                  return e.block;
                })
                .map(function (e) {
                  var t = e.className;
                  return [e.block.end, t];
                }),
            ),
            l = 0;
          l < s.length;

        ) {
          var d = s[l].match(a);
          if (d) {
            var f = d.slice(1).find(function (e) {
              return void 0 !== e;
            });
            c[f]
              ? (o[c[f]].range += l + ',')
              : i[f]
              ? (o[i[f]].start = l)
              : u[f] && (o[u[f]].range += o[u[f]].start + '-' + (l - 1) + ','),
              s.splice(l, 1);
          } else l += 1;
        }
        var p = {};
        return (
          Object.entries(o).forEach(function (e) {
            var t = e[0],
              n = e[1].range;
            m()(n).forEach(function (e) {
              null != p[e] || (p[e] = []), p[e].push(t);
            });
          }),
          { code: s.join('\n'), lineClassNames: p }
        );
      }
      function k(e, t) {
        var n,
          r = e.replace(/\r?\n$/, '');
        return null !=
          (n = (function (e, t) {
            var n = t.metastring,
              r = t.magicComments;
            if (n && h.test(n)) {
              var a = n.match(h).groups.range;
              if (0 === r.length)
                throw new Error(
                  "A highlight range has been given in code block's metastring (``` " +
                    n +
                    "), but no magic comment config is available. Docusaurus applies the first magic comment entry's className for metastring ranges.",
                );
              var s = r[0].className,
                o = m()(a)
                  .filter(function (e) {
                    return e > 0;
                  })
                  .map(function (e) {
                    return [e - 1, [s]];
                  });
              return { lineClassNames: Object.fromEntries(o), code: e };
            }
            return null;
          })(r, Object.assign({}, t)))
          ? n
          : w(r, Object.assign({}, t));
      }
      function C(e) {
        var t,
          n,
          r,
          a = (function (e) {
            var t, n, r, a;
            return null !=
              (t =
                null ==
                (a =
                  null !=
                  (n =
                    null != (r = e.language)
                      ? r
                      : (function (e) {
                          if (e) {
                            var t = e.split(' ').find(function (e) {
                              return e.startsWith('language-');
                            });
                            return null == t ? void 0 : t.replace(/language-/, '');
                          }
                        })(e.className))
                    ? n
                    : e.defaultLanguage)
                  ? void 0
                  : a.toLowerCase())
              ? t
              : 'text';
          })({
            language: e.language,
            defaultLanguage: e.defaultLanguage,
            className: e.className,
          }),
          s = k(e.code, {
            metastring: e.metastring,
            magicComments: e.magicComments,
            language: a,
          }),
          c = s.lineClassNames,
          i = s.code,
          u = (function (e) {
            var t = e.className,
              n = e.language;
            return (0, o.A)(
              t,
              n && !(null != t && t.includes('language-' + n)) && 'language-' + n,
            );
          })({ className: e.className, language: a }),
          l =
            ((t = e.metastring),
            (null != (n = null == t || null == (r = t.match(b)) ? void 0 : r.groups.title)
              ? n
              : '') || e.title),
          d = x({ showLineNumbers: e.showLineNumbers, metastring: e.metastring });
        return {
          codeInput: e.code,
          code: i,
          className: u,
          language: a,
          title: l,
          lineNumbersStart: d,
          lineClassNames: c,
        };
      }
      var B = (0, a.createContext)(null);
      function A(e) {
        var t = e.metadata,
          n = e.wordWrap,
          r = e.children,
          s = (0, a.useMemo)(
            function () {
              return { metadata: t, wordWrap: n };
            },
            [t, n],
          );
        return (0, v.jsx)(B.Provider, { value: s, children: r });
      }
      function L() {
        var e = (0, a.useContext)(B);
        if (null === e) throw new p.dV('CodeBlockContextProvider');
        return e;
      }
      const O = 'codeBlockContainer_So3S';
      var _ = ['as'];
      function E(e) {
        var t = e.as,
          n = (0, r.A)(e, _),
          a = (function (e) {
            var t = {
                color: '--prism-color',
                backgroundColor: '--prism-background-color',
              },
              n = {};
            return (
              Object.entries(e.plain).forEach(function (e) {
                var r = e[0],
                  a = e[1],
                  s = t[r];
                s && 'string' == typeof a && (n[s] = a);
              }),
              n
            );
          })(u());
        return (0, v.jsx)(
          t,
          Object.assign({}, n, {
            style: a,
            className: (0, o.A)(n.className, O, l.G.common.codeBlock),
          }),
        );
      }
      const S = 'codeBlock_MZd6',
        T = 'codeBlockStandalone_wXyf',
        I = 'codeBlockLines_emLk',
        W = 'codeBlockLinesWithNumbering_tFCj';
      function P(e) {
        var t = e.children,
          n = e.className;
        return (0, v.jsx)(E, {
          as: 'pre',
          tabIndex: 0,
          className: (0, o.A)(T, 'thin-scrollbar', n),
          children: (0, v.jsx)('code', { className: I, children: t }),
        });
      }
      var M = { attributes: !0, characterData: !0, childList: !0, subtree: !0 };
      function H(e, t) {
        var n = (0, a.useState)(),
          r = n[0],
          s = n[1],
          o = (0, a.useCallback)(
            function () {
              var t;
              s(null == (t = e.current) ? void 0 : t.closest('[role=tabpanel][hidden]'));
            },
            [e, s],
          );
        (0, a.useEffect)(
          function () {
            o();
          },
          [o],
        ),
          (function (e, t, n) {
            void 0 === n && (n = M);
            var r = (0, p._q)(t),
              s = (0, p.Be)(n);
            (0, a.useEffect)(
              function () {
                var t = new MutationObserver(r);
                return (
                  e && t.observe(e, s),
                  function () {
                    return t.disconnect();
                  }
                );
              },
              [e, r, s],
            );
          })(
            r,
            function (e) {
              e.forEach(function (e) {
                'attributes' === e.type && 'hidden' === e.attributeName && (t(), o());
              });
            },
            { attributes: !0, characterData: !1, childList: !1, subtree: !1 },
          );
      }
      function R(e) {
        return e.children;
      }
      var F = n(2355),
        G = ['line', 'token'];
      function V(e) {
        e.line, e.token;
        var t = (0, r.A)(e, G);
        return (0, v.jsx)('span', Object.assign({}, t));
      }
      const q = 'codeLine_MzYR',
        z = 'codeLineNumber_fijA',
        Z = 'codeLineContent_FowZ';
      function $() {
        return (0, v.jsx)('br', {});
      }
      function D(e) {
        var t = e.line,
          n = e.classNames,
          r = e.showLineNumbers,
          a = e.getLineProps,
          s = e.getTokenProps,
          c = (function (e) {
            var t = 1 === e.length && '\n' === e[0].content ? e[0] : void 0;
            return t ? [Object.assign({}, t, { content: '' })] : e;
          })(t),
          i = a({ line: c, className: (0, o.A)(n, r && q) }),
          u = c.map(function (e, t) {
            var n = s({ token: e });
            return (0,
            v.jsx)(V, Object.assign({}, n, { line: c, token: e, children: n.children }), t);
          });
        return (0, v.jsxs)(
          'div',
          Object.assign({}, i, {
            children: [
              r
                ? (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)('span', { className: z }),
                      (0, v.jsx)('span', { className: Z, children: u }),
                    ],
                  })
                : u,
              (0, v.jsx)($, {}),
            ],
          }),
        );
      }
      var X = a.forwardRef(function (e, t) {
        return (0,
        v.jsx)('pre', Object.assign({ ref: t, tabIndex: 0 }, e, { className: (0, o.A)(e.className, S, 'thin-scrollbar') }));
      });
      function J(e) {
        var t = L().metadata;
        return (0, v.jsx)(
          'code',
          Object.assign({}, e, {
            className: (0, o.A)(e.className, I, void 0 !== t.lineNumbersStart && W),
            style: Object.assign({}, e.style, {
              counterReset:
                void 0 === t.lineNumbersStart
                  ? void 0
                  : 'line-count ' + (t.lineNumbersStart - 1),
            }),
          }),
        );
      }
      function Q(e) {
        var t = e.className,
          n = L(),
          r = n.metadata,
          a = n.wordWrap,
          s = u(),
          c = r.code,
          i = r.language,
          l = r.lineNumbersStart,
          d = r.lineClassNames;
        return (0, v.jsx)(F.f4, {
          theme: s,
          code: c,
          language: i,
          children: function (e) {
            var n = e.className,
              r = e.style,
              s = e.tokens,
              c = e.getLineProps,
              i = e.getTokenProps;
            return (0, v.jsx)(X, {
              ref: a.codeBlockRef,
              className: (0, o.A)(t, n),
              style: r,
              children: (0, v.jsx)(J, {
                children: s.map(function (e, t) {
                  return (0,
                  v.jsx)(D, { line: e, getLineProps: c, getTokenProps: i, classNames: d[t], showLineNumbers: void 0 !== l }, t);
                }),
              }),
            });
          },
        });
      }
      function Y(e) {
        var t = e.children,
          n = e.fallback;
        return (0, s.A)()
          ? (0, v.jsx)(v.Fragment, { children: null == t ? void 0 : t() })
          : null != n
          ? n
          : null;
      }
      function K(e, t, n, r) {
        var a = Object.defineProperty;
        try {
          a({}, '', {});
        } catch (e) {
          a = 0;
        }
        (K = function (e, t, n, r) {
          function s(t, n) {
            K(e, t, function (e) {
              return this._invoke(t, n, e);
            });
          }
          t
            ? a
              ? a(e, t, { value: n, enumerable: !r, configurable: !r, writable: !r })
              : (e[t] = n)
            : (s('next', 0), s('throw', 1), s('return', 2));
        }),
          K(e, t, n, r);
      }
      function U() {
        var e,
          t,
          n = 'function' == typeof Symbol ? Symbol : {},
          r = n.iterator || '@@iterator',
          a = n.toStringTag || '@@toStringTag';
        function s(n, r, a, s) {
          var i = r && r.prototype instanceof c ? r : c,
            u = Object.create(i.prototype);
          return (
            K(
              u,
              '_invoke',
              (function (n, r, a) {
                var s,
                  c,
                  i,
                  u = 0,
                  l = a || [],
                  d = !1,
                  f = {
                    p: 0,
                    n: 0,
                    v: e,
                    a: m,
                    f: m.bind(e, 4),
                    d: function (t, n) {
                      return (s = t), (c = 0), (i = e), (f.n = n), o;
                    },
                  };
                function m(n, r) {
                  for (c = n, i = r, t = 0; !d && u && !a && t < l.length; t++) {
                    var a,
                      s = l[t],
                      m = f.p,
                      p = s[2];
                    n > 3
                      ? (a = p === r) &&
                        ((i = s[(c = s[4]) ? 5 : ((c = 3), 3)]), (s[4] = s[5] = e))
                      : s[0] <= m &&
                        ((a = n < 2 && m < s[1])
                          ? ((c = 0), (f.v = r), (f.n = s[1]))
                          : m < p &&
                            (a = n < 3 || s[0] > r || r > p) &&
                            ((s[4] = n), (s[5] = r), (f.n = p), (c = 0)));
                  }
                  if (a || n > 1) return o;
                  throw ((d = !0), r);
                }
                return function (a, l, p) {
                  if (u > 1) throw TypeError('Generator is already running');
                  for (
                    d && 1 === l && m(l, p), c = l, i = p;
                    (t = c < 2 ? e : i) || !d;

                  ) {
                    s || (c ? (c > 1 && (f.n = c < 3 ? -1 : i), m(c, i)) : (f.v = i));
                    try {
                      if (((u = 2), s)) {
                        if ((c || (a = 'next'), (t = s[a]))) {
                          if (!(t = t.call(s, i)))
                            throw TypeError('iterator result is not an object');
                          if (!t.done) return t;
                          (i = t.value), c < 2 && (c = 0);
                        } else
                          1 === c && (t = s.return) && t.call(s),
                            c < 2 &&
                              ((i = TypeError(
                                "The iterator does not provide a '" + a + "' method",
                              )),
                              (c = 1));
                        s = e;
                      } else if ((t = (d = f.n < 0) ? i : n.call(r, f)) !== o) break;
                    } catch (t) {
                      (s = e), (c = 1), (i = t);
                    } finally {
                      u = 1;
                    }
                  }
                  return { value: t, done: d };
                };
              })(n, a, s),
              !0,
            ),
            u
          );
        }
        var o = {};
        function c() {}
        function i() {}
        function u() {}
        t = Object.getPrototypeOf;
        var l = [][r]
            ? t(t([][r]()))
            : (K((t = {}), r, function () {
                return this;
              }),
              t),
          d = (u.prototype = c.prototype = Object.create(l));
        function f(e) {
          return (
            Object.setPrototypeOf
              ? Object.setPrototypeOf(e, u)
              : ((e.__proto__ = u), K(e, a, 'GeneratorFunction')),
            (e.prototype = Object.create(d)),
            e
          );
        }
        return (
          (i.prototype = u),
          K(d, 'constructor', u),
          K(u, 'constructor', i),
          (i.displayName = 'GeneratorFunction'),
          K(u, a, 'GeneratorFunction'),
          K(d),
          K(d, a, 'Generator'),
          K(d, r, function () {
            return this;
          }),
          K(d, 'toString', function () {
            return '[object Generator]';
          }),
          (U = function () {
            return { w: s, m: f };
          })()
        );
      }
      function ee(e, t, n, r, a, s, o) {
        try {
          var c = e[s](o),
            i = c.value;
        } catch (e) {
          return void n(e);
        }
        c.done ? t(i) : Promise.resolve(i).then(r, a);
      }
      var te = n(8797),
        ne = ['className'];
      function re(e) {
        var t = e.className,
          n = (0, r.A)(e, ne);
        return (0, v.jsx)(
          'button',
          Object.assign({ type: 'button' }, n, { className: (0, o.A)('clean-btn', t) }),
        );
      }
      function ae(e) {
        return (0, v.jsx)(
          'svg',
          Object.assign({ viewBox: '0 0 24 24' }, e, {
            children: (0, v.jsx)('path', {
              fill: 'currentColor',
              d: 'M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z',
            }),
          }),
        );
      }
      function se(e) {
        return (0, v.jsx)(
          'svg',
          Object.assign({ viewBox: '0 0 24 24' }, e, {
            children: (0, v.jsx)('path', {
              fill: 'currentColor',
              d: 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z',
            }),
          }),
        );
      }
      const oe = {
        copyButtonCopied: 'copyButtonCopied_yms6',
        copyButtonIcons: 'copyButtonIcons_JbWo',
        copyButtonIcon: 'copyButtonIcon_FsA7',
        copyButtonSuccessIcon: 'copyButtonSuccessIcon_e7Q_',
      };
      function ce(e) {
        return e
          ? (0, te.T)({
              id: 'theme.CodeBlock.copied',
              message: 'Copied',
              description: 'The copied button label on code blocks',
            })
          : (0, te.T)({
              id: 'theme.CodeBlock.copyButtonAriaLabel',
              message: 'Copy code to clipboard',
              description: 'The ARIA label for copy code blocks button',
            });
      }
      function ie() {
        var e;
        return (
          (e = U().m(function e(t) {
            var r, a;
            return U().w(function (e) {
              for (;;)
                switch (e.n) {
                  case 0:
                    if (!navigator.clipboard) {
                      e.n = 1;
                      break;
                    }
                    return e.a(2, navigator.clipboard.writeText(t));
                  case 1:
                    return (e.n = 2), n.e(821).then(() => n(821));
                  case 2:
                    return (r = e.v), (a = r.default), e.a(2, a(t));
                }
            }, e);
          })),
          (ie = function () {
            var t = this,
              n = arguments;
            return new Promise(function (r, a) {
              var s = e.apply(t, n);
              function o(e) {
                ee(s, r, a, o, c, 'next', e);
              }
              function c(e) {
                ee(s, r, a, o, c, 'throw', e);
              }
              o(void 0);
            });
          }),
          ie.apply(this, arguments)
        );
      }
      function ue() {
        var e = L().metadata.code,
          t = (0, a.useState)(!1),
          n = t[0],
          r = t[1],
          s = (0, a.useRef)(void 0),
          o = (0, a.useCallback)(
            function () {
              (function (e) {
                return ie.apply(this, arguments);
              })(e).then(function () {
                r(!0),
                  (s.current = window.setTimeout(function () {
                    r(!1);
                  }, 1e3));
              });
            },
            [e],
          );
        return (
          (0, a.useEffect)(function () {
            return function () {
              return window.clearTimeout(s.current);
            };
          }, []),
          { copyCode: o, isCopied: n }
        );
      }
      function le(e) {
        var t = e.className,
          n = ue(),
          r = n.copyCode,
          a = n.isCopied;
        return (0, v.jsx)(re, {
          'aria-label': ce(a),
          title: (0, te.T)({
            id: 'theme.CodeBlock.copy',
            message: 'Copy',
            description: 'The copy button label on code blocks',
          }),
          className: (0, o.A)(t, oe.copyButton, a && oe.copyButtonCopied),
          onClick: r,
          children: (0, v.jsxs)('span', {
            className: oe.copyButtonIcons,
            'aria-hidden': 'true',
            children: [
              (0, v.jsx)(ae, { className: oe.copyButtonIcon }),
              (0, v.jsx)(se, { className: oe.copyButtonSuccessIcon }),
            ],
          }),
        });
      }
      function de(e) {
        return (0, v.jsx)(
          'svg',
          Object.assign({ viewBox: '0 0 24 24' }, e, {
            children: (0, v.jsx)('path', {
              fill: 'currentColor',
              d: 'M4 19h6v-2H4v2zM20 5H4v2h16V5zm-3 6H4v2h13.25c1.1 0 2 .9 2 2s-.9 2-2 2H15v-2l-3 3l3 3v-2h2c2.21 0 4-1.79 4-4s-1.79-4-4-4z',
            }),
          }),
        );
      }
      const fe = 'wordWrapButtonIcon_ZIXq',
        me = 'wordWrapButtonEnabled_bb1e';
      function pe(e) {
        var t = e.className,
          n = L().wordWrap;
        if (!(n.isEnabled || n.isCodeScrollable)) return !1;
        var r = (0, te.T)({
          id: 'theme.CodeBlock.wordWrapToggle',
          message: 'Toggle word wrap',
          description:
            'The title attribute for toggle word wrapping button of code block lines',
        });
        return (0, v.jsx)(re, {
          onClick: function () {
            return n.toggle();
          },
          className: (0, o.A)(t, n.isEnabled && me),
          'aria-label': r,
          title: r,
          children: (0, v.jsx)(de, { className: fe, 'aria-hidden': 'true' }),
        });
      }
      const ve = 'buttonGroup_AN0i';
      function be(e) {
        var t = e.className;
        return (0, v.jsx)(Y, {
          children: function () {
            return (0, v.jsxs)('div', {
              className: (0, o.A)(t, ve),
              children: [(0, v.jsx)(pe, {}), (0, v.jsx)(le, {})],
            });
          },
        });
      }
      const he = 'codeBlockContent_Z3tP',
        ge = 'codeBlockTitle_Bsch';
      function je(e) {
        var t = e.className,
          n = L().metadata;
        return (0, v.jsxs)(E, {
          as: 'div',
          className: (0, o.A)(t, n.className),
          children: [
            n.title &&
              (0, v.jsx)('div', {
                className: ge,
                children: (0, v.jsx)(R, { children: n.title }),
              }),
            (0, v.jsxs)('div', {
              className: he,
              children: [(0, v.jsx)(Q, {}), (0, v.jsx)(be, {})],
            }),
          ],
        });
      }
      function ye(e) {
        var t,
          n,
          r,
          s,
          o,
          c,
          u,
          l,
          d,
          f = (function (e) {
            var t = (0, i.p)().prism;
            return C({
              code: e.children,
              className: e.className,
              metastring: e.metastring,
              magicComments: t.magicComments,
              defaultLanguage: t.defaultLanguage,
              language: e.language,
              title: e.title,
              showLineNumbers: e.showLineNumbers,
            });
          })(e),
          m =
            ((t = (0, a.useState)(!1)),
            (n = t[0]),
            (r = t[1]),
            (s = (0, a.useState)(!1)),
            (o = s[0]),
            (c = s[1]),
            (u = (0, a.useRef)(null)),
            (l = (0, a.useCallback)(
              function () {
                var e = u.current.querySelector('code');
                n
                  ? e.removeAttribute('style')
                  : ((e.style.whiteSpace = 'pre-wrap'),
                    (e.style.overflowWrap = 'anywhere')),
                  r(function (e) {
                    return !e;
                  });
              },
              [u, n],
            )),
            (d = (0, a.useCallback)(
              function () {
                var e = u.current,
                  t =
                    e.scrollWidth > e.clientWidth ||
                    u.current.querySelector('code').hasAttribute('style');
                c(t);
              },
              [u],
            )),
            H(u, d),
            (0, a.useEffect)(
              function () {
                d();
              },
              [n, d],
            ),
            (0, a.useEffect)(
              function () {
                return (
                  window.addEventListener('resize', d, { passive: !0 }),
                  function () {
                    window.removeEventListener('resize', d);
                  }
                );
              },
              [d],
            ),
            { codeBlockRef: u, isEnabled: n, isCodeScrollable: o, toggle: l });
        return (0, v.jsx)(A, { metadata: f, wordWrap: m, children: (0, v.jsx)(je, {}) });
      }
      var Ne = ['children'];
      function xe(e) {
        var t = e.children,
          n = (0, r.A)(e, Ne),
          o = (0, s.A)(),
          c = (function (e) {
            return a.Children.toArray(e).some(function (e) {
              return (0, a.isValidElement)(e);
            })
              ? e
              : Array.isArray(e)
              ? e.join('')
              : e;
          })(t),
          i = 'string' == typeof c ? ye : P;
        return (0, v.jsx)(i, Object.assign({}, n, { children: c }), String(o));
      }
    },
    4809(e, t) {
      function n(e) {
        let t,
          n = [];
        for (let r of e.split(',').map((e) => e.trim()))
          if (/^-?\d+$/.test(r)) n.push(parseInt(r, 10));
          else if ((t = r.match(/^(-?\d+)(-|\.\.\.?|\u2025|\u2026|\u22EF)(-?\d+)$/))) {
            let [e, r, a, s] = t;
            if (r && s) {
              (r = parseInt(r)), (s = parseInt(s));
              const e = r < s ? 1 : -1;
              ('-' !== a && '..' !== a && '\u2025' !== a) || (s += e);
              for (let t = r; t !== s; t += e) n.push(t);
            }
          }
        return n;
      }
      (t.default = n), (e.exports = n);
    },
  },
]);
