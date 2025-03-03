# Pineapple H5

## 開發文件

    [框架] Vue.js: https://vuejs.org/guide/introduction.html
    [打包] Vite: https://cn.vitejs.dev/guide/
    [Icons] lucide: https://lucide.dev/icons/volume-2
    [套件] vue3-carousel: https://www.npmjs.com/package/vue3-carousel
    [套件] vue3-carousel-3d: https://github.com/Ray93/vue3-carousel-3d#readme
    [套件] vue3-datepicker: https://www.npmjs.com/package/vue3-datepicker
    [套件] date-fns: https://www.npmjs.com/package/date-fns (格式表: https://date-fns.org/docs/format)
    [Line-LIFF APP]
    open LIFF: https://developers.line.biz/en/docs/liff/opening-liff-app/
    init LIFF: https://developers.line.biz/en/docs/liff/developing-liff-apps/#initializing-liff-app

### 使用版本

    $ node --version
    v22.12.0

    $ npm --version
    v10.9.0

    $ vue --version
    v3.5.13

## Local 開發步驟

1. 安裝專案 package

```bash
npm install
```

2. 啟動專案

```bash
npm run dev
```

## Production 打包步驟

```bash
npm run build:dev // for memberapi.9453vip.com
npm run build:uat // for lineplaymemberapi.9453vip
npm run build:prod // for linegame.9453vip.com
```

## 其它

```bash
執行npm run build:prod時 會打包index_tracking.html

index_base.html // 不帶廣告追蹤碼script
index_tracking.html //含廣告追蹤碼script
```
