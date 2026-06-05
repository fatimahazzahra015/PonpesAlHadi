<script setup>
import { RouterLink } from 'vue-router'
import { Calendar } from 'iconsax-vue'
import { newsItems } from '@/data/news'
</script>

<template>
  <section class="kabar-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header">
        <div class="header-left">
          <span class="section-label">KABAR TERBARU</span>
          <h2 class="section-title">Cerita & pencapaian dari<br />lingkungan yayasan.</h2>
        </div>

        <RouterLink to="/kabar" class="btn-all-news">
          Semua Kabar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </RouterLink>
      </div>

      <!-- Grid Cards -->
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="item in newsItems" :key="item.slug" class="col">
          <article class="news-card">
            <!-- Card Image -->
            <RouterLink :to="`/kabar/${item.slug}`" class="card-img-link">
              <div class="card-img-wrapper">
                <img :src="item.image" :alt="item.title" loading="lazy" />
                <div class="card-badge">
                  {{ item.category }} &mdash; {{ item.unit }}
                </div>
              </div>
            </RouterLink>

            <!-- Card Body -->
            <div class="card-body">
              <!-- Date -->
              <div class="card-date">
                <Calendar size="14" class="date-icon" />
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
.kabar-section {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Header ──
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.header-left {
  max-width: 520px;
}

.section-label {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #143d2b;
  margin-bottom: 0.75rem;
}

.section-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2.6rem;
  font-weight: 700;
  color: #111111;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 0;

  @media (max-width: 768px) {
    font-size: 1.85rem;
  }
}

// ── Button All News ──
.btn-all-news {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.6rem;
  border: 1.5px solid #d1d5db;
  border-radius: 50px;
  background: transparent;
  color: #111111;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.3s ease;

  .arrow-icon {
    transition: transform 0.3s ease;
  }

  &:hover {
    border-color: #143d2b;
    color: #143d2b;

    .arrow-icon {
      transform: translate(2px, -2px);
    }
  }
}

// ── Card ──
.news-card {
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.03);
  transition: all 0.35s ease;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  }
}

// ── Card Image ──
.card-img-link {
  display: block;
  overflow: hidden;
}

.card-img-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;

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

.card-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.3rem 0.8rem;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(6px);
  border-radius: 50px;
  font-family: 'Inter', sans-serif;
  font-size: 0.6rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #374151;
  white-space: nowrap;
}

// ── Card Body ──
.card-body {
  padding: 1.35rem 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-date {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
  color: #6b7280;
  margin-bottom: 0.65rem;

  .date-icon {
    color: #9ca3af;
    flex-shrink: 0;
  }
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #111111;
  line-height: 1.35;
  margin-bottom: 0.5rem;
  letter-spacing: -0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #143d2b;
    }
  }
}

.card-excerpt {
  font-family: 'Inter', sans-serif;
  font-size: 0.825rem;
  color: #6b7280;
  line-height: 1.65;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.read-more {
  margin-top: auto;
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  color: #143d2b;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    color: #0d2a1d;
    padding-left: 4px;
  }
}
</style>
