<template>
  <div ref="root" class="ecg">
  <div class="panel">
    <div class="cols narrow">
      <div>
        <svg class="torso" id="torso" viewBox="0 0 300 380" role="group" aria-label="電極位置，點選切換導程"></svg>
        <p class="cap">肢體電極畫的是監視器常用的貼法（貼在肩膀與下腹）。點電極或右側小圖都能切換。</p>
        <svg class="view" id="view" role="img" aria-label="導程觀察方向與心臟電流方向"></svg>
        <p class="cap" id="vcap"></p>
      </div>
      <div style="display:grid;gap:14px">
        <div class="lhead"><span class="lname" id="ln"></span><span class="tag" id="lt"></span><span class="cap" id="lf" style="margin:0"></span></div>
        <div class="rule"><p id="why"></p></div>
        <div id="w3"><svg class="paper" id="p3" role="img" aria-label="選取導程的波形"></svg></div>
        <div class="chips" id="reg3" role="group" aria-label="依解剖區域篩選"></div>
        <div class="grid12" id="g12"></div>
        <p class="cap" style="margin:0">小圖照標準報告排列，用半增益（5 mm/mV）顯示，方便一次看完。</p>
        <div class="legend" id="leg"></div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initLeads } from './modules.js'
const root = ref(null)
let stop = null
onMounted(() => { stop = initLeads(root.value) })
onBeforeUnmount(() => { stop && stop() })
</script>
