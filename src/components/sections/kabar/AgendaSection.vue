<script setup>
import { RouterLink } from 'vue-router'
import { Calendar } from 'iconsax-vue'

defineProps({
  items: { type: Array, required: true }
})
</script>

<template>
  <section class="agenda-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header mb-5">
        <h2 class="section-title">Agenda Mendatang</h2>
      </div>

      <!-- Agenda List -->
      <div class="agenda-list">
        <RouterLink
          v-for="(item, index) in items"
          :key="index"
          :to="item.link"
          class="agenda-row"
        >
          <!-- Left: Date -->
          <div class="agenda-date">
            <Calendar size="18" class="date-icon" />
            <span class="date-text">{{ item.date }}</span>
          </div>

          <!-- Center: Content -->
          <div class="agenda-content">
            <h4 class="agenda-title">{{ item.title }}</h4>
            <p class="agenda-desc">{{ item.description }}</p>
          </div>

          <!-- Right: Badge + Arrow -->
          <div class="agenda-meta">
            <span class="unit-badge">{{ item.unit }}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.agenda-section {
  background: #f9f8f3;
  padding: 60px 0;
}

// ── Header ──
.section-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0;
}

// ── List ──
.agenda-list {
  display: flex;
  flex-direction: column;
}

.agenda-row {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.5rem 0;
  text-decoration: none;
  color: inherit;
  border-bottom: 1px solid #e5e0d4;
  transition: all 0.3s ease;

  &:first-child {
    border-top: 1px solid #e5e0d4;
  }

  &:hover {
    .agenda-title {
      color: #144d31;
    }

    .arrow-icon {
      color: #144d31;
      transform: translate(2px, -2px);
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 1.25rem 0;
  }
}

// ── Date ──
.agenda-date {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
  min-width: 150px;
}

.date-icon {
  color: #144d31;
  flex-shrink: 0;
}

.date-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  white-space: nowrap;
}

// ── Content ──
.agenda-content {
  flex: 1;
  min-width: 0;
}

.agenda-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.3rem;
  line-height: 1.35;
  transition: color 0.3s ease;
}

.agenda-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.825rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 0;
}

// ── Meta ──
.agenda-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
}

.unit-badge {
  display: inline-block;
  padding: 0.22rem 0.8rem;
  background: #f3f0e7;
  color: #4b5563;
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  border-radius: 50px;
  white-space: nowrap;
}

.arrow-icon {
  color: #9ca3af;
  flex-shrink: 0;
  transition: all 0.3s ease;
}
</style>
