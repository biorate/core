'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [875],
  {
    6320(e, n, t) {
      t.r(n),
        t.d(n, {
          assets: () => l,
          contentTitle: () => a,
          default: () => h,
          frontMatter: () => o,
          metadata: () => r,
          toc: () => c,
        });
      const r = JSON.parse(
        '{"id":"quick-start","title":"quick-start","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/quick-start.md","sourceDirName":".","slug":"/quick-start","permalink":"/core/hygen/docs/quick-start","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","next":{"title":"prompts","permalink":"/core/hygen/docs/prompts"}}',
      );
      var s = t(5105),
        i = t(6260);
      const o = {},
        a = 'Quick start',
        l = {},
        c = [
          { value: 'Installing the CLI', id: 'installing-the-cli', level: 2 },
          { value: 'Running a generator', id: 'running-a-generator', level: 2 },
          {
            value: 'Bootstrapping your project',
            id: 'bootstrapping-your-project',
            level: 2,
          },
          { value: 'Testing a run dry', id: 'testing-a-run-dry', level: 2 },
          { value: 'Checking the version', id: 'checking-the-version', level: 2 },
          { value: 'Getting help', id: 'getting-help', level: 2 },
          { value: 'Templates location', id: 'templates-location', level: 2 },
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
          p: 'p',
          pre: 'pre',
          strong: 'strong',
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
                      href: 'https://github.com/jondot/hygen/blob/master/docs/quick-start.md',
                      children: 'Upstream quick start',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsx)(n.header, {
              children: (0, s.jsx)(n.h1, { id: 'quick-start', children: 'Quick start' }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' is a project-local code generator: it turns files in a ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                ' folder into\ngenerated output (new files, injections into existing files, shell commands). This page\ncovers installing the CLI, bootstrapping a project and generating your first output; the\nfull template reference is in ',
                (0, s.jsx)(n.a, { href: './templates', children: 'templates' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'installing-the-cli',
              children: 'Installing the CLI',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The fork is published on npm as ',
                (0, s.jsx)(n.code, { children: '@biorate/hygen' }),
                '. Install it globally, or run it without\ninstalling:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'npm i -g @biorate/hygen\n# or, without installing\nnpx @biorate/hygen ...\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The binary is named ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                '. When installed globally it is on your ',
                (0, s.jsx)(n.code, { children: 'PATH' }),
                '; when run via\n',
                (0, s.jsx)(n.code, { children: 'npx' }),
                ' you use the full package name.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'running-a-generator',
              children: 'Running a generator',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A generator is invoked with a ',
                (0, s.jsx)(n.code, { children: 'GENERATOR ACTION' }),
                ' pair. The folder in ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                ' maps to\nthe command: ',
                (0, s.jsx)(n.code, { children: '_templates/mailer/new/' }),
                ' is the ',
                (0, s.jsx)(n.code, { children: 'mailer new' }),
                ' generator.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen mailer new [NAME]\n      |      ^ action\n      `------- generator\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A name is passed positionally as the ',
                (0, s.jsx)(n.code, { children: 'NAME' }),
                ' argument (optionally a comma list \u2014 see\n',
                (0, s.jsx)(n.a, {
                  href: './generators#multiple-actions-and-names-in-one-run',
                  children: 'Multiple actions and names in one run',
                }),
                '):',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new autumn-newsletter\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The ',
                (0, s.jsx)(n.code, { children: '--name' }),
                ' flag is removed in this fork; use the positional argument (see\n',
                (0, s.jsx)(n.a, { href: '/', children: 'Differences from upstream' }),
                ').',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'bootstrapping-your-project',
              children: 'Bootstrapping your project',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen init self' }),
                ' copies two starter generators (',
                (0, s.jsx)(n.code, { children: 'generator new' }),
                ' and\n',
                (0, s.jsx)(n.code, { children: 'generator with-prompt' }),
                ') into a project-local ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                ' folder:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'cd your-project\nhygen init self\n#       added: _templates/generator/with-prompt/hello.ejs.t\n#       added: _templates/generator/with-prompt/prompt.js\n#       added: _templates/generator/new/hello.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.p, {
              children: 'With the starter generators in place, create and use your own:',
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen generator new mygen\n#       added: _templates/mygen/new/hello.ejs.t\n\nhygen mygen new\n#       added: app/hello.js\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The starter ',
                (0, s.jsx)(n.code, { children: 'generator new' }),
                ' template is itself copied into your project (not bundled), so\nyou can tweak how new generators are created for your team. Because templates are\ngenerated by ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ', they are checked in and reviewed like any other code.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'testing-a-run-dry', children: 'Testing a run dry' }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: '--dry' }),
                ' renders and validates every action but saves nothing (and runs no shell command).\nUse it to preview what a generator will do before committing it:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen mailer new test --dry\n# [no files written, no shell commands run]\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'checking-the-version',
              children: 'Checking the version',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: '--version' }),
                ' (or ',
                (0, s.jsx)(n.code, { children: '-v' }),
                ') prints ',
                (0, s.jsx)(n.code, { children: 'Hygen v<version>' }),
                ' and exits ',
                (0, s.jsx)(n.code, { children: '0' }),
                ' without needing a generator\nor action:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen --version\nHygen v0.0.1\n\nhygen -v\nHygen v0.0.1\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'getting-help', children: 'Getting help' }),
            '\n',
            (0, s.jsx)(n.p, {
              children:
                'With no arguments, or with an unknown generator/action, the CLI prints the available\nactions and exits non-zero:',
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen\n# Hygen v0.0.1\n# Available actions:\n# generator: new, with-prompt\n# mailer: new\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: '-h' }),
                ' / ',
                (0, s.jsx)(n.code, { children: '--help' }),
                ' prints the usage text:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen -h\n# Usage:\n#   hygen [option] GENERATOR ACTION[,ACTION...] [NAME[,NAME...]] [data-options]\n#\n# Options:\n#   -h, --help # Show this message and quit\n#   --dry      # Perform a dry run.  Files will be generated but not saved.\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'templates-location',
              children: 'Templates location',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Templates are found by walking up the directory tree from the current working directory\nfor a ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                ' folder. The ',
                (0, s.jsx)(n.code, { children: 'HYGEN_TMPLS' }),
                ' environment variable overrides local lookup\n(see ',
                (0, s.jsx)(n.a, {
                  href: './generators#templates-location',
                  children: 'templates location',
                }),
                '); in the embeddable API the\nlocation is set via the ',
                (0, s.jsx)(n.code, { children: 'RunnerConfig' }),
                ' (see ',
                (0, s.jsx)(n.a, { href: './extensibility', children: 'extensibility' }),
                ').',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                "That's the 30-second tour. Continue with the full reference in ",
                (0, s.jsx)(n.a, { href: './templates', children: 'templates' }),
                ' and\n',
                (0, s.jsx)(n.a, { href: './generators', children: 'generators' }),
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
        const { wrapper: n } = { ...(0, i.R)(), ...e.components };
        return n ? (0, s.jsx)(n, { ...e, children: (0, s.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, t) {
      t.d(n, { R: () => o, x: () => a });
      var r = t(8101);
      const s = {},
        i = r.createContext(s);
      function o(e) {
        const n = r.useContext(i);
        return r.useMemo(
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
              ? e.components(s)
              : e.components || s
            : o(e.components)),
          r.createElement(i.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
