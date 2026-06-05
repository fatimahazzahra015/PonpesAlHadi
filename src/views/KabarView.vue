<script setup>
import { ref, computed } from 'vue'
import HeroKabar from '@/components/sections/kabar/HeroKabar.vue'
import FilterBar from '@/components/sections/kabar/FilterBar.vue'
import AgendaSection from '@/components/sections/kabar/AgendaSection.vue'
import NewsGrid from '@/components/sections/kabar/NewsGrid.vue'
import { newsItems } from '@/data/news'
import { agendaItems } from '@/data/agenda'

const filters = ref({ search: '', unit: 'Semua', type: 'Semua' })

const filteredNews = computed(() => {
  const { search, unit, type } = filters.value
  return newsItems.filter(item => {
    const matchType = type === 'Semua' || item.category === type
    const matchUnit = unit === 'Semua' || item.unit === unit
    const matchSearch = !search ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchType && matchUnit && matchSearch
  })
})

const filteredAgenda = computed(() => {
  const { search, unit, type } = filters.value
  return agendaItems.filter(item => {
    const matchType = type === 'Semua' || type === 'Agenda'
    const matchUnit = unit === 'Semua' || item.unit === unit
    const matchSearch = !search ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    return matchType && matchUnit && matchSearch
  })
})

const onFilterChange = (payload) => {
  filters.value = payload
}
</script>

<template>
  <HeroKabar />
  <FilterBar @filter-change="onFilterChange" />
  <AgendaSection :items="filteredAgenda" />
  <NewsGrid :items="filteredNews" />
</template>
