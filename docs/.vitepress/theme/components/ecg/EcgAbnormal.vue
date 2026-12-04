<template>
  <div ref="root" class="ecg">
  <div class="panel">
    <div class="chips" id="pats" role="group" aria-label="選擇異常"></div>
    <div class="desc" id="d4"></div>
    <div class="five" id="five"></div>
    <div class="bar"><label class="tog"><input type="checkbox" id="ghost" checked>疊上正常波形對照（<span class="ghk">藍色</span>）</label><span class="cap" id="pcap" style="margin:0"></span></div>
    <div id="w4"><svg class="paper" id="p4" role="img" aria-label="異常節律條"></svg></div>
    <div class="chips" id="reg4" role="group" aria-label="依解剖區域篩選"></div>
    <div class="grid12" id="g4"></div>
    <div id="zw4"><p class="cap" id="z4cap" style="margin:0 0 6px"></p><div class="zbox"><svg class="paper" id="z4" role="img" aria-label="放大的導程波形"></svg></div></div>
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
