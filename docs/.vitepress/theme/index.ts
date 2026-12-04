import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import './components/ecg/ecg.css'
import EcgConduction from './components/ecg/EcgConduction.vue'
import EcgWaveform from './components/ecg/EcgWaveform.vue'
import EcgLeads from './components/ecg/EcgLeads.vue'
import EcgAbnormal from './components/ecg/EcgAbnormal.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Ch.22 心電圖互動元件，可在任何 md 直接使用 <EcgConduction /> 等標籤
    app.component('EcgConduction', EcgConduction)
    app.component('EcgWaveform', EcgWaveform)
    app.component('EcgLeads', EcgLeads)
    app.component('EcgAbnormal', EcgAbnormal)
  }
} satisfies Theme
