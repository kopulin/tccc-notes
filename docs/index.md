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
