# SSI 自由潛水挑戰賽計分工具

**線上使用：** https://bing-jhih.github.io/freediving-challenge/

裁判用的計分網頁，單一檔案 `index.html`，不需要安裝或伺服器。9 個賽制、現場計時（全螢幕大按鈕）、入水違規扣分、當日歷史紀錄、匯出 CSV／JSON。計分規則依 SSI 官方成績單（2025 版，文件編號 53228551）。

## 用 GitHub Pages 開啟

1. 到這個 repo 的 **Settings → Pages**。
2. **Source** 選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 **Save**。
3. 等一兩分鐘，網址是：https://bing-jhih.github.io/freediving-challenge/

目前 repo 已公開、Pages 已開好（main /(root)）。

## 計時同時錄影

- 用 iPhone／iPad 的 **Safari** 直接開上面的網址（不要從其他 App 內嵌的頁面開）。
- 進入「現場計時」時會先問相機和麥克風權限，請按允許。
- 錄影列的開關預設是開：按「開始」就同時錄影，表現結束（完成、時間到或提前結束）就停止。
- 錄完在結果畫面和頁面下方「本次錄影」可以播放，按「存到照片／分享」再選「儲存影片」就會存進照片，也可以按「下載」。
- 影片只放在頁面裡，重新整理或關閉頁面就會消失，記得先存出來。
- 開不了相機時（例如在別的網頁框架裡開、權限被拒），只計時不錄影，計分不受影響。
- 計分紀錄的 `liveLog.videos` 會記影片檔名與開始時間，方便對照。
