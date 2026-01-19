import { createProxyMiddleware } from 'http-proxy-middleware'

export default function (app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: process.env.REACT_APP_API_URL,
            changeOrigin: true,
            pathRewrite: {
                '^/api': '/api/v1'
            },
            onProxyReq: (proxyReq) => {
                proxyReq.setHeader('Content-Type', 'application/json');
            }
        })
    );
}
