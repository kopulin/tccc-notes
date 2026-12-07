// 章節清單：側欄（config.ts）與首頁卡片（HomeChapters.vue）共用，新增或調整章節只改這裡

export interface Chapter {
  title: string     // 例如 '04｜M — 大量止血控制'
  details: string   // 首頁卡片的一句說明
  icon: string      // docs/public/icons/ 底下的檔名（不含 .svg）
  slug: string      // docs/chapters/ 底下的檔名（不含 .md）
  draft?: boolean   // 尚未完成：標題自動加註「撰寫中」
}

export interface ChapterGroup {
  text: string
  items: Chapter[]
}

export const chapters: ChapterGroup[] = [
  {
    text: '通用原則',
    items: [
      { title: '01｜概論與原則', details: '核心理念、主要可預防致死原因與 RTF / TEMS 編制組成', icon: 'TCCC', slug: '01-intro' },
      { title: '02｜風險區域與處置時間軸', details: 'TEMS / TECC 三階段差異、時間軸與對應處置優先序', icon: 'Map', slug: '02-risk-zones' },
      { title: '03｜檢傷分類', details: 'EMS / TCCC 戰場檢傷原則、優先順序與標準分類流程', icon: 'Tags', slug: '03-triage' },
    ]
  },
  {
    text: 'MARCH-PAWS',
    items: [
      { title: '04｜M — 大量止血控制', details: '止血帶、傷口填塞、加壓包紮的操作標準與判斷條件', icon: 'MassiveBleeding', slug: '04-massive-bleeding' },
      { title: '05｜A — 呼吸道', details: '呼吸道相關器材、呼吸道評估流程與緊急處置', icon: 'Breathing', slug: '05-airway' },
      { title: '06｜R — 呼吸狀態', details: '氣胸種類、開放性 / 張力性氣胸等處置方式', icon: 'Pneumothorax', slug: '06-respiration' },
      { title: '07｜C — 循環與休克', details: '休克種類、機轉與症狀判斷、基本處置原則', icon: 'IV', slug: '07-circulation' },
      { title: '08｜H — 低體溫與頭部損傷', details: '預防低體溫、TBI 評估與頭部損傷處置原則', icon: 'TBI', slug: '08-hypothermia-head' },
      { title: '09｜P — 疼痛管理', details: '戰場疼痛管理藥物選擇、劑量與給藥途徑', icon: 'Injection', slug: '09-pain' },
      { title: '10｜A — 抗生素', details: '常見抗生素種類、適應症與預防性給藥時機', icon: 'Antibiotics', slug: '10-antibiotics' },
      { title: '11｜W — 傷口管理', details: '包含燒燙傷與基本傷口清創、覆蓋與感染預防處置流程', icon: 'Bandage', slug: '11-wound' },
      { title: '12｜S — 固定與搬運', details: '骨折固定、脊椎保護與戰場搬運技術', icon: 'Splint', slug: '12-splint-transport' },
    ]
  },
  {
    text: '後續處置',
    items: [
      { title: '13｜CCP 開設與撤離', details: '傷患集中處設立標準、運作流程與後送注意事項', icon: 'Ambulance', slug: '13-ccp' },
      { title: '14｜PCC — 延長傷患照護', details: '後送前持續監測與再評估重點', icon: 'Casualty', slug: '14-pcc' },
    ]
  },
  {
    text: '其他注意事項',
    items: [
      { title: '15｜CPR 心肺復甦術', details: 'CPR 基本處置要點、終止條件與戰術環境的處置觀點', icon: 'CPR', slug: '15-cpr' },
    ]
  },
  {
    text: '附錄',
    items: [
      { title: '16｜文件記錄', details: 'TCCC Card 填寫規範與傷患資訊記錄要求', icon: 'Document', slug: '16-documentation' },
      { title: '17｜參考附錄', details: '藥物劑量速查、檢傷標籤說明與快速參考表', icon: 'Book', slug: '17-appendix' },
    ]
  },
  {
    text: '內科急症與延伸照護',
    items: [
      { title: '18｜傷口照護與敷料選擇', details: 'PCC 延長照護與民間自主情境的傷口評估、換藥流程與敷料選擇', icon: 'WoundCare', slug: '18-wound-care', draft: true },
      { title: '19｜胸痛與急性冠心症', details: '胸痛鑑別、心肌梗塞與主動脈剝離的症狀比較、現場評估與緊急處置原則', icon: 'Cardiac', slug: '19-acs', draft: true },
      { title: '20｜12 導程心電圖判讀', details: '電的傳導路徑、心跳波形、12 個導程的觀察角度與常見異常，搭配互動圖解', icon: 'EKG', slug: '20-ecg' },
      { title: '21｜中風識別與處置', details: '缺血性與出血性中風的現場辨識（FAST / BE-FAST）與緊急處置原則', icon: 'Stroke', slug: '21-stroke', draft: true },
      { title: '22｜低血糖', details: '低血糖的辨識、現場評估與緊急處置流程', icon: 'BloodSugar', slug: '22-hypoglycemia', draft: true },
      { title: '23｜恙蟲病', details: '流行病學、症狀辨識與處置原則，適用於野外作業與訓練環境', icon: 'ScrubTyphus', slug: '23-scrub-typhus', draft: true },
    ]
  },
]

export const chapterTitle = (c: Chapter) => c.draft ? `${c.title}（撰寫中）` : c.title
