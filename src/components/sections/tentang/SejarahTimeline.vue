<script setup>
import { historyTimeline } from '@/data/tentang'
</script>

<template>
  <section class="sejarah">
    <div class="container">
      <!-- Header -->
      <div class="section-header mb-5">
        <span class="section-label">
          <span class="label-line"></span>
          SEJARAH
        </span>
        <h2 class="section-title">Sebuah perjalanan<br />yang dirajut perlahan.</h2>
      </div>

      <!-- Timeline -->
      <div class="timeline">
        <div
          v-for="(item, index) in historyTimeline"
          :key="index"
          class="timeline-row"
          :class="index % 2 === 0 ? 'timeline-even' : 'timeline-odd'"
        >
          <!-- Even: Year Left, Content Right -->
          <template v-if="index % 2 === 0">
            <div class="timeline-col timeline-col-left">
              <span class="timeline-year">{{ item.year }}</span>
            </div>
            <div class="timeline-col-center">
              <div class="timeline-dot"></div>
            </div>
            <div class="timeline-col timeline-col-right">
              <div class="timeline-content">
                <h4 class="timeline-title">{{ item.title }}</h4>
                <p class="timeline-desc">{{ item.desc }}</p>
              </div>
            </div>
          </template>

          <!-- Odd: Content Left, Year Right -->
          <template v-else>
            <div class="timeline-col timeline-col-left">
              <div class="timeline-content text-end">
                <h4 class="timeline-title">{{ item.title }}</h4>
                <p class="timeline-desc">{{ item.desc }}</p>
              </div>
            </div>
            <div class="timeline-col-center">
              <div class="timeline-dot"></div>
            </div>
            <div class="timeline-col timeline-col-right">
              <span class="timeline-year">{{ item.year }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.sejarah {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Header ──
.section-header {
  max-width: 520px;
}

.section-label {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  color: #143d2b;
  margin-bottom: 1rem;
}

.label-line {
  display: inline-block;
  width: 28px;
  height: 2px;
  background: #d4a34f;
  flex-shrink: 0;
}

.section-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  color: #111111;
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin-bottom: 0;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
}

// ── Timeline Container ──
.timeline {
  position: relative;
  margin-top: 3.5rem;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      #d4cba0 5%,
      #d4cba0 95%,
      transparent 100%
    );
    transform: translateX(-50%);
  }
}

// ── Row ──
.timeline-row {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-bottom: 3.5rem;

  &:last-child {
    margin-bottom: 0;
  }
}

// ── Columns ──
.timeline-col {
  flex: 1;
}

.timeline-col-center {
  width: 24px;
  flex: 0 0 24px;
  display: flex;
  justify-content: center;
  padding-top: 4px;
  z-index: 1;
}

.timeline-col-left {
  padding-right: 2.5rem;
  display: flex;
  justify-content: flex-end;
}

.timeline-col-right {
  padding-left: 2.5rem;
  display: flex;
  justify-content: flex-start;
}

// ── Dot ──
.timeline-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #d4a34f;
  border: 3px solid #f9f8f3;
  box-shadow: 0 0 0 2px #d4a34f;
  flex-shrink: 0;
}

// ── Year ──
.timeline-year {
  font-family: 'Poppins', sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: #143d2b;
  line-height: 1;
  letter-spacing: -0.03em;
}

// ── Content ──
.timeline-content {
  max-width: 380px;
}

.timeline-title {
  font-family: 'Poppins', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.4rem;
  line-height: 1.3;
}

.timeline-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.65;
  margin-bottom: 0;
}

// ── Mobile ──
@media (max-width: 768px) {
  .timeline {
    margin-top: 2.5rem;

    &::before {
      left: 15px;
      transform: none;
    }
  }

  .timeline-row {
    flex-direction: column;
    margin-bottom: 2.25rem;
    padding-left: 2.5rem;
  }

  .timeline-col-center {
    position: absolute;
    left: 9px;
    padding-top: 6px;
  }

  .timeline-col-left,
  .timeline-col-right {
    padding: 0;
    justify-content: flex-start;
  }

  .timeline-col-left {
    margin-bottom: 0.75rem;
  }

  .timeline-content {
    text-align: left !important;
    max-width: 100%;
  }

  .timeline-year {
    font-size: 1.5rem;
  }

  .timeline-odd {
    .timeline-col-left {
      order: 2;
      margin-bottom: 0;
    }

    .timeline-col-right {
      order: 1;
      margin-bottom: 0.75rem;
    }
  }
}
</style>
