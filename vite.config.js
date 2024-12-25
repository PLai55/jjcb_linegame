import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
// import compression from 'vite-plugin-compression';
// import { visualizer } from 'rollup-plugin-visualizer';

// import fs from 'fs';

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
        build: {
            outDir: 'dist',
            emptyOutDir: true,
            reportCompressedSize: true,
            chunkSizeWarningLimit: 1000
            // 新版禁止手動配置：vite 會自動處理
            // // Code Splitting 配置
            // rollupOptions: {
            //     output: {
            //         manualChunks: {
            //             agora: ['agora-rtm-sdk'],
            //             'vue-vendor': [
            //                 'vue',
            //                 '@vue/runtime-core',
            //                 '@vue/runtime-dom'
            //             ],
            //             pinia: ['pinia', '@vue/reactivity'],
            //             'other-vendor': ['axios']
            //         }
            //     }
            // },
            // // 啟用壓縮大小報告
            // reportCompressedSize: true,
            // // 設置警告閾值
            // chunkSizeWarningLimit: 1000
        }
    };
});
