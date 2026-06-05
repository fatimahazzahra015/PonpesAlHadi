import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/tentang',
    name: 'Tentang',
    component: () => import('@/views/TentangView.vue')
  },
  {
    path: '/akademik',
    name: 'Akademik',
    component: () => import('@/views/AkademikView.vue')
  },
  {
    path: '/kabar',
    name: 'Kabar',
    component: () => import('@/views/KabarView.vue')
  },
  {
    path: '/kabar/:slug',
    name: 'KabarDetail',
    component: () => import('@/views/KabarDetailView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80
      }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
