<script setup>
import { managementStaff } from '@/data/tentang'
</script>

<template>
  <section class="pengurus">
    <div class="container">
      <!-- Header -->
      <div class="section-header mb-5">
        <span class="section-label">
          PENGASUH &amp; PENGURUS
        </span>
        <h2 class="section-title">Orang-orang yang<br />menjaga amanah.</h2>
        <p class="section-desc">
          Jajaran pimpinan yayasan dan unit pendidikan yang mendedikasikan diri untuk pendidikan umat.
        </p>
      </div>

      <!-- Grid Cards -->
      <div class="row g-4">
        <div v-for="person in managementStaff" :key="person.id" class="col-sm-6 col-lg-4">
          <div class="pengurus-card">
            <!-- Avatar -->
            <div class="avatar-box">
              <img
                v-if="person.avatarUrl"
                :src="person.avatarUrl"
                :alt="person.name"
                class="avatar-img"
              />
              <span v-else class="avatar-initials">{{ person.initials }}</span>
            </div>

            <!-- Info -->
            <div class="pengurus-info">
              <h4 class="pengurus-name">{{ person.name }}</h4>
              <p class="pengurus-role">{{ person.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.pengurus {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Header ──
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

.section-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.7;
  margin-top: 1rem;
  margin-bottom: 0;
  max-width: 480px;
}

// ── Cards ──
.pengurus-card {
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #ece8db;
  padding: 2rem 1.75rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: all 0.3s ease;

  &:hover {
    border-color: #d4a34f;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
    transform: translateY(-4px);
  }
}

// ── Avatar ──
.avatar-box {
  width: 60px;
  height: 60px;
  border-radius: 14px;
  background: #e8f5ee;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  margin-bottom: 1.25rem;
}

.avatar-initials {
  font-family: 'Poppins', sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  color: #143d2b;
  line-height: 1;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

// ── Info ──
.pengurus-name {
  font-family: 'Poppins', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #111111;
  margin-bottom: 0.3rem;
  line-height: 1.3;
}

.pengurus-role {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: #8b7e6a;
  margin-bottom: 0;
  line-height: 1.4;
}
</style>
