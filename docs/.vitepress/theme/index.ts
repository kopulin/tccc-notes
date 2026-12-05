import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import HomeChapters from './components/HomeChapters.vue'
import './custom.css'
import './components/ecg/ecg.css'
import EcgConduction from './components/ecg/EcgConduction.vue'
import EcgWaveform from './components/ecg/EcgWaveform.vue'
import EcgLeads from './components/ecg/EcgLeads.vue'
import EcgAbnormal from './components/ecg/EcgAbnormal.vue'
import EcgPlacement from './components/ecg/EcgPlacement.vue'

export default {
  extends: DefaultTheme,
  // 首頁章節卡片分區顯示（取代 frontmatter 的 features）
  Layout: () => h(DefaultTheme.Layout, null, { 'home-features-after': () => h(HomeChapters) }),
  enhanceApp({ app }) {
    // Ch.20 心電圖互動元件，可在任何 md 直接使用 <EcgConduction /> 等標籤
    app.component('EcgConduction', EcgConduction)
    app.component('EcgWaveform', EcgWaveform)
    app.component('EcgLeads', EcgLeads)
    app.component('EcgAbnormal', EcgAbnormal)
    app.component('EcgPlacement', EcgPlacement)
  }
} satisfies Theme
