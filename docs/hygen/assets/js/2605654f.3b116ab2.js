'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [435],
  {
    9665(e, n, i) {
      i.r(n),
        i.d(n, {
          assets: () => d,
          contentTitle: () => o,
          default: () => a,
          frontMatter: () => l,
          metadata: () => s,
          toc: () => c,
        });
      const s = JSON.parse(
        '{"id":"ide-plugin","title":"ide-plugin","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/ide-plugin.md","sourceDirName":".","slug":"/ide-plugin","permalink":"/core/hygen/docs/ide-plugin","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"standalone","permalink":"/core/hygen/docs/standalone"},"next":{"title":"redux","permalink":"/core/hygen/docs/redux"}}',
      );
      var t = i(5105),
        r = i(6260);
      const l = {},
        o = 'IntelliJ IDEA plugin',
        d = {},
        c = [
          { value: 'What the plugin provides', id: 'what-the-plugin-provides', level: 2 },
          { value: 'Requirements', id: 'requirements', level: 2 },
          { value: 'Installation', id: 'installation', level: 2 },
          { value: 'Configuration', id: 'configuration', level: 2 },
          { value: 'Links', id: 'links', level: 2 },
          { value: 'Attribution', id: 'attribution', level: 2 },
        ];
      function h(e) {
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
              ],
            }),
            '\n',
            (0, t.jsx)(n.header, {
              children: (0, t.jsx)(n.h1, {
                id: 'intellij-idea-plugin',
                children: 'IntelliJ IDEA plugin',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'Hygen templates (',
                (0, t.jsx)(n.code, { children: '.t' }),
                ' files) are plain text, so by default your IDE treats them as\nunmodelled files. The ',
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/biorate/idea-hygen-plugin',
                  children: 'biorate/idea-hygen-plugin',
                }),
                '\nadds syntax highlighting, validation, completion and host-language injection for\n',
                (0, t.jsx)(n.code, { children: '@biorate/hygen' }),
                ' templates.',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, {
              id: 'what-the-plugin-provides',
              children: 'What the plugin provides',
            }),
            '\n',
            (0, t.jsxs)(n.ul, {
              children: [
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Template recognition' }),
                    ' \u2014 a dedicated file type for hygen templates. The set of\nfilename patterns is configurable (default ',
                    (0, t.jsx)(n.code, { children: '*.t' }),
                    ', with presets ',
                    (0, t.jsx)(n.code, { children: '*.ejs.t' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: '*.tmpl' }),
                    ' and\ncustom globs available); changes apply live, without restarting the IDE.',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Syntax highlighting' }),
                    ' \u2014 YAML frontmatter (the ',
                    (0, t.jsx)(n.code, { children: '--- \u2026 ---' }),
                    ' block) and EJS tags in the\ntemplate body, with configurable colors (a colors settings page plus a preview scheme).',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Host-language injection' }),
                    ' \u2014 the template body gets highlighting and analysis for the\ntarget language (JS/TS etc.), determined from the extension in the ',
                    (0, t.jsx)(n.code, { children: 'to:' }),
                    ' frontmatter\nvalue (including when the path contains EJS interpolations).',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, {
                      children: 'JavaScript injection into EJS "islands"',
                    }),
                    ' \u2014 code inside ',
                    (0, t.jsx)(n.code, { children: '<% \u2026 %>' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: '<%= \u2026 %>' }),
                    ' and\ntheir trim variants gets full JS support: highlighting, error analysis and completion.\nReferences resolve through synthetic declarations (no false "unknown symbol"): ',
                    (0, t.jsx)(n.code, { children: 'h' }),
                    ',\ntemplate context variables, and helpers from the project hygen config\n(',
                    (0, t.jsx)(n.code, { children: '.hygen.js' }),
                    '/',
                    (0, t.jsx)(n.code, { children: '.hygen.cjs' }),
                    '/',
                    (0, t.jsx)(n.code, { children: '.hygen.mjs' }),
                    '/',
                    (0, t.jsx)(n.code, { children: '.hygen.ts' }),
                    '). All EJS islands of a template are\nanalyzed as a single JavaScript document, so braces or declarations spanning islands no\nlonger raise false errors (and declarations from earlier islands are visible in later ones).',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Structural inspections' }),
                    ':',
                    '\n',
                    (0, t.jsxs)(n.ul, {
                      children: [
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, { children: 'Unknown frontmatter key' }),
                            ' (warning) \u2014 an unknown frontmatter key against the\n',
                            (0, t.jsx)(n.code, { children: '@biorate/hygen' }),
                            " fork's key set: ",
                            (0, t.jsx)(n.code, { children: 'to' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'inject' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'sh' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'before' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'after' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'prepend' }),
                            ',\n',
                            (0, t.jsx)(n.code, { children: 'append' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'at_line' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'skip_if' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'skip_if_not' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'create_if_missing' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'replace' }),
                            ',\n',
                            (0, t.jsx)(n.code, { children: 'unless_exists' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'local' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'setup' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'force' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'message' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'echo' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'spinner' }),
                            ',\n',
                            (0, t.jsx)(n.code, { children: 'sh_ignore_exit' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'mode' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'verbose' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'from' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'eof_last' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'mirror' }),
                            ';',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, {
                              children: 'Unterminated frontmatter block',
                            }),
                            ' / ',
                            (0, t.jsx)(n.em, { children: 'Unterminated EJS tag' }),
                            ' (error);',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, {
                              children: 'Mutually exclusive inject and replace',
                            }),
                            ' (error);',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, {
                              children: 'Anchor option without inject mode',
                            }),
                            ' (warning) \u2014 anchor options (',
                            (0, t.jsx)(n.code, { children: 'before' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'after' }),
                            ',\n',
                            (0, t.jsx)(n.code, { children: 'prepend' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'append' }),
                            ', ',
                            (0, t.jsx)(n.code, { children: 'at_line' }),
                            ') without ',
                            (0, t.jsx)(n.code, { children: 'inject' }),
                            ' mode;',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, { children: 'EJS tags in hook file' }),
                            ' (warning) \u2014 ',
                            (0, t.jsx)(n.code, { children: 'prompt.js' }),
                            '/',
                            (0, t.jsx)(n.code, { children: 'index.js' }),
                            '/',
                            (0, t.jsx)(n.code, { children: 'prompt.ts' }),
                            '/',
                            (0, t.jsx)(n.code, { children: 'index.ts' }),
                            ',\nwhere the engine does not process them;',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, {
                              children: 'Setup value without owner/repo',
                            }),
                            ' (warning) \u2014 a ',
                            (0, t.jsx)(n.code, { children: 'setup:' }),
                            ' value without the\n',
                            (0, t.jsx)(n.code, { children: 'owner/repo' }),
                            ' reference shape the engine expects (it throws ',
                            (0, t.jsx)(n.code, { children: 'SetupRepositoryError' }),
                            ');',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            (0, t.jsx)(n.em, { children: 'From file not found' }),
                            ' (warning) \u2014 a ',
                            (0, t.jsx)(n.code, { children: 'from:' }),
                            ' value whose file does not exist relative\nto the nearest ',
                            (0, t.jsx)(n.code, { children: '_templates' }),
                            ' directory (silent when no ',
                            (0, t.jsx)(n.code, { children: '_templates' }),
                            ' is found).',
                          ],
                        }),
                        '\n',
                      ],
                    }),
                    '\n',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Completion' }),
                    " \u2014 frontmatter keys with descriptions of the fork's semantics; members of\nthe ",
                    (0, t.jsx)(n.code, { children: 'h' }),
                    ' object (',
                    (0, t.jsx)(n.code, { children: 'h.changeCase.*' }),
                    ' \u2014 40 methods, ',
                    (0, t.jsx)(n.code, { children: 'h.inflection.*' }),
                    ' \u2014 16 methods, plus\n',
                    (0, t.jsx)(n.code, { children: 'h.capitalize' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: 'h.path' }),
                    ' and others); template context variables, including the engine\nspec-variables ',
                    (0, t.jsx)(n.code, { children: 'ts' }),
                    ' (run timestamp) and ',
                    (0, t.jsx)(n.code, { children: '_' }),
                    ' (positional CLI arguments). That is 25\nfrontmatter keys and 56 ',
                    (0, t.jsx)(n.code, { children: 'h' }),
                    ' members in total.',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    (0, t.jsx)(n.strong, { children: 'Template context' }),
                    ' \u2014 the plugin understands which variables are available in a\ntemplate: engine defaults (',
                    (0, t.jsx)(n.code, { children: 'name' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: 'Name' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: 'names' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: 'Names' }),
                    ', plus the spec-variables\n',
                    (0, t.jsx)(n.code, { children: 'ts' }),
                    ' and ',
                    (0, t.jsx)(n.code, { children: '_' }),
                    '), ',
                    (0, t.jsx)(n.code, { children: 'localsDefaults' }),
                    ' from the project hygen config, variables requested in\nprompt hooks, and variables declared in the template itself.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'requirements', children: 'Requirements' }),
            '\n',
            (0, t.jsxs)(n.ul, {
              children: [
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'IntelliJ IDEA ',
                    (0, t.jsx)(n.strong, { children: '2024.3+' }),
                    ' (',
                    (0, t.jsx)(n.code, { children: 'since-build 243' }),
                    ').',
                    '\n',
                    (0, t.jsxs)(n.ul, {
                      children: [
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            'Basic features (highlighting, inspections, frontmatter completion) work in\n',
                            (0, t.jsx)(n.strong, { children: 'Community Edition' }),
                            '.',
                          ],
                        }),
                        '\n',
                        (0, t.jsxs)(n.li, {
                          children: [
                            'JavaScript/TypeScript injection (into the template body and EJS islands) requires\n',
                            (0, t.jsx)(n.strong, { children: 'IDEA Ultimate' }),
                            ' \u2014 it relies on the JavaScript plugin.',
                          ],
                        }),
                        '\n',
                      ],
                    }),
                    '\n',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'The plugin is built from source: it is ',
                    (0, t.jsx)(n.strong, {
                      children: 'not yet published on the Marketplace',
                    }),
                    '.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'installation', children: 'Installation' }),
            '\n',
            (0, t.jsx)(n.p, { children: 'Build the plugin:' }),
            '\n',
            (0, t.jsx)(n.pre, {
              children: (0, t.jsx)(n.code, {
                className: 'language-bash',
                children: './gradlew buildPlugin\n',
              }),
            }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                'The artifact appears in ',
                (0, t.jsx)(n.code, {
                  children: 'build/distributions/idea-hygen-plugin-<version>.zip',
                }),
                '. In the IDE\nchoose ',
                (0, t.jsx)(n.strong, {
                  children:
                    'Settings \u2192 Plugins \u2192 \u2699 \u2192 Install Plugin from Disk\u2026',
                }),
                " and pick the zip.\nAlternatively, unpack the zip and copy the plugin directory into the IDE's plugins folder,\nthen restart the IDE.",
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'configuration', children: 'Configuration' }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.strong, {
                  children: 'Settings \u2192 Tools \u2192 Hygen Templates',
                }),
                ':',
              ],
            }),
            '\n',
            (0, t.jsxs)(n.ul, {
              children: [
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'An editable list of filename patterns for hygen templates, with presets ',
                    (0, t.jsx)(n.code, { children: '*.t' }),
                    ' (default),\n',
                    (0, t.jsx)(n.code, { children: '*.ejs.t' }),
                    ', ',
                    (0, t.jsx)(n.code, { children: '*.tmpl' }),
                    ', plus any custom patterns; input is validated and changes apply\nimmediately, without restarting the IDE.',
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'Files inside ',
                    (0, t.jsx)(n.code, { children: '_templates/**' }),
                    ' (within an action folder) are ',
                    (0, t.jsx)(n.strong, { children: 'all' }),
                    ' considered templates,\nexcept ',
                    (0, t.jsx)(n.code, { children: 'prompt.js' }),
                    ' / ',
                    (0, t.jsx)(n.code, { children: 'index.js' }),
                    ' / ',
                    (0, t.jsx)(n.code, { children: 'prompt.ts' }),
                    ' / ',
                    (0, t.jsx)(n.code, { children: 'index.ts' }),
                    " \u2014 those stay ordinary JS/TS\nfiles (hook files). This matches the engine's own behavior.",
                  ],
                }),
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'The default pattern ',
                    (0, t.jsx)(n.code, { children: '*.t' }),
                    ' claims the ',
                    (0, t.jsx)(n.code, { children: '.t' }),
                    ' extension IDE-wide \u2014 if you have other ',
                    (0, t.jsx)(n.code, { children: '.t' }),
                    '\nfiles, narrow the pattern list.',
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'links', children: 'Links' }),
            '\n',
            (0, t.jsxs)(n.ul, {
              children: [
                '\n',
                (0, t.jsxs)(n.li, {
                  children: [
                    'Plugin repository: ',
                    (0, t.jsx)(n.a, {
                      href: 'https://github.com/biorate/idea-hygen-plugin',
                      children: 'biorate/idea-hygen-plugin',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, t.jsx)(n.h2, { id: 'attribution', children: 'Attribution' }),
            '\n',
            (0, t.jsxs)(n.p, {
              children: [
                (0, t.jsx)(n.code, { children: '@biorate/hygen' }),
                ' is a fork of ',
                (0, t.jsx)(n.a, {
                  href: 'https://github.com/jondot/hygen',
                  children: 'jondot/hygen',
                }),
                ' (v6.2.11,\nMIT); original work \xa9 Dotan Nahum, fork adaptations \xa9 Leonid Levkin. See\n',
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
      function a(e = {}) {
        const { wrapper: n } = { ...(0, r.R)(), ...e.components };
        return n ? (0, t.jsx)(n, { ...e, children: (0, t.jsx)(h, { ...e }) }) : h(e);
      }
    },
    6260(e, n, i) {
      i.d(n, { R: () => l, x: () => o });
      var s = i(8101);
      const t = {},
        r = s.createContext(t);
      function l(e) {
        const n = s.useContext(r);
        return s.useMemo(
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
              ? e.components(t)
              : e.components || t
            : l(e.components)),
          s.createElement(r.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
