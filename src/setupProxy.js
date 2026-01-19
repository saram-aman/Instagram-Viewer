const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: 'https://www.searchapi.io',
            changeOrigin: true,
            pathRewrite: {
                '^/api': '/api/v1'
            },
            onProxyReq: (proxyReq) => {
                proxyReq.setHeader('Content-Type', 'application/json');
            }
        })
    );
};
