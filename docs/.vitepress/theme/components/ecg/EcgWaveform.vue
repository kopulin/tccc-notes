<template>
  <div ref="root" class="ecg">
  <div class="panel">
    <div class="chips" id="segs" role="group" aria-label="選擇要量的部位"></div>
    <div class="desc" id="d2"></div>
    <div id="w2"><svg class="paper" id="p2" role="img" aria-label="心電圖紙上的波形與量測"></svg></div>
    <div class="facts" id="f2"></div>
    <div>
      <div class="lab"><label for="hr">拖拉改變心跳速度</label><span class="mono" id="hrv"></span></div>
      <input type="range" id="hr" min="50" max="150" step="1" value="75">
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initWaveform } from './modules.js'
const root = ref(null)
let stop = null
onMounted(() => { stop = initWaveform(root.value) })
onBeforeUnmount(() => { stop && stop() })
</script>
