import type { LifeEvent } from "./types";

export const previewLifeEvents: LifeEvent[] = [
  { id: "orientation", title: "新生說明會的下午", description: "你拿著課表穿過陌生的校園，遠處同時傳來社團招募與系辦說明會的聲音。", category: "校園生活", choices: [{ id: "club", text: "先去逛社團博覽會", description: "認識更多同學，讓自己不要只埋頭讀書。", effects: { social: 8, stress: 2 } }, { id: "course", text: "回宿舍整理課程規劃", description: "先把四年的方向整理出雛形。", effects: { academic: 6, stress: -2 } }] },
  { id: "midterm", title: "第一次期中考", description: "考試範圍比想像中廣，你開始思考現在的讀書方法是否真的適合自己。", category: "課業", choices: [{ id: "study", text: "組讀書會一起準備", description: "用合作換取理解，也建立可靠的同伴。", effects: { academic: 7, social: 3 } }, { id: "allnighter", text: "一個人熬夜衝刺", description: "短時間集中火力，但身體與壓力都會付出代價。", effects: { academic: 10, stress: 8, wealth: -2 } }] },
  { id: "part-time", title: "學期中的打工邀請", description: "學長介紹了一份每週兩天的工作，薪水不錯，但會占用晚上的時間。", category: "打工", choices: [{ id: "work", text: "接受工作", description: "增加生活費與實務經驗。", effects: { wealth: 10, experience: 7, stress: 5 } }, { id: "decline", text: "先把課業顧好", description: "保留時間處理目前的學分與適應問題。", effects: { academic: 5, stress: -3 } }] },
  { id: "doubt", title: "我真的適合這個科系嗎？", description: "一門核心課讓你第一次認真懷疑原本的選擇。系上的轉系說明會剛好在下週舉行。", category: "人生岔路", choices: [{ id: "stay", text: "留下來找出適合自己的方法", description: "接受不熟悉的部分，尋找新的學習策略。", effects: { academic: 5, experience: 4, stress: -2 } }, { id: "explore", text: "去了解轉系與重考資訊", description: "不急著做決定，但先替自己保留另一條路。", effects: { experience: 8, stress: 4 } }] },
];
