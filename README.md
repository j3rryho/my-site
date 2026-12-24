# juststayfocused.me

Jerry Ho 的個人網站：<https://www.juststayfocused.me>。以作品為主，介紹 AI 應用開發（RAG／Agent／Data）的專案，另外保留 app、書籍與器材的心得。

用 Astro 6 與 Tailwind CSS 4 製作，輸出靜態檔。`main` 由 Vercel 自動部署，其他分支推上去會產生預覽網址。

## 在本機執行

需要 Node.js 22.12 以上。

```bash
npm install
npm run dev       # http://localhost:4321
```

```bash
npm run build     # 輸出到 dist/
npm run preview   # 預覽 build 的結果
```

## 內容放在哪裡

| 路徑 | 內容 |
| --- | --- |
| `src/pages/index.astro` | 首頁 |
| `src/pages/projects/` | 作品列表與內頁 |
| `src/data/projects.ts` | 作品卡片的標題與摘要 |
| `src/assets/projects/` | 作品截圖 |
| `src/content/reviews/` | 心得文章（Markdown），同時是 RSS 的來源 |
| `src/layouts/BaseLayout.astro` | 共用版型、title／description／Open Graph |

## 放截圖前

截圖只用測試或示範資料，放進 repo 前打開確認沒有姓名、信箱、證號、金鑰或真實的健康與訓練數據。
