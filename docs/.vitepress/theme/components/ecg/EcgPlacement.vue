<template>
  <div class="ecg">
  <div class="panel">
    <div class="cols place">
      <div>
        <svg class="chest" viewBox="20 40 260 230" role="group" aria-label="胸前貼片位置示意圖">
          <!-- 軀幹、鎖骨、胸骨 -->
          <path class="body" d="M62,58 C100,66 200,66 238,58 C258,62 266,78 266,102 L262,268 L38,268 L34,102 C34,78 42,62 62,58Z"/>
          <path class="bone" d="M88,72 Q116,80 142,74 M158,74 Q184,80 212,72"/>
          <path class="stern" d="M141,68 L159,68 L161,108 L159,214 L150,226 L141,214 L139,108Z"/>
          <!-- 肋骨（病人左右各 6 條） -->
          <path v-for="k in 6" :key="'r'+k" class="rib" :class="{hot: hotRib(k)}" :d="ribPath(k)"/>
          <!-- 參考線 -->
          <g v-for="g in GUIDES" :key="g.k">
            <line class="gl" :class="{on: guidesOn.includes(g.k)}" :x1="g.x" y1="78" :x2="g.x" y2="262"/>
            <text v-if="guidesOn.includes(g.k)" class="gt on" :x="g.x" y="266">{{ g.n }}</text>
          </g>
          <!-- 肋間標示 -->
          <g v-for="k in [2,4,5]" :key="'i'+k" :class="['ics', {on: icsOn.includes(k)}]">
            <line :x1="96" :y1="icsY(k,96)" :x2="135" :y2="icsY(k,135)"/>
            <text :x="92" :y="icsY(k,96)">第 {{ k }} 肋間</text>
          </g>
          <!-- 胸骨角 -->
          <g :class="['angle', {on: step===0}]">
            <line x1="137" y1="108" x2="163" y2="108"/>
            <text x="168" y="104">胸骨角</text>
          </g>
          <!-- 中點輔助線 -->
          <g v-if="cur && cur.mid" class="mid">
            <line :x1="P[cur.mid[0]][0]" :y1="P[cur.mid[0]][1]" :x2="P[cur.mid[1]][0]" :y2="P[cur.mid[1]][1]"/>
          </g>
          <line v-if="cur && cur.level" class="lvl" :x1="P.V4[0]" :y1="P.V4[1]" x2="258" :y2="P.V4[1]"/>
          <!-- 電極 -->
          <g v-for="s in PADS" v-show="all || s.i<=step" :key="s.n"
             :class="['pad', {now: !all && s.i===step}]" tabindex="0" role="button"
             :aria-label="`第 ${s.i} 步 ${s.n}`" @click="step=s.i;all=false" @keydown.enter.space.prevent="step=s.i;all=false">
            <circle :cx="P[s.n][0]" :cy="P[s.n][1]" r="9.5"/>
            <text :x="P[s.n][0]" :y="P[s.n][1]">{{ s.n }}</text>
          </g>
        </svg>
        <p class="cap">畫面左邊是病人的右邊。V1 貼在病人右側，其餘五片都在病人左側。</p>
      </div>
      <div style="display:grid;gap:14px">
        <div class="steps" role="group" aria-label="貼片步驟">
          <button v-for="(s,i) in STEPS" :key="i" class="step" :aria-pressed="!all && i===step" @click="step=i;all=false">
            <span class="n">{{ i===0 ? '定位' : i }}</span>
            <span>{{ s.s }}</span>
            <span class="w">{{ s.w }}</span>
          </button>
        </div>
        <div class="desc">
          <p v-if="all"><b>完成：V1、V2、V4、V3、V6、V5。</b>兩組都是「兩頭先貼、中間補」：V2 和 V4 定好再補 V3，V4 和 V6 定好再補 V5。</p>
          <template v-else>
            <p><b>{{ cur.t }}</b></p>
            <p>{{ cur.d }}</p>
          </template>
        </div>
        <div class="bar">
          <button class="btn ghost" :disabled="all || step===0" @click="step--">上一步</button>
          <button v-if="step<STEPS.length-1 && !all" class="btn" @click="step++">下一步</button>
          <button v-else class="btn" @click="step=0;all=false">從頭再貼一次</button>
          <button class="btn ghost" @click="all=!all">{{ all ? '回到步驟' : '看全部位置' }}</button>
        </div>
      </div>
    </div>
    <div class="alert">
      <p><b>常見誤解：「V2 貼在 V1 和 V3 中間」。</b>V2 是 V1 的左右對稱點，兩片都在第 4 肋間、胸骨兩側；真正「補在中間」的是 V3（V2 和 V4 之間）和 V5（V4 和 V6 之間）。</p>
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 示意座標：胸骨中線 x=150，肋間沿肋骨往外側微微下斜
const ribY = k => 62 + 24 * k
const slope = x => { const d = Math.max(0, Math.abs(x - 150) - 11); return 0.0034 * d * d }
const icsY = (k, x) => ribY(k) + 12 + slope(x)
const ribPath = k => {
  const y = ribY(k), o = slope(250)
  return `M161,${y} Q205,${y + 2} 250,${y + o} M139,${y} Q95,${y + 2} 50,${y + o}`
}
const MCL = 202, AAL = 230, MAL = 256
const v4 = [MCL, icsY(5, MCL)], v2 = [167, icsY(4, 167)]
const P = {
  V1: [133, icsY(4, 133)], V2: v2, V4: v4,
  V3: [(v2[0] + v4[0]) / 2, (v2[1] + v4[1]) / 2],
  V6: [MAL, v4[1]], V5: [(v4[0] + MAL) / 2, v4[1]]
}
const GUIDES = [
  { k: 'mcl', x: MCL, n: '鎖骨中線' },
  { k: 'aal', x: AAL, n: '腋前線' },
  { k: 'mal', x: MAL, n: '腋中線' }
]
const STEPS = [
  { s: '找第 4 肋間', t: '先找第 4 肋間', w: '摸胸骨角', ics: [2, 4], hr: [2],
    d: '手指從胸骨上緣的凹陷往下滑約 4–5 公分，摸到橫向隆起的胸骨角。它兩旁接著第 2 肋骨，正下方是第 2 肋間，再往下數到第 4 肋間。這一步定歪，後面整排都會跟著歪。' },
  { n: 'V1', s: 'V1｜胸骨右緣・第 4 肋間', t: 'V1：胸骨右緣、第 4 肋間', w: '定兩端', ics: [4],
    d: '貼在病人右側、緊貼胸骨邊緣的第 4 肋間。' },
  { n: 'V2', s: 'V2｜胸骨左緣・第 4 肋間', t: 'V2：胸骨左緣、第 4 肋間', w: '定兩端', ics: [4],
    d: '和 V1 左右對稱，一樣在第 4 肋間，只是換到胸骨左緣。V1、V2 是一對，中間隔的是胸骨。' },
  { n: 'V4', s: 'V4｜鎖骨中線・第 5 肋間', t: 'V4：左鎖骨中線、第 5 肋間', w: '定兩端', ics: [5], g: ['mcl'],
    d: '從第 4 肋間再往下一格到第 5 肋間，沿著鎖骨中點往下的那條線（男性約在乳頭下方）。V4 是後面三片的基準，所以第三片就貼它。' },
  { n: 'V3', s: 'V3｜V2 和 V4 中間', t: 'V3：V2 和 V4 的正中間', w: '補中間', mid: ['V2', 'V4'],
    d: 'V3 沒有自己的肋間，位置是由 V2 和 V4 決定的，所以一定要等 V4 貼好才能貼。' },
  { n: 'V6', s: 'V6｜腋中線・和 V4 同高', t: 'V6：左腋中線、和 V4 同高', w: '定兩端', g: ['mal'], level: true,
    d: '從 V4 水平往左移到身體正側面（腋窩正中往下）。是水平移過去，不是順著肋間往上斜。' },
  { n: 'V5', s: 'V5｜V4 和 V6 中間', t: 'V5：V4 和 V6 的正中間', w: '補中間', g: ['aal'], mid: ['V4', 'V6'], level: true,
    d: '補在 V4 和 V6 中間，剛好落在腋前線上，高度一樣和 V4 齊平。' }
]

const PADS = STEPS.map((s, i) => ({ ...s, i })).filter(s => s.n)
const step = ref(0), all = ref(false)
const cur = computed(() => STEPS[step.value])
const guidesOn = computed(() => all.value ? [] : (cur.value.g || []))
const icsOn = computed(() => all.value ? [] : (cur.value.ics || []))
const hotRib = k => !all.value && (cur.value.hr || []).includes(k)
</script>

<style>
.ecg .cols.place{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px}
.ecg .cols.place .step{padding:8px 12px;min-height:40px}
@container (max-width:600px){.ecg .cols.place{grid-template-columns:minmax(0,1fr)}}
.ecg .chest{width:100%;max-width:360px;height:auto;display:block;margin:0 auto}
.ecg .chest .body{fill:none;stroke:var(--mute);stroke-width:1.2;opacity:.6}
.ecg .chest .bone{fill:none;stroke:var(--mute);stroke-width:1.2;opacity:.5}
.ecg .chest .stern{fill:var(--bg);stroke:var(--mute);stroke-width:1;opacity:.8}
.ecg .chest .rib{fill:none;stroke:var(--line);stroke-width:2}
.ecg .chest .rib.hot{stroke:var(--brand)}
.ecg .chest .gl{stroke:var(--line);stroke-width:1;stroke-dasharray:3 4}
.ecg .chest .gl.on{stroke:var(--brand);stroke-width:1.6;stroke-dasharray:5 3}
.ecg .chest .gt{font-size:9px;fill:var(--mute);text-anchor:middle;opacity:.7}
.ecg .chest .gt.on{fill:var(--brand);font-weight:600;opacity:1}
.ecg .chest .ics line{stroke:transparent;stroke-width:2}
.ecg .chest .ics text{font-size:9px;fill:transparent;text-anchor:end;dominant-baseline:central}
.ecg .chest .ics.on line{stroke:var(--brand)}
.ecg .chest .ics.on text{fill:var(--brand);font-weight:600}
.ecg .chest .angle line{stroke:transparent;stroke-width:2}
.ecg .chest .angle text{font-size:9px;fill:transparent}
.ecg .chest .angle.on line{stroke:var(--zap)}
.ecg .chest .angle.on text{fill:var(--zap);font-weight:600}
.ecg .chest .mid line,.ecg .chest .lvl{stroke:var(--zap);stroke-width:1.4;stroke-dasharray:4 3}
.ecg .chest .pad{cursor:pointer}
.ecg .chest .pad circle{fill:var(--bg);stroke:var(--brand);stroke-width:1.4;transition:r .2s}
.ecg .chest .pad text{font-size:8.5px;font-weight:600;text-anchor:middle;dominant-baseline:central;fill:var(--brand)}
.ecg .chest .pad.now circle{fill:var(--brand)}
.ecg .chest .pad.now text{fill:#fff}
.ecg .chest .pad.now{animation:ecg-pop .35s ease-out}
@keyframes ecg-pop{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.ecg .btn:disabled{opacity:.4;cursor:default}
@media (prefers-reduced-motion:reduce){.ecg .chest .pad.now{animation:none}}
</style>
