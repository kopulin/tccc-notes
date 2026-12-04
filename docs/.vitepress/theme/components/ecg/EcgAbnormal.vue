<template>
  <div ref="root" class="ecg">
  <div class="panel">
    <div class="chips" id="pats" role="group" aria-label="選擇異常"></div>
    <div class="desc" id="d4"></div>
    <div class="five" id="five"></div>
    <div class="bar"><label class="tog"><input type="checkbox" id="ghost" checked>疊上正常波形對照（<span class="ghk">藍色</span>）</label><span class="cap" id="pcap" style="margin:0"></span></div>
    <div id="w4"><svg class="paper" id="p4" role="img" aria-label="異常節律條"></svg></div>
    <div class="grid12" id="g4"></div>
  </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initAbnormal } from './modules.js'
const root = ref(null)
let stop = null
onMounted(() => { stop = initAbnormal(root.value) })
onBeforeUnmount(() => { stop && stop() })
</script>
