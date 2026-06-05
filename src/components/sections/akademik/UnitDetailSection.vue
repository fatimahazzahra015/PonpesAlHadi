<script setup>
import { RouterLink } from 'vue-router'
import { units } from '@/data/units'
import { unitDetails } from '@/data/akademik'
</script>

<template>
  <section
    v-for="(unit, index) in units"
    :key="unit.anchor"
    :id="unit.anchor"
    class="unit-detail"
  >
    <div class="container">
      <div class="row g-5">
        <!-- Left: Info -->
        <div class="col-lg-5">
          <!-- Number + Category -->
          <span class="unit-label">
            <span class="label-line"></span>
            {{ unit.number }} &mdash; {{ unit.label }}
          </span>

          <h2 class="unit-title" v-html="unit.name.replace('(', '<br />(')"></h2>

          <p class="unit-tagline"><em>&ldquo;{{ unit.tagline }}&rdquo;</em></p>

          <p class="unit-desc">{{ unitDetails[unit.anchor]?.description }}</p>

          <!-- Stats Grid -->
          <div class="stats-grid mt-4">
            <div
              v-for="stat in unitDetails[unit.anchor]?.stats"
              :key="stat.label"
              class="stat-item"
            >
              <span class="stat-label">{{ stat.label }}</span>
              <span class="stat-value">{{ stat.value }}</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="unit-actions mt-4">
            <a
              href="https://ppdb.maplusalhadi.sch.id"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary-action"
            >
              Daftar PPDB
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            <RouterLink to="/kabar" class="btn btn-outline-action">
              Kabar Unit Ini
            </RouterLink>
          </div>
        </div>

        <!-- Right: Image + Facilities -->
        <div class="col-lg-7">
          <!-- Big Image -->
          <div class="unit-image">
            <img :src="unit.image" :alt="unit.name" loading="lazy" />
          </div>

          <!-- Facilities Grid -->
          <div class="facilities-grid mt-4">
            <div
              v-for="program in unitDetails[unit.anchor]?.programs"
              :key="program"
              class="facility-item"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="facility-icon">
                <path d="M5 13l4 4L19 7" stroke="#5a9e6f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ program }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.unit-detail {
  padding: 80px 0;
  background: #f2f0e79d;
}

// ── Label ──
.unit-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #143d2b;
  margin-bottom: 1rem;
}

// ── Title ──
.unit-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2.7rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.75rem;

  @media (max-width: 768px) {
    font-size: 1.85rem;
  }
}

// ── Tagline ──
.unit-tagline {
  font-size: 1rem;
  font-family: 'Times', sans-serif;
  color: #d4a34f;
  margin-bottom: 1rem;
  line-height: 1.5;
}

// ── Description ──
.unit-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.925rem;
  color: #4b5563;
  line-height: 1.75;
  margin-bottom: 0;
}

// ── Stats Grid ──
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 576px) {
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #9ca3af;
  margin-bottom: 0.15rem;
}

.stat-value {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: #1f2937;
  line-height: 1.3;
}

// ── Buttons ──
.unit-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn-primary-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.8rem;
  background: #144d31;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 50px;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: #0f3a25;
    color: #fff;
    transform: translateY(-1px);
  }
}

.btn-outline-action {
  display: inline-flex;
  align-items: center;
  padding: 0.7rem 1.8rem;
  background: #ffffff;
  color: #111111;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1.5px solid #d1d5db;
  border-radius: 50px;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    border-color: #144d31;
    color: #144d31;
  }
}

// ── Big Image ──
.unit-image {
  border-radius: 24px;
  overflow: hidden;
  aspect-ratio: 4 / 3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

// ── Facilities Grid ──
.facilities-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
}

.facility-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1rem;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #ece8db;
  font-family: 'Inter', sans-serif;
  font-size: 0.825rem;
  color: #374151;
  transition: all 0.3s ease;

  &:hover {
    border-color: #d4a34f;
  }

  .facility-icon {
    flex-shrink: 0;
  }
}
</style>
