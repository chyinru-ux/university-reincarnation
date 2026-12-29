# Data pipeline

`data/raw` stores downloaded source files without manual edits. `data/normalized` stores outputs produced by import scripts.

## Current source

- Publisher: Ministry of Education, Department of Statistics
- Dataset: 大專校院各校科系別概況
- URL: https://stats.moe.gov.tw/files/opendata/sdata.csv
- Government open-data page: https://data.gov.tw/dataset/9621
- Fields include academic year, university code/name, department code/name, day/evening, degree level, student count, faculty count, graduates, county/city and system.
- The importer keeps only `B 學士` rows for undergraduate department candidates and retains the original academic year and source URL.

## High-school source

- Dataset: 高級中等學校科別資料
- URL: https://stats.moe.gov.tw/files/opendata/base2.csv
- Government open-data page: https://data.gov.tw/dataset/9617
- The importer excludes `J 國中部` rows and aggregates male/female graduates by school code and academic year. Ownership and school type remain unfilled until a source provides those fields, so the result is not marked `verified` automatically.

## University admission source

- Publisher: 大學考試入學分發委員會
- Historical downloads: https://www2.uac.edu.tw/downloads.htm
- Current raw files: `data/raw/uac/115_04.pdf` (系組最低錄取分數及錄取人數) and `data/raw/uac/115_05.pdf` (校系條件與招生名額錄取人數)
- Run `npm run import:admissions` to generate `data/normalized/uac_admissions.json`.
- The first importer targets 115 學年度分發入學 and records the official department code, admitted count, minimum score and subject-weighting tokens. Rows remain `collected` until the code is matched to the Ministry of Education department master data and manually checked.

Campus-life facts will be collected separately from university official student handbooks, campus service pages, dormitory pages, club portals and transportation pages. A source must be attached before a fact is marked `verified`. Game events can be fictional, but must be marked `is_fictional = true`.
