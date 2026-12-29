# 大學生學系轉生模擬器

University Reincarnation Simulator：以台灣高中、大學、科系與招生資料為基礎的互動式人生模擬遊戲。玩家先獲得一張虛構高中生角色卡，再選擇升學方案，最後模擬四年大學生活與畢業後人生。

## 核心體驗

1. 點擊開始後，同時抽出高中與校排，生成一份角色出生登記卡。
2. 角色卡包含虛構姓名、居住地區、家庭背景、就讀高中、校排、潛力指數、強項與初始狀態。
3. 系統提供 3～6 個大學／科系／招生管道候選，玩家比較後自行選擇。
4. 選定學校與科系後，才開始大一至大四的學期事件模擬。
5. 重考、轉系、轉學、休學／復學、雙主修、輔系、交換與延畢會形成特殊人生分支。

完整計畫請參考 [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md)。

## Phase 0

- Next.js + TypeScript + Tailwind CSS
- 模組化遊戲邏輯：`src/modules`
- Supabase schema contract：`database/schema`
- 資料驗證腳本：`scripts/validate-data`
- MVP 原型頁面：`/simulator`
- 高中加權抽選模組：`src/modules/high-school`
- 角色卡與升學選擇：規劃於 Phase 1～2 實作
- 特殊經歷系統：規劃於 Phase 4 實作

## 資料庫與資料來源

- 官方原始資料：`data/raw/`
- 匯入後資料：`data/normalized/`（由腳本產生，不手動修改）
- 資料表 schema：`database/schema/`
- 校園生活資料來源規劃：[`database/sources/campus-data-plan.md`](database/sources/campus-data-plan.md)

目前已下載教育部統計處「大專校院各校科系別概況」CSV，並提供只保留大學部 `B 學士` 資料的匯入腳本：

```bash
npm run import:departments
npm run import:facilities
npm run import:high-schools
npm run import:admissions
```

### Supabase 連線與匯入

1. 在 Supabase 建立專案，依序執行 `database/schema/001_core.sql` 至 `005_rls_policies.sql`。
2. 複製 `.env.example` 為 `.env.local`，填入 `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`，伺服器匯入另外填入 `SUPABASE_SERVICE_ROLE_KEY`。
3. 執行 `npm run import:supabase`，將目前的官方 115 學年度分發資料寫入 `universities`、`departments` 與 `admission_records`。

`SUPABASE_SERVICE_ROLE_KEY` 只能用於本機匯入或伺服器環境，不能放進瀏覽器程式碼、Git 或截圖。

`005_rls_policies.sql` 會啟用 Row Level Security。瀏覽器只能讀取已標記為 `collected`、`verified` 或 `published` 的公開資料，所有寫入都必須經由 Service Role 匯入腳本完成。

高中統計、招生分發資料與各校校園資料會分開匯入，所有資料保留來源網址、資料年度與驗證狀態。

## 本機開發

```bash
npm install
npm run dev
```

測試與型別檢查：

```bash
npm run typecheck
npm test
```

若 `3000` 已被使用，Next.js 會自動改用其他 port，例如 `http://localhost:3001`。

資料建置規則：正式資料必須保留來源網址、資料年度與驗證狀態；缺漏資料維持 `pending` 或 `missing`，不可填入估計值。

角色姓名、家庭敘事、性格與能力標籤屬於虛構遊戲資料；高中、大學、科系與招生規則則必須使用可追溯來源，兩類資料在 schema 與介面上分開標示。

目前 `/simulator` 已提供角色卡預覽流程；高中欄位在正式資料匯入前會顯示待驗證狀態，不會冒充真實學校資料。
