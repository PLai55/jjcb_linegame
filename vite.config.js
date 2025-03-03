import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import fs from 'fs';
import { createHtmlPlugin } from 'vite-plugin-html';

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

    // 開發環境使用index_dev.html，生產環境使用index.html
    const htmlPath =
        env.VITE_APP_ENV === 'production'
            ? resolve(__dirname, 'index_tracking.html')
            : resolve(__dirname, 'index_base.html');

    return {
        root: resolve(__dirname),
        plugins: [
            vue(),
            {
                // 自訂插件，在打包結束後重新命名輸出檔案
                name: 'rename-html',
                closeBundle() {
                    const outputDir = resolve(__dirname, 'dist');
                    const sourceFile = resolve(
                        outputDir,
                        env.VITE_APP_ENV === 'production'
                            ? 'index_tracking.html'
                            : 'index_base.html'
                    );
                    const targetFile = resolve(outputDir, 'index.html');

                    // 如果輸出的檔案不是 index.html，重新命名
                    if (
                        fs.existsSync(sourceFile) &&
                        sourceFile !== targetFile
                    ) {
                        fs.renameSync(sourceFile, targetFile);
                        console.log(`Renamed ${sourceFile} to ${targetFile}`);
                    }
                }
            },

            createHtmlPlugin({
                // 指定入口 HTML 文件
                entry: '/src/main.js',
                // 開發時將根路徑映射到指定的 HTML
                template:
                    env.VITE_APP_ENV === 'production'
                        ? 'index_tracking.html'
                        : 'index_base.html'
            })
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
                    target: env.VITE_API_BASE_URL,
                    //你的需要请求的服务器地址
                    changeOrigin: true,
                    secure: false
                }
            }
        },
        build: {
            outDir: 'dist',
            emptyOutDir: true,
            reportCompressedSize: true,
            chunkSizeWarningLimit: 3000,
            rollupOptions: {
                input: htmlPath
            }
        }
    };
});
