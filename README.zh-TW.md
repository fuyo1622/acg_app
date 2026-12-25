# ACG 收藏管理 App

[English](README.md) | [繁體中文](README.zh-TW.md)

[![最新版本](https://img.shields.io/github/v/release/fuyo1622/acg_app?display_name=tag&sort=semver)](https://github.com/fuyo1622/acg_app/releases/latest)
[![CI](https://github.com/fuyo1622/acg_app/actions/workflows/ci.yml/badge.svg)](https://github.com/fuyo1622/acg_app/actions/workflows/ci.yml)

這是一個 local-first 的漸進式網頁應用程式（PWA），用來記錄動漫、漫畫與遊戲相關收藏品。

正式版：[https://acg-app-steel.vercel.app/](https://acg-app-steel.vercel.app/)

## 功能

- 使用 IndexedDB 將收藏資料與照片保存在目前裝置的瀏覽器。
- 新增、查看、編輯、刪除、搜尋及篩選收藏品；在項目頁左右滑動即可依清單順序切換項目。
- 管理類型、系列與角色清單：新增、改名（可合併）、刪除、拖曳排序或依名稱排列；篩選與表單會
  照這個順序列出。
- 匯入相簿：一次最多匯入 100 張照片，可分次從不同相簿挑，把同一個商品的照片合併成
  一個項目，系列、角色與類型之後再補；還沒補齊的項目會標成「待補資料」，也可以只列出這些項目。
- 另有獨立的願望清單，可記錄想買周邊的商店連結、價格、下單截止日與優先度；可一次匯入
  多張截圖，之後再補上細節；收到商品後可直接移到收藏。
- 每個項目最多可放 10 張照片，可拍照或從相簿選圖，並在儲存前壓縮較大的圖片。
- 將收藏與願望清單匯出成備份（照片以圖片檔存在裡面的 ZIP 壓縮檔），之後可取代式還原。
  大的備份會分成約 200 MB 的幾個檔案（iPhone 與 iPad 上約 100 MB，分享選單接受不了時會再改小），
  超過 500 KB 的照片會在備份中縮小，手機才存得下來；還原時一次選取它的全部檔案。備份中途停下來（例如手機空間滿了），
  之後可以從下一個檔案接著存。舊版的 JSON 備份也能匯入。
- 從 Android Chrome 或 iOS Safari 安裝到主畫面。
- 成功連線載入一次後，可離線開啟已快取的 App。
- 支援繁體中文、英文與日文介面。

## 安裝指南

### Android 手機／平板

1. 使用 Chrome 開啟[正式版 App](https://acg-app-steel.vercel.app/)。
2. 點右上角 Chrome 選單。
3. 選擇「安裝應用程式」或「加到主畫面」。
4. 從主畫面或應用程式列表開啟 **ACG**。

### iPhone／iPad

1. 使用 Safari 開啟[正式版 App](https://acg-app-steel.vercel.app/)。
2. 點 Safari 的「分享」按鈕。
3. 選擇「加入主畫面」，再按「加入」。
4. 從主畫面的 **ACG** 圖示開啟。

### 安裝與資料注意事項

- 第一次使用時請先保持連線，等首頁完整載入後再測試離線模式。
- 請勿使用無痕／私密瀏覽安裝或保存正式資料。
- 收藏與願望清單只存在目前瀏覽器與 `acg-app-steel.vercel.app` 網域的 IndexedDB，Vercel 不會保存這些內容。
- 清除網站資料、移除瀏覽器資料、更換裝置或改用另一個網域，都可能讓原資料無法存取。
- 進行上述操作前，請先在首頁按「匯出備份」保存備份檔。
- 匯入備份會在確認後取代目前的收藏與願望清單，不是合併。

## App 更新、瀏覽器儲存與備份

- 使用相同網域、裝置、瀏覽器及瀏覽器使用者設定檔時，一般 App、快取及
  Service Worker 更新會保留 IndexedDB 中的收藏、願望清單與照片。
- 一般版本更新不需要重新匯出或匯入備份；資料庫結構變更時，App 會透過已測試的
  migration 保留舊資料。
- 備份是復原用的安全備份，不是更新 App 的必要步驟。請定期匯出，並在清除網站資料、
  更換裝置／瀏覽器／production domain 或安裝重大版本前另外保存。
- 「保護本機資料」會向瀏覽器要求持久儲存，可降低自動清除的機率，但無法防止手動
  刪除、裝置損壞或遺失。
- 備份可能包含收藏、願望清單、備註、商店連結、價格及照片，請存放在瀏覽器以外的私人
  安全位置。

## 本機開發

需求：Node.js 22.12–24 與 npm。

```bash
npm install
npm run dev
```

常用檢查：

```bash
npm run check
npm run test:e2e
npm run verify:release
npm run audit
```

`npm run check` 會依序執行 ESLint、Vitest 測試與 production build。
`npm run test:e2e` 會建置 App 並執行 Chromium 與 WebKit 端對端測試；第一次執行前可先跑
`npx playwright install chromium webkit` 安裝測試瀏覽器。

## 版本與發佈

- App 的唯一正式版本來源是 `package.json` 的 `version` 欄位；建置時會自動顯示在
  App 頁尾。
- 版本遵循語意化版本：相容修正增加修訂號、相容新功能增加次版本號、不相容變更
  增加主版本號。
- App 頁尾的版本號會連到對應的 GitHub Release；上方的最新版本徽章會自動更新。
- 維護者請依照 [CONTRIBUTING.md](CONTRIBUTING.md) 的發佈步驟操作。

## 技術架構與限制

- React 19、Vite、React Router、Dexie 與 `vite-plugin-pwa`。
- IndexedDB 資料庫 `acg-merch-db` 目前為 schema version 5，收藏與願望清單分別存放在
  不同的資料表，每筆資料的照片存成清單、第一張是封面，類型、系列與角色的排列順序另存一個
  資料表；唯一版本來源是 `src/services/db.js` 的 `DB_SCHEMA_VERSION`。日後變更
  schema 必須同步提高版本、加入 Dexie migration 並測試舊資料轉換。
- 清單卡片顯示照片的縮圖，存放在另一個 IndexedDB 資料庫 `acg-thumbnails`；縮圖做好之前，卡片先顯示
  原本的照片。這個資料庫是可以隨時重建的快取，備份不包含它。
- 沒有帳號、後端、雲端同步或收藏與願望清單的伺服器副本。
- 備份格式 6 由幾個部分組成：每個部分是一個 ZIP 檔，包含完整的項目、照片，以及標明是哪份
  備份第幾個部分的 `backup.json`。最後一個部分記載總共幾個部分與幾筆資料，因此缺檔時還原
  會拒絕並指出缺少哪幾個；分類清單的順序（`terms`）也存在最後一個部分。照片壓縮成 WebP；瀏覽器做不出 WebP 時（例如 Safari）改用 JPEG。
- 備份採取代式還原，會同時取代收藏與願望清單；兩者任一不是空的時，覆蓋前會先自動
  儲存安全備份。0.4.0 之前建立的備份只含收藏，匯入時會保留目前的願望清單；每筆只有
  一張照片的舊版備份也能還原。
- 瀏覽器可能依儲存空間政策移除網站資料，重要收藏請定期備份。
- 目前是可安裝的跨平台 PWA，不是 Android APK／AAB，也不是 iOS IPA／App Store 原生 App。

## 瀏覽器支援範圍

- 核心功能支援 Chrome、Edge、Firefox 與 Safari 的目前及前一個主要版本。
- 收藏、願望清單、備份與無障礙流程會持續以 Chromium 及 WebKit 做自動化測試；由於 Playwright 的
  WebKit 無法模擬離線導覽，service worker 離線啟動僅在 Chromium 測試。iPhone／iPad
  安裝則依賴 Safari 的「加入主畫面」功能。
- 容量估算及持久儲存權限由瀏覽器決定；未授權不影響一般使用，但仍需定期匯出。
- 無痕／私密瀏覽與 App 內嵌瀏覽器不適合長期保存資料，因此不列入支援範圍。

## 支援與問題回報

若有使用問題、程式錯誤或功能建議，請填寫中英文皆可使用的
[問題回報表單](https://tally.so/r/KYNy7M)，不需要 GitHub 帳號。熟悉 GitHub 的使用者
也可以建立 [GitHub issue](https://github.com/fuyo1622/acg_app/issues)。

請勿上傳備份檔、私人收藏照片、密碼或其他敏感資料。安全漏洞請依
[安全政策](SECURITY.md)提供的方式回報，不要填入公開表單或公開 issue。

## 專案與政策資訊

請參考[支援方式](SUPPORT.md)、[版本紀錄](CHANGELOG.md)、[貢獻指南](CONTRIBUTING.md)、
[行為準則](CODE_OF_CONDUCT.md)、[隱私政策](PRIVACY.md)、[安全政策](SECURITY.md)、
[素材來源](ASSETS.md)及[第三方授權](THIRD_PARTY_NOTICES.md)。

## 授權

本專案採用 [MIT License](LICENSE)。
