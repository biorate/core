'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [594],
  {
    8590(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => i,
          contentTitle: () => c,
          default: () => h,
          frontMatter: () => a,
          metadata: () => o,
          toc: () => d,
        });
      const o = JSON.parse(
        '{"id":"react-native","title":"react-native","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/react-native.md","sourceDirName":".","slug":"/react-native","permalink":"/core/hygen/docs/react-native","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"redux","permalink":"/core/hygen/docs/redux"},"next":{"title":"express","permalink":"/core/hygen/docs/express"}}',
      );
      var r = t(5105),
        s = t(6260);
      const a = {},
        c = 'React Native example',
        i = {},
        d = [
          {
            value: 'Injecting with <code>hygen</code>',
            id: 'injecting-with-hygen',
            level: 2,
          },
          { value: 'Attribution', id: 'attribution', level: 2 },
        ];
      function l(e) {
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
          ...(0, s.R)(),
          ...e.components,
        };
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, r.jsxs)(n.p, {
                  children: [
                    'Part of ',
                    (0, r.jsx)(n.strong, { children: '@biorate/hygen' }),
                    ' \u2014 a fork of ',
                    (0, r.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen',
                      children: 'jondot/hygen',
                    }),
                    ' (v6.2.11, MIT), adapted to the ',
                    (0, r.jsx)(n.code, { children: '@biorate/*' }),
                    " monorepo. Rewritten for this fork's semantics; see ",
                    (0, r.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                    '.',
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.p, {
                  children: [
                    'Based on: ',
                    (0, r.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen/blob/master/docs/react-native.md',
                      children: 'Upstream React Native example',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, r.jsx)(n.header, {
              children: (0, r.jsx)(n.h1, {
                id: 'react-native-example',
                children: 'React Native example',
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'The ',
                (0, r.jsx)(n.a, { href: './redux', children: 'Redux use case' }),
                ' is more than suitable for React Native, but React Native has\none unique (and arguably limiting) property: you cannot ',
                (0, r.jsx)(n.code, { children: 'require' }),
                ' anything dynamically.',
              ],
            }),
            '\n',
            (0, r.jsx)(n.p, {
              children: "So all of the fancy glob-and-require glue code can't be done:",
            }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// this can't be done\neach((m) => require(m), glob('modules/**/state'));\n",
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'This means more manual work and bookkeeping \u2014 which ',
                (0, r.jsx)(n.code, { children: 'hygen' }),
                ' helps maintain.',
              ],
            }),
            '\n',
            (0, r.jsxs)(n.h2, {
              id: 'injecting-with-hygen',
              children: ['Injecting with ', (0, r.jsx)(n.code, { children: 'hygen' })],
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'If every module, component or file you add is generated with ',
                (0, r.jsx)(n.code, { children: 'hygen' }),
                ', you can maintain\nthese dependencies centrally:',
              ],
            }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-bash',
                children:
                  "_templates/\n   component/\n     new/\n       component.ejs.t\n       inject_component.ejs.t   <-- let's look at this\n",
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                "And here's how ",
                (0, r.jsx)(n.code, { children: 'inject_component' }),
                ' looks:',
              ],
            }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  '---\ninject: true\nto: app/globs/all-components.js\nskip_if: <%= name %>\nafter: "const components = ["\n---\n<%= Name %>: require(\'../components/<%= name %>\').default,\n',
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'This assumes a central file in ',
                (0, r.jsx)(n.code, { children: 'globs/all-components.js' }),
                ' glues all components into one\nre-exportable module:',
              ],
            }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "const components = {\n  Avatar: require('../components/avatar').default,\n  Icon: require('../components/icon').default,\n};\nexport default components;\n",
              }),
            }),
            '\n',
            (0, r.jsx)(n.p, { children: 'Running:' }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen component new intro\n',
              }),
            }),
            '\n',
            (0, r.jsx)(n.p, { children: 'builds:' }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "const components = {\n  Avatar: require('../components/avatar').default,\n  Icon: require('../components/icon').default,\n  Intro: require('../components/intro').default,\n};\nexport default components;\n",
              }),
            }),
            '\n',
            (0, r.jsx)(n.p, { children: 'Then import the new component anywhere:' }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-javascript',
                children: "import { Intro } from 'app/globs/all-components';\n",
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'The ',
                (0, r.jsx)(n.code, { children: 'after' }),
                ' anchor (',
                (0, r.jsx)(n.code, { children: '"const components = ["' }),
                ', a regex) locates the insertion point; the\n',
                (0, r.jsx)(n.code, { children: 'skip_if: <%= name %>' }),
                ' guard prevents a component from being registered twice. If the anchor\ndoes not match, this fork raises ',
                (0, r.jsx)(n.code, { children: 'InjectionAnchorNotFoundError' }),
                ', the run fails\n(',
                (0, r.jsx)(n.code, { children: 'success: false' }),
                ') and the file is left untouched \u2014 see\n',
                (0, r.jsx)(n.a, { href: './templates#injection', children: 'Injection' }),
                ' and ',
                (0, r.jsx)(n.a, {
                  href: './faq#errors-and-troubleshooting',
                  children: 'Errors',
                }),
                '.',
              ],
            }),
            '\n',
            (0, r.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                (0, r.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, r.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
                (0, r.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ' and the ',
                (0, r.jsx)(n.a, {
                  href: 'https://github.com/biorate/core/blob/master/packages/%40biorate/hygen/LICENSE',
                  children: 'LICENSE',
                }),
                '.',
              ],
            }),
          ],
        });
      }
      function h(e = {}) {
        const { wrapper: n } = { ...(0, s.R)(), ...e.components };
        return n ? (0, r.jsx)(n, { ...e, children: (0, r.jsx)(l, { ...e }) }) : l(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => a, x: () => c });
      var o = t(8101);
      const r = {},
        s = o.createContext(r);
      function a(e) {
        const n = o.useContext(s);
        return o.useMemo(
          function () {
            return 'function' == typeof e ? e(n) : { ...n, ...e };
          },
          [n, e],
        );
      }
      function c(e) {
        let n;
        return (
          (n = e.disableParentContext
            ? 'function' == typeof e.components
              ? e.components(r)
              : e.components || r
            : a(e.components)),
          o.createElement(s.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
