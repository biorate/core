'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [778],
  {
    9079(e, n, a) {
      a.r(n),
        a.d(n, {
          assets: () => c,
          contentTitle: () => i,
          default: () => l,
          frontMatter: () => o,
          metadata: () => s,
          toc: () => h,
        });
      const s = JSON.parse(
        '{"id":"packages","title":"packages","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/packages.md","sourceDirName":".","slug":"/packages","permalink":"/core/hygen/docs/packages","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"faq","permalink":"/core/hygen/docs/faq"},"next":{"title":"create","permalink":"/core/hygen/docs/create"}}',
      );
      var t = a(5105),
        r = a(6260);
      const o = {},
        i = 'Packages',
        c = {},
        h = [
          { value: 'Sharing in the monorepo', id: 'sharing-in-the-monorepo', level: 2 },
          {
            value: 'Installing an upstream package',
            id: 'installing-an-upstream-package',
            level: 2,
          },
          { value: 'Installing from GitHub', id: 'installing-from-github', level: 2 },
          { value: 'Name clashes', id: 'name-clashes', level: 2 },
          { value: 'Attribution', id: 'attribution', level: 2 },
        ];
      function d(e) {
        const n = {
          a: 'a',
          blockquote: 'blockquote',
          code: 'code',
          em: 'em',
          h1: 'h1',
          h2: 'h2',
          header: 'header',
          li: 'li',
          p: 'p',
          pre: 'pre',
          strong: 'strong',
          ul: 'ul',
          ...(0, r.R)(),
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
                      href: 'https://github.com/jondot/hygen/blob/master/docs/packages.md',
                      children: 'Upstream packages guide',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.header, {
              children: (0, t.jsx)(n.h1, { id: 'packages', children: 'Packages' }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'Sharing generators across projects and across teams can be done simply by copying your\n',
                (0, t.jsx)(n.code, { children: '_templates' }),
                ' folder wherever you need it. Because ',
                (0, t.jsx)(n.code, { children: 'hygen' }),
                ' templates are checked in and\ncollaborate like code, this is the most robust form of sharing \u2014 the templates live next to\nthe code that consumes them and evolve in the same branch.',
              ],
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'The upstream ecosystem also offers a ',
                (0, t.jsx)(n.em, { children: 'package' }),
                ' mechanism: a compiled set of generators\npublished as a node module that you install and share. The ',
                (0, t.jsx)(n.code, { children: 'hygen-add' }),
                ' tool (part of the\nupstream ',
                (0, t.jsx)(n.code, { children: 'hygen' }),
                ' toolbelt, ',
                (0, t.jsx)(n.strong, { children: 'not' }),
                ' bundled in this fork) reads a package and copies its\ngenerators into your local ',
                (0, t.jsx)(n.code, { children: '_templates' }),
                ' directory.',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, {
              id: 'sharing-in-the-monorepo',
              children: 'Sharing in the monorepo',
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'For ',
                (0, t.jsx)(n.code, { children: '@biorate/*' }),
                ' and the monorepo, the idiomatic approach is to keep generators in a\nproject-local ',
                (0, t.jsx)(n.code, { children: '_templates' }),
                ' folder and either:',
              ],
            }),
            '\n',
            (0, t.jsxs)(n.ul, {
              children: [
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Copy the folder' }),
                    " \u2014 pull a team's ",
                    (0, t.jsx)(n.code, { children: '_templates' }),
                    " into your project and commit it; you can\ntweak the generator to your team's preference.",
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsxs)(n.strong, {
                      children: [
                        'Point ',
                        (0, t.jsx)(n.code, { children: 'HYGEN_TMPLS' }),
                        ' at a shared folder',
                      ],
                    }),
                    ' \u2014 ',
                    (0, t.jsx)(n.a, {
                      href: './generators#templates-location',
                      children: 'templates location',
                    }),
                    '\nlets a script reference a shared template root without copying.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, {
              id: 'installing-an-upstream-package',
              children: 'Installing an upstream package',
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.code, { children: 'hygen-add' }),
                ' installs a published ',
                (0, t.jsx)(n.code, { children: 'hygen-<name>' }),
                ' module. Install the tool first:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: 'npm install -g hygen-add\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'Then, for a module called ',
                (0, t.jsx)(n.code, { children: 'hygen-acme-generators' }),
                ', run it without the ',
                (0, t.jsx)(n.code, { children: 'hygen-' }),
                ' prefix:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen-add acme-generators\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'This installs the ',
                (0, t.jsx)(n.code, { children: 'acme-generators' }),
                " package, pins it, and copies its generators into your\ncurrent project's ",
                (0, t.jsx)(n.code, { children: '_templates' }),
                ' directory. Copying is deliberate: it is more resilient than\nreferencing something that can change unexpectedly.',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, {
              id: 'installing-from-github',
              children: 'Installing from GitHub',
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.code, { children: 'hygen-add' }),
                ' can install directly from a GitHub URL, inferring the package name from the\nrepository URL:',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen-add https://github.com/acme/acme-generators\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'If the URL does not reveal the name, specify it manually (the package ',
                (0, t.jsx)(n.code, { children: 'name' }),
                ' in its\n',
                (0, t.jsx)(n.code, { children: 'package.json' }),
                '):',
              ],
            }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen-add https://github.com/acme/archive --name acme-generators\n',
              }),
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'name-clashes', children: 'Name clashes' }),
            '\n',
            (0, t.jsx)(n.p, { children: 'Prefix packages to avoid clashes:' }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen-add acme-react\nhygen-add awesome-react --prefix awsm\n',
              }),
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                "This page is the fork's adaptation of the upstream ",
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen/blob/master/docs/packages.md',
                  children: 'packages',
                }),
                '\nguide; ',
                (0, t.jsx)(n.code, { children: 'hygen-add' }),
                ' and ',
                (0, t.jsx)(n.code, { children: 'hygen-create' }),
                ' are upstream ecosystem tools and are ',
                (0, t.jsx)(n.strong, { children: 'not' }),
                ' shipped\nwith this fork. ',
                (0, t.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                '\n(v6.2.11, MIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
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
        const { wrapper: n } = { ...(0, r.R)(), ...e.components };
        return n ? (0, t.jsx)(n, { ...e, children: (0, t.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, a) {
      a.d(n, { R: () => o, x: () => i });
      var s = a(8101);
      const t = {},
        r = s.createContext(t);
      function o(e) {
        const n = s.useContext(r);
        return s.useMemo(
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
            : o(e.components)),
          s.createElement(r.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
