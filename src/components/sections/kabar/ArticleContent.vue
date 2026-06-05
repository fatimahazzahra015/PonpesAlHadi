<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft } from 'iconsax-vue'
import { newsItems } from '@/data/news'

const props = defineProps({
  slug: String
})

const article = computed(() => newsItems.find(n => n.slug === props.slug))
</script>

<template>
  <section class="article-section" v-if="article">
    <div class="container">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <RouterLink to="/kabar" class="back-link mb-4">
            <ArrowLeft size="16" /> Kembali ke Kabar
          </RouterLink>

          <div class="article-image" :style="{ backgroundImage: `url(${article.image})` }"></div>

          <div class="article-body">
            <p v-for="(paragraph, index) in article.content.split('\n\n')" :key="index" class="article-paragraph">
              {{ paragraph }}
            </p>
          </div>

          <div class="article-footer">
            <div class="article-tags">
              <span class="tag">{{ article.category }}</span>
              <span class="tag">{{ article.unit }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.article-section { padding: 60px 0; }
.back-link { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.875rem; font-weight: 500; color: #6b7280; text-decoration: none; transition: color 0.3s ease; &:hover { color: #143d2b; } }
.article-image { height: 400px; background-size: cover; background-position: center; border-radius: 12px; margin-bottom: 2rem; @media (max-width: 768px) { height: 250px; } }
.article-body { font-size: 1.05rem; line-height: 1.9; color: #374151; }
.article-paragraph { margin-bottom: 1.5rem; }
.article-footer { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #e5e7eb; }
.article-tags { display: flex; gap: 0.5rem; }
.tag { background: #e8f5ee; color: #143d2b; font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.75rem; border-radius: 50px; }
</style>
