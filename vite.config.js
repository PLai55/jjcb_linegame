import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
// import fs from 'fs';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());
    // console.log('current mode', mode);
    // console.log('current env', env);

    return {
        plugins: [vue()],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
                '@mock': fileURLToPath(new URL('./__mock__', import.meta.url))
            },
            extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
        },
        server: {
            // 開啟https，並設置本地憑證，指令如下：
            // npm install -g mkcert
            // mkcert create-ca
            // mkcert create-cert 192.168.x.xx
            // https: {
            //     key: fs.readFileSync('cert.key'),
            //     cert: fs.readFileSync('cert.crt')
            // },
            host: '0.0.0.0', // 這允許外部訪問
            port: 3000 // 指定端口，可以根據需要更改
        },
        // server: {
        //     host: 'localhost',
        //     port: 3000,
        //     proxy: {
        //         '/api': {
        //             target: env.VITE_API_BASE_URL,
        //             changeOrigin: true,
        //             secure: false,
        //             rewrite: (path) => path.replace(/^\/api/, '')
        //         },
        //         '/images': {
        //             target: env.VITE_IMAGES_BASE_URL,
        //             changeOrigin: true,
        //             secure: false,
        //             rewrite: (path) => path.replace(/^\/images/, '')
        //         }
        //     },
        //     open: true,
        //     hmr: false
        // },
        build: {
            outDir: 'dist',
            emptyOutDir: true
        }
    };
});
