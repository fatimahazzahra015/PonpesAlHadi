<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="about-section section-light">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-5 mb-4 mb-lg-0">
          <span class="section-label">Tentang Yayasan</span>
          <h2 class="section-heading">Tradisi yang menjaga, modernitas yang menumbuhkan.</h2>  
        </div>
        <div class="col-lg-6">
          <p class="about-text">
            Yayasan Pondok Pesantren Al-Hadi Padangan menaungi lima unit pendidikan terpadu — dari Madrasah Diniyyah, MTs, MA, hingga Sekolah Tinggi Ilmu Tarbiyah — yang berakar pada nilai-nilai salaf dan terbuka pada metodologi pendidikan kontemporer.
          </p>
          <p class="about-text">
            Berdiri sejak 2008 dan resmi sebagai yayasan pada 2016, kami membangun ekosistem belajar yang menumbuhkan akhlak, ilmu, dan kemandirian generasi muda muslim Indonesia.
          </p>
          <RouterLink to="/tentang" class="about-link">
            Pelajari kisah kami
            <span class="arrow">→</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about-section {
  padding: 100px 0;
  border-bottom: 1px solid #e2ddca;
}

.about-text {
  color: #4b5563;
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  max-width: 540px;
}

.about-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #143d2b;
  font-weight: 500;
  font-size: 0.85rem;
  transition: gap 0.3s ease;

  .arrow {
    transition: transform 0.3s ease;
  }

  &:hover {
    gap: 0.75rem;

    .arrow {
      transform: translateX(4px);
    }
  }
}

.about-decoration {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.decorative-box {
  position: absolute;
  width: 280px;
  height: 320px;
  border: 3px solid #c9a84c;
  border-radius: 12px;
  opacity: 0.15;
  z-index: 0;
}

.decorative-bg {
  position: absolute;
  width: 320px;
  height: 280px;
  background: #e8f5ee;
  border-radius: 12px;
  z-index: -1;
}

.geo-pattern {
  width: 200px;
  height: 200px;
  background:
    radial-gradient(circle at 50% 50%, transparent 40%, #c9a84c 40%, #c9a84c 42%, transparent 42%),
    linear-gradient(45deg, transparent 45%, #143d2b 45%, #143d2b 55%, transparent 55%),
    linear-gradient(135deg, transparent 45%, #143d2b 45%, #143d2b 55%, transparent 55%);
  background-size: 40px 40px, 60px 60px, 60px 60px;
  border-radius: 50%;
  opacity: 0.08;
}

@media (max-width: 991px) {
  .about-decoration {
    height: 250px;
  }
}
</style>
