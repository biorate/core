'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [726],
  {
    604(e, n, s) {
      s.r(n),
        s.d(n, {
          assets: () => c,
          contentTitle: () => i,
          default: () => l,
          frontMatter: () => a,
          metadata: () => r,
          toc: () => h,
        });
      const r = JSON.parse(
        '{"id":"express","title":"express","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/express.md","sourceDirName":".","slug":"/express","permalink":"/core/hygen/docs/express","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"react-native","permalink":"/core/hygen/docs/react-native"}}',
      );
      var t = s(5105),
        o = s(6260);
      const a = {},
        i = 'Express.js example',
        c = {},
        h = [{ value: 'Attribution', id: 'attribution', level: 2 }];
      function d(e) {
        const n = {
          a: 'a',
          blockquote: 'blockquote',
          code: 'code',
          h1: 'h1',
          h2: 'h2',
          header: 'header',
          p: 'p',
          pre: 'pre',
          strong: 'strong',
          ...(0, o.R)(),
          ...e.components,
        };
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, t.jsxs)(n.p, {
                  children: [
                    'Part of ',
                    (0, t.jsx)(n.strong, { children: '@biorate/hygen' }),
                    ' \u2014 a fork of ',
                    (0, t.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen',
                      children: 'jondot/hygen',
                    }),
                    ' (v6.2.11, MIT), adapted to the ',
                    (0, t.jsx)(n.code, { children: '@biorate/*' }),
                    " monorepo. Rewritten for this fork's semantics; see ",
                    (0, t.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                    '.',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.p, {
                  children: [
                    'Based on: ',
                    (0, t.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen/blob/master/docs/express.md',
                      children: 'Upstream Express.js example',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.header, {
              children: (0, t.jsx)(n.h1, {
                id: 'expressjs-example',
                children: 'Express.js example',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.a, {
                  href: 'https://expressjs.com/',
                  children: 'Express.js',
                }),
                ' is arguably the most popular web framework for Node.js.\nA typical app structure celebrates ',
                (0, t.jsx)(n.code, { children: 'routes' }),
                ' and ',
                (0, t.jsx)(n.code, { children: 'handlers' }),
                '; views and data are left for\ninterpretation (probably because of the rise of microservices and client-side apps).',
              ],
            }),
            '\n',
            (0, t.jsx)(n.p, { children: 'An app structure may look like this:' }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                children:
                  'app/\n  routes.js\n  handlers/\n    health.js\n    shazam.js\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'While ',
                (0, t.jsx)(n.code, { children: 'routes.js' }),
                ' glues everything together:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// ... some code ...\nconst health = require('./handlers/health');\nconst shazam = require('./handlers/shazam');\napp.get('/health', health);\napp.post('/shazam', shazam);\n\nmodule.exports = app;\n",
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'Unlike React Native, you can load modules dynamically here. There is still a need for\njudgement when constructing the routes (',
                (0, t.jsx)(n.code, { children: 'app.get/post' }),
                ' part).',
              ],
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'Using ',
                (0, t.jsx)(n.code, { children: 'hygen' }),
                ', build this with a generator:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen route new --method post auth\n',
              }),
            }),
            '\n',
            (0, t.jsx)(n.p, {
              children:
                "The interesting part is the injection. Let's say the generator is structured as:",
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                children:
                  '_templates/\n  route/\n    new/\n      handler.ejs.t\n      inject_handler.ejs.t\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.code, { children: 'inject_handler' }),
                ' looks like this:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-yaml',
                children:
                  "---\ninject: true\nto: app/routes.js\nskip_if: <%= name %>\nbefore: 'module.exports = app'\n---\napp.<%= method %>('/<%= name %>', <%= name %>)\n",
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'We anchor this inject to ',
                (0, t.jsx)(n.code, { children: 'before: "module.exports = app"' }),
                ': instead of appending content to\na given line, we prepend (insert before) it. The ',
                (0, t.jsx)(n.code, { children: 'skip_if: <%= name %>' }),
                ' guard keeps the\nroute from being registered twice.',
              ],
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'If ',
                (0, t.jsx)(n.code, { children: 'before' }),
                '/',
                (0, t.jsx)(n.code, { children: 'after' }),
                ' does not match the file, the injection raises\n',
                (0, t.jsx)(n.code, { children: 'InjectionAnchorNotFoundError' }),
                ' and the run fails (',
                (0, t.jsx)(n.code, { children: 'success: false' }),
                ', file untouched) \u2014 this\nfork does not silently no-op. See ',
                (0, t.jsx)(n.a, { href: './templates#injection', children: 'Injection' }),
                ' and\n',
                (0, t.jsx)(n.a, {
                  href: './faq#errors-and-troubleshooting',
                  children: 'Errors',
                }),
                '.',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
                (0, t.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ' and the ',
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/biorate/core/blob/master/packages/%40biorate/hygen/LICENSE',
                  children: 'LICENSE',
                }),
                '.',
              ],
            }),
          ],
        });
      }
      function l(e = {}) {
        const { wrapper: n } = { ...(0, o.R)(), ...e.components };
        return n ? (0, t.jsx)(n, { ...e, children: (0, t.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, s) {
      s.d(n, { R: () => a, x: () => i });
      var r = s(8101);
      const t = {},
        o = r.createContext(t);
      function a(e) {
        const n = r.useContext(o);
        return r.useMemo(
          function () {
            return 'function' == typeof e ? e(n) : { ...n, ...e };
          },
          [n, e],
        );
      }
      function i(e) {
        let n;
        return (
          (n = e.disableParentContext
            ? 'function' == typeof e.components
              ? e.components(t)
              : e.components || t
            : a(e.components)),
          r.createElement(o.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
