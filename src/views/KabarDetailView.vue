<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Calendar } from 'iconsax-vue'
import { newsItems } from '@/data/news'
const route = useRoute()
const article = computed(() => newsItems.find(n => n.slug === route.params.slug))
</script>

<template>
  <!-- Not Found -->
  <template v-if="!article">
    <section class="text-center py-5">
      <p class="text-muted">Artikel tidak ditemukan.</p>
      <RouterLink to="/kabar" class="btn btn-primary-custom">Kembali ke Kabar</RouterLink>
    </section>
  </template>

  <template v-else>
    <!-- Hero -->
    <section class="hero-detail">
      <div class="hero-pattern"></div>
      <div class="container">
        <div class="row">
          <div class="col-lg-8">
            <span class="hero-subheading">
              <span class="sub-line"></span>
              KABAR
            </span>

            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item"><RouterLink to="/">Beranda</RouterLink></li>
                <li class="breadcrumb-item"><RouterLink to="/kabar">Kabar</RouterLink></li>
                <li class="breadcrumb-item active">{{ article.title.substring(0, 40) }}...</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>

    <!-- Content: Left (image + text) | Right (related) -->
    <section class="article-content-section">
      <div class="container">
        <div class="row g-5">
          <!-- Left: Article -->
          <div class="col-lg-8">
            <!-- Meta -->
            <div class="article-meta">
              <span class="meta-category">{{ article.category }}</span>
              <span class="meta-sep">&middot;</span>
              <span class="meta-unit">{{ article.unit }}</span>
              <span class="meta-sep">&middot;</span>
              <span class="meta-date">
                <Calendar size="13" />
                {{ article.date }}
              </span>
            </div>

            <!-- Title -->
            <h1 class="article-title">{{ article.title }}</h1>

            <!-- Image -->
            <div class="featured-image">
              <img :src="article.image" :alt="article.title" />
            </div>

            <!-- Body -->
            <div class="article-body mt-4">
              <p v-for="(p, i) in article.content.split('\n\n')" :key="i" class="article-paragraph">
                {{ p }}
              </p>
            </div>

            <!-- Tags -->
            <div class="article-footer">
              <span class="tag">{{ article.category }}</span>
              <span class="tag">{{ article.unit }}</span>
            </div>
          </div>

          <!-- Right: Related Articles -->
          <div class="col-lg-4">
            <div class="sidebar">
              <h3 class="sidebar-title">Berita Lainnya</h3>
              <div class="sidebar-list">
                <RouterLink
                  v-for="item in newsItems.filter(n => n.slug !== article.slug).slice(0, 3)"
                  :key="item.slug"
                  :to="`/kabar/${item.slug}`"
                  class="sidebar-item"
                >
                  <div class="sidebar-img" :style="{ backgroundImage: `url(${item.image})` }"></div>
                  <div class="sidebar-info">
                    <span class="sidebar-date">{{ item.date }}</span>
                    <h4 class="sidebar-item-title">{{ item.title }}</h4>
                  </div>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>
</template>

<style lang="scss" scoped>
// ── Hero ──
.hero-detail {
  background: #144d31;
  padding: 130px 0 70px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 110px 0 50px;
  }
}

.hero-pattern {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse at 80% 30%, rgba(212,163,79,0.05) 0%, transparent 50%),
    radial-gradient(ellipse at 10% 70%, rgba(255,255,255,0.02) 0%, transparent 50%);
}

.hero-subheading {
  display: inline-flex;
  align-items: center; gap: 0.75rem;
  font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 2.5px; color: #d4a34f;
  margin-bottom: 1rem; position: relative; z-index: 1;

  .sub-line {
    display: inline-block; width: 32px; height: 2px;
    background: #d4a34f; flex-shrink: 0;
  }
}

.breadcrumb {
  position: relative; z-index: 1;

  .breadcrumb-item {
    font-size: 0.82rem; color: rgba(255,255,255,0.45);
    a { color: rgba(255,255,255,0.6); text-decoration: none; transition: color 0.3s ease; &:hover { color: #d4a34f; } }
    &.active { color: rgba(255,255,255,0.35); }
  }

  .breadcrumb-item + .breadcrumb-item::before { color: rgba(255,255,255,0.3); }
}

// ── Content ──
.article-content-section {
  padding: 3rem 0 5rem;
}

// ── Meta ──
.article-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
}

.meta-category {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #144d31;
}

.meta-sep { color: #d1d5db; }

.meta-unit { color: #6b7280; font-weight: 500; }

.meta-date {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #9ca3af;
}

// ── Title ──
.article-title {
  font-family: 'Poppins', sans-serif; font-size: 2.5rem; font-weight: 800;
  color: #111111; line-height: 1.18; letter-spacing: -0.02em;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) { font-size: 1.5rem; }
}

// ── Image ──
.featured-image {
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 16 / 9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) { border-radius: 12px; }
}

// ── Body ──
.article-body {
  font-family: 'Inter', sans-serif; font-size: 1.05rem;
  line-height: 1.9; color: #374151;
}

.article-paragraph { margin-bottom: 1.5rem; }

// ── Footer ──
.article-footer {
  margin-top: 3rem; padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb; display: flex; gap: 0.5rem;
}

.tag {
  background: #e8f5ee; color: #144d31;
  font-family: 'Inter', sans-serif; font-size: 0.72rem; font-weight: 600;
  padding: 0.3rem 0.8rem; border-radius: 50px;
}

// ── Sidebar ──
.sidebar {
  position: sticky; top: 100px;
}

.sidebar-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.1rem; font-weight: 700;
  color: #111111; margin-bottom: 1.25rem;
  padding-bottom: 0.75rem; border-bottom: 2px solid #e8f5ee;
}

.sidebar-list { display: flex; flex-direction: column; gap: 1rem; }

.sidebar-item {
  display: flex; gap: 0.85rem; text-decoration: none; color: inherit;
  padding: 0.75rem; border-radius: 12px; transition: all 0.3s ease;

  &:hover {
    background: #f9f8f3;
    .sidebar-item-title { color: #144d31; }
  }
}

.sidebar-img {
  width: 72px; height: 56px; border-radius: 8px;
  background-size: cover; background-position: center; flex-shrink: 0;
}

.sidebar-info { flex: 1; min-width: 0; }

.sidebar-date {
  display: block; font-family: 'Inter', sans-serif;
  font-size: 0.68rem; color: #9ca3af; margin-bottom: 0.2rem;
}

.sidebar-item-title {
  font-family: 'Poppins', sans-serif;
  font-size: 0.82rem; font-weight: 600; color: #1f2937; line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden; transition: color 0.3s ease;
}
</style>
