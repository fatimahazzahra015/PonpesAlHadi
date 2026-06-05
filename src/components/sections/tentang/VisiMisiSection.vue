<script setup>
import { missionItems } from '@/data/tentang'
</script>

<template>
  <section class="visi-misi">
    <div class="container">
      <div class="row g-5">
        <!-- Left: Heading -->
        <div class="col-lg-5">
          <span class="section-label">
            VISI &amp; MISI
          </span>
          <h2 class="section-title">
            Membentuk<br />generasi qurani<br />yang berdaya.
          </h2>
        </div>

        <!-- Right: Cards -->
        <div class="col-lg-7">
          <!-- Card 1: Visi -->
          <div class="vm-card mb-4">
            <div class="vm-card-body">
              <span class="vm-badge gold">VISI</span>
              <p class="vm-text">
                Menjadi lembaga pendidikan Islam terpadu yang unggul dalam ilmu, mulia dalam akhlak, dan bermanfaat bagi umat.
              </p>
            </div>
          </div>

          <!-- Card 2: Misi -->
          <div class="vm-card">
            <div class="vm-card-body">
              <span class="vm-badge gold">MISI</span>
              <ul class="misi-list">
                <li v-for="(item, index) in missionItems" :key="index" class="misi-item">
                  <span class="misi-number">{{ index + 1 }}</span>
                  <span class="misi-text">{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.visi-misi {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Left: Heading ──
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
  margin-bottom: 1.25rem;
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

// ── Cards ──
.vm-card {
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid #ece8db;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    border-color: #d4a34f;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
  }
}

.vm-card-body {
  padding: 2.25rem 2.5rem;

  @media (max-width: 768px) {
    padding: 1.75rem 1.5rem;
  }
}

// ── Badge Label ──
.vm-badge {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  margin-bottom: 1.25rem;

  &.gold {
    color: #d4a34f;
  }
}

// ── Visi Text ──
.vm-text {
  font-family: 'Inter', sans-serif;
  font-size: 1.15rem;
  color: #1f2937;
  line-height: 1.75;
  margin-bottom: 0;
}

// ── Misi List ──
.misi-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.misi-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.misi-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f1f3f1;
  color: #143d2b;
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

.misi-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.925rem;
  color: #4b5563;
  line-height: 1.65;
  padding-top: 4px;
}
</style>
