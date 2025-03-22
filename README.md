# 專案說明文件

## 使用技術與資源

### 前端框架

- [Vue.js](https://vuejs.org/guide/introduction.html)：主要框架 v3.5.13
- [Vite](https://cn.vitejs.dev/guide/)：打包與開發工具
- [Vue Router](https://router.vuejs.org/zh/)：頁面路由管理
- [Pinia](https://pinia.vuejs.org/)：狀態管理

### UI

- [TailwindCSS](https://v3.tailwindcss.com/)：CSS 框架 v3
- [lucide icons](https://lucide.dev/icons/volume-2) ICON
- [animate.css](https://github.com/animate-css/animate.css)：CSS 動畫
- [AOS](https://github.com/michalsnik/aos)：元素進場動畫

### 元件

- [vue3-carousel](https://www.npmjs.com/package/vue3-carousel)：輪播圖元件
- [vue3-carousel-3d](https://github.com/Ray93/vue3-carousel-3d#readme)：3D 輪播圖
- [vue3-datepicker](https://www.npmjs.com/package/vue3-datepicker)：日期選擇器
- [vue3-lottie](https://vue3-lottie.vercel.app/)：Lottie 動畫顯示

### 工具

- [Axios](https://github.com/axios/axios)：HTTP 請求工具
- [date-fns](https://www.npmjs.com/package/date-fns)：日期處理函式庫
- [eruda](https://github.com/liriliri/eruda)：行動裝置上的開發者工具
- [Vue-GTM](https://github.com/gtm-support/vue-gtm)：Google Tag Manager 整合

### LINE

- [LINE LIFF](https://developers.line.biz/en/docs/liff/opening-liff-app/)：LINE 網頁應用框架

---

## 專案架構

- `dist/` 打包後的檔案
- `src/`：開發主目錄
    - `api/`: 串接API
    - `assets/`：靜態資源
    - `components/`：共用元件
    - `views/`：頁面
    - `router/`：VueRouter
    - `stores/`：Pinia
    - `composables/`：自訂 Composition API 函式
    - `utils/`：工具函式
    - `App.vue`：主元件
    - `main.ts`：專案進入點
    - `style.css`: 主要CSS
- `index_base.html`: 不含ads(廣告埋碼) # for local/dev/uat
- `index_tracking.html`:包含ads(廣告埋碼) # for prod
- `.env-*`：環境配置
- `vite.config`：Vite 設定檔

## 開發環境版本

```bash
$ node --version     # v22.12.0
$ npm --version      # v10.9.0
```

---

## Local 開發

```bash
npm install     # 安裝package
npm run dev     # 啟動本地開發（使用 devlocal 設定）
```

---

## 環境設定（.env）

| 環境     | 用途                     | 備註                         |
| -------- | ------------------------ | ---------------------------- |
| devlocal | 本地開發環境             | `npm run dev` 預設使用此環境 |
| dev      | 測試機環境               |                              |
| uat      | 正式資料庫，內部測試用途 | 與 `prod` 共用資料庫         |
| prod     | 對外正式環境             |                              |

---

## Production 打包指令

| 指令                 | 部署目標                               |
| -------------------- | -------------------------------------- |
| `npm run build:dev`  | 測試站（memberapi.9453vip.com）        |
| `npm run build:uat`  | UAT站（lineplaymemberapi.9453vip.com） |
| `npm run build:prod` | 正式站（linegame.9453vip.com）         |
