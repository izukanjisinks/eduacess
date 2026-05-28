<template>
  <div class="catalog-page">
    <div class="catalog-header">
      <div>
        <h1 class="page-title">Browse Courses</h1>
        <p class="page-sub">Expand your skills with {{ totalCount }} expert-led courses.</p>
      </div>
      <div class="header-actions">
        <div class="search-box">
          <span class="material-symbols-outlined">search</span>
          <input
            v-model="localSearch"
            type="search"
            placeholder="Search courses..."
            @input="handleSearch"
          />
        </div>
        <select v-model="selectedLevel" class="filter-select" @change="applyFilters">
          <option value="">All Levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>
    </div>

    <!-- Category Chips -->
    <div class="category-row">
      <button
        v-for="cat in categories"
        :key="cat"
        class="chip"
        :class="{ active: activeCategory === cat }"
        @click="selectCategory(cat)"
      >
        <span class="material-symbols-outlined" style="font-size:1rem">{{ categoryIcons[cat] }}</span>
        {{ cat }}
      </button>
    </div>

    <!-- Results info -->
    <div class="results-row">
      <p class="results-count">
        <strong>{{ filteredCourses.length }}</strong> course{{ filteredCourses.length !== 1 ? 's' : '' }} found
        <span v-if="activeCategory !== 'All'"> in <em>{{ activeCategory }}</em></span>
      </p>
      <div class="view-toggle">
        <button :class="{ active: view === 'grid' }" @click="view = 'grid'" title="Grid view">
          <span class="material-symbols-outlined">grid_view</span>
        </button>
        <button :class="{ active: view === 'list' }" @click="view = 'list'" title="List view">
          <span class="material-symbols-outlined">view_list</span>
        </button>
      </div>
    </div>

    <!-- Loading state -->
    <LoadingSpinner v-if="loading" label="Loading courses..." />

    <!-- Empty state -->
    <div v-else-if="filteredCourses.length === 0" class="empty-state">
      <span class="material-symbols-outlined empty-icon">search_off</span>
      <h3>No courses found</h3>
      <p>Try adjusting your filters or search query.</p>
      <button class="btn-primary" @click="clearFilters">Clear Filters</button>
    </div>

    <!-- Course grid -->
    <div v-else class="courses-grid" :class="view">
      <CourseCard v-for="course in filteredCourses" :key="course.id" :course="course" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'
import CourseCard from '@/components/common/CourseCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import type { CourseCategory } from '@/types/course'

const courseStore = useCourseStore()
const { filteredCourses, loading, activeCategory } = storeToRefs(courseStore)

const view = ref<'grid' | 'list'>('grid')
const localSearch = ref('')
const selectedLevel = ref('')

const categories: CourseCategory[] = ['All', 'Development', 'Design', 'Business', 'AI & ML', 'Marketing', 'Data Science']

const categoryIcons: Record<string, string> = {
  'All': 'apps',
  'Development': 'code',
  'Design': 'palette',
  'Business': 'business_center',
  'AI & ML': 'smart_toy',
  'Marketing': 'campaign',
  'Data Science': 'bar_chart',
}

const totalCount = computed(() => courseStore.courses.length)

function selectCategory(cat: CourseCategory) {
  courseStore.setCategory(cat)
}

function handleSearch() {
  courseStore.setSearch(localSearch.value)
}

function applyFilters() {
  // level filter could extend courseStore if needed; kept simple here
}

function clearFilters() {
  localSearch.value = ''
  selectedLevel.value = ''
  courseStore.setSearch('')
  courseStore.setCategory('All')
}

onMounted(() => {
  courseStore.loadCourses()
})
</script>

<style scoped>
.catalog-page {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 1200px;
}

.catalog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.page-title {
  font-size: 1.875rem;
  font-weight: 800;
  color: var(--color-surface-dark);
  margin: 0 0 0.25rem;
}

.page-sub {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1.5px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.875rem;
  background: var(--color-surface);
  transition: border-color 0.15s;
}
.search-box:focus-within {
  border-color: var(--color-primary);
}
.search-box .material-symbols-outlined {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}
.search-box input {
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.875rem;
  font-family: inherit;
  color: var(--color-text-primary);
  width: 200px;
}
.search-box input::placeholder {
  color: var(--color-text-muted);
}

.filter-select {
  padding: 0.5rem 2rem 0.5rem 0.875rem;
  border: 1.5px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 0.875rem;
  font-family: inherit;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%235C6080' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.625rem center;
}
.filter-select:focus {
  border-color: var(--color-primary);
}

.category-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1.5px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text-secondary);
  font-family: inherit;
}
.chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background-color: var(--color-surface-variant);
}
.chip.active {
  background-color: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
}

.results-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.results-count {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  margin: 0;
}
.results-count strong {
  color: var(--color-text-primary);
  font-weight: 700;
}
.results-count em {
  color: var(--color-primary);
  font-style: normal;
  font-weight: 600;
}

.view-toggle {
  display: flex;
  border: 1.5px solid var(--color-border);
  border-radius: 0.5rem;
  overflow: hidden;
}
.view-toggle button {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.375rem 0.625rem;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  transition: all 0.15s;
}
.view-toggle button:hover,
.view-toggle button.active {
  background: var(--color-primary);
  color: #fff;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 4rem 2rem;
  text-align: center;
}
.empty-icon {
  font-size: 3.5rem;
  color: var(--color-text-muted);
}
.empty-state h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
}
.empty-state p {
  color: var(--color-text-secondary);
  margin: 0;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}
.courses-grid.list {
  grid-template-columns: 1fr;
}

@media (max-width: 640px) {
  .catalog-header {
    flex-direction: column;
  }
  .courses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
