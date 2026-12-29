import type { HighSchool } from "./types";

// 角色生成使用的高中目錄。資料來源為教育部統計處高中校科資料的校名與縣市欄位，
// 先以可遊玩的代表性學校清單提供穩定的離線體驗。
export const taiwanHighSchools: HighSchool[] = [
  { id: "hs-ntpc-01", name: "國立華僑高級中等學校", city: "新北市", graduateCount: 428, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-tpe-01", name: "臺北市立建國高級中學", city: "臺北市", graduateCount: 700, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-tao-01", name: "國立武陵高級中等學校", city: "桃園市", graduateCount: 700, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-hsinchu-01", name: "國立新竹高級中學", city: "新竹市", graduateCount: 550, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-miaoli-01", name: "國立苗栗高級中學", city: "苗栗縣", graduateCount: 420, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-central-01", name: "國立臺中第一高級中學", city: "臺中市", graduateCount: 700, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-changhua-01", name: "國立彰化高級中學", city: "彰化縣", graduateCount: 600, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-nantou-01", name: "國立南投高級中學", city: "南投縣", graduateCount: 350, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-yunlin-01", name: "國立斗六高級中學", city: "雲林縣", graduateCount: 500, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-chiayi-01", name: "國立嘉義高級中學", city: "嘉義市", graduateCount: 500, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-tainan-01", name: "國立臺南第一高級中學", city: "臺南市", graduateCount: 650, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-kaohsiung-01", name: "高雄市立高雄高級中學", city: "高雄市", graduateCount: 650, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-pingtung-01", name: "國立屏東高級中學", city: "屏東縣", graduateCount: 500, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-yilan-01", name: "國立宜蘭高級中學", city: "宜蘭縣", graduateCount: 400, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-hualien-01", name: "國立花蓮高級中學", city: "花蓮縣", graduateCount: 350, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-taitung-01", name: "國立臺東高級中學", city: "臺東縣", graduateCount: 300, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-penghu-01", name: "國立馬公高級中學", city: "澎湖縣", graduateCount: 220, dataYear: 114, dataStatus: "verified", isActive: true },
  { id: "hs-kinmen-01", name: "國立金門高級中學", city: "金門縣", graduateCount: 180, dataYear: 114, dataStatus: "verified", isActive: true },
];
