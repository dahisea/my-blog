# Dahi 的技術部落格 ![code-size](https://img.shields.io/github/languages/code-size/dahisea/dahisea.github.io)

Hugo + Halo Sakura（本站移植版）的個人站點：Linux、Cloudflare CDN/WAF、OpenWrt、DNS 與網路調校的實戰筆記。
線上版：<https://dahisea.github.io/>

## 結構

| 路徑 | 用途 |
| --- | --- |
| `config/_default/` | Hugo 設定；`hugo.toml` 以 `theme = "halo-sakura"` 選用本地主題 |
| `content/` | 文章與頁面，以繁體為母本 |
| `layouts/partials/site/` | 正式站的 Sakura 擴充掛鉤：統計、頁腳組件、繁簡、廣告、SEO |
| `assets/css/site.css` | 正式站擴充樣式（瀏覽量、頁腳組件、寬螢幕廣告位） |
| `themes/halo-*` | 移植自 Halo 熱門主題的三套獨立 Hugo 主題：Sakura、Aurora、Higan |
| `config/ports/` | 三套移植主題的獨立預覽設定 |
| `legacy/blowfish/` | 已停用的舊 Blowfish 模板與 Go module 檔，保留供回溯，不參與建置 |
| `projects/foot/` | 頁尾元件與 API 的獨立專案：訪客卡片、Umami 統計、繁簡引擎、邊緣 API |
| `assets/js/` | 由 `projects/foot` 產生的檔案（已提交，讓單純 `hugo` 也能建置） |
| `scripts/` | 建置前處理、繁簡轉換、社群卡片產生器 |
| `docs/` | 主題移植說明、編輯整理紀錄與最終截圖 |

## Halo 主題移植

已把三套 Halo 熱門主題以 Hugo 原生模板、手寫 CSS/JS 與原創 SVG 重新實作：

| 主題 | 上游（MIT） | 風格 |
| --- | --- | --- |
| `halo-sakura` | LIlGG/halo-theme-sakura | 紙感暖白、粉櫻花枝大首屏、圓角卡片、終端風格程式碼區塊 |
| `halo-aurora` | Roozenlz/halo-theme-aurora | 青藍到玫紅極光漸層頂欄、疊壓推薦大卡、三欄漸層卡片、文章側欄 |
| `halo-higan` | guqing/halo-theme-higan | 760px 窄版心、等寬字青綠導覽、日期列 Writing 清單、襯線正文 |

```powershell
npm run theme:build                       # 三套全部建置到 .theme-preview/<主題名>
npm run theme:build -- halo-sakura        # 只建置一套
npm run theme:preview -- halo-aurora      # 本地預覽（4173 / 4174 / 4175）
```

`hugo` 不在 PATH 時先設定 `$env:HUGO_BIN = 'C:\path\to\hugo.exe'`。三套主題都直接使用本站真實 `content/`，具備響應式版面、深淺色切換、客戶端搜尋、目錄、程式碼複製與可選 Giscus。**正式站自 2026-12-20 起使用 `halo-sakura`**；`config/ports/` 的獨立預覽不載入統計與頁腳增強腳本，正式站透過 `layouts/partials/site/` 的掛鉤整合，詳見 [docs/theme-ports.md](docs/theme-ports.md)。

## 文章整理

2026-12-20 對 16 篇已發布文章做了標題與正文的正式化：移除誇張標題黨與情緒化措辭、修正失效連結與摘要、整理重複舊稿，並依官方文件訂正部分技術內容（Cloudflare 1034、GitHub 提交郵箱、OpenWrt DDNS 等）。文章目錄、日期與草稿狀態不變；逐篇新舊標題對照、事實依據與待作者確認事項見 [docs/editorial-review.md](docs/editorial-review.md)。

## 開發

```bash
npm install                       # sharp，僅 scripts/social-card 需要
bash scripts/prebuild.sh          # 產生 assets/js 與 *.zh-SG.md
hugo server -D
```

Windows 用 `pwsh -File scripts/prebuild.ps1`；繁簡文案互轉用
`node scripts/s2t-text.mjs hant <file>`。

`*.zh-SG.md` 是 `scripts/prebuild.*` 產生的鏡像，已在 `.gitignore` 中，不要手動編輯。
三套移植主題不依賴 `prebuild` 產物，以 `npm run theme:build` 獨立建置。

## 頁尾 / 分析資料流

- `themes/halo-sakura/layouts/partials/sakura/views.html` 只在 `[umamiStats]` 啟用時輸出瀏覽量佔位；首頁卡片與文章頁都帶 `data-views='["/a/","/zh-sg/a/"]'`。
- `assets/js/umami.js`（來源 `projects/foot/src/umami.js`）向 Umami Cloud 的分享 API 取數，
  一次 `/metrics` 補滿整頁計數，並用 `sessionStorage` 快取。
- `assets/js/foot.js` 負責上線計時與訪客卡片，資料來自 `projects/foot/src/whour.worker.js`
  部署出的邊緣 API。
- `assets/js/s2t.js` 在瀏覽器端轉換簡繁；`layouts/partials/site/head.html` 輸出 `hreflang` 對照連結，頁腳切換會導向真正的 `/zh-sg/` 對應頁。
- 設定集中在 `params.toml` 的 `[umamiStats]`、`[footApi]`、`[s2t]`；`[giscus]` 與 `[sakura]` 分別控制評論與 Sakura 文案。
- Umami Cloud API 在首頁並行補齊文章瀏覽量時可能接近 10 秒，正式站 `[umamiStats] timeout` 設為 `15000`，避免佔位一直停在「—」。

### Umami（官方 Cloud）

`umami.yu.ac.cn` 已停用，站點改走 <https://cloud.umami.is>（region `us`）。

| 設定 | 值 |
| --- | --- |
| `[umamiAnalytics] websiteid` | `74f81639-1668-4346-9475-ed89658d59e0` |
| `[umamiStats] shareId` | `sJX1qdaaqpPUG6OD`（<https://cloud.umami.is/share/sJX1qdaaqpPUG6OD>） |
| API base | `https://cloud.umami.is/analytics/us/api`（由 `region` 推導） |

兩個值留空時站點不會載入統計腳本，瀏覽數位置顯示 `—`；換帳號或換站點後用
`node scripts/umami-check.mjs <shareId> [--region us|eu]` 先驗證一次。

GTM 容器 `GTM-NT6DQD78` 裡原本有一條 `Umami` custom HTML 標籤，硬寫死
`https://umami.yu.ac.cn/script.js`（舊 id `2e20b135-…`），與本站 tracker 重複計數。
該標籤已移除，發布版容器只剩 `Google`、`Microsoft Clarity`、`Baidu` 三條；
現在站點的統計來源只有本倉庫輸出的那個 tracker。

## 部署

Push 到 `main` 後由 GitHub Actions（`.github/workflows/hugo.yml`）建置並發佈到
`gh-pages`；Netlify 設定（`netlify.toml`）為備援，兩者都先跑 `scripts/prebuild.sh`。
Hugo 版本固定於 `0.161.1`，正式主題是本地目錄 `themes/halo-sakura`；不再匯入 Blowfish Go module，也不需要 Hugo Module 快取。

## 贊助

本站點及其附屬網路服務由 [**VPS.Town**](https://vps.town/) 提供贊助。

## 授權

文章著作權歸作者所有；站點程式碼以本倉庫授權條款開放（見 `LICENSE`）。
