# DEV LOG｜TCCC 戰術急救快速查找網站

## TL;DR

網站已正式上線：**https://kopulin.github.io/tccc-notes/**。內容持續更新中，push 後約 35 秒自動部署。本機 git 環境已重設完畢，`tccc-notes` 為獨立 repo，remote 指向 `kopulin/tccc-notes.git`。

新增「內科急症 / 延伸照護」群組（Ch.18–23），骨架已建立，**文字內容交由 Gemini 撰寫，圖片交由 ChatGPT 製作，Claude Code 負責寫入與技術調整**。

---

## [2026-12-25] Session｜介面樣式與上層首頁統一

- 使用者決定：按鈕、搜尋框、表格等由方角改為 8px 圓角，與 notesforselftraining 一致；藍色配色不變，章節內容未改
- 一併調整：側欄選取樣式、提示區塊（加圖示）、引用區塊、上一章／下一章、首頁大標字級
- 數值集中在 `docs/.vitepress/theme/custom.css` 開頭的 `--ui-*` 變數；提示區塊圖示在 `theme/icons/`，取自使用者的 Figma 圖示庫

---

## [2026-12-05] Session｜心電圖章節正式上線、狀態整理

### 完成項目
- 確認心電圖章節（原 Ch.22，重排後為 **Ch.20 `20-ecg.md`**）與 Vue 互動元件已合併到 main 並上線：https://kopulin.github.io/tccc-notes/chapters/20-ecg.html
- 內科章節已依主題重排：19 胸痛與急性冠心症 → 20 心電圖 → 21 中風 → 22 低血糖 → 23 恙蟲病
- 首頁章節卡片改由 `HomeChapters.vue` 依側欄分組顯示；章節清單集中在 `docs/.vitepress/chapters.ts`（側欄與首頁共用），`draft: true` 會自動加註「撰寫中」
- Ch.20：移除頂端「[draft] 互動元件測試中」提示，frontmatter `status` 改為 `published`
- Ch.20.4 胸前貼片順序改為 V1 → V2 → V4 → V3 → V6 → V5（口訣「兩頭先貼、中間補」），補常見誤解（V2 不在 V1 和 V3 中間）
- 新增 `EcgPlacement.vue`：胸廓示意圖＋逐步貼片（定位 → V1…V5），每步高亮肋間／參考線／中點輔助線，可點電極或步驟切換、看全部位置；樣式寫在元件內 `<style>`，已在 `theme/index.ts` 註冊
- 獨立版 `docs/public/prototypes/ecg/index.html` **未**同步這次的貼片互動

### 注意
- 下面 12-03、12-04 兩則寫的「尚未合併、未上線」與「Ch.22」都是當時狀態，現已過時；檔名與章號以本則為準
- `feat/ecg-prototype` 分支內容已全部在 main 裡，可視需要刪除

---

## [2026-12-04] Session｜心電圖原型 B 階段：改寫成 Vue 元件（尚未上線）

> ⚠️ **仍在 `feat/ecg-prototype` 分支，尚未合併到 main，網站沒有上線。**

### 完成項目
- 四個互動區改寫成 Vue 元件，放在 `docs/.vitepress/theme/components/ecg/`：
  - `EcgConduction.vue`（22.1 傳導路徑）、`EcgWaveform.vue`（22.2 波形拆解）、`EcgLeads.vue`（22.3 12 導程）、`EcgAbnormal.vue`（22.4 常見異常）
  - `model.js`：心臟電向量模型與心電圖紙繪製（共用）；`modules.js`：各互動區的行為；`ecg.css`：元件樣式
- `theme/index.ts` 全域註冊元件，任何 md 都能直接寫 `<EcgLeads />` 等標籤
- `22-ecg.md`：說明文字從 HTML 搬回 markdown（表格維持 HTML `<table>` 慣例），每節文字後面接對應元件；移除 iframe
- 元件顏色改吃網站變數（`--vp-c-*`），網站深色模式切換時會跟著變；版面用 container query，在文章欄寬內自動改成上下排列
- 本機建置通過，桌機、手機、深色模式截圖確認過

### 注意
- `docs/public/prototypes/ecg/index.html` 的獨立版保留，可直接用瀏覽器開；之後若修改內容，**以 Vue 元件版為主**，獨立版不一定同步
- 文字內容要改：直接改 `22-ecg.md`；互動區裡的說明（步驟、異常狀況的解釋）在 `modules.js` 裡的 STEPS / SEGS / PATS 陣列

### 下一步 To-Do
- [ ] 設計師在本機 `npm run docs:dev` 試用 Ch.22
- [ ] 決定上線時：合併到 main，並決定是否把 Ch.22 加進 sidebar、status 改 published

---

## [2026-12-03] Session｜Ch.22 心電圖互動原型（尚未上線）

> ⚠️ **目前狀態：只在 `feat/ecg-prototype` 分支，尚未合併到 main，網站沒有上線。**（設計師決定先留在分支）

### 完成項目
- 新增 12 導程心電圖互動原型：`docs/public/prototypes/ecg/index.html`（單一 HTML，CSS/JS 都寫在檔案裡，可直接用瀏覽器開啟）
- 四個模組，每個都是「先讀說明文字 → 再操作互動區」：
  1. 電從哪裡走：去極化／再極化說明、傳導路徑動畫對應 P / QRS / T
  2. 一個心跳的波形：心電圖紙規格、各段量測與正常值、心跳速度滑桿
  3. 12 個拍攝角度：12 導程逐一介紹表、電極位置、夾角說明、12 導程小圖
  4. 常見異常：判讀五問（白話表格）、NSR / AFib / VT / VF / 3° AVB / 下壁與前壁 STEMI / 高血鉀，可疊藍色正常波形對照
- `docs/chapters/22-ecg.md`：在 draft 提示下方用 iframe 嵌入原型（高 900px），並附「在新分頁全螢幕開啟」連結
- 本機 `npm run docs:build` 建置通過

### 設計師決策記錄
#### 互動原型的嵌入方式
- **選項**：A. 獨立 HTML + iframe／B. Vue 元件／C. 先 A 後 B
- **決定**：C。先用獨立 HTML 快速驗證，內容確定後再改寫成 Vue 元件放進章節（兩次都由 Claude 寫）
- **目前進度**：完成 A 階段

#### 內容呈現原則
- 每段先文字說明、再接互動區；互動區內的說明文字放在波形「上方」，讓人先讀再按圖索驥
- 正常對照波形用品牌藍，不用灰色（灰色在粉紅格線上難辨識）

### 路徑注意（重要）
- iframe 是原生 HTML，VitePress **不會**自動補 base，所以要寫完整路徑 `/tccc-notes/prototypes/ecg/index.html`（和 markdown 圖片寫 `/images/...` 的規則不同）

### 在另一台電腦接手
```bash
cd tccc-notes
git fetch origin
git checkout feat/ecg-prototype
npm install
npm run docs:dev   # → http://localhost:5173/tccc-notes/chapters/22-ecg
```
原型也可以直接用瀏覽器開 `docs/public/prototypes/ecg/index.html` 預覽。

### 下一步 To-Do
- [ ] 設計師試用並回饋原型內容
- [ ] 決定上線時：把 `feat/ecg-prototype` 合併到 main（push main 會自動部署）
- [ ] Ch.22 仍是 draft、不在側邊欄；上線前決定是否加入 config.ts sidebar 並把 status 改為 published
- [ ] iframe 高度固定 900px（內容較長，會在框內捲動）；深色模式跟隨系統而非網站切換開關
- [ ] B 階段：把原型改寫成 Vue 元件，文字搬回 md，與網站樣式、深色模式完全整合

---

## [2026-05-30] Session｜網站部署上線、內容持續編修

### 完成項目
- **網站正式部署上線**：https://kopulin.github.io/tccc-notes/
- **GitHub repo 重建**：原本 git init 在錯誤的上層資料夾（Projects/），重新在 `tccc-notes/` 內建立獨立 repo 並 push
- **修正圖片路徑錯誤**：`10-antibiotics.md` 的圖片路徑從 `/tccc-notes/images/` 修正為 `/images/`
- **內容編修**：`11-wound.md` 新增傷口敷料選擇章節（泡棉、海藻膠、人工皮、水凝膠、銀離子、麥盧卡蜂蜜）
- **`10-antibiotics.md`** 抗生素章節重新整理為閱讀式格式，補充比較表格

### 圖片路徑規則（重要）
- ✅ 正確：`/images/檔名.xxx`
- ❌ 錯誤：`/tccc-notes/images/檔名.xxx`（只有 config.ts 的 base 才加 `/tccc-notes/`）

### 部署流程（已建立）
每次編修後：commit → 我用指令 push → Actions 自動部署（約 35 秒）

---

## [2026-05-30] Session｜表格語法全面轉換、校稿與插圖補充

### 完成項目
- **所有 md 表格 → HTML `<table>` 語法**（12 個章節、22 張表格，含 rowspan）
  - `docs/chapters/01-intro.md`、`03-triage.md`、`06-respiration.md`
  - `docs/chapters/07-circulation.md`、`08-hypothermia-head.md`、`09-pain.md`
  - `docs/chapters/10-antibiotics.md`、`11-wound.md`、`13-pcc.md`
  - `docs/chapters/15-ccp.md`、`16-documentation.md`、`17-appendix.md`
- **燒傷輸液計算改為 Callout Block**（`docs/chapters/11-wound.md`）
  - ATLS → `::: info`（藍邊）；Rule of Ten → `::: warning`（黃邊）
- **md 文字校稿**（設計師在對話外完成，對照 Notion 原版）
- **各章節插圖補充**（設計師在對話外完成，圖片路徑已更新）

### 設計師決策記錄

#### 公式類內容的呈現方式
| 欄位 | 內容 |
|------|------|
| 考慮選項 | A：Code Block（等寬字體、灰底）　／　B：Callout Block（左側色條） |
| 決定 | 選 B（Callout Block） |
| 理由 | A 的黃色警示色對比過強、閱讀疲勞；B 的左色條視覺較柔和 |
| 可重新討論的條件 | 未設定 |
| 記錄時間 | 2026-05-30 |

### 已知問題 / 技術債
- [ ] 各表格欄寬尚未微調（colgroup width 已開放，設計師可自行調整數值）｜影響：視覺比例｜Blocking：否
- [ ] 手機版表格 overflow-x 溢出問題尚未處理｜影響：手機閱讀體驗｜Blocking：否

### 下一步 To-Do
- [ ] P0｜建立 GitHub repo 並 push（見 DEV_LOG 部署流程）
- [ ] P0｜Settings → Pages → Source 選 GitHub Actions
- [ ] P0｜確認 `config.ts` 的 `base` 路徑（目前為 `/tccc-notes/`）
- [ ] P1｜各表格欄寬微調（colgroup width）
- [ ] P1｜手機版表格 overflow-x 修正
- [ ] P1｜YouTube 嵌入 & 圖片 caption 補充
- [ ] P1｜2026 TCCC 新內容更新
- [ ] P1｜首頁章節卡片 features.details 文字確認
- [ ] P2｜各章節 description frontmatter 填寫
- [ ] P2｜各章節 last_updated frontmatter 填寫

### 環境異動
- 無異動

---

## 專案狀態

| 項目 | 狀態 | 備註 |
|------|------|------|
| PRD | ✅ 完成 | 見 `PRD.md`，全部 7 章已填充 |
| VitePress 設定 | ✅ 完成 | `docs/.vitepress/config.ts` |
| Carbon 主題 CSS | ✅ 完成 | `docs/.vitepress/theme/custom.css` |
| GitHub Actions 部署 | ✅ 完成 | `.github/workflows/deploy.yml` |
| 首頁 `index.md` | ✅ 完成 | layout: home，17 章 features，含 icon |
| 章節 md 內容 | ✅ 完成 | 17 個檔案已從 tccc-reference.md 遷移，全部 published |
| 首頁 icon | ✅ 完成 | 17 章各配一個 SVG icon，來自 Design System |
| 圖片資源 | ✅ 完成 | 複製至 `docs/public/`，路徑已更新為絕對路徑 |
| 手機版表格樣式 | ⚠️ 待處理 | 表格在小螢幕顯示不佳，需調整 CSS |
| 所有表格轉 HTML 語法 | ✅ 完成 | 12 檔、22 張，含 colgroup 欄寬設定 |
| md 文字校稿 | ✅ 完成 | 對照 Notion 原版逐章校對 |
| 圖片補充 | ✅ 完成 | 各章節插圖已加入並更新路徑 |
| GitHub repo 建立 | ✅ 完成 | https://github.com/kopulin/tccc-notes |
| 首次部署 | ✅ 完成 | https://kopulin.github.io/tccc-notes/ |

---

## To-Do List

### 🔴 P0 — 必須完成才能上線

- [x] ~~內容遷移（17 章）~~
- [x] ~~**建立 GitHub repo** 並 push 程式碼~~
- [x] ~~**設定 GitHub Pages**：Settings → Pages → Source 選 GitHub Actions~~
- [x] ~~**確認 `config.ts` 的 `base`**：`/tccc-notes/`~~

### 🟡 P1 — 上線後優化

- [ ] **⏳ 進行中｜md 文字校對**：逐章對照 Notion 原版，修正文字錯誤與落差（2026-05-28 已開始）
- [ ] **⏳ 進行中｜表格寬度樣式**：`custom.css` 調整 table 欄寬，改善各章節表格顯示比例
- [ ] **⏳ 進行中｜YouTube 嵌入 & 圖片說明**：各章節補充影片連結與圖片 caption 文字
- [ ] **手機版表格樣式**：表格在小螢幕橫向溢出，需加 `overflow-x: auto` 或改為 scroll 容器
- [ ] **2026 TCCC 新內容**：參考最新課程資料，更新 `tccc-reference.md` 後同步至對應章節 md 檔
- [ ] **首頁章節卡片描述**：`docs/index.md` 的 features.details 目前為暫定文字，需作者確認或調整
- [ ] **各章節 `description` frontmatter**：用於搜尋結果摘要，目前為暫定文字
- [ ] **各章節 `last_updated` frontmatter**：填入最後更新日期

### 🟢 P2 — 功能強化

- [ ] 確認搜尋結果呈現方式是否符合需求（目前使用 VitePress local search 預設行為）
- [ ] 評估是否需要自訂首頁版型（目前使用 VitePress layout: home，非 mockup 設計稿版型）

---

## 重要規則（給 Claude）

1. **內容不可自行改寫**：`docs/chapters/*.md` 的 TCCC 技術內容不得自行 paraphrase 或重新整理，任何內容修改需作者確認。
2. **`docs/chapters/*.md` 是唯一內容真實來源**：內容遷移階段已完成，日後新增或修訂內容直接在章節 md 檔操作。`tccc-reference.md` 保留為歷史備份，不再同步維護。
3. **PRD.md 是設計決策記錄**：實作有疑問時先查 PRD，不要自行決定視覺或結構。

---

## 目錄結構說明

```
tccc-notes/
├── PRD.md                    ← 產品需求文件（完整）
├── DEV_LOG.md                ← 本檔案
├── mockup.html               ← UI 原型，可直接用瀏覽器開啟預覽
├── tccc-reference.md         ← ⚠️ 內容真實來源，不可刪除
├── TCCC TECC 急救筆記*.md     ← 原始課程筆記（參考用）
│
├── package.json              ← npm scripts（docs:dev / docs:build）
├── .gitignore
│
├── docs/
│   ├── index.md              ← 首頁（VitePress layout: home）
│   ├── .vitepress/
│   │   ├── config.ts         ← Sidebar、搜尋、base path
│   │   └── theme/
│   │       ├── index.ts      ← 載入 custom.css
│   │       └── custom.css    ← IBM Carbon 色彩 / 字體 / 方角覆蓋
│   └── chapters/
│       ├── 01-intro.md       ← 概論與原則
│       ├── 02-risk-zones.md  ← 風險區域
│       └── ... 共 17 個      ← 全部 status: published
│
└── .github/
    └── workflows/
        └── deploy.yml        ← push to main → 自動部署 GitHub Pages
```

---

## 本地開發啟動

```bash
# 首次
npm install

# 開發（hot reload）
npm run docs:dev
# → http://localhost:5173/tccc-notes/

# Build 確認
npm run docs:build
npm run docs:preview
```

---

## 部署流程

```bash
# 首次設定 GitHub repo
git init
git add .
git commit -m "init: VitePress setup"
git branch -M main
git remote add origin https://github.com/[帳號]/tccc-notes.git
git push -u origin main

# GitHub 上：Settings → Pages → Source → GitHub Actions
# 之後每次 push main 自動部署，約 1–2 分鐘生效
```

---

## 設計規範快查

| 項目 | 值 |
|------|-----|
| Accent（Light） | `#0f62fe` IBM Blue |
| Accent（Dark） | `#4589ff` Blue-40 |
| Background（Light） | `#ffffff` |
| Background（Dark） | `#161616` Gray-100 |
| Surface-1 | `#f8f8f8` / `#262626` |
| Hairline | `#e0e0e0` / `#393939` |
| Draft Badge | `#f1c21b` Warning Yellow |
| 圓角 | `0px`（方角，Carbon 核心） |
| Transition | `150ms ease` |
| 字體 | IBM Plex Sans + 系統中文 |
| Sidebar 寬 | `240px` |
| Content 最大寬 | `720px` |

完整規範見 `PRD.md` 第 2 章（視覺方向）與第 6 章（UI 規範）。

---

## AI 工作分工（省 token 策略）

### 分工總覽
| AI | 負責任務 |
|------|------|
| **Gemini** | 章節文字內容撰寫（貼骨架 → 請它填內容，只輸出文字） |
| **ChatGPT** | 章節插圖製作（解剖圖、流程圖、示意圖） |
| **Claude Code** | 檔案寫入、`config.ts` 調整、CSS 修改、部署除錯 |

### Gemini 文字流程
1. 把對應的 `.md` 骨架貼給 Gemini，請它填寫各段落內容（只輸出 md 文字，不建立檔案）
2. 確認內容後，告訴 Claude Code：「這是 Ch.XX 的內容，寫入 `docs/chapters/XX.md`，status 改 published」
3. Claude Code 只做寫入，token 消耗極少

### ChatGPT 圖片流程
1. 描述需要的圖（解剖位置、流程步驟等），請 ChatGPT 產圖
2. 下載後放入 `docs/public/images/`
3. 告訴 Claude Code 更新對應 `.md` 的圖片路徑

### Claude Code 保留任務
| 任務 | 原因 |
|------|------|
| 寫入 / 更新 `.md` 檔 | 需要直接操作專案資料夾 |
| `config.ts`、CSS 調整 | 需要讀現有程式碼才能正確修改 |
| sidebar 順序調整 | 同上 |
| 部署除錯 | 需要跑指令、看 terminal 輸出 |

---

## Session 記錄

| 日期 | 完成事項 |
|------|---------|
| 2026-05-27 | PRD 1–7 章全部完成；VitePress 骨架建立；mockup.html 原型完成；DEV_LOG 建立 |
| 2026-05-27 | 17 個章節 md 內容從 tccc-reference.md 遷移完畢，全部 status: published |
| 2026-05-27 | 首頁卡片加上 icon（Design System SVG）；圖片路徑修正至 docs/public；亮色卡片調淺至 #f8f8f8；深色 icon 亮度修正 |
| 2026-05-28 | 開始逐章校對 md 文字（對比 Notion 原版）；進行表格寬度樣式調整；待回家繼續：YouTube 嵌入 & 圖片說明補充 |
| 2026-05-30 | md 文字校稿完成；各章節插圖補充完成；所有表格轉為 HTML `<table>` 語法（22 張）；燒傷公式改為 Callout Block |
| 2026-05-30 | 網站正式部署上線；GitHub repo 重建（修正原本 git init 在錯誤的上層 Projects/ 資料夾）；修正圖片路徑 |
| 2026-06-01 | 本機 git 環境重設：tccc-notes 從上層 Projects repo 分離，重新 clone 為獨立 repo，remote 指向 kopulin/tccc-notes.git |
| 2026-06-01 | 新增「內科急症 / 延伸照護」群組規劃（Ch.18–23）；建立 6 個 draft md 骨架；確立三 AI 分工策略（Gemini 文字、ChatGPT 圖片、Claude Code 寫入） |
| 2026-12-03 | Ch.22 新增 12 導程心電圖互動原型（docs/public/prototypes/ecg/），iframe 嵌入；僅在 feat/ecg-prototype 分支，尚未合併上線 |
| 2026-12-04 | 心電圖原型改寫成 Vue 元件（theme/components/ecg/），Ch.22 文字搬回 md、移除 iframe；仍在 feat/ecg-prototype 分支 |
| 2026-12-04 | 心電圖元件整合 Gemini 版優點：校準方波、ST 抬高（紅）／對側壓低（橘）標色、解剖區域篩選、常見異常點導程放大、新增側壁 STEMI（只改 theme/components/ecg/，未動 22-ecg.md 文字）；參考檔在專案檔案區 ecg-prototype/reference-gemini/ |
| 2026-12-04 | 合併上線 main；18–23 章依主題重排：19 胸痛與急性冠心症、20 心電圖（原 22-ecg.md → 20-ecg.md，小節 22.x → 20.x）、21 中風、22 低血糖；舊網址 22-ecg.html 用 public/chapters/22-ecg.html 轉址；側欄與首頁列出 18–23，未完成章節標示撰寫中 |
| 2026-12-04 | 首頁章節卡片依側欄分組分區顯示（theme/components/HomeChapters.vue）；章節清單集中到 docs/.vitepress/chapters.ts，側欄與首頁共用，新增章節只改這裡 |
| 2026-12-07 | 首頁章節卡片 icon 更新：08/18–23 換新 icon（Figma 匯出，保留 40×40 Frame），10 抗生素與 23 恙蟲病互換，Bugs/Bacteria 改名為 ScrubTyphus/Antibiotics |
