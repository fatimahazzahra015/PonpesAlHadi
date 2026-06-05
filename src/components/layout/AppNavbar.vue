<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Home2, Book, Calendar } from 'iconsax-vue'
import { Collapse } from 'bootstrap'

const route = useRoute()
const scrolled = ref(false)
const isMenuOpen = ref(false)

let collapseInstance = null

const handleScroll = () => {
  scrolled.value = window.scrollY > 60
}

const syncMenuState = () => {
  const el = document.getElementById('navbarMain')
  if (el) {
    isMenuOpen.value = el.classList.contains('show')
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  const el = document.getElementById('navbarMain')
  if (el) {
    el.addEventListener('show.bs.collapse', () => { isMenuOpen.value = true })
    el.addEventListener('hide.bs.collapse', () => { isMenuOpen.value = false })
    el.addEventListener('shown.bs.collapse', syncMenuState)
    el.addEventListener('hidden.bs.collapse', syncMenuState)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const closeMenu = () => {
  const el = document.getElementById('navbarMain')
  if (el && el.classList.contains('show')) {
    const bsCollapse = Collapse.getInstance(el)
    if (bsCollapse) bsCollapse.hide()
  }
  isMenuOpen.value = false
}

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/akademik', label: 'Akademik' },
  { to: '/kabar', label: 'Kabar' }
]
</script>

<template>
  <nav
    class="navbar navbar-expand-lg fixed-top"
    :class="{ 'navbar-scrolled': scrolled }"
  >
    <div class="container">
      <RouterLink to="/" class="navbar-brand" @click="closeMenu">
        <div class="brand-wrapper">
          <img src="/assets/logo.webp" alt="Al-Hadi" class="brand-logo" />
        </div>
      </RouterLink>

      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMain"
        aria-controls="navbarMain"
        aria-expanded="false"
        aria-label="Toggle navigation"
        @click="syncMenuState"
      >
        <span v-if="!isMenuOpen" class="navbar-toggler-icon"></span>
        <span v-else class="navbar-toggler-close">&times;</span>
      </button>

      <div class="collapse navbar-collapse" id="navbarMain">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-2">
          <li
            v-for="link in navLinks"
            :key="link.to"
            class="nav-item"
          >
            <RouterLink
              :to="link.to"
              class="nav-link"
              :class="{ active: link.to === '/' ? route.path === '/' : route.path.startsWith(link.to) }"
              @click="closeMenu"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <a
          href="https://ppdb.maplusalhadi.sch.id"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-ppdb"
          @click="closeMenu"
        >
          Daftar PPDB
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>
      </div>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
.navbar {
  background: transparent;
  padding: 0.75rem 0;
  transition: all 0.3s ease;
  --bs-navbar-active-color: #ffffff;
  --bs-navbar-hover-color: #ffffff;
  --bs-navbar-color: rgba(255, 255, 255, 0.8);

  &.navbar-scrolled {
    background: #f2f0e79d;
    backdrop-filter: blur(12px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.06);
    padding: 0.5rem 0;
    --bs-navbar-active-color: #1a6b3c;
    --bs-navbar-hover-color: #1a6b3c;
    --bs-navbar-color: #1a1a1a;
  }
}

.brand-wrapper {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.brand-logo {
  width: auto;
  height: 52px;
  border-radius: 0;
  object-fit: contain;
  flex-shrink: 0;
}


.nav-link {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  font-size: 0.925rem;
  padding: 0.5rem 1.75rem;
  transition: color 0.3s ease;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: #c9a84c;
    transition: width 0.3s ease;
  }

  &:hover::after,
  &.active::after {
    width: 20px;
  }

  &.active {
    color: #ffffff;
  }

  &:hover {
    color: #ffffff;
  }
}

// ── Scrolled State Overrides ──
.navbar-scrolled {
  .nav-link {
    color: #1a1a1a;

    &::after {
      background: #c9a84c;
    }

    &.active {
      color: #1a6b3c;
    }

    &:hover {
      color: #1a6b3c;
    }
  }

  .navbar-toggler-close {
    color: #1a1a1a;
  }

  .navbar-toggler-icon {
    filter: invert(0);
  }

  .btn-ppdb {
    background: #143d2b;
    color: #fff;

    &:hover {
      background: #0f2e20;
      color: #fff;

      .arrow-icon {
        transform: translate(2px, -2px);
      }
    }
  }
}

.btn-ppdb {
  background: #ffffff;
  color: #143d2b;
  border-radius: 50px;
  padding: 0.5rem 1.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  white-space: nowrap;
  text-decoration: none;

  .arrow-icon {
    transition: transform 0.3s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.85);
    color: #143d2b;
    transform: scale(1.03);

    .arrow-icon {
      transform: translate(2px, -2px);
    }
  }
}

.navbar-toggler-icon {
  filter: invert(1);
  transition: filter 0.3s ease;
}

.navbar-toggler-close {
  font-size: 1.5rem;
  color: #ffffff;
  line-height: 1;
  transition: color 0.3s ease;
}

@media (max-width: 991px) {
  .navbar-collapse {
    background: #f9f8f3;
    margin: 0.75rem -0.75rem 0;
    padding: 1rem 1.25rem;
    border-radius: 16px;
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
    --bs-navbar-active-color: #1a6b3c;
    --bs-navbar-color: #1a1a1a;
    --bs-navbar-hover-color: #1a6b3c;
  }

  .nav-link {
    color: #1a1a1a !important;
    padding: 0.75rem 0.5rem;
    font-size: 0.95rem;

    &::after {
      display: none;
    }

    &.active {
      color: #1a6b3c !important;
    }

    &:hover {
      color: #1a6b3c !important;
    }
  }

  .nav-item {
    border-bottom: 1px solid #ece8db;

    &:last-child {
      border-bottom: none;
    }
  }

  .btn-ppdb {
    margin-top: 0.75rem;
    width: 100%;
    justify-content: center;
    background: #143d2b;
    color: #fff;

    &:hover {
      background: #0f2e20;
      color: #fff;
    }
  }
}

@media (max-width: 576px) {
  .brand-logo {
    height: 40px;
  }

  .navbar {
    padding: 0.5rem 0;

    &.navbar-scrolled {
      padding: 0.4rem 0;
    }
  }
}
</style>
