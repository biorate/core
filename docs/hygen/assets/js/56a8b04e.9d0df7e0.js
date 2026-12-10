'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [338],
  {
    8154(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => c,
          contentTitle: () => o,
          default: () => l,
          frontMatter: () => a,
          metadata: () => r,
          toc: () => h,
        });
      const r = JSON.parse(
        '{"id":"create","title":"create","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/create.md","sourceDirName":".","slug":"/create","permalink":"/core/hygen/docs/create","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"packages","permalink":"/core/hygen/docs/packages"},"next":{"title":"standalone","permalink":"/core/hygen/docs/standalone"}}',
      );
      var s = t(5105),
        i = t(6260);
      const a = {},
        o = 'Creating generators from existing code',
        c = {},
        h = [
          { value: 'How it works upstream', id: 'how-it-works-upstream', level: 2 },
          { value: 'Key features', id: 'key-features', level: 2 },
          {
            value: 'Authoring generators by hand',
            id: 'authoring-generators-by-hand',
            level: 2,
          },
          { value: 'Attribution', id: 'attribution', level: 2 },
        ];
      function d(e) {
        const n = {
          a: 'a',
          blockquote: 'blockquote',
          code: 'code',
          h1: 'h1',
          h2: 'h2',
          header: 'header',
          li: 'li',
          p: 'p',
          pre: 'pre',
          strong: 'strong',
          ul: 'ul',
          ...(0, i.R)(),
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
                      href: 'https://github.com/jondot/hygen/blob/master/docs/create.md',
                      children: 'Upstream hygen-create guide',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsx)(n.header, {
              children: (0, s.jsx)(n.h1, {
                id: 'creating-generators-from-existing-code',
                children: 'Creating generators from existing code',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Hand-authoring generators is straightforward: copy an existing file into an action folder\nand replace the variable bits with EJS placeholders (see ',
                (0, s.jsx)(n.a, { href: './generators', children: 'generators' }),
                ' and\n',
                (0, s.jsx)(n.a, { href: './templates', children: 'templates' }),
                ').',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The upstream ecosystem offers ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                ', a tool that takes an existing piece of code and\nautomatically transforms it into a generator \u2014 a quicker path when you have a lot of\nexisting boilerplate to generalize. ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                ' is an ',
                (0, s.jsx)(n.strong, {
                  children: 'upstream/community tool and is not\nbundled with this fork',
                }),
                '; below is how it works upstream so you can adopt it outside the fork\nif you find it useful.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'how-it-works-upstream',
              children: 'How it works upstream',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'To create a generator using ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                ':',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.ul, {
              children: [
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    'Start a ',
                    (0, s.jsx)(n.code, { children: 'hygen-create' }),
                    ' session.',
                  ],
                }),
                '\n',
                (0, s.jsx)(n.li, {
                  children: 'Select files to include in the generator.',
                }),
                '\n',
                (0, s.jsx)(n.li, {
                  children:
                    'Specify a string to turn into EJS snippets in the resulting templates.',
                }),
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    'Run ',
                    (0, s.jsx)(n.code, { children: 'hygen-create generate' }),
                    '.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Your new ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' generator is ready, and you can use it to create new "instances" of the\ncode you generalized. If something is not right, fix the problem directly in the generated\ncode, then run ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                ' on it again to update the generator with your fix. It remembers\nwhich files were originally included, so you do not have to select them again.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'key-features', children: 'Key features' }),
            '\n',
            (0, s.jsxs)(n.ul, {
              children: [
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    '\n',
                    (0, s.jsxs)(n.p, {
                      children: [
                        'String variations (UPPERCASED, CamelCased, etc.) are recognized automatically. For example,\ngenerating from a ',
                        (0, s.jsx)(n.code, { children: 'package.json' }),
                        ' with ',
                        (0, s.jsx)(n.code, { children: 'MyPackage' }),
                        ' as the templatization string:',
                      ],
                    }),
                    '\n',
                    (0, s.jsx)(n.pre, {
                      children: (0, s.jsx)(n.code, {
                        className: 'language-json',
                        children:
                          '{ "name": "MyPackage", "index": "my-package/bin/my_package.js" }\n',
                      }),
                    }),
                    '\n',
                    (0, s.jsxs)(n.p, {
                      children: [
                        'becomes a generator that, with the name ',
                        (0, s.jsx)(n.code, { children: 'NewUnit' }),
                        ' passed positionally, creates:',
                      ],
                    }),
                    '\n',
                    (0, s.jsx)(n.pre, {
                      children: (0, s.jsx)(n.code, {
                        className: 'language-json',
                        children:
                          '{ "name": "NewUnit", "index": "new-unit/bin/new_unit.js" }\n',
                      }),
                    }),
                    '\n',
                  ],
                }),
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    '\n',
                    (0, s.jsx)(n.p, { children: 'Directory hierarchy is maintained.' }),
                    '\n',
                  ],
                }),
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    '\n',
                    (0, s.jsx)(n.p, {
                      children:
                        'Gradually add files to the generator in a git-like fashion.',
                    }),
                    '\n',
                  ],
                }),
                '\n',
                (0, s.jsxs)(n.li, {
                  children: [
                    '\n',
                    (0, s.jsx)(n.p, {
                      children:
                        'Review auto-inserted EJS placeholders with a built-in colorized diff.',
                    }),
                    '\n',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'authoring-generators-by-hand',
              children: 'Authoring generators by hand',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Everything ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                " automates can be done by hand, which is the fork's primary path:",
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'mkdir -p _templates/unit/new\ncp my-unit.js _templates/unit/new/unit.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Then edit ',
                (0, s.jsx)(n.code, { children: 'unit.ejs.t' }),
                ' to replace the variable parts with EJS placeholders:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-ejs',
                children:
                  '---\nto: app/units/<%= name %>.js\n---\nexport default class <%= h.changeCase.pascal(name) %> {\n  // ...\n}\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.p, { children: 'Run it:' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen unit new identity\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                "This page is the fork's adaptation of the upstream ",
                (0, s.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen/blob/master/docs/create.md',
                  children: 'create',
                }),
                '\nguide; ',
                (0, s.jsx)(n.code, { children: 'hygen-create' }),
                ' is an upstream/community tool and is ',
                (0, s.jsx)(n.strong, { children: 'not' }),
                ' shipped with this fork.\n',
                (0, s.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, s.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11, MIT);\noriginal work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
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
      function l(e = {}) {
        const { wrapper: n } = { ...(0, i.R)(), ...e.components };
        return n ? (0, s.jsx)(n, { ...e, children: (0, s.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => a, x: () => o });
      var r = t(8101);
      const s = {},
        i = r.createContext(s);
      function a(e) {
        const n = r.useContext(i);
        return r.useMemo(
          function () {
            return 'function' == typeof e ? e(n) : { ...n, ...e };
          },
          [n, e],
        );
      }
      function o(e) {
        let n;
        return (
          (n = e.disableParentContext
            ? 'function' == typeof e.components
              ? e.components(s)
              : e.components || s
            : a(e.components)),
          r.createElement(i.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
