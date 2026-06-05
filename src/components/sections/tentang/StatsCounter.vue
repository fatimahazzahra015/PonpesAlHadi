<script setup>
import { ref, onMounted } from 'vue'
import { People, Calendar, Award, Buildings } from 'iconsax-vue'
import { stats } from '@/data/units'

const iconMap = { People, Calendar, Award, Buildings }

const counts = ref(stats.map(() => 0))
const sectionRef = ref(null)
const animated = ref(false)

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

const animateCounters = () => {
  if (animated.value) return
  animated.value = true

  stats.forEach((stat, index) => {
    const target = stat.value
    const duration = 2200
    const start = performance.now()

    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutCubic(progress)
      const current = target * eased

      const decimals = target < 10 ? 0 : 0
      counts.value[index] = target < 10
        ? Math.round(current)
        : Math.floor(current)

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        counts.value[index] = target
      }
    }

    requestAnimationFrame(tick)
  })
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters()
      }
    },
    { threshold: 0.3 }
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})
</script>

<template>
  <section ref="sectionRef" class="stats-section">
    <div class="container">
      <div class="row g-4">
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="col-6 col-lg-3"
        >
          <div class="stat-item" :class="{ 'stat-item--divider': index < stats.length - 1 }">
            <div class="stat-icon">
              <component :is="iconMap[stat.icon]" size="28" />
            </div>
            <div class="stat-value">
              <span class="stat-prefix" v-if="stat.prefix">{{ stat.prefix }}</span>
              <span class="stat-number">{{ counts[index] }}</span>
              <span class="stat-suffix" v-if="stat.suffix">{{ stat.suffix }}</span>
            </div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.stats-section {
  background: #f2f0e79d;
  padding: 4rem 0;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid #e2ddca;
  border-top: 1px solid #e2ddca;
}

.stat-item {
  text-align: center;
  color: #000;
  position: relative;
  z-index: 1;

  .stat-icon {
    margin-bottom: 0.75rem;
    opacity: 0.6;
    color: #143d2b;
  }

  .stat-value {
    font-family: 'Inter', sans-serif;
    font-size: 3.3rem;
    font-weight: 700;
    margin-bottom: 0.25rem;
    line-height: 1;
    color: #143d2b;
  }

  .stat-label {
    font-size: 0.85rem;
    color: #6b7280;
    font-weight: 400;
  }
}

.stat-item--divider {
  @media (min-width: 992px) {
    position: relative;

    &::after {
      content: '';
      position: absolute;
      right: -0.75rem;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 80px;
      background:#e2ddca;
;
    }
  }
}

@media (max-width: 576px) {
  .stat-item .stat-value {
    font-size: 1.75rem;
  }
}
</style>
