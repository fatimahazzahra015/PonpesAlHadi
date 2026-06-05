<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  label: { type: String, default: 'Kabar & Berita' },
  title: { type: String, default: 'Agenda, berita, dan<br />kabar baik dari yayasan.' },
  desc: { type: String, default: 'Satu kanal terpadu untuk seluruh aktivitas — dari ruang kelas, asrama, hingga panggung prestasi.' },
  breadcrumb: { type: String, default: 'Kabar' }
})
</script>

<template>
  <section class="hero-kabar">
    <div class="hero-pattern"></div>

    <div class="container">
      <div class="row align-items-center">
        <!-- Left: Text -->
        <div class="col-lg-8">
          <span class="hero-subheading">
            <span class="sub-line"></span>
            KABAR
          </span>

          <h1 class="hero-title" v-html="title"></h1>

          <p class="hero-desc">{{ desc }}</p>

          <nav aria-label="breadcrumb" class="mt-4">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><RouterLink to="/">Beranda</RouterLink></li>
              <li v-if="breadcrumb !== 'Kabar'" class="breadcrumb-item"><RouterLink to="/kabar">Kabar</RouterLink></li>
              <li class="breadcrumb-item active">{{ breadcrumb }}</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.hero-kabar {
  background: #144d31;
  padding: 140px 0 120px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 110px 0 60px;
    text-align: center;
  }
}

// ── Pattern ──
.hero-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 80% 30%, rgba(212, 163, 79, 0.05) 0%, transparent 50%),
    radial-gradient(ellipse at 10% 70%, rgba(255, 255, 255, 0.02) 0%, transparent 50%);
}

// ── Sub-heading ──
.hero-subheading {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  color: #d4a34f;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;

  .sub-line {
    display: inline-block;
    width: 32px;
    height: 2px;
    background: #d4a34f;
    flex-shrink: 0;
  }
}

// ── Title ──
.hero-title {
  font-family: 'Poppins', sans-serif;
  font-size: 3.5rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin-bottom: 1.75rem;
  position: relative;
  z-index: 1;

  @media (max-width: 992px) {
    font-size: 2.75rem;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
    line-height: 1.18;
  }
}

// ── Description ──
.hero-desc {
  font-family: 'Inter', sans-serif;
  font-size: 1.05rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.75;
  max-width: 540px;
  margin-bottom: 0;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    margin-left: auto;
    margin-right: auto;
  }
}

// ── Breadcrumb ──
.breadcrumb {
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    justify-content: center;
  }

  .breadcrumb-item {
    font-size: 0.82rem;
    color: rgba(255, 255, 255, 0.45);

    a {
      color: rgba(255, 255, 255, 0.6);
      text-decoration: none;
      transition: color 0.3s ease;
      &:hover { color: #d4a34f; }
    }

    &.active { color: rgba(255, 255, 255, 0.35); }
  }

  .breadcrumb-item + .breadcrumb-item::before {
    color: rgba(255, 255, 255, 0.3);
  }
}

// ── Right Slot ──
.hero-visual {
  width: 100%;
  height: 380px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px dashed rgba(255, 255, 255, 0.08);
  position: relative;
  z-index: 1;
}
</style>
