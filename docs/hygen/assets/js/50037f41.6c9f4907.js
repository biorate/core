'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [481],
  {
    543(e, n, r) {
      r.r(n),
        r.d(n, {
          assets: () => d,
          contentTitle: () => a,
          default: () => l,
          frontMatter: () => i,
          metadata: () => t,
          toc: () => c,
        });
      const t = JSON.parse(
        '{"id":"standalone","title":"standalone","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/standalone.md","sourceDirName":".","slug":"/standalone","permalink":"/core/hygen/docs/standalone","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"create","permalink":"/core/hygen/docs/create"},"next":{"title":"ide-plugin","permalink":"/core/hygen/docs/ide-plugin"}}',
      );
      var o = r(5105),
        s = r(6260);
      const i = {},
        a = 'Standalone distribution',
        d = {},
        c = [
          { value: 'Running the CLI', id: 'running-the-cli', level: 2 },
          {
            value: 'Embedding in your own tooling',
            id: 'embedding-in-your-own-tooling',
            level: 2,
          },
          { value: 'Upstream binary releases', id: 'upstream-binary-releases', level: 2 },
          { value: 'Attribution', id: 'attribution', level: 2 },
        ];
      function h(e) {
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
        return (0, o.jsxs)(o.Fragment, {
          children: [
            (0, o.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, o.jsxs)(n.p, {
                  children: [
                    'Part of ',
                    (0, o.jsx)(n.strong, { children: '@biorate/hygen' }),
                    ' \u2014 a fork of ',
                    (0, o.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen',
                      children: 'jondot/hygen',
                    }),
                    ' (v6.2.11, MIT), adapted to the ',
                    (0, o.jsx)(n.code, { children: '@biorate/*' }),
                    " monorepo. Rewritten for this fork's semantics; see ",
                    (0, o.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                    '.',
                  ],
                }),
                '\n',
                (0, o.jsxs)(n.p, {
                  children: [
                    'Based on: ',
                    (0, o.jsx)(n.a, {
                      href: 'https://github.com/jondot/hygen/blob/master/docs/standalone.md',
                      children: 'Upstream standalone guide',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, o.jsx)(n.header, {
              children: (0, o.jsx)(n.h1, {
                id: 'standalone-distribution',
                children: 'Standalone distribution',
              }),
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'The upstream ',
                (0, o.jsx)(n.code, { children: 'hygen' }),
                ' project ships standalone binaries (Homebrew taps, GitHub release\nbinaries) for environments without Node.js. ',
                (0, o.jsx)(n.strong, {
                  children: 'This fork does not build standalone\nbinaries',
                }),
                ' \u2014 see ',
                (0, o.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                '. It is\ndistributed as an npm package, so Node.js is the runtime.',
              ],
            }),
            '\n',
            (0, o.jsx)(n.h2, { id: 'running-the-cli', children: 'Running the CLI' }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Install globally for a project-wide ',
                (0, o.jsx)(n.code, { children: 'hygen' }),
                ' binary:',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-bash',
                children: 'npm i -g @biorate/hygen\n',
              }),
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Or run without installing, using ',
                (0, o.jsx)(n.code, { children: 'npx' }),
                ':',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-bash',
                children: 'npx @biorate/hygen ...\n',
              }),
            }),
            '\n',
            (0, o.jsx)(n.p, {
              children:
                "For a shared toolchain, add it as a dev dependency in your project and invoke it via your\npackage manager's script runner:",
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-bash',
                children: 'pnpm add -D @biorate/hygen\npnpm hygen generator new mailer\n',
              }),
            }),
            '\n',
            (0, o.jsx)(n.h2, {
              id: 'embedding-in-your-own-tooling',
              children: 'Embedding in your own tooling',
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'If you are packaging ',
                (0, o.jsx)(n.code, { children: 'hygen' }),
                ' into your own software, a Docker image, or re-distributing it,\nthe recommended route is the embeddable ',
                (0, o.jsx)(n.code, { children: 'runner()' }),
                ' API rather than a standalone binary. See\n',
                (0, o.jsx)(n.a, { href: './extensibility', children: 'extensibility' }),
                ' for a ',
                (0, o.jsx)(n.code, { children: 'runner()' }),
                ' example, or consume it as an ordinary\nnpm dependency in your own CLI:',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-bash',
                children: 'pnpm add @biorate/hygen\n',
              }),
            }),
            '\n',
            (0, o.jsx)(n.h2, {
              id: 'upstream-binary-releases',
              children: 'Upstream binary releases',
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'The upstream project publishes pre-built binaries on the GitHub releases page for each major\nplatform. Those binaries are not produced by this fork; if you need a binary-only\ndistribution, build against the upstream ',
                (0, o.jsx)(n.code, { children: 'jondot/hygen' }),
                ' package instead. This page is kept\nas a fork of the upstream ',
                (0, o.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen/blob/master/docs/standalone.md',
                  children: 'standalone',
                }),
                '\nguide for provenance and for users who migrate from upstream.',
              ],
            }),
            '\n',
            (0, o.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                (0, o.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, o.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
                (0, o.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ' and the ',
                (0, o.jsx)(n.a, {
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
        const { wrapper: n } = { ...(0, s.R)(), ...e.components };
        return n ? (0, o.jsx)(n, { ...e, children: (0, o.jsx)(h, { ...e }) }) : h(e);
      }
    },
    6260(e, n, r) {
      r.d(n, { R: () => i, x: () => a });
      var t = r(8101);
      const o = {},
        s = t.createContext(o);
      function i(e) {
        const n = t.useContext(s);
        return t.useMemo(
          function () {
            return 'function' == typeof e ? e(n) : { ...n, ...e };
          },
          [n, e],
        );
      }
      function a(e) {
        let n;
        return (
          (n = e.disableParentContext
            ? 'function' == typeof e.components
              ? e.components(o)
              : e.components || o
            : i(e.components)),
          t.createElement(s.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
