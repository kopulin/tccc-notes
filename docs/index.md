---
layout: home

hero:
  name: "戰術急救快速查找"
  tagline: TCCC / TECC 技術參考，供 EMT 及課程學員訓練複習與現場查閱使用
  actions:
    - theme: brand
      text: 從概論開始
      link: /chapters/01-intro
    - theme: alt
      text: M — 大量止血控制
      link: /chapters/04-massive-bleeding

features:
  - icon: { src: '/icons/TCCC.svg' }
    title: 01｜概論與原則
    details: 核心理念、主要可預防致死原因與 RTF / TEMS 編制組成
    link: /chapters/01-intro
  - icon: { src: '/icons/Map.svg' }
    title: 02｜風險區域與處置時間軸
    details: TEMS / TECC 三階段差異、時間軸與對應處置優先序
    link: /chapters/02-risk-zones
  - icon: { src: '/icons/Tags.svg' }
    title: 03｜檢傷分類
    details: EMS / TCCC 戰場檢傷原則、優先順序與標準分類流程
    link: /chapters/03-triage
  - icon: { src: '/icons/MassiveBleeding.svg' }
    title: 04｜M — 大量止血控制
    details: 止血帶、傷口填塞、加壓包紮的操作標準與判斷條件
    link: /chapters/04-massive-bleeding
  - icon: { src: '/icons/Breathing.svg' }
    title: 05｜A — 呼吸道
    details: 呼吸道相關器材、呼吸道評估流程與緊急處置
    link: /chapters/05-airway
  - icon: { src: '/icons/Pneumothorax.svg' }
    title: 06｜R — 呼吸狀態
    details: 氣胸種類、開放性 / 張力性氣胸等處置方式
    link: /chapters/06-respiration
  - icon: { src: '/icons/IV.svg' }
    title: 07｜C — 循環與休克
    details: 休克種類、機轉與症狀判斷、基本處置原則
    link: /chapters/07-circulation
  - icon: { src: '/icons/TBI.svg' }
    title: 08｜H — 低體溫與頭部損傷
    details: 預防低體溫、TBI 評估與頭部損傷處置原則
    link: /chapters/08-hypothermia-head
  - icon: { src: '/icons/Injection.svg' }
    title: 09｜P — 疼痛管理
    details: 戰場疼痛管理藥物選擇、劑量與給藥途徑
    link: /chapters/09-pain
  - icon: { src: '/icons/Bugs.svg' }
    title: 10｜A — 抗生素
    details: 常見抗生素種類、適應症與預防性給藥時機
    link: /chapters/10-antibiotics
  - icon: { src: '/icons/Bandage.svg' }
    title: 11｜W — 傷口管理
    details: 包含燒燙傷與基本傷口清創、覆蓋與感染預防處置流程
    link: /chapters/11-wound
  - icon: { src: '/icons/Splint.svg' }
    title: 12｜S — 固定與搬運
    details: 骨折固定、脊椎保護與戰場搬運技術
    link: /chapters/12-splint-transport
  - icon: { src: '/icons/Ambulance.svg' }
    title: 13｜CCP 開設與撤離
    details: 傷患集中處設立標準、運作流程與後送注意事項
    link: /chapters/13-ccp
  - icon: { src: '/icons/Casualty.svg' }
    title: 14｜PCC — 延長傷患照護
    details: 後送前持續監測與再評估重點
    link: /chapters/14-pcc
  - icon: { src: '/icons/CPR.svg' }
    title: 15｜CPR 心肺復甦術
    details: CPR 基本處置要點、終止條件與戰術環境的處置觀點
    link: /chapters/15-cpr
  - icon: { src: '/icons/Document.svg' }
    title: 16｜文件記錄
    details: TCCC Card 填寫規範與傷患資訊記錄要求
    link: /chapters/16-documentation
  - icon: { src: '/icons/Book.svg' }
    title: 17｜參考附錄
    details: 藥物劑量速查、檢傷標籤說明與快速參考表
    link: /chapters/17-appendix
  - icon: { src: '/icons/Bandage.svg' }
    title: 18｜傷口照護與敷料選擇（撰寫中）
    details: PCC 延長照護與民間自主情境的傷口評估、換藥流程與敷料選擇
    link: /chapters/18-wound-care
  - icon: { src: '/icons/Heart.svg' }
    title: 19｜胸痛與急性冠心症（撰寫中）
    details: 胸痛鑑別、心肌梗塞與主動脈剝離的症狀比較、現場評估與緊急處置原則
    link: /chapters/19-acs
  - icon: { src: '/icons/ECG.svg' }
    title: 20｜12 導程心電圖判讀
    details: 電的傳導路徑、心跳波形、12 個導程的觀察角度與常見異常，搭配互動圖解
    link: /chapters/20-ecg
  - icon: { src: '/icons/TBI.svg' }
    title: 21｜中風識別與處置（撰寫中）
    details: 缺血性與出血性中風的現場辨識（FAST / BE-FAST）與緊急處置原則
    link: /chapters/21-stroke
  - icon: { src: '/icons/Drop.svg' }
    title: 22｜低血糖（撰寫中）
    details: 低血糖的辨識、現場評估與緊急處置流程
    link: /chapters/22-hypoglycemia
  - icon: { src: '/icons/Bugs.svg' }
    title: 23｜恙蟲病（撰寫中）
    details: 流行病學、症狀辨識與處置原則，適用於野外作業與訓練環境
    link: /chapters/23-scrub-typhus
---

<script setup>
import { withBase } from 'vitepress'
import { changelog } from './.vitepress/changelog'

const latest = [...changelog].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
</script>

## 更新日誌

最近三筆內容更新。

<!-- 新增紀錄：編輯 docs/.vitepress/changelog.ts，首頁只會顯示最新 3 筆 -->

<table>
  <colgroup>
    <col style="width: 16%" />
    <col style="width: 30%" />
    <col style="width: 54%" />
  </colgroup>
  <thead>
    <tr><th>日期</th><th>章節</th><th>更新內容</th></tr>
  </thead>
  <tbody>
    <tr v-for="item in latest" :key="item.date + item.content">
      <td>{{ item.date }}</td>
      <td><a v-if="item.link" :href="withBase(item.link)">{{ item.chapter }}</a><template v-else>{{ item.chapter }}</template></td>
      <td>{{ item.content }}</td>
    </tr>
  </tbody>
</table>

## 待更新項目

已知需要修正或補充、但尚未更新進內容的項目。完成後即從清單移除。

<!-- 新增項目：在 tbody 加一列 <tr><td>章節</td><td>要更新的內容</td></tr> -->

<table>
  <colgroup>
    <col style="width: 30%" />
    <col style="width: 70%" />
  </colgroup>
  <thead>
    <tr><th>章節</th><th>待更新內容</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="/tccc-notes/chapters/14-pcc.html">14｜PCC — 延長傷患照護</a></td><td>補充急救站設置注意事項：<br>
      · 人力編組與輪替運作<br>
      · 空間配置<br>
      · 常用藥品與器材<br>
      · 物資整備：模組化、庫存管理<br>
      · 個人裝備建議<br>
      · 撤離計劃</td></tr>
    <tr><td><a href="/tccc-notes/chapters/12-splint-transport.html">12｜S — 固定與搬運</a></td><td>補充搬運方式與擔架：<br>
      · 四折擔架<br>
      · 軟擔架<br>
      · 卷式擔架<br>
      · 人員編組</td></tr>
    <tr><td><a href="/tccc-notes/chapters/18-wound-care.html">18｜傷口照護與敷料選擇</a></td><td>補充傷口照護與簡易縫合</td></tr>
    <tr><td>新章節</td><td>WFA 野外緊急醫療與急症</td></tr>
    <tr><td>新章節</td><td>內科急症：腦出血（中風）、主動脈剝離、心肌梗塞</td></tr>
  </tbody>
</table>
