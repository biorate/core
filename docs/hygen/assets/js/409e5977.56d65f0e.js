'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [993],
  {
    2278(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => a,
          contentTitle: () => c,
          default: () => l,
          frontMatter: () => s,
          metadata: () => r,
          toc: () => h,
        });
      const r = JSON.parse(
        '{"id":"interactive-picker","title":"interactive-picker","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/interactive-picker.md","sourceDirName":".","slug":"/interactive-picker","permalink":"/core/hygen/docs/interactive-picker","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"conditional-skip","permalink":"/core/hygen/docs/conditional-skip"},"next":{"title":"extensibility","permalink":"/core/hygen/docs/extensibility"}}',
      );
      var i = t(5105),
        o = t(6260);
      const s = {},
        c = 'Interactive picker',
        a = {},
        h = [{ value: 'Attribution', id: 'attribution', level: 2 }];
      function d(e) {
        const n = {
          a: 'a',
          blockquote: 'blockquote',
          code: 'code',
          h1: 'h1',
          h2: 'h2',
          header: 'header',
          li: 'li',
          ol: 'ol',
          p: 'p',
          pre: 'pre',
          strong: 'strong',
          ...(0, o.R)(),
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
                id: 'interactive-picker',
                children: 'Interactive picker',
              }),
            }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                'Run ',
                (0, i.jsx)(n.code, { children: 'hygen' }),
                ' with no positional arguments in a terminal and it offers a two-level picker\ninstead of an error:',
              ],
            }),
            '\n',
            (0, i.jsxs)(n.ol, {
              children: [
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    'choose a ',
                    (0, i.jsx)(n.strong, { children: 'generator' }),
                    ' \u2014 every top-level directory of ',
                    (0, i.jsx)(n.code, { children: '_templates' }),
                    ' that contains at least\none action is listed;',
                  ],
                }),
                '\n',
                (0, i.jsxs)(n.li, {
                  children: [
                    'choose an ',
                    (0, i.jsx)(n.strong, { children: 'action' }),
                    ' \u2014 every action directory of the chosen generator is listed.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                'The run then proceeds exactly as if you had typed ',
                (0, i.jsx)(n.code, { children: 'hygen <generator> <action>' }),
                '; all flags\n(',
                (0, i.jsx)(n.code, { children: '--keep-going' }),
                ', data options, \u2026) keep working:',
              ],
            }),
            '\n',
            (0, i.jsx)(n.pre, {
              children: (0, i.jsx)(n.code, {
                className: 'language-bash',
                children:
                  '$ hygen\n? Which generator? \u203a mailer\n? Which action? \u203a new\nLoaded templates: _templates/mailer/new\n...\n',
              }),
            }),
            '\n',
            (0, i.jsxs)(n.p, {
              children: [
                'In a non-interactive environment (CI, piped stdio) the picker never launches: the run fails\nfast with the usual missing-arguments error plus a hint that the picker requires a terminal \u2014\nscripts depending on that exit code keep working. Embedders can control this explicitly with\nthe ',
                (0, i.jsx)(n.code, { children: 'interactive' }),
                ' option in ',
                (0, i.jsx)(n.code, { children: 'RunnerConfig' }),
                ' (',
                (0, i.jsx)(n.code, { children: 'true' }),
                ' forces the picker, ',
                (0, i.jsx)(n.code, { children: 'false' }),
                ' disables it,\nabsent auto-detects the TTY).',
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
      function l(e = {}) {
        const { wrapper: n } = { ...(0, o.R)(), ...e.components };
        return n ? (0, i.jsx)(n, { ...e, children: (0, i.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => s, x: () => c });
      var r = t(8101);
      const i = {},
        o = r.createContext(i);
      function s(e) {
        const n = r.useContext(o);
        return r.useMemo(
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
              ? e.components(i)
              : e.components || i
            : s(e.components)),
          r.createElement(o.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
