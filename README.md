# 大學生學系轉生模擬器

**University Reincarnation Simulator** 是一個以臺灣高中、校排、升學選擇與大學生活為核心的互動式人生模擬器。

## 立即遊玩

👉 [開啟線上平台](https://chyinru-ux.github.io/university-reincarnation/)

> 平台由 GitHub Pages 自動部署。若剛推送新版本，請等待 GitHub Actions 完成部署後再重新整理頁面。

## 遊戲流程

1. 點擊「開始新身分」，生成一張虛構角色卡。
2. 角色卡會抽出臺灣居住縣市、家庭資源、初始壓力、潛力、強項、就讀高中與校排。
3. 系統依校排與潛力，提供學校成績接近、但科系方向不同的升學選項。
4. 選擇學校與科系後，直接進入大學生活模擬器。
5. 四年共 24 段生活事件，每學期約 3 段；敘述事件會自動播放，選擇事件會停下等待決定。
6. 可使用 `0.5x`、`1x`、`2x` 調整敘述事件速度。
7. 途中可能遇到戀愛、夜生活、朋友、社團、打工、旅行、健康、實習、轉系與其他生活片段。
8. 「特殊經歷」可觸發重考、轉系、雙主修與休學；完成後會直接改變目前學校或科系，並影響後續故事。
9. 模擬只進行到大四，最後依累積狀態生成畢業後去向，例如就業、研究所、海外交換或重新整理人生方向。

## 目前功能

- 文青、紙張感的角色卡介面與粗體中文排版
- 臺灣縣市居住地與高中資料
- 高中依畢業生人數加權抽選
- 校排與潛力導向的升學匹配
- 學校成績接近、科系類型多元的升學選項
- 24 段大學生活事件與自動播放敘述
- 0.5x／1x／2x 事件速度控制
- 大一至大四進度條
- 重考、轉系、雙主修、休學特殊經歷
- 特殊經歷結果會改變目前就讀學校／科系
- 依學業、社交、經驗、財務與壓力生成畢業結果
- Supabase 官方招生資料匯入與瀏覽器端讀取
- GitHub Actions 自動建置並部署到 GitHub Pages

## 技術架構

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Supabase
- Vitest
- GitHub Pages + GitHub Actions

主要目錄：

```text
src/app/                    Next.js 頁面與 UI
src/modules/character/      角色卡生成
src/modules/high-school/    高中資料與加權抽選
src/modules/admission/      升學選項與官方資料匹配
src/modules/life-events/    生活事件與特殊經歷
database/schema/            Supabase 資料表與 RLS schema
scripts/                    資料匯入與驗證腳本
data/raw/                   官方原始資料
docs/                       專案計畫與資料規格
.github/workflows/          GitHub Pages 部署流程
```

## 本機執行

需求：Node.js 20 以上與 npm。

```bash
npm install
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)。如果 3000 已被使用，Next.js 會自動改用其他連接埠，例如 3001。

## 檢查專案

```bash
npm run typecheck
npm test
```

目前包含高中抽選與特殊經歷條件測試。

## Supabase 設定

1. 在 Supabase 建立專案。
2. 依序執行 `database/schema/001_core.sql` 至 `005_rls_policies.sql`。
3. 複製 `.env.example` 為 `.env.local`。
4. 填入：

```env
NEXT_PUBLIC_SUPABASE_URL=你的 Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 Anon Key
SUPABASE_SERVICE_ROLE_KEY=你的 Service Role Key
```

5. 執行資料匯入：

```bash
npm run import:high-schools
npm run import:admissions
npm run import:supabase
```

`SUPABASE_SERVICE_ROLE_KEY` 只能用於本機匯入或伺服器環境，不能提交到 GitHub、瀏覽器程式碼或截圖。

## 資料來源

- 教育部統計處高中資料：<https://stats.moe.gov.tw/files/opendata/base2.csv>
- 教育部統計處大專校院資料：<https://stats.moe.gov.tw/files/opendata/sdata.csv>
- 大學考試入學分發委員會：<https://www2.uac.edu.tw/downloads.htm>
- 校園生活事件為遊戲敘事；官方學校、科系與招生資料會保留資料年度、來源網址與驗證狀態。

## 部署到 GitHub Pages

本專案已設定 `.github/workflows/deploy-pages.yml`：

1. 將程式推送到 `main`。
2. GitHub Actions 執行 `npm ci`、`npm run build`。
3. Next.js 產生 `out/` 靜態網站。
4. GitHub Pages 自動發布新版平台。

Repository：<https://github.com/chyinru-ux/university-reincarnation>

平台網址：<https://chyinru-ux.github.io/university-reincarnation/>

## 專案文件

- [完整專案計畫](docs/PROJECT_PLAN.md)
- [校園資料規劃](database/sources/campus-data-plan.md)
- [資料目錄說明](data/README.md)

## 重要說明

角色姓名、家庭敘事、性格、能力與生活事件屬於虛構遊戲內容；高中、大學、科系與招生資料則盡量使用可追溯的公開來源。這是一個娛樂性模擬器，不代表真實錄取結果或升學建議。
