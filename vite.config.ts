import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import tailwindcss from "@tailwindcss/vite";

const srcPath = (...paths: string[]) => path.resolve(__dirname, 'src', ...paths);

// https://vite.dev/config/
export default defineConfig({
        base: '/',
        server: {
            port: 3000,
            allowedHosts: true,
        },
        plugins: [react(), tailwindcss()],
        resolve: {
            alias: {
                app: srcPath("app"),
                shared: srcPath('shared'),
                views: srcPath('views'),
                entities: srcPath('entities'),
                features: srcPath('features'),
                widgets: srcPath('widgets'),
                api: srcPath('api'),
                components: srcPath('components'),
                store: srcPath('store'),
            }
        },
        esbuild: {
            drop: ['console', 'debugger']
        },
    },
)
