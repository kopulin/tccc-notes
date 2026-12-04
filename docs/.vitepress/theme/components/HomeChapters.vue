<script setup lang="ts">
// 首頁章節卡片：依 chapters.ts 的分組分區顯示，分組與側欄一致
import { VPFeatures } from 'vitepress/theme'
import { chapters, chapterTitle } from '../../chapters'

const groups = chapters.map(g => ({
  text: g.text,
  features: g.items.map(c => ({
    icon: { src: `/icons/${c.icon}.svg` },
    title: chapterTitle(c),
    details: c.details,
    link: `/chapters/${c.slug}`
  }))
}))
</script>

<template>
  <div class="HomeChapters">
    <section v-for="g in groups" :key="g.text" class="hc-group">
      <div class="hc-head">
        <h2 class="hc-title">{{ g.text }}</h2>
      </div>
      <VPFeatures :features="g.features" />
    </section>
  </div>
</template>

<style scoped>
.HomeChapters { padding-bottom: 32px; }
.hc-group + .hc-group { margin-top: 40px; }
.hc-head { padding: 0 24px; }
@media (min-width: 640px) { .hc-head { padding: 0 48px; } }
@media (min-width: 960px) { .hc-head { padding: 0 64px; } }
.hc-title {
  max-width: 1152px;
  margin: 0 auto 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: var(--vp-c-text-1);
}
/* 每區卡片固定欄數，避免只有 1–2 張的分區被拉寬：手機 1 欄、平板 2 欄、桌機 4 欄 */
.HomeChapters :deep(.VPFeatures .item) { width: 100%; }
@media (min-width: 640px) { .HomeChapters :deep(.VPFeatures .item) { width: calc(100% / 2); } }
@media (min-width: 960px) { .HomeChapters :deep(.VPFeatures .item) { width: calc(100% / 4); } }
</style>
