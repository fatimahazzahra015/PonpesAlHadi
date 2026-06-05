<script setup>
import { ref } from 'vue'
import { SearchNormal1 } from 'iconsax-vue'
import { units } from '@/data/units'
import { filterCategories } from '@/data/news'

const unitOptions = ['Semua', 'Yayasan', ...units.map(u => u.jenjang || u.name.split('(')[0].trim())]
const typeOptions = filterCategories

const searchQuery = ref('')
const selectedUnit = ref('Semua')
const selectedType = ref('Semua')

const emit = defineEmits(['filter-change'])

const emitFilter = () => {
  emit('filter-change', {
    search: searchQuery.value,
    unit: selectedUnit.value,
    type: selectedType.value
  })
}

const setUnit = (unit) => {
  selectedUnit.value = unit
  emitFilter()
}

const setType = (type) => {
  selectedType.value = type
  emitFilter()
}

const onSearch = () => {
  emitFilter()
}
</script>

<template>
  <section class="filter-section">
    <div class="container">
      <!-- Search Bar -->
      <div class="search-wrapper">
        <SearchNormal1 size="18" class="search-icon" />
        <input
          v-model="searchQuery"
          @input="onSearch"
          type="text"
          class="search-input"
          placeholder="Cari kata kunci, judul, atau topik..."
        />
      </div>

      <!-- Filter Rows -->
      <div class="filter-area mt-4">
        <!-- UNIT Filter -->
        <div class="filter-row">
          <span class="filter-label">UNIT</span>
          <div class="filter-pills">
            <button
              v-for="opt in unitOptions"
              :key="opt"
              class="pill-btn unit-pill"
              :class="{ active: selectedUnit === opt }"
              @click="setUnit(opt)"
            >{{ opt }}</button>
          </div>
        </div>

        <!-- TIPE Filter -->
        <div class="filter-row mt-2">
          <span class="filter-label">TIPE</span>
          <div class="filter-pills">
            <button
              v-for="opt in typeOptions"
              :key="opt"
              class="pill-btn type-pill"
              :class="{ active: selectedType === opt }"
              @click="setType(opt)"
            >{{ opt }}</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
// ── Section ──
.filter-section {
  background: #f9f8f3;
  padding: 2rem 0;
  border-bottom: 1px solid #e5e0d4;
}

// ── Search Bar ──
.search-wrapper {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 1.25rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 0.85rem 1.25rem 0.85rem 3rem;
  background: #ffffff;
  border: 1px solid #e5e0d4;
  border-radius: 50px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: #1f2937;
  outline: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
  transition: all 0.3s ease;

  &::placeholder {
    color: #b0b0b0;
  }

  &:focus {
    border-color: #144d31;
    box-shadow: 0 1px 8px rgba(20, 77, 49, 0.08);
  }
}

// ── Filter Area ──
.filter-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #6b7280;
  min-width: 44px;
  flex-shrink: 0;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

// ── Pill Buttons ──
.pill-btn {
  padding: 0.4rem 1.15rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
  font-weight: 500;
  background: #ffffff;
  border: 1px solid #e5e0d4;
  border-radius: 50px;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(.active) {
    border-color: #b0a890;
  }
}

// UNIT active → Green
.unit-pill.active {
  background: #144d31;
  border-color: #144d31;
  color: #ffffff;
}

// TIPE active → Gold
.type-pill.active {
  background: #d4a34f;
  border-color: #d4a34f;
  color: #1a1a1a;
}
</style>
