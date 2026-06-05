<script setup>
import { RouterLink } from 'vue-router'
import { Calendar } from 'iconsax-vue'
import { agendaItems } from '@/data/agenda'
</script>

<template>
  <section class="agenda-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header mb-5">
        <span class="section-label"> AGENDA MENDATANG</span>
        <h2 class="section-title">Catat tanggalnya,<br />jadilah bagian dari kami.</h2>
      </div>

      <!-- Agenda List -->
      <div class="agenda-list">
        <div
          v-for="(item, index) in agendaItems"
          :key="index"
          class="agenda-row"
        >
          <RouterLink :to="item.link" class="agenda-item">
            <!-- Left: Date + Calendar Icon -->
            <div class="agenda-date">
              <Calendar size="20" class="date-icon" />
              <span class="date-text">{{ item.date }}</span>
            </div>

            <!-- Center: Title + Description -->
            <div class="agenda-content">
              <h4 class="agenda-title">{{ item.title }}</h4>
              <p class="agenda-desc">{{ item.description }}</p>
            </div>

            <!-- Right: Badge + Arrow Icon -->
            <div class="agenda-meta">
              <span class="category-badge">{{ item.unit }}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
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
.agenda-section {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Header ──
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

// ── Agenda List ──
.agenda-list {
  display: flex;
  flex-direction: column;
}

.agenda-row {
  border-bottom: 1px solid #e5e0d4;

  &:first-child {
    border-top: 1px solid #e5e0d4;
  }
}

.agenda-item {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.75rem 0;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;

  &:hover {
    padding-left: 0.75rem;

    .arrow-icon {
      color: #143d2b;
      transform: translate(2px, -2px);
    }

    .agenda-title {
      color: #143d2b;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1.25rem 0;

    &:hover {
      padding-left: 0;
    }
  }
}

// ── Date Column ──
.agenda-date {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
  min-width: 160px;

  @media (max-width: 768px) {
    min-width: auto;
  }
}

.date-icon {
  color: #143d2b;
  flex-shrink: 0;
}

.date-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: #143d2b;
  white-space: nowrap;
}

// ── Content Column ──
.agenda-content {
  flex: 1;
  min-width: 0;
}

.agenda-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.35rem;
  line-height: 1.35;
  transition: color 0.3s ease;
}

.agenda-desc {
  font-size: 0.85rem;
  color: #6b7280;
  line-height: 1.65;
  margin-bottom: 0;
}

// ── Meta Column (Badge + Arrow) ──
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

.category-badge {
  display: inline-block;
  padding: 0.3rem 0.9rem;
  background: #eae7db;
  color: #374151;
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.arrow-icon {
  color: #9ca3af;
  flex-shrink: 0;
  transition: all 0.3s ease;
}
</style>
