import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: '127.0.0.1',
    port: 8080,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
        onProxyReq: (proxyReq: any, req: any, res: any) => {
          try {
            const target = 'http://localhost:8081';
            console.log(`[Vite Proxy] forwarding ${req.method} ${req.url} -> ${target}${proxyReq.path}`);
          } catch (err) {
            console.log('[Vite Proxy] forwarding (error building path)', err);
          }
        },
        onProxyRes: (proxyRes: any, req: any, res: any) => {
          try {
            console.log(`[Vite Proxy] response ${req.method} ${req.url} -> ${proxyRes.statusCode}`);
          } catch (err) {
            console.log('[Vite Proxy] response (error logging)', err);
          }
        },
      },
    },
    configureServer: (server: any) => {
      server.middlewares.use((req: any, res: any, next: any) => {
        if (req.url?.startsWith('/api')) {
          const proxyTarget = 'http://localhost:8081';
          console.log(`[Vite Server] incoming ${req.method} ${req.url}, will proxy to: ${proxyTarget}${req.url}`);
        }
        next();
      });
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));