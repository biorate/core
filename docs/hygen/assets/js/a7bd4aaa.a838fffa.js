'use strict';
(self.webpackChunkhygen_docs_site = self.webpackChunkhygen_docs_site || []).push([
  [98],
  {
    4103(n, e, s) {
      s.r(e), s.d(e, { default: () => l });
      s(8101);
      var r = s(3068);
      function t(n, e) {
        return 'docs-' + n + '-' + e;
      }
      var o = s(6319),
        i = s(8357),
        c = s(317),
        a = s(5105);
      function u(n) {
        var e = n.version;
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(c.A, { version: e.version, tag: t(e.pluginId, e.version) }),
            (0, a.jsx)(r.be, {
              children:
                e.noIndex &&
                (0, a.jsx)('meta', { name: 'robots', content: 'noindex, nofollow' }),
            }),
          ],
        });
      }
      function d(n) {
        var e = n.version,
          s = n.route;
        return (0, a.jsx)(r.e3, {
          className: e.className,
          children: (0, a.jsx)(o.n, { version: e, children: (0, i.v)(s.routes) }),
        });
      }
      function l(n) {
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(u, Object.assign({}, n)),
            (0, a.jsx)(d, Object.assign({}, n)),
          ],
        });
      }
    },
  },
]);
