# 布拉姆・銅弦的獨立日記

以 React、Vite 與靜態圖片／音樂素材建置，可發佈至 GitHub Pages。網站正文和所有媒體資產皆包含於此 repository，不依賴 Manus 儲存代理或後端服務。

## 本機執行

```bash
pnpm install
pnpm dev
```

## 檢查與建置

```bash
pnpm check
GITHUB_PAGES=true pnpm exec vite build
```

GitHub Actions 會在推送至 `main` 後自動執行型別檢查、建立靜態網站並部署。Repository 的 Pages 設定需選擇 **GitHub Actions** 作為部署來源。
