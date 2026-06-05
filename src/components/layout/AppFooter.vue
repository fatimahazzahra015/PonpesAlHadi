<script setup>
import { RouterLink } from 'vue-router'
import { navUnits } from '@/data/akademik'
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="row g-4 g-lg-5">
        <!-- Kolom 1: Profil Singkat -->
        <div class="col-lg-5">
          <!-- Logo & Brand -->
          <div class="footer-brand">
            <img src="/assets/logo.webp" alt="Al-Hadi" class="brand-logo" />
          </div>

          <p class="footer-desc">
            Yayasan Pondok Pesantren Al-Hadi Padangan &mdash; wadah pendidikan Islam terpadu dari Diniyyah hingga perguruan tinggi di Bojonegoro, Jawa Timur.
          </p>

          <div class="arabic-hadith">
            &#x062E;&#x064E;&#x064A;&#x0652;&#x0631;&#x064F; &#x0671;&#x0644;&#x0646;&#x064E;&#x0651;&#x0627;&#x0633;&#x0650; &#x0623;&#x064E;&#x0646;&#x0652;&#x0641;&#x064E;&#x0639;&#x064F;&#x0647;&#x064F;&#x0645;&#x0652; &#x0644;&#x0650;&#x0644;&#x0646;&#x064E;&#x0651;&#x0627;&#x0633;&#x0650;
          </div>
        </div>

        <!-- Kolom 2: Unit Pendidikan -->
        <div class="col-md-6 col-lg-3">
          <h5 class="footer-heading">UNIT PENDIDIKAN</h5>
          <ul class="footer-links">
            <li v-for="unit in navUnits" :key="unit.id">
              <RouterLink :to="`/akademik#${unit.id}`" class="footer-link">
                {{ unit.name }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Kolom 3: Kontak & Media Sosial -->
        <div class="col-md-6 col-lg-4">
          <h5 class="footer-heading">KONTAK</h5>
          <ul class="contact-list">
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a34f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
              </svg>
              <span>Jl. Dr. Sutomo Gg. 01 & 02, Dusun Pengkok, Desa Padangan, Kec. Padangan, Kab. Bojonegoro, Jawa Timur 62162</span>
            </li>
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a34f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>+62 867 4938 2398<br />(0334) 845 544</span>
            </li>
            <li>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4a34f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="contact-icon">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              <a href="mailto:info@alhadi.or.id" class="footer-link">info@alhadi.or.id</a>
            </li>
          </ul>

          <!-- Media Sosial -->
          <div class="social-icons">
            <a href="https://instagram.com/alhadipadangan" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/><rect x="1" y="3" width="22" height="18" rx="5"/>
              </svg>
            </a>
            <a href="#" class="social-link" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p class="copyright">&copy; 2026 Yayasan Pondok Pesantren Al-Hadi Padangan.</p>
          <p class="footer-meta">NPYN AG9392 &middot; Sejak 30 April 2016</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
// ── Footer ──
.site-footer {
  background: #144d31;
  color: rgba(255, 255, 255, 0.7);
  padding: 5rem 0 0;
}

// ── Kolom 1: Brand ──
.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.brand-logo {
  width: auto;
  height: 76px;
  border-radius: 0;
  object-fit: contain;
  flex-shrink: 0;
  margin-bottom: 1.25rem;
}


.footer-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  line-height: 1.8;
  margin-bottom: 1.25rem;
  max-width: 420px;
  color: #ffffffdb;
}

.arabic-hadith {
  font-size: 1.35rem;
  direction: rtl;
  text-align: left;
  color: #d4a34f;
  margin-bottom: 0.5rem;
  font-family: system-ui, sans-serif;
  line-height: 2;
}

// ── Kolom 2 & 3: Headings ──
.footer-heading {
  color: #ffffffdb;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1.25rem;
}

// ── Unit Links ──
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.1rem;
}

.footer-link {
  color: #ffffffdb;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  line-height: 1.1;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #d4a34f;
  }
}

// ── Kontak ──
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem;

  li {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
    margin-bottom: 1rem;
    font-family: 'Inter', sans-serif;
    font-size: 0.825rem;
    line-height: 1.65;
    color: #ffffffdb;
  }
}

.contact-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

// ── Social Icons ──
.social-icons {
  display: flex;
  gap: 0.65rem;
}

.social-link {
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffffdb;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: #d4a34f;
    border-color: #d4a34f;
    color: #144d31;
  }
}

// ── Bottom Bar ──
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 1.5rem 0;
  margin-top: 3.5rem;
}

.copyright,
.footer-meta {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.74);
  margin: 0;
}
</style>
