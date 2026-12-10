'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [777],
  {
    2755(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => c,
          contentTitle: () => d,
          default: () => h,
          frontMatter: () => o,
          metadata: () => s,
          toc: () => a,
        });
      const s = JSON.parse(
        '{"id":"conditional-skip","title":"conditional-skip","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/conditional-skip.md","sourceDirName":".","slug":"/conditional-skip","permalink":"/core/hygen/docs/conditional-skip","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"content-transforms","permalink":"/core/hygen/docs/content-transforms"},"next":{"title":"interactive-picker","permalink":"/core/hygen/docs/interactive-picker"}}',
      );
      var i = t(5105),
        r = t(6260);
      const o = {},
        d = 'Conditional action skipping',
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
          ...(0, r.R)(),
          ...e.components,
        };
        return (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, i.jsxs)(n.p, {
                  children: [
                    'Part of ',
                    (0, i.jsx)(n.strong, { children: '@biorate/hygen' }),
                    ' \u2014 a fork of ',
                    (0, i.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen',
                      children: 'jondot/hygen',
                    }),
                    ' (v6.2.11, MIT), adapted to the ',
                    (0, i.jsx)(n.code, { children: '@biorate/*' }),
                    " monorepo. Rewritten for this fork's semantics; see ",
                    (0, i.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                    '.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, i.jsx)(n.header, {
              children: (0, i.jsx)(n.h1, {
                id: 'conditional-action-skipping',
                children: 'Conditional action skipping',
              }),
            }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                'A template can decide at render time whether it should run at all. Declare ',
                (0, i.jsx)(n.code, { children: 'skip:' }),
                ' in the\nfrontmatter; it is rendered with the same locals as the rest of the template, and a truthy\nresult skips the action \u2014 ',
                (0, i.jsx)(n.strong, { children: 'no operation executes' }),
                ' (nothing is written, injected or run in a\nshell), and the run records the action as ',
                (0, i.jsx)(n.code, { children: 'skipped' }),
                ':',
              ],
            }),
            '\n',
            (0, i.jsx)(n.pre, {
              children: (0, i.jsx)(n.code, {
                className: 'language-yaml',
                children:
                  '---\nto: test/<%= name %>.spec.js\nskip: <% if (wantTests) { %>false<% } else { %>no tests requested<% } %>\n---\n',
              }),
            }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                'Run with ',
                (0, i.jsx)(n.code, { children: '--wantTests' }),
                ' and the file is created; without it the action is skipped and the log\nreads ',
                (0, i.jsx)(n.code, { children: 'skipped: no tests requested' }),
                '.',
              ],
            }),
            '\n',
            (0, i.jsx)(n.p, {
              children:
                'Because templates render to strings, the boolean spellings are recognised case-insensitively\nand trimmed:',
            }),
            '\n',
            (0, i.jsxs)(n.table, {
              children: [
                (0, i.jsx)(n.thead, {
                  children: (0, i.jsxs)(n.tr, {
                    children: [
                      (0, i.jsxs)(n.th, {
                        children: [
                          'Rendered ',
                          (0, i.jsx)(n.code, { children: 'skip:' }),
                          ' value',
                        ],
                      }),
                      (0, i.jsx)(n.th, { children: 'Result' }),
                    ],
                  }),
                }),
                (0, i.jsxs)(n.tbody, {
                  children: [
                    (0, i.jsxs)(n.tr, {
                      children: [
                        (0, i.jsxs)(n.td, {
                          children: [
                            'empty string, ',
                            (0, i.jsx)(n.code, { children: 'false' }),
                            ', ',
                            (0, i.jsx)(n.code, { children: "'false'" }),
                          ],
                        }),
                        (0, i.jsx)(n.td, { children: 'the action runs normally' }),
                      ],
                    }),
                    (0, i.jsxs)(n.tr, {
                      children: [
                        (0, i.jsxs)(n.td, {
                          children: [
                            (0, i.jsx)(n.code, { children: 'true' }),
                            ', ',
                            (0, i.jsx)(n.code, { children: "'true'" }),
                          ],
                        }),
                        (0, i.jsx)(n.td, { children: 'skipped, no reason logged' }),
                      ],
                    }),
                    (0, i.jsxs)(n.tr, {
                      children: [
                        (0, i.jsx)(n.td, { children: 'any other non-empty string' }),
                        (0, i.jsx)(n.td, {
                          children: 'skipped, that string is logged as the reason',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            '\n',
            (0, i.jsx)(n.p, { children: 'Notes:' }),
            '\n',
            (0, i.jsxs)(n.ul, {
              children: [
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    (0, i.jsx)(n.strong, { children: 'Works on every action kind' }),
                    ' \u2014 file ',
                    (0, i.jsx)(n.code, { children: 'add' }),
                    ', ',
                    (0, i.jsx)(n.code, { children: 'glob' }),
                    ' batches (the whole batch is skipped),\n',
                    (0, i.jsx)(n.code, { children: 'inject' }),
                    ', ',
                    (0, i.jsx)(n.code, { children: 'echo' }),
                    ', ',
                    (0, i.jsx)(n.code, { children: 'sh' }),
                    ' and ',
                    (0, i.jsx)(n.code, { children: 'setup' }),
                    '. A skipped ',
                    (0, i.jsx)(n.code, { children: 'sh:' }),
                    ' action never spawns a shell.',
                  ],
                }),
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    (0, i.jsx)(n.strong, { children: 'Transforms do not run' }),
                    ' for a skipped action (the body is never produced), so a\n',
                    (0, i.jsx)(n.code, { children: 'transform:' }),
                    ' naming an unregistered transform cannot fail a skipped action.',
                  ],
                }),
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    (0, i.jsx)(n.strong, { children: 'Skipped is not a failure' }),
                    ' \u2014 skipped actions never appear in ',
                    (0, i.jsx)(n.code, { children: 'failures' }),
                    ', never abort a\nfail-fast run, and never block later actions under ',
                    (0, i.jsx)(n.code, { children: '--keep-going' }),
                    '.',
                  ],
                }),
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    (0, i.jsxs)(n.strong, {
                      children: [
                        'Distinct from ',
                        (0, i.jsx)(n.code, { children: 'skipIfExists:' }),
                      ],
                    }),
                    ' \u2014 ',
                    (0, i.jsx)(n.code, { children: 'skipIfExists' }),
                    ' reacts to an existing target on disk;\n',
                    (0, i.jsx)(n.code, { children: 'skip:' }),
                    ' is decided purely by the rendered template, regardless of the filesystem.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, i.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                (0, i.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, i.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
                (0, i.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ' and the ',
                (0, i.jsx)(n.a, {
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
        const { wrapper: n } = { ...(0, r.R)(), ...e.components };
        return n ? (0, i.jsx)(n, { ...e, children: (0, i.jsx)(l, { ...e }) }) : l(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => o, x: () => d });
      var s = t(8101);
      const i = {},
        r = s.createContext(i);
      function o(e) {
        const n = s.useContext(r);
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
              ? e.components(i)
              : e.components || i
            : o(e.components)),
          s.createElement(r.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
