'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [577],
  {
    2933(e, n, r) {
      r.r(n),
        r.d(n, {
          assets: () => l,
          contentTitle: () => o,
          default: () => h,
          frontMatter: () => i,
          metadata: () => t,
          toc: () => c,
        });
      const t = JSON.parse(
        '{"id":"generators","title":"generators","description":"Part of @biorate/hygen \u2014 a fork of jondot/hygen (v6.2.11, MIT), adapted to the @biorate/* monorepo. Rewritten for this fork\'s semantics; see Differences from upstream.","source":"@site/../docs/generators.md","sourceDirName":".","slug":"/generators","permalink":"/core/hygen/docs/generators","draft":false,"unlisted":false,"tags":[],"version":"current","frontMatter":{},"sidebar":"docs","previous":{"title":"prompts","permalink":"/core/hygen/docs/prompts"},"next":{"title":"templates","permalink":"/core/hygen/docs/templates"}}',
      );
      var s = r(5105),
        a = r(6260);
      const i = {},
        o = 'Generators',
        l = {},
        c = [
          { value: 'Structure', id: 'structure', level: 2 },
          { value: 'Creating a generator', id: 'creating-a-generator', level: 2 },
          { value: 'CLI arguments', id: 'cli-arguments', level: 2 },
          {
            value: 'Interactive picker (no arguments)',
            id: 'interactive-picker-no-arguments',
            level: 2,
          },
          { value: 'Interactive prompts', id: 'interactive-prompts', level: 2 },
          {
            value: 'Advanced prompts (<code>index.js</code>)',
            id: 'advanced-prompts-indexjs',
            level: 2,
          },
          { value: 'Documenting generators', id: 'documenting-generators', level: 2 },
          {
            value: 'Selecting parts of a generator',
            id: 'selecting-parts-of-a-generator',
            level: 2,
          },
          {
            value: 'Multiple actions and names in one run',
            id: 'multiple-actions-and-names-in-one-run',
            level: 2,
          },
          { value: 'Action lists', id: 'action-lists', level: 3 },
          { value: 'Name lists', id: 'name-lists', level: 3 },
          {
            value: 'Fail fast vs <code>--keep-going</code>',
            id: 'fail-fast-vs---keep-going',
            level: 3,
          },
          {
            value: 'No transactionality \u2014 use <code>--dry</code> first',
            id: 'no-transactionality--use---dry-first',
            level: 3,
          },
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
          h3: 'h3',
          header: 'header',
          p: 'p',
          pre: 'pre',
          strong: 'strong',
          ...(0, a.R)(),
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
                      href: 'https://github.com/jondot/hygen/blob/master/docs/generators.md',
                      children: 'Upstream generators guide',
                    }),
                  ],
                }),
                '\n',
              ],
            }),
            '\n',
            (0, s.jsx)(n.header, {
              children: (0, s.jsx)(n.h1, { id: 'generators', children: 'Generators' }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A generator is a folder under ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                '. The folder structure maps to the command\nstructure, so building a new generator is just creating a folder and a template file.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'structure', children: 'Structure' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                children:
                  '_templates/\n  mailer/\n    new/\n      html.ejs.t\n      text.ejs.t\n  route/\n    new/\n      handler.ejs.t\n      inject_handler.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen mailer new' }),
                ' renders every file in ',
                (0, s.jsx)(n.code, { children: '_templates/mailer/new/' }),
                ' (',
                (0, s.jsx)(n.code, { children: 'html.ejs.t' }),
                ' and\n',
                (0, s.jsx)(n.code, { children: 'text.ejs.t' }),
                '). ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' walks the template folder recursively, so you can nest generators as\nelaborately as you like; the command still applies to the whole action folder.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Each template file begins with a ',
                (0, s.jsx)(n.code, { children: '---' }),
                ' frontmatter block (see ',
                (0, s.jsx)(n.a, { href: './templates', children: 'templates' }),
                ' for\nthe full reference). The ',
                (0, s.jsx)(n.code, { children: '.t' }),
                ' suffix keeps your editor from treating it as an already\ncompiled file \u2014 ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' does not care about file names or types, only the folder structure\nand the contents.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'creating-a-generator',
              children: 'Creating a generator',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen generator new' }),
                ' (from the starter templates copied by ',
                (0, s.jsx)(n.code, { children: 'hygen init self' }),
                ') scaffolds a\ngenerator for you:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen generator new mailer\n#       added: _templates/mailer/new/hello.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The scaffolding template lives in your project (',
                (0, s.jsx)(n.code, { children: '_templates/generator/new/hello.ejs.t' }),
                '), so\nyou can change how ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' generates generators for your team.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, { id: 'cli-arguments', children: 'CLI arguments' }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Any double-dash (',
                (0, s.jsx)(n.code, { children: '--' }),
                ') argument becomes a template variable:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new foobar --message hello --version 1\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-yaml',
                children:
                  '---\nto: app/emails/<%= name %>.html\n---\n<h1>Hello <%= name %></h1>\n<%= message %>\n(version <%= version %>)\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'interactive-picker-no-arguments',
              children: 'Interactive picker (no arguments)',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Run ',
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' with no positional arguments in a terminal and a two-level picker lets you\nchoose a ',
                (0, s.jsx)(n.strong, { children: 'generator' }),
                ', then an ',
                (0, s.jsx)(n.strong, { children: 'action' }),
                ', instead of an error; the run then proceeds\nexactly as if you had typed ',
                (0, s.jsx)(n.code, { children: 'hygen <generator> <action>' }),
                ', with all flags (',
                (0, s.jsx)(n.code, { children: '--keep-going' }),
                ',\ndata options, \u2026) intact. In a non-interactive environment (CI, piped stdio) the picker\nnever launches and the run fails fast with the usual missing-arguments error, so scripted\nexit codes are preserved.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'See ',
                (0, s.jsx)(n.a, {
                  href: './interactive-picker',
                  children: 'Interactive picker',
                }),
                ' for the full reference \u2014 the two-level flow,\nthe TTY fallback and the ',
                (0, s.jsx)(n.code, { children: 'interactive' }),
                ' option.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'interactive-prompts',
              children: 'Interactive prompts',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Add a ',
                (0, s.jsx)(n.code, { children: 'prompt.js' }),
                ' to the action folder to collect values interactively before rendering\n(the complete reference \u2014 file names, hook forms, filtering, TypeScript \u2014 lives in\n',
                (0, s.jsx)(n.a, { href: './prompts', children: 'prompts' }),
                '):',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                children:
                  '_templates/\n  mailer/\n    new/           <- the mailer new generator\n      prompt.js    <- your prompt file!\n      html.ejs.t\n      text.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'For example, to ask for ',
                (0, s.jsx)(n.code, { children: 'message' }),
                ':',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "module.exports = [\n  {\n    type: 'input',\n    name: 'message',\n    message: \"What's your message?\",\n  },\n];\n",
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The prompt format is ',
                (0, s.jsx)(n.a, {
                  href: 'https://github.com/enquirer/enquirer#prompt-options',
                  children: 'enquirer',
                }),
                '. The\nanswers become template variables:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-html',
                children: '---\nto: app/emails/<%= name %>.txt\n---\n\n<%= message %>\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The ',
                (0, s.jsx)(n.code, { children: 'name' }),
                ' variable still comes from the CLI:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new fancy-mailer\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Templates within an action folder are applied in ',
                (0, s.jsx)(n.code, { children: 'localeCompare' }),
                ' order.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.h2, {
              id: 'advanced-prompts-indexjs',
              children: [
                'Advanced prompts (',
                (0, s.jsx)(n.code, { children: 'index.js' }),
                ')',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Replace ',
                (0, s.jsx)(n.code, { children: 'prompt.js' }),
                ' with an ',
                (0, s.jsx)(n.code, { children: 'index.js' }),
                ' in the action folder to build a multi-step flow, skip\nprompting conditionally, or reshape CLI arguments in a central place (the complete hook\nreference \u2014 lookup order, hook arguments, filtering \u2014 lives in ',
                (0, s.jsx)(n.a, { href: './prompts', children: 'prompts' }),
                '):',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                children:
                  'my-generator/\n  my-action/\n    index.js\n    template1.ejs.t\n    template2.ejs.t\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Instead of exporting an array, export an object with a ',
                (0, s.jsx)(n.code, { children: 'prompt' }),
                ' function (and an optional\n',
                (0, s.jsx)(n.code, { children: 'params' }),
                ' function):',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  "// my-generator/my-action/index.js\nmodule.exports = {\n  prompt: ({ prompter, args }) =>\n    prompter\n      .prompt({\n        type: 'input',\n        name: 'email',\n        message: \"What's your email?\",\n      })\n      .then(({ email }) =>\n        prompter.prompt({\n          type: 'input',\n          name: 'emailConfirmation',\n          message: `Please type your email [${email}] again:`,\n        }),\n      ),\n};\n",
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The ',
                (0, s.jsx)(n.code, { children: 'prompt' }),
                ' function receives a structure with a ',
                (0, s.jsx)(n.code, { children: 'prompter' }),
                ' field. ',
                (0, s.jsx)(n.code, { children: 'params' }),
                ' reshapes CLI\narguments into new variables:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-javascript',
                children:
                  '// my-generator/my-action/index.js\nmodule.exports = {\n  params: ({ args }) => {\n    return { moreConvenientName: args.foobamboozle };\n  },\n};\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'documenting-generators',
              children: 'Documenting generators',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The ',
                (0, s.jsx)(n.code, { children: 'message' }),
                ' frontmatter prop builds generator help screens. A ',
                (0, s.jsx)(n.code, { children: 'help' }),
                ' action with a blank\ntemplate and a ',
                (0, s.jsx)(n.code, { children: 'message:' }),
                ' renders as the help text:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-yaml',
                children: '---\nmessage: |\n  - hygen {bold mailer} new [NAME]\n---\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The ',
                (0, s.jsx)(n.code, { children: '|' }),
                ' annotation is a YAML literal block. The message is printed as-is \u2014 the action\nname is rendered as a bold header, and the body keeps its literal text (chalk-style\n',
                (0, s.jsx)(n.code, { children: '{bold \u2026}' }),
                ' markup inside the message is ',
                (0, s.jsx)(n.strong, { children: 'not' }),
                ' interpreted; braces are safe).',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'selecting-parts-of-a-generator',
              children: 'Selecting parts of a generator',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen GENERATOR ACTION:SUBACTION' }),
                " selects a subset of a generator's files, where\n",
                (0, s.jsx)(n.code, { children: 'SUBACTION' }),
                ' is a string or regular expression matched against the file name:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  'hygen mailer new:text textual-mailer\n# renders only text.ejs.t\n\nhygen mailer new:.*xt textual-mailer\n# same, via regular expression\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'multiple-actions-and-names-in-one-run',
              children: 'Multiple actions and names in one run',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Both the action and the name positionals accept a comma-separated ',
                (0, s.jsx)(n.strong, { children: 'list' }),
                ', so one\ncommand can render several actions and/or several names:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children:
                  '# two actions, one name\nhygen mailer new,html my-mailer\n\n# one action, two names (name-outer: each name completes all its actions)\nhygen mailer new a,b\n\n# two actions AND two names\nhygen mailer model,controller a,b\n',
              }),
            }),
            '\n',
            (0, s.jsx)(n.h3, { id: 'action-lists', children: 'Action lists' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new,html fancy-mailer\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'The listed actions run ',
                (0, s.jsx)(n.strong, { children: 'sequentially in list order' }),
                ' \u2014 ',
                (0, s.jsx)(n.code, { children: 'new' }),
                ' completes fully before\n',
                (0, s.jsx)(n.code, { children: 'html' }),
                ' starts. Each listed action runs its own prompt hook and its own render pipeline;\nshared values come from CLI flags (see ',
                (0, s.jsx)(n.a, {
                  href: './prompts#hooks-under-lists',
                  children: 'prompts',
                }),
                '). A\n',
                (0, s.jsx)(n.code, { children: 'ACTION:SUBACTION' }),
                ' selector applies within each listed action, so you can restrict every\naction in the list the same way (',
                (0, s.jsx)(n.code, { children: 'hygen mailer new:text,html:text x' }),
                ').',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h3, { id: 'name-lists', children: 'Name lists' }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new a,b\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A name list multiplies with a batch action too: a template declaring\n',
                (0, s.jsx)(n.a, {
                  href: './glob-batch',
                  children: (0, s.jsx)(n.code, { children: 'glob:' }),
                }),
                ' is expanded once per name.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'This renders ',
                (0, s.jsx)(n.code, { children: 'new' }),
                ' once per name. The loop is ',
                (0, s.jsx)(n.strong, { children: 'name-outer' }),
                ': each entity completes all\nits actions before the next entity starts. For ',
                (0, s.jsx)(n.code, { children: 'model,controller \xd7 a,b' }),
                ' the execution\norder is ',
                (0, s.jsx)(n.code, { children: '(model,a)' }),
                ', ',
                (0, s.jsx)(n.code, { children: '(controller,a)' }),
                ', ',
                (0, s.jsx)(n.code, { children: '(model,b)' }),
                ', ',
                (0, s.jsx)(n.code, { children: '(controller,b)' }),
                '. Inside templates,\n',
                (0, s.jsx)(n.code, { children: 'name' }),
                ' is always a ',
                (0, s.jsx)(n.strong, { children: 'scalar' }),
                " \u2014 the current expansion's value \u2014 never an array.",
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                "The bare variant works too: when the action folder does not exist, the second positional\nis treated as the (comma-list) name for the generator's ",
                (0, s.jsx)(n.code, { children: '_default' }),
                ' action:\n',
                (0, s.jsx)(n.code, { children: 'hygen crud a,b' }),
                ' \u2014 or, combined with an action list, ',
                (0, s.jsx)(n.code, { children: 'hygen crud new,html a,b' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.h3, {
              id: 'fail-fast-vs---keep-going',
              children: [
                'Fail fast vs ',
                (0, s.jsx)(n.code, { children: '--keep-going' }),
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'Failure policy is ',
                (0, s.jsx)(n.strong, { children: 'fail-fast by default' }),
                ': the first failing pair stops the run and the\nerror names the specific action (and name) that failed. Set ',
                (0, s.jsx)(n.code, { children: '--keep-going' }),
                ' to continue\nthrough the remaining pairs and collect every failure:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'hygen mailer new,html a,b --keep-going\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'With ',
                (0, s.jsx)(n.code, { children: '--keep-going' }),
                ', the returned ',
                (0, s.jsx)(n.code, { children: 'RunnerResult' }),
                ' carries both the partial ',
                (0, s.jsx)(n.code, { children: 'actions' }),
                ' that\ndid complete and a ',
                (0, s.jsx)(n.code, { children: 'failures' }),
                ' list \u2014 one entry per failed pair (',
                (0, s.jsx)(n.code, { children: 'action' }),
                ', optional ',
                (0, s.jsx)(n.code, { children: 'name' }),
                ',\n',
                (0, s.jsx)(n.code, { children: 'error' }),
                '). Fail-fast pairs raise the error immediately (in the embeddable ',
                (0, s.jsx)(n.code, { children: 'runner()' }),
                ' API,\n',
                (0, s.jsx)(n.code, { children: 'result.failure.message' }),
                ' names the pairing that went wrong, and any prior actions are\nalready on disk).',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.h3, {
              id: 'no-transactionality--use---dry-first',
              children: [
                'No transactionality \u2014 use ',
                (0, s.jsx)(n.code, { children: '--dry' }),
                ' first',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'A multi-run is ',
                (0, s.jsx)(n.strong, {
                  children: 'sugar over sequential runs, not a transaction',
                }),
                ': there is no rollback.\nIf an early pair succeeds and a later one fails, the earlier output stays on disk. On\nfail-fast runs this leaves partial results. To preview what a multi-run would write, run\nwith ',
                (0, s.jsx)(n.code, { children: '--dry' }),
                ' (',
                (0, s.jsx)(n.code, { children: 'hygen mailer new,html a,b --dry' }),
                ') \u2014 files are generated but not saved \u2014\nbefore committing to a real run.',
              ],
            }),
            '\n',
            (0, s.jsx)(n.h2, {
              id: 'templates-location',
              children: 'Templates location',
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                (0, s.jsx)(n.code, { children: 'hygen' }),
                ' finds ',
                (0, s.jsx)(n.code, { children: '_templates' }),
                ' by walking up the directory tree from the working directory and\nusing the first one it finds. The ',
                (0, s.jsx)(n.code, { children: 'HYGEN_TMPLS' }),
                ' environment variable overrides local lookup\n(and takes priority over it), which is useful for scripting or pointing at a shared template\nroot:',
              ],
            }),
            '\n',
            (0, s.jsx)(n.pre, {
              children: (0, s.jsx)(n.code, {
                className: 'language-bash',
                children: 'HYGEN_TMPLS=/path/to/other/templates hygen mailer new x\n',
              }),
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                'In the embeddable API, the location is set via ',
                (0, s.jsx)(n.code, { children: 'RunnerConfig.templates' }),
                ' (and\n',
                (0, s.jsx)(n.code, { children: 'templatesOverride' }),
                '); see ',
                (0, s.jsx)(n.a, { href: './extensibility', children: 'extensibility' }),
                '.',
              ],
            }),
            '\n',
            (0, s.jsxs)(n.p, {
              children: [
                "That's it for generators. Next: the ",
                (0, s.jsx)(n.a, { href: './faq', children: 'FAQ' }),
                ' and ',
                (0, s.jsx)(n.a, { href: './extensibility', children: 'extensibility' }),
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
        const { wrapper: n } = { ...(0, a.R)(), ...e.components };
        return n ? (0, s.jsx)(n, { ...e, children: (0, s.jsx)(d, { ...e }) }) : d(e);
      }
    },
    6260(e, n, r) {
      r.d(n, { R: () => i, x: () => o });
      var t = r(8101);
      const s = {},
        a = t.createContext(s);
      function i(e) {
        const n = t.useContext(a);
        return t.useMemo(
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
            : i(e.components)),
          t.createElement(a.Provider, { value: n }, e.children)
        );
      }
    },
  },
]);
