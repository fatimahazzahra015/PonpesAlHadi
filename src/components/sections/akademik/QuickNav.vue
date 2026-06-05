<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

import { navUnits } from '@/data/akademik'

const activeUnit = ref('kb')
let observer = null

const scrollToUnit = (id) => {
  activeUnit.value = id
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 130
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

onMounted(() => {
  const sections = navUnits.map(u => document.getElementById(u.id)).filter(Boolean)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeUnit.value = entry.target.id
        }
      })
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    }
  )

  sections.forEach((el) => observer.observe(el))
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <nav class="quick-nav">
    <div class="container">
      <div class="nav-row">
        <a
          v-for="unit in navUnits"
          :key="unit.id"
          href="javascript:void(0)"
          class="nav-link"
          :class="{ active: activeUnit === unit.id }"
          @click.prevent="scrollToUnit(unit.id)"
        >
          {{ unit.name }}
        </a>
      </div>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
// ── Wrapper ──
.quick-nav {
  background: #f2f0e79d;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(20, 61, 43, 0.1);
  position: sticky;
  top: 75px;

  @media (max-width: 768px) {
    top: 60px;
  }
  z-index: 98;
}

// ── Scroll Row ──
.nav-row {
  display: flex;
  gap: 2.5rem;
  padding: 1rem 0;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  justify-content: flex-start;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 991px) {
    gap: 1.75rem;
    padding: 0.85rem 0;
  }
}

// ── Nav Links ──
.nav-link {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: #555555;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  position: relative;
  padding: 0.25rem 0;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #14452f;
  }

  &.active {
    color: #14452f;
    font-weight: 700;
  }
}
</style>
