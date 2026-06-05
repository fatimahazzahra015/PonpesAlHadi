<script setup>
import { RouterLink } from 'vue-router'
import { units } from '@/data/units'
</script>

<template>
  <section class="units-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header">
        <div class="header-left">
          <span class="section-label"> UNIT PENDIDIKAN</span>
          <h2 class="section-title">Lima jenjang, satu<br />ruh pendidikan.</h2>
          <p class="section-desc">
            Setiap unit dirancang untuk membangun karakter, ilmu, dan kemandirian — dari usia dini hingga perguruan tinggi.
          </p>
        </div>

        <RouterLink to="/akademik" class="btn-all-units">
          Semua Unit
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </RouterLink>
      </div>

      <!-- Grid Cards -->
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        <div v-for="unit in units" :key="unit.number" class="col">
          <RouterLink :to="`/akademik#${unit.anchor}`" class="unit-card">
            <!-- Card Image -->
            <div class="card-image">
              <img :src="unit.image" :alt="unit.name" loading="lazy" />
              <div class="card-badge">
                <span class="badge-number">{{ unit.number }}</span>
                <span class="badge-dot">·</span>
                <span class="badge-category">{{ unit.label }}</span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="card-body">
              <h3 class="card-title">{{ unit.name }}</h3>
              <p class="card-desc">{{ unit.tagline }}</p>

              <!-- Tags -->
              <div class="card-tags">
                <span v-for="tag in unit.features" :key="tag" class="tag-item">{{ tag }}</span>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="card-footer">
              <span class="footer-text">Lihat Detail</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="footer-icon">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.units-section {
  background: #f9f8f4;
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
  max-width: 580px;
}

.section-label {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #143d2b;
  margin-bottom: 0.85rem;
}

.section-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2.6rem;
  font-weight: 700;
  color: #111111;
  line-height: 1.15;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 1.85rem;
  }
}

.section-desc {
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.7;
  max-width: 460px;
  margin-bottom: 0;
}

// ── Button All Units ──
.btn-all-units {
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
.unit-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.03);
  transition: all 0.35s ease;
  height: 100%;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  }
}

// ── Card Image ──
.card-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .unit-card:hover & img {
    transform: scale(1.05);
  }
}

.card-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.85rem;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  border-radius: 50px;
  font-family: 'Inter', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: #374151;
}

.badge-number {
  font-weight: 800;
  color: #143d2b;
  font-size: 0.68rem;
}

.badge-dot {
  color: #9ca3af;
}

.badge-category {
  color: #4b5563;
}

// ── Card Body ──
.card-body {
  padding: 1.35rem 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.5rem;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.card-desc {
  font-size: 0.825rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1rem;
}

// ── Tags ──
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: auto;
}

.tag-item {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  background: #f1f3f1;
  color: #374151;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  border-radius: 50px;
  letter-spacing: 0.2px;
}

// ── Card Footer ──
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.95rem 1.5rem;
  border-top: 1px solid #f3f4f6;
  transition: all 0.3s ease;
}

.footer-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
  transition: color 0.3s ease;
}

.footer-icon {
  color: #6b7280;
  transition: all 0.3s ease;
}

.unit-card:hover .card-footer {
  border-top-color: #e5e7eb;
}

.unit-card:hover .footer-text {
  color: #143d2b;
}

.unit-card:hover .footer-icon {
  color: #143d2b;
  transform: translate(2px, -2px);
}
</style>
