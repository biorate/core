'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [189],
  {
    6884(e, n, r) {
      r.r(n),
        r.d(n, {
          assets: () => c,
          contentTitle: () => i,
          default: () => h,
          frontMatter: () => d,
          metadata: () => t,
          toc: () => a,
        });
      const t = JSON.parse(
        '{"id":"redux","title":"redux","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/redux.md","sourceDirName":".","slug":"/redux","permalink":"/core/hygen/docs/redux","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"ide-plugin","permalink":"/core/hygen/docs/ide-plugin"},"next":{"title":"react-native","permalink":"/core/hygen/docs/react-native"}}',
      );
      var s = r(5105),
        o = r(6260);
      const d = {},
        i = 'Redux (ducks) example',
        c = {},
        a = [{ value: 'Attribution', id: 'attribution', level: 2 }];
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
          ...(0, o.R)(),
          ...e.components,
        };
        return (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, s.jsxs)(n.p, {
                  children: [
                    'Part of ',
                    (0, s.jsx)(n.strong, { children: '@biorate/hygen' }),
                    ' \u2014 a fork of ',
                    (0, s.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen',
                      children: 'jondot/hygen',
                    }),
                    ' (v6.2.11, MIT), adapted to the ',
                    (0, s.jsx)(n.code, { children: '@biorate/*' }),
                    " monorepo. Rewritten for this fork's semantics; see ",
                    (0, s.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                    '.',
                  ],
                }),
                '\n',
                (0, s.jsxs)(n.p, {
                  children: [
                    'Based on: ',
                    (0, s.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen/blob/master/docs/redux.md',
                      children: 'Upstream Redux (ducks) example',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsx)(n.header, {
              children: (0, s.jsx)(n.h1, {
                id: 'redux-ducks-example',
                children: 'Redux (ducks) example',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Redux is the poster child of ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                '. No matter the granularity you select for your Redux\narchitecture, you still end up with a lot of boilerplate.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A typical ',
                (0, s.jsx)(n.a, {
                  href: 'https://github.com/erikras/ducks-modular-redux',
                  children: 'ducks',
                }),
                ' architecture:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'app/\n  components/\n    icon.js\n    avatar.js\n  modules/\n    boot.js      <-- glues modules together: requires chat, app, and auth.\n    app/\n      index.js\n      view.js\n      state.js\n    auth/\n      index.js\n      view.js\n      state.js\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Adding a module means adding a folder, the ',
                (0, s.jsx)(n.code, { children: 'index' }),
                '/',
                (0, s.jsx)(n.code, { children: 'view' }),
                '/',
                (0, s.jsx)(n.code, { children: 'state' }),
                ' files, and wiring the\n',
                (0, s.jsx)(n.code, { children: 'reducer' }),
                ', exported ',
                (0, s.jsx)(n.code, { children: 'actions' }),
                ' and more into ',
                (0, s.jsx)(n.code, { children: 'boot.js' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.p, { children: 'The generator layout:' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  "_templates/\n  module/\n    new/\n      index.ejs.t\n      view.ejs.t\n      state.ejs.t\n      inject_boot.ejs.t   <-- adds a 'require' clause to boot.js\n",
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: ["Here's ", (0, s.jsx)(n.code, { children: 'index' }), ':'],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  '---\nto: app/modules/<%= name %>/index.js\n---\n//\n// requires, mappings, etc....\n//\nexport default connect(...)(<%= Name %>)\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A similar trick applies to ',
                (0, s.jsx)(n.code, { children: 'view' }),
                ' and ',
                (0, s.jsx)(n.code, { children: 'state' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Now add a ',
                (0, s.jsx)(n.code, { children: 'require' }),
                ' line to ',
                (0, s.jsx)(n.code, { children: 'boot.js' }),
                ', which looks like this:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// ... some bootstrapping code ...\n\nconst modules = [require('auth').default, require('app').default];\n\n// ... rest of bootstrapping code ...\n",
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                "Let's build ",
                (0, s.jsx)(n.code, { children: 'inject_boot.ejs.t' }),
                '. We use ',
                (0, s.jsx)(n.code, { children: 'inject: true' }),
                ', and locate our injected line after\n',
                (0, s.jsx)(n.code, { children: 'const modules =[' }),
                ':',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  '---\nto: app/modules/boot.js\ninject: true\nskip_if: <%= name %>\nafter: "const modules = ["\n---\nrequire(\'./<%= name %>\').default,\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Anchoring ',
                (0, s.jsx)(n.code, { children: 'after' }),
                ' to ',
                (0, s.jsx)(n.code, { children: '"const modules = ["' }),
                ' (a regex) locates the array opening. The\n',
                (0, s.jsx)(n.code, { children: 'skip_if: <%= name %>' }),
                ' guard keeps the module from being required more than once for the\nsame ',
                (0, s.jsx)(n.code, { children: 'name' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.p, { children: 'After running it:' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// ... some bootstrapping code ...\n\nconst modules = [\n  require('chat').default,\n  require('auth').default,\n  require('app').default,\n];\n\n// ... rest of bootstrapping code ...\n",
              }),
            }),
            '\n',
            (0, s.jsx)(n.p, { children: 'Generate a new module with:' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen module new settings\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'If the ',
                (0, s.jsx)(n.code, { children: 'before' }),
                '/',
                (0, s.jsx)(n.code, { children: 'after' }),
                ' anchor does not match ',
                (0, s.jsx)(n.code, { children: 'boot.js' }),
                ', this fork raises\n',
                (0, s.jsx)(n.code, { children: 'InjectionAnchorNotFoundError' }),
                ' and leaves the file untouched \u2014 see\n',
                (0, s.jsx)(n.a, { href: './templates#injection', children: 'Injection' }),
                ' and ',
                (0, s.jsx)(n.a, {
                  href: './faq#errors-and-troubleshooting',
                  children: 'Errors',
                }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, s.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
                (0, s.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ' and the ',
                (0, s.jsx)(n.a, {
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
        const { wrapper: n } = { ...(0, o.R)(), ...e.components };
        return n ? (0, s.jsx)(n, { ...e, children: (0, s.jsx)(l, { ...e }) }) : l(e);
      }
    },
    6260(e, n, r) {
      r.d(n, { R: () => d, x: () => i });
      var t = r(8101);
      const s = {},
        o = t.createContext(s);
      function d(e) {
        const n = t.useContext(o);
        return t.useMemo(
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
              ? e.components(s)
              : e.components || s
            : d(e.components)),
          t.createElement(o.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
