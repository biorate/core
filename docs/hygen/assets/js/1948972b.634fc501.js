'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [393],
  {
    5894(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => c,
          contentTitle: () => i,
          default: () => l,
          frontMatter: () => a,
          metadata: () => r,
          toc: () => d,
        });
      const r = JSON.parse(
        '{"id":"content-transforms","title":"content-transforms","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/content-transforms.md","sourceDirName":".","slug":"/content-transforms","permalink":"/core/hygen/docs/content-transforms","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"glob-batch","permalink":"/core/hygen/docs/glob-batch"},"next":{"title":"conditional-skip","permalink":"/core/hygen/docs/conditional-skip"}}',
      );
      var o = t(5105),
        s = t(6260);
      const a = {},
        i = 'Content transforms',
        c = {},
        d = [{ value: 'Attribution', id: 'attribution', level: 2 }];
      function h(e) {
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
              ],
            }),
            '\n',
            (0, o.jsx)(n.header, {
              children: (0, o.jsx)(n.h1, {
                id: 'content-transforms',
                children: 'Content transforms',
              }),
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Besides helpers, the config file can declare a ',
                (0, o.jsx)(n.code, { children: 'transforms' }),
                ' namespace: named\npost-processors that run over the rendered template content before it is written or\ninjected. Each transform is a function ',
                (0, o.jsx)(n.code, {
                  children: '(content, locals) => string | Promise<string>',
                }),
                ' \u2014\n',
                (0, o.jsx)(n.code, { children: 'locals' }),
                ' carries the same locals the template was rendered with, and returning a promise\nis supported, so async formatters work too.',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// .hygen.js\nconst prettier = require('prettier');\n\nmodule.exports = {\n  transforms: {\n    prettier: (content, locals) => prettier.format(content, { parser: 'typescript' }),\n  },\n};\n",
              }),
            }),
            '\n',
            (0, o.jsxs)(n.blockquote, {
              children: [
                '\n',
                (0, o.jsxs)(n.p, {
                  children: [
                    (0, o.jsx)(n.strong, { children: 'Note:' }),
                    ' as with helpers, the library must be an installed dependency of the project\nwhere ',
                    (0, o.jsx)(n.code, { children: 'hygen' }),
                    ' runs.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Opt a template in with the ',
                (0, o.jsx)(n.code, { children: 'transform:' }),
                ' frontmatter attribute, naming the transform to\napply:',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-yaml',
                children:
                  '---\nto: src/gen/{{ name }}.ts\ntransform: prettier\n---\nexport const <%= name %> = <%= value %>;\n',
              }),
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Several transforms can be chained left-to-right with ',
                (0, o.jsx)(n.code, { children: '|' }),
                ' (whitespace around the names is\ntrimmed), each receiving the output of the previous one:',
              ],
            }),
            '\n',
            (0, o.jsx)(n.pre, {
              children: (0, o.jsx)(n.code, {
                className: 'language-yaml',
                children: 'transform: strip-comments | prettier\n',
              }),
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Transforms run for every file-creating action \u2014 ',
                (0, o.jsx)(n.code, { children: 'add' }),
                ', ',
                (0, o.jsx)(n.code, { children: 'inject' }),
                ' and ',
                (0, o.jsx)(n.code, { children: 'mirror' }),
                ' targets\nalike. Two failure/edge modes to be aware of:',
              ],
            }),
            '\n',
            (0, o.jsxs)(n.ul, {
              children: [
                '\n',
                (0, o.jsxs)(n.li, {
                  children: [
                    'Referencing a name that is not declared under ',
                    (0, o.jsx)(n.code, { children: 'transforms' }),
                    ' fails the run with an\n',
                    (0, o.jsx)(n.code, { children: 'UnknownTransformError' }),
                    '.',
                  ],
                }),
                '\n',
                (0, o.jsxs)(n.li, {
                  children: [
                    (0, o.jsx)(n.code, { children: 'transform:' }),
                    ' on a template whose only action is ',
                    (0, o.jsx)(n.code, { children: 'sh:' }),
                    ' does nothing (there is no content\nto post-process) and produces a warning.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, o.jsxs)(n.p, {
              children: [
                'Templates without a ',
                (0, o.jsx)(n.code, { children: 'transform:' }),
                ' attribute are rendered exactly as before.',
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
    6260(e, n, t) {
      t.d(n, { R: () => a, x: () => i });
      var r = t(8101);
      const o = {},
        s = r.createContext(o);
      function a(e) {
        const n = r.useContext(s);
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
              ? e.components(o)
              : e.components || o
            : a(e.components)),
          r.createElement(s.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
