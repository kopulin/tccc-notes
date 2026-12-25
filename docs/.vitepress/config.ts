import { defineConfig } from 'vitepress'
import { chapters, chapterTitle } from './chapters'

export default defineConfig({
  lang: 'zh-TW',
  title: '急救知識查找',
  description: 'TCCC / TECC / EMT 技術參考，個人筆記記錄使用',

  // ⚠️ 改成你的 GitHub repo 名稱，例如 '/tccc-notes/'
  base: '/tccc-notes/',

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', {
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&display=swap',
      rel: 'stylesheet'
    }]
  ],

  themeConfig: {
    siteTitle: '急救知識查找',
    // 回到入口首頁（notesforselftraining），須用完整外部網址
    nav: [
      { text: '回到上層首頁', link: 'https://kopulin.github.io/notesforselftraining/', target: '_self' }
    ],

    // 章節清單在 chapters.ts，側欄與首頁卡片共用
    sidebar: chapters.map(g => ({
      text: g.text,
      items: g.items.map(c => ({ text: chapterTitle(c), link: `/chapters/${c.slug}` }))
    })),

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜尋', buttonAriaLabel: '搜尋' },
              modal: {
                noResultsText: '找不到相關內容',
                resetButtonTitle: '清除',
                footer: {
                  selectText: '選擇',
                  navigateText: '切換',
                  closeText: '關閉'
                }
              }
            }
          }
        }
      }
    },

    outline: { label: '本頁目錄', level: [2, 3] },

    docFooter: { prev: '上一章', next: '下一章' },

    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切換至淺色模式',
    darkModeSwitchTitle: '切換至深色模式',

    footer: {
      message: '資料來源：ASM/ASM+、TECC Provider 課程私人筆記',
      copyright: '內容需經作者同意方可修改'
    }
  },

  markdown: {
    lineNumbers: false
  }
})
