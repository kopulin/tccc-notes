<template>
  <div ref="root" class="ecg">
  <div class="panel">
    <div class="cols">
      <div>
        <svg class="heart" id="heart" data-s="sa" viewBox="0 0 320 340" role="img" aria-label="心臟傳導系統示意圖">
          <path class="ch atr" d="M40,120 C35,70 75,45 115,52 C145,58 158,85 155,118 C152,140 130,150 100,150 C65,150 43,140 40,120Z"/>
          <path class="ch atr" d="M165,110 C162,72 195,50 232,55 C268,60 285,90 278,118 C272,142 245,150 215,150 C185,150 167,135 165,110Z"/>
          <path class="ch ven" d="M48,165 C48,155 58,154 75,154 L255,154 C272,154 282,160 280,175 C275,245 225,300 168,330 C110,300 55,245 48,165Z"/>
          <path class="sep" d="M158,158 C160,205 164,260 168,322"/>
          <line class="ring" x1="36" y1="152" x2="286" y2="152"/>
          <path class="cd pa" d="M78,72 C100,95 130,122 155,148"/>
          <path class="cd pa" d="M86,74 C130,70 175,80 210,96"/>
          <path class="cd vc" d="M157,150 L159,182"/>
          <path class="cd vc" d="M159,182 C150,220 135,255 115,285"/>
          <path class="cd vc" d="M159,182 C172,215 190,245 218,272"/>
          <path class="cd vc" d="M115,285 C90,262 68,220 62,175 M115,285 C125,300 145,315 165,322 M218,272 C245,245 265,210 268,172 M218,272 C205,295 188,312 170,324 M88,252 l-16,-4 M246,240 l14,-8"/>
          <circle class="nd sa" cx="78" cy="72" r="8"/>
          <circle class="nd av" cx="157" cy="150" r="7"/>
          <text class="out" x="78" y="36">竇房結</text>
          <text x="80" y="128">右心房</text>
          <text x="226" y="112">左心房</text>
          <text x="192" y="174">房室結</text>
          <text x="108" y="226">右心室</text>
          <text x="216" y="206">左心室</text>
        </svg>
        <p class="cap">面對病人的視角：畫面左邊是病人的右邊。虛線是心房和心室之間的絕緣纖維環。</p>
      </div>
      <div style="display:grid;gap:14px">
        <div id="w1"><svg class="paper" id="p1" role="img" aria-label="導程 II 的心電圖波形，標示目前步驟"></svg></div>
        <div class="bar"><button class="btn" id="play">暫停動畫</button><span class="cap" style="margin:0">動畫放慢 5 倍。點任一步驟可停在那一刻。</span></div>
        <div class="steps" id="steps"></div>
        <div class="desc" id="d1"></div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { initConduction } from './modules.js'
const root = ref(null)
let stop = null
onMounted(() => { stop = initConduction(root.value) })
onBeforeUnmount(() => { stop && stop() })
</script>
