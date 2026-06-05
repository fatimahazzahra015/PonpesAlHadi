<script setup>
import { Instagram } from 'iconsax-vue'
</script>

<template>
  <section class="social-cta">
    <div class="container">
      <!-- Banner Box -->
      <div class="cta-banner">
        <!-- Decorative BG Pattern -->
        <div class="banner-pattern"></div>

        <div class="banner-row">
          <!-- Left: Text Content -->
          <div class="banner-text">
            <span class="social-handle">
              <Instagram size="14" class="handle-icon" />
              @ALHADIPADANGAN
            </span>
            <h2 class="banner-heading">Bergabunglah dalam<br />perjalanan belajar kami.</h2>
            <p class="banner-desc">
              Ikuti keseharian santri, agenda kajian, dan momen-momen istimewa yayasan langsung dari kanal sosial kami.
            </p>
          </div>

          <!-- Right: Action Buttons -->
          <div class="banner-actions">
            <a
              href="https://instagram.com/alhadipadangan"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-instagram"
            >
              Ikuti Instagram
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            <a
              href="https://ppdb.maplusalhadi.sch.id"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ppdb"
            >
              Daftar PPDB
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.social-cta {
  background: #f9f8f3;
  padding: 80px 0;
}

// ── Banner Box ──
.cta-banner {
  position: relative;
  background: #144d31;
  border-radius: 32px;
  padding: 4rem 3.5rem;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 2.5rem 1.75rem;
    border-radius: 24px;
  }
}

// ── Decorative Pattern ──
.banner-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 15% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 60%),
    radial-gradient(ellipse at 85% 30%, rgba(212, 163, 79, 0.06) 0%, transparent 50%);
}

// ── Row Layout ──
.banner-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;

  @media (max-width: 991px) {
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    gap: 2rem;
  }
}

// ── Left: Text ──
.banner-text {
  max-width: 500px;
}

.social-handle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  color: #d4a34f;
  margin-bottom: 1rem;

  .handle-icon {
    flex-shrink: 0;
  }
}

.banner-heading {
  font-family: 'Poppins', sans-serif;
  font-size: 2.4rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.18;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1.75rem;
  }
}

.banner-desc {
  font-size: 0.925rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.7;
  margin-bottom: 0;
  max-width: 440px;
}

// ── Right: Buttons ──
.banner-actions {
  display: flex;
  gap: 0.85rem;
  flex-shrink: 0;
  flex-wrap: wrap;

  @media (max-width: 991px) {
    width: 100%;

    .btn-instagram,
    .btn-ppdb {
      width: 100%;
      justify-content: center;
    }
  }
}

.btn-instagram {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.8rem;
  background: #d4a34f;
  color: #111111;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 50px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.3s ease;

  .arrow-icon {
    transition: transform 0.3s ease;
  }

  &:hover {
    background: #c59341;
    color: #000;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(212, 163, 79, 0.3);

    .arrow-icon {
      transform: translate(2px, -2px);
    }
  }
}

.btn-ppdb {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.8rem;
  background: transparent;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.3s ease;

  .arrow-icon {
    transition: transform 0.3s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.5);
    color: #fff;
    transform: translateY(-2px);

    .arrow-icon {
      transform: translate(2px, -2px);
    }
  }
}
</style>
