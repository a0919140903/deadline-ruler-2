# 週期進度表 · Deadline Ruler

主線與支線並行的進度表。期限決定顏色與排序，支線每天有數量上限。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個新的 repository，取名例如 `deadline-ruler`，選 **Public**（Pages 免費方案需要公開）。
2. 把這個資料夾裡的所有檔案上傳到 repository 根目錄：
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon.svg`、`icon-16/32/48/128/192/512.png`
   - `README.md`（選用）
3. 進入 repository 的 **Settings → Pages**。
4. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
5. 等一到兩分鐘，網址會是 `https://<你的帳號>.github.io/deadline-ruler/`

## 裝成桌面 / 平板應用程式

用 Chrome 開上面的網址，網址列右側會出現安裝圖示，或從選單選「投放、儲存及分享 → 安裝為應用程式」。
iPad 用 Safari 開，分享選單選「加入主畫面」。
安裝後圖示就是那本任務書，會以獨立視窗開啟，沒有網路也打得開。

## 資料存在哪裡

這是靜態網站，沒有伺服器。所有內容存在**該裝置該瀏覽器**的 localStorage 裡。

- 換裝置、換瀏覽器、清除瀏覽資料 → 看不到原本的內容
- 把網址傳給別人 → 他看到的是空白的表，不是你的

要在兩台裝置間搬移，用「規則設定 → 資料備份 → 匯出備份」下載 JSON，在另一台匯入。

想要真正的多人即時共用，需要後端服務（例如 Supabase 或 Firebase），靜態網站辦不到。

## 改版

改完 `index.html` 後，把 `sw.js` 裡的 `VERSION` 數字加一再上傳，否則使用者的瀏覽器可能繼續用舊的快取版本。
