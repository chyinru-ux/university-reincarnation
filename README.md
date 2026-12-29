# 大學生學系轉生模擬器

University Reincarnation Simulator：以台灣高中、大學、科系與招生資料為基礎的互動式人生模擬遊戲。

## Phase 0

- Next.js + TypeScript + Tailwind CSS
- 模組化遊戲邏輯：`src/modules`
- Supabase schema contract：`database/schema`
- 資料驗證腳本：`scripts/validate-data`
- MVP 原型頁面：`/simulator`
- 高中加權抽選模組：`src/modules/high-school`

## 本機開發

```bash
npm install
npm run dev
```

資料建置規則：正式資料必須保留來源網址、資料年度與驗證狀態；缺漏資料維持 `pending` 或 `missing`，不可填入估計值。
