<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'iconsax-vue'
import { heroSlides } from '@/data/units'

const currentSlide = ref(0)
let autoplayInterval = null
let progressInterval = null
const isTransitioning = ref(false)
const autoplayProgress = ref(0)

const slideCount = heroSlides.length
const AUTOPLAY_DURATION = 5000
const PROGRESS_STEP = 50

const nextSlide = () => {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentSlide.value = (currentSlide.value + 1) % slideCount
  autoplayProgress.value = 0
  setTimeout(() => { isTransitioning.value = false }, 600)
}

const prevSlide = () => {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentSlide.value = (currentSlide.value - 1 + slideCount) % slideCount
  autoplayProgress.value = 0
  setTimeout(() => { isTransitioning.value = false }, 600)
}

const goToSlide = (index) => {
  if (isTransitioning.value || index === currentSlide.value) return
  isTransitioning.value = true
  currentSlide.value = index
  autoplayProgress.value = 0
  setTimeout(() => { isTransitioning.value = false }, 600)
}

const startProgress = () => {
  progressInterval = setInterval(() => {
    autoplayProgress.value += (PROGRESS_STEP / AUTOPLAY_DURATION) * 100
    if (autoplayProgress.value >= 100) {
      autoplayProgress.value = 0
      nextSlide()
    }
  }, PROGRESS_STEP)
}

const stopProgress = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
}

onMounted(() => {
  startProgress()
})

onUnmounted(() => {
  stopProgress()
})

const pad = (index) => String(index + 1).padStart(2, '0')
</script>

<template>
  <section class="hero-slider">
    <div class="hero-container">
      <div
        v-for="(slide, index) in heroSlides"
        :key="index"
        class="hero-slide"
        :class="{ active: index === currentSlide }"
      >
        <div class="hero-bg" :style="{ backgroundImage: `url(${slide.image})` }"></div>
        <div class="hero-overlay"></div>
        <div class="hero-content container">
          <div class="row">
            <div class="col-lg-12 col-xl-18">
              <span class="hero-label">
                <span class="label-dot"></span>
                {{ slide.label }}
              </span>
              <h1 class="hero-title">{{ slide.unit }}</h1>
              <p class="hero-tagline">{{ slide.tagline }}</p>
              <div class="hero-actions">
                <RouterLink :to="`/akademik#${slide.anchor}`" class="btn btn-learn-more">
                  Pelajari Lebih Lanjut
                  <ArrowRight size="16" />
                </RouterLink>
                <a
                  href="https://ppdb.maplusalhadi.sch.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-register"
                >
                  Daftar Sekarang
                  <ArrowRight size="16" class="diagonal-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Controls -->
    <div class="hero-controls">
      <div class="container">
        <div class="controls-row">
          <!-- Left: Bar indicators + counter -->
          <div class="controls-left">
            <div class="bar-indicators">
              <button
                v-for="(slide, index) in heroSlides"
                :key="index"
                class="bar-indicator"
                :class="{ active: index === currentSlide }"
                @click="goToSlide(index)"
                :aria-label="`Go to slide ${index + 1}`"
              >
                <span
                  v-if="index === currentSlide"
                  class="bar-indicator-fill"
                  :style="{ width: autoplayProgress + '%' }"
                ></span>
              </button>
            </div>
            <span class="slide-counter">{{ pad(currentSlide) }} / {{ pad(slideCount - 1) }}</span>
          </div>

          <!-- Right: Arrow navigation -->
          <div class="controls-right">
            <button class="nav-arrow" @click="prevSlide" aria-label="Previous slide">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button class="nav-arrow" @click="nextSlide" aria-label="Next slide">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Core Layout ──
.hero-slider {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 650px;
  max-height: 950px;
  overflow: hidden;
  background: #143d2b;
}

.hero-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.9s ease;
  pointer-events: none;

  &.active {
    opacity: 1;
    pointer-events: auto;
    z-index: 2;
  }
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgba(20, 61, 43, 0.85),
    rgba(20, 61, 43, 0.85)
  );
}

// ── Content ──
.hero-content {
  position: relative;
  z-index: 3;
  height: 100%;
  display: flex;
  align-items: center;
  padding-top: 80px;
}

// ── Badge / Label ──
.hero-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  color: #c9a84c;
  margin-bottom: 1.5rem;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(201, 168, 76, 0.35);
  padding: 0.45rem 1.25rem;
  border-radius: 50px;
  backdrop-filter: blur(4px);
}

.label-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #c9a84c;
  flex-shrink: 0;
}

// ── Title ──
.hero-title {
  font-family: 'Inter', sans-serif;
  font-size: 3.75rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 1rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
  white-space: pre-line;

  @media (max-width: 992px) {
    font-size: 2.75rem;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }
}

// ── Tagline ──
.hero-tagline {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
  max-width: 520px;
  line-height: 1.7;
  font-weight: 400;
}

// ── Buttons ──
.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-learn-more {
  background: #c9a84c;
  color: #1a1a1a;
  border: none;
  border-radius: 50px;
  padding: 0.75rem 2rem;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    background: #b8943f;
    color: #000;
    transform: translateY(-1px);
    box-shadow: 0 8px 25px rgba(201, 168, 76, 0.3);
  }
}

.btn-register {
  background: transparent;
  color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  padding: 0.75rem 2rem;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  .diagonal-icon {
    transform: rotate(-45deg);
  }

  &:hover {
    background: #143d2b;
    border-color: #143d2b;
    color: #fff;
    transform: translateY(-1px);
    box-shadow: 0 8px 25px rgba(20, 61, 43, 0.4);
  }
}

// ── Bottom Controls ──
.hero-controls {
  position: absolute;
  bottom: 2.5rem;
  left: 0;
  right: 0;
  z-index: 5;
}

.controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

// ── Left: Bar indicators ──
.controls-left {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.bar-indicators {
  display: flex;
  gap: 6px;
}

.bar-indicator {
  width: 48px;
  height: 3px;
  border: none;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  padding: 0;
  position: relative;
  overflow: hidden;
  transition: none;

  &.active {
    background: rgba(255, 255, 255, 0.25);
    width: 48px;
  }

  &:hover:not(.active) {
    background: rgba(255, 255, 255, 0.45);
  }
}

.bar-indicator-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: #c9a84c;
  border-radius: 2px;
  transition: width 0.05s linear;
  pointer-events: none;
  z-index: 1;
}

.slide-counter {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 2px;
  white-space: nowrap;
}

// ── Right: Nav arrows ──
.controls-right {
  display: flex;
  gap: 0.5rem;
}

.nav-arrow {
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
  padding: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.4);
    color: #fff;
  }
}

// ── Responsive ──
@media (max-width: 768px) {
  .hero-slider {
    height: 90vh;
    min-height: 550px;
  }

  .hero-title {
    font-size: 1.85rem;
  }

  .hero-tagline {
    font-size: 0.95rem;
  }

  .hero-actions {
    flex-direction: column;
    gap: 0.75rem;
  }

  .btn-learn-more,
  .btn-register {
    width: 100%;
    justify-content: center;
    padding: 0.7rem 1.5rem;
    font-size: 0.85rem;
  }

  .hero-controls {
    bottom: 1.5rem;
  }

  .bar-indicator {
    width: 36px;
    height: 2.5px;

    &.active {
      width: 36px;
    }
  }

  .nav-arrow {
    width: 36px;
    height: 36px;
  }
}
</style>
