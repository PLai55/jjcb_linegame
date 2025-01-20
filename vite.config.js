import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
// import compression from 'vite-plugin-compression';
// import { visualizer } from 'rollup-plugin-visualizer';

// 分析工具配置（需要分析時開啟註解）
// const analyzePlugins = [
//     visualizer({
//         open: true,
//         gzipSize: true,
//         brotliSize: true,
//         filename: 'dist/stats.html'
//     })
// ];

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());
    // console.log('current mode', mode);
    // console.log('current env', env);

    return {
        plugins: [
            vue()
            // 兩種壓縮配置，需要時才開啟
            // compression({
            //     algorithm: 'gzip',
            //     ext: '.gz'
            // }),
            // compression({
            //     algorithm: 'brotliCompress',
            //     ext: '.br'
            // })
            // 需要分析時才開啟
            // ...analyzePlugins
        ],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
                '@mock': fileURLToPath(new URL('./__mock__', import.meta.url))
            },
            extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
        },
        server: {
            host: '0.0.0.0', // 這允許外部訪問
            port: 3000,
            cors: true,
            proxy: {
                '/api': {
                    target: env.VITE_OFFICIAL_API_URL,
                    changeOrigin: true
                },
                '/goapi': {
                    target: env.VITE_GO_API_BASE_URL,
                    //你的需要请求的服务器地址
                    changeOrigin: true,
                    secure: false,
                    rewrite: (path) => path.replace(/^\/goapi/, '')
                }
            }
        },
        build: {
            outDir: 'dist',
            emptyOutDir: true,
            reportCompressedSize: true,
            chunkSizeWarningLimit: 3000
        }
    };
});
