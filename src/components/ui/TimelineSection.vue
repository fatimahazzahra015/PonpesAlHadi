<script setup>
import { Book, Award, Building, Teacher, MedalStar, Users } from 'iconsax-vue'

defineProps({
  timelineItems: {
    type: Array,
    required: true
    // shape: { year: string, title: string, description: string, icon: string }
  }
})

const iconMap = {
  Book,
  Award,
  Building,
  Teacher,
  MedalStar,
  Users
}
</script>

<template>
  <div class="timeline">
    <div
      v-for="(item, index) in timelineItems"
      :key="index"
      class="timeline-item"
      :class="{ 'timeline-item-left': index % 2 === 0, 'timeline-item-right': index % 2 !== 0 }"
    >
      <!-- Desktop: alternating horizontal layout -->
      <div class="timeline-row d-none d-lg-flex">
        <div class="timeline-col timeline-col-content" :class="{ 'order-lg-2': index % 2 !== 0 }">
          <div
            class="timeline-card"
            :class="{ 'fade-in-left': index % 2 === 0, 'fade-in-right': index % 2 !== 0 }"
          >
            <span class="timeline-year-badge">{{ item.year }}</span>
            <h4 class="timeline-title">
              <component :is="iconMap[item.icon]" v-if="item.icon && iconMap[item.icon]" size="20" class="timeline-title-icon" />
              {{ item.title }}
            </h4>
            <p class="timeline-desc">{{ item.description }}</p>
          </div>
        </div>

        <!-- Center line node -->
        <div class="timeline-col-center">
          <div class="timeline-node">
            <div class="node-ring"></div>
            <div class="node-dot"></div>
          </div>
        </div>

        <!-- Empty spacer for opposite side -->
        <div class="timeline-col timeline-col-spacer"></div>
      </div>

      <!-- Mobile: vertical layout -->
      <div class="timeline-row d-flex d-lg-none">
        <div class="timeline-col-center-mobile">
          <div class="timeline-line-mobile">
            <div class="timeline-node timeline-node-mobile">
              <div class="node-ring"></div>
              <div class="node-dot"></div>
            </div>
          </div>
        </div>
        <div class="timeline-col-content-mobile">
          <div class="timeline-card">
            <span class="timeline-year-badge">{{ item.year }}</span>
            <h4 class="timeline-title">
              <component :is="iconMap[item.icon]" v-if="item.icon && iconMap[item.icon]" size="18" class="timeline-title-icon" />
              {{ item.title }}
            </h4>
            <p class="timeline-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Connecting line (desktop) -->
    <div class="timeline-center-line d-none d-lg-block"></div>
  </div>
</template>

<style lang="scss" scoped>
// ── Container ──
.timeline {
  position: relative;
  padding: 2rem 0;
}

// ── Center Line (Desktop) ──
.timeline-center-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba(201, 168, 76, 0.3) 5%,
    #c9a84c 20%,
    #c9a84c 80%,
    rgba(201, 168, 76, 0.3) 95%,
    transparent 100%
  );
  transform: translateX(-50%);
  z-index: 0;
}

// ── Row Layout (Desktop) ──
.timeline-row {
  position: relative;
  margin-bottom: 2rem;
  z-index: 1;

  &:last-child {
    margin-bottom: 0;
  }
}

.timeline-col {
  flex: 1;
}

.timeline-col-content {
  padding: 0 2.5rem;
}

.timeline-col-center {
  width: 40px;
  flex: 0 0 40px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 1.5rem;
  z-index: 2;
}

.timeline-col-spacer {
  flex: 1;
}

// ── Node ──
.timeline-node {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.node-ring {
  position: absolute;
  width: 40px;
  height: 40px;
  border: 2px solid rgba(201, 168, 76, 0.35);
  border-radius: 50%;
  background: rgba(20, 61, 43, 0.06);
}

.node-dot {
  width: 14px;
  height: 14px;
  background: #c9a84c;
  border-radius: 50%;
  position: relative;
  z-index: 1;
  box-shadow: 0 0 0 4px rgba(201, 168, 76, 0.15);
}

// ── Card ──
.timeline-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.75rem;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: #c9a84c;
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.06);
    transform: translateY(-2px);
  }
}

.timeline-year-badge {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #143d2b;
  background: #e8f5ee;
  padding: 0.25rem 0.85rem;
  border-radius: 50px;
  margin-bottom: 0.75rem;
}

.timeline-title {
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.timeline-title-icon {
  color: #143d2b;
  flex-shrink: 0;
}

.timeline-desc {
  font-size: 0.9rem;
  color: #6b7280;
  line-height: 1.7;
  margin: 0;
}

// ── Fade animations ──
.timeline-card {
  opacity: 0;
  animation: fadeSlideIn 0.6s ease forwards;
}

@keyframes fadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// ── Right-aligned items ──
.timeline-item-right .timeline-col-content {
  text-align: right;

  .timeline-title {
    justify-content: flex-end;
  }
}

// ── Mobile Layout ──
.timeline-col-center-mobile {
  width: 44px;
  flex: 0 0 44px;
  position: relative;
}

.timeline-line-mobile {
  width: 2px;
  background: #c9a84c;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
}

.timeline-node-mobile {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  background: #f9fafb;
  border-radius: 50%;
}

.timeline-col-content-mobile {
  flex: 1;
  padding-left: 1.25rem;
  padding-bottom: 2rem;
}

// ── Media Queries ──
@media (max-width: 991px) {
  .timeline-line-mobile {
    background: linear-gradient(
      to bottom,
      #c9a84c 0%,
      #c9a84c 85%,
      transparent 100%
    );
  }
}
</style>
