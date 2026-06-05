<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Calendar } from 'iconsax-vue'

const props = defineProps({
  items: { type: Array, required: true }
})

const resultText = computed(() => {
  const count = props.items.length
  return count === 1 ? '1 hasil' : `${count} hasil`
})
</script>

<template>
  <section class="news-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header mb-4">
        <h2 class="section-title">Berita &amp; Pengumuman</h2>
        <span class="result-count">{{ resultText }}</span>
      </div>

      <!-- Empty State -->
      <div v-if="items.length === 0" class="text-center py-5">
        <p class="text-muted">Tidak ada berita yang sesuai dengan filter.</p>
      </div>

      <!-- Grid -->
      <div v-else class="row row-cols-1 row-cols-md-3 g-4">
        <div v-for="item in items" :key="item.slug" class="col">
          <article class="news-card h-100">
            <!-- Image -->
            <RouterLink :to="`/kabar/${item.slug}`" class="card-img-wrap">
              <div class="card-img">
                <img :src="item.image" :alt="item.title" loading="lazy" />
                <span class="floating-badge">{{ item.category }} &middot; {{ item.unit }}</span>
              </div>
            </RouterLink>

            <!-- Body -->
            <div class="card-body-custom">
              <!-- Date -->
              <div class="card-date">
                <Calendar size="13" class="date-icon" />
                <span>{{ item.date }}</span>
              </div>

              <!-- Title -->
              <h3 class="card-title">
                <RouterLink :to="`/kabar/${item.slug}`">{{ item.title }}</RouterLink>
              </h3>

              <!-- Excerpt -->
              <p class="card-excerpt">{{ item.excerpt }}</p>

              <!-- Read More -->
              <RouterLink :to="`/kabar/${item.slug}`" class="read-more">
                Baca selengkapnya &rarr;
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.news-section {
  background: #f9f8f3;
  padding: 60px 0;
  min-height: 400px;
}

// ── Header ──
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.section-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0;
}

.result-count {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: #9ca3af;
}

// ── Card ──
.news-card {
  background: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  transition: all 0.35s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  }
}

// ── Image ──
.card-img-wrap {
  display: block;
  overflow: hidden;
}

.card-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .news-card:hover & img {
    transform: scale(1.05);
  }
}

.floating-badge {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  padding: 0.25rem 0.7rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  border-radius: 50px;
  font-family: 'Inter', sans-serif;
  font-size: 0.58rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: #374151;
  white-space: nowrap;
}

// ── Body ──
.card-body-custom {
  padding: 1.25rem 1.35rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-date {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  color: #9ca3af;
  margin-bottom: 0.55rem;

  .date-icon {
    flex-shrink: 0;
  }
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.02rem;
  font-weight: 700;
  color: #111111;
  line-height: 1.35;
  margin-bottom: 0.45rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #144d31;
    }
  }
}

.card-excerpt {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 0.85rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
  margin-top: auto;
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  color: #144d31;
  text-decoration: none;
  transition: padding-left 0.3s ease;

  &:hover {
    padding-left: 4px;
  }
}
</style>
