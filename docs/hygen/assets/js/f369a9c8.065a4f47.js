'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [810],
  {
    2959(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => c,
          contentTitle: () => d,
          default: () => h,
          frontMatter: () => o,
          metadata: () => s,
          toc: () => l,
        });
      const s = JSON.parse(
        '{"id":"glob-batch","title":"glob-batch","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/glob-batch.md","sourceDirName":".","slug":"/glob-batch","permalink":"/core/hygen/docs/glob-batch","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"templates","permalink":"/core/hygen/docs/templates"},"next":{"title":"content-transforms","permalink":"/core/hygen/docs/content-transforms"}}',
      );
      var r = t(5105),
        i = t(6260);
      const o = {},
        d = 'Glob batch actions',
        c = {},
        l = [{ value: 'Attribution', id: 'attribution', level: 2 }];
      function a(e) {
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
          table: 'table',
          tbody: 'tbody',
          td: 'td',
          th: 'th',
          thead: 'thead',
          tr: 'tr',
          ul: 'ul',
          ...(0, i.R)(),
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
              ],
            }),
            '\n',
            (0, r.jsx)(n.header, {
              children: (0, r.jsx)(n.h1, {
                id: 'glob-batch-actions',
                children: 'Glob batch actions',
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'A single template can scaffold a whole directory tree. Declare ',
                (0, r.jsx)(n.code, { children: 'glob:' }),
                ' instead of writing one\ntemplate per output file; the pattern is resolved ',
                (0, r.jsx)(n.strong, {
                  children: "relative to the template's own directory",
                }),
                ',\nand every match becomes its own rendered file:',
              ],
            }),
            '\n',
            (0, r.jsx)(n.pre, {
              children: (0, r.jsx)(n.code, {
                className: 'language-yaml',
                children:
                  "---\n# _templates/module/new/spec.ejs.t\nglob: module/**/*\nto: src/<%= name %>/\nbase: module\nstripExtensions: ['.t']\n---\n",
              }),
            }),
            '\n',
            (0, r.jsxs)(n.p, {
              children: [
                'With ',
                (0, r.jsx)(n.code, {
                  children: '_templates/module/new/module/service.ts.t',
                }),
                ' and ',
                (0, r.jsx)(n.code, {
                  children: '_templates/module/new/module/index.ts.t',
                }),
                ',\n',
                (0, r.jsx)(n.code, { children: 'hygen module new billing' }),
                ' writes ',
                (0, r.jsx)(n.code, { children: 'src/billing/service.ts' }),
                ' and ',
                (0, r.jsx)(n.code, { children: 'src/billing/index.ts' }),
                '.',
              ],
            }),
            '\n',
            (0, r.jsxs)(n.table, {
              children: [
                (0, r.jsx)(n.thead, {
                  children: (0, r.jsxs)(n.tr, {
                    children: [
                      (0, r.jsx)(n.th, { children: 'Property' }),
                      (0, r.jsx)(n.th, { children: 'Type' }),
                      (0, r.jsx)(n.th, { children: 'Default' }),
                      (0, r.jsx)(n.th, { children: 'Meaning' }),
                    ],
                  }),
                }),
                (0, r.jsxs)(n.tbody, {
                  children: [
                    (0, r.jsxs)(n.tr, {
                      children: [
                        (0, r.jsx)(n.td, {
                          children: (0, r.jsx)(n.code, { children: 'glob:' }),
                        }),
                        (0, r.jsx)(n.td, { children: 'String' }),
                        (0, r.jsx)(n.td, { children: 'undefined' }),
                        (0, r.jsx)(n.td, {
                          children:
                            "Pattern selecting template files, relative to the template's own directory",
                        }),
                      ],
                    }),
                    (0, r.jsxs)(n.tr, {
                      children: [
                        (0, r.jsxs)(n.td, {
                          children: [
                            (0, r.jsx)(n.code, { children: 'to:' }),
                            ' / ',
                            (0, r.jsx)(n.code, { children: 'destination:' }),
                          ],
                        }),
                        (0, r.jsx)(n.td, { children: 'String' }),
                        (0, r.jsx)(n.td, { children: 'undefined' }),
                        (0, r.jsxs)(n.td, {
                          children: [
                            'Destination ',
                            (0, r.jsx)(n.strong, { children: 'folder' }),
                            ", joined with each match's relative path (EJS-rendered)",
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)(n.tr, {
                      children: [
                        (0, r.jsx)(n.td, {
                          children: (0, r.jsx)(n.code, { children: 'base:' }),
                        }),
                        (0, r.jsx)(n.td, { children: 'String' }),
                        (0, r.jsx)(n.td, { children: 'undefined' }),
                        (0, r.jsx)(n.td, {
                          children:
                            "Prefix stripped from each match's relative path before it becomes the target path",
                        }),
                      ],
                    }),
                    (0, r.jsxs)(n.tr, {
                      children: [
                        (0, r.jsx)(n.td, {
                          children: (0, r.jsx)(n.code, { children: 'stripExtensions:' }),
                        }),
                        (0, r.jsx)(n.td, { children: 'String | Array' }),
                        (0, r.jsx)(n.td, { children: 'undefined' }),
                        (0, r.jsx)(n.td, {
                          children:
                            "Extension suffix(es) removed from each match's file name",
                        }),
                      ],
                    }),
                    (0, r.jsxs)(n.tr, {
                      children: [
                        (0, r.jsx)(n.td, {
                          children: (0, r.jsx)(n.code, { children: 'skipIfExists:' }),
                        }),
                        (0, r.jsx)(n.td, { children: 'Boolean' }),
                        (0, r.jsx)(n.td, { children: 'false' }),
                        (0, r.jsx)(n.td, {
                          children:
                            'Skip a matched file whose target already exists (soft, non-failing)',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            '\n',
            (0, r.jsx)(n.p, { children: 'Notes:' }),
            '\n',
            (0, r.jsxs)(n.ul, {
              children: [
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsx)(n.strong, {
                      children: 'The glob template itself writes nothing',
                    }),
                    ' \u2014 it is a specification, not an output file.',
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsx)(n.strong, { children: 'EJS renders in both places' }),
                    ' \u2014 the file name (',
                    (0, r.jsx)(n.code, { children: 'README-<%= name %>.t' }),
                    ') and the file content.',
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsxs)(n.strong, {
                      children: [
                        (0, r.jsx)(n.code, { children: '$IDENTIFIER$' }),
                        ' macros resolve in matched paths',
                      ],
                    }),
                    " \u2014 after EJS, each segment of a match's\nrelative path resolves ",
                    (0, r.jsx)(n.code, { children: '$IDENTIFIER$' }),
                    ' macros (e.g. ',
                    (0, r.jsx)(n.code, { children: 'README-$name$.t' }),
                    ' \u2192 ',
                    (0, r.jsx)(n.code, { children: 'README-manual' }),
                    ')\nwith the same semantics as mirroring: scalar per pass, embedded literals allowed, an\nunknown identifier fails with ',
                    (0, r.jsx)(n.code, { children: 'PathMacroResolutionError' }),
                    '. Macro-based names are portable\nacross Windows, macOS and Linux \u2014 prefer them over EJS tags in file names.',
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsxs)(n.strong, {
                      children: [
                        (0, r.jsx)(n.code, { children: 'glob' }),
                        ' and ',
                        (0, r.jsx)(n.code, { children: 'mirror: true' }),
                        ' are mutually exclusive',
                      ],
                    }),
                    ' \u2014 combining them fails the run with\n',
                    (0, r.jsx)(n.code, { children: 'GlobMirrorConflictError' }),
                    ", because mirroring derives the path from the template's own name.",
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsx)(n.strong, { children: 'Comma name lists multiply' }),
                    ' \u2014 ',
                    (0, r.jsx)(n.code, { children: 'hygen module new a,b' }),
                    ' expands the glob once per name.',
                  ],
                }),
                '\n',
                (0, r.jsxs)(n.li, {
                  children: [
                    (0, r.jsx)(n.strong, { children: 'Skipped files are not failures' }),
                    ' \u2014 under ',
                    (0, r.jsx)(n.code, { children: '--keep-going' }),
                    ', ',
                    (0, r.jsx)(n.code, { children: 'skipIfExists' }),
                    ' skips never appear in\nthe failure list and later actions still run.',
                  ],
                }),
                '\n',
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
        const { wrapper: n } = { ...(0, i.R)(), ...e.components };
        return n ? (0, r.jsx)(n, { ...e, children: (0, r.jsx)(a, { ...e }) }) : a(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => o, x: () => d });
      var s = t(8101);
      const r = {},
        i = s.createContext(r);
      function o(e) {
        const n = s.useContext(i);
        return s.useMemo(
          function () {
            return 'function' == typeof e ? e(n) : { ...n, ...e };
          },
          [n, e],
        );
      }
      function d(e) {
        let n;
        return (
          (n = e.disableParentContext
            ? 'function' == typeof e.components
              ? e.components(r)
              : e.components || r
            : o(e.components)),
          s.createElement(i.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
