<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { newsItems } from '@/data/news'

const props = defineProps({
  excludeSlug: String
})

const otherArticles = computed(() =>
  newsItems.filter(n => n.slug !== props.excludeSlug).slice(0, 2)
)
</script>

<template>
  <section class="related-section" v-if="otherArticles.length > 0">
    <div class="container">
      <h3 class="related-title">Berita Lainnya</h3>
      <div class="news-grid">
        <article v-for="item in otherArticles" :key="item.slug" class="news-card card-custom">
          <div class="news-image" :style="{ backgroundImage: `url(${item.image})` }">
            <span class="news-category">{{ item.category }}</span>
          </div>
          <div class="news-body">
            <div class="news-meta">
              <span>{{ item.date }}</span>
              <span class="news-unit">{{ item.unit }}</span>
            </div>
            <h3 class="news-title">
              <RouterLink :to="`/kabar/${item.slug}`">{{ item.title }}</RouterLink>
            </h3>
            <p class="news-excerpt">{{ item.excerpt }}</p>
            <RouterLink :to="`/kabar/${item.slug}`" class="news-link">Baca selengkapnya →</RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.related-section { padding: 60px 0; background: #f9fafb; }
.related-title { font-family: 'Poppins', sans-serif; font-size: 1.5rem; font-weight: 700; margin-bottom: 1.5rem; }
.news-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; @media (max-width: 768px) { grid-template-columns: 1fr; } }
.news-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
.news-image { height: 180px; background-size: cover; background-position: center; position: relative; display: flex; align-items: flex-end; padding: 1rem; }
.news-category { background: #143d2b; color: #fff; font-size: 0.7rem; font-weight: 600; padding: 0.25rem 0.75rem; border-radius: 50px; text-transform: uppercase; letter-spacing: 0.5px; }
.news-body { padding: 1.25rem; }
.news-meta { display: flex; gap: 0.75rem; font-size: 0.8rem; color: #6b7280; margin-bottom: 0.5rem; .news-unit { color: #143d2b; font-weight: 600; } }
.news-title { font-family: 'Poppins', sans-serif; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; line-height: 1.4; a { color: #1a1a1a; &:hover { color: #143d2b; } } }
.news-excerpt { font-size: 0.85rem; color: #6b7280; line-height: 1.6; margin-bottom: 0.75rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.news-link { font-size: 0.85rem; font-weight: 600; color: #143d2b; }
</style>
