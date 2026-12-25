# 菲律賓佛光山網站原型

介紹菲律賓佛光山萬年寺的網站原型，內容包含道場、活動、文化教育和聯絡方式。

## 功能

- 道場與各分院介紹
- 修持、文教活動與報名表單
- 文化教育專區和影片
- 加入我們、聯絡我們

## 開始使用

需要 Node.js 20 以上。

```bash
git clone https://github.com/cometjolin-cmyk/fgs_philippines.git ./fgs_philippines
cd ./fgs_philippines
npm install
npm run dev
```

打開 http://localhost:3000 。

建置正式版本：`npm run build`，結果在 `dist/`。

## 怎麼用

從導覽列切換頁面。更新分院、活動等內容時，修改 `src/data.ts`。

## 使用技術

React、TypeScript、Vite、Tailwind CSS

## 已知限制

- **報名、聯絡和加入表單目前只存在訪客自己的瀏覽器，寺方收不到。** 畫面卻會顯示「已收到」，正式上線前一定要接上後端或 Google 表單。
- 地址、電話和活動資訊請先向寺方確認。
- 這是原型，是否為官方網站以寺方公告為準。
