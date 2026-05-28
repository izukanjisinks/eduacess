import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchCourses, fetchCourseById } from '@/services/api/courses'
import type { Course, CourseCategory, CourseFilter } from '@/types/course'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref<Course[]>([])
  const currentCourse = ref<Course | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const activeCategory = ref<CourseCategory>('All')
  const searchQuery = ref('')

  const filteredCourses = computed(() => {
    let list = courses.value
    if (activeCategory.value !== 'All') {
      list = list.filter(c => c.category === activeCategory.value)
    }
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q)
      )
    }
    return list
  })

  const enrolledCourses = computed(() => courses.value.filter(c => c.isEnrolled))

  async function loadCourses(filter?: CourseFilter) {
    loading.value = true
    error.value = null
    try {
      courses.value = await fetchCourses(filter)
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load courses'
    } finally {
      loading.value = false
    }
  }

  async function loadCourse(id: string) {
    loading.value = true
    error.value = null
    try {
      currentCourse.value = await fetchCourseById(id)
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Failed to load course'
    } finally {
      loading.value = false
    }
  }

  function setCategory(category: CourseCategory) {
    activeCategory.value = category
  }

  function setSearch(query: string) {
    searchQuery.value = query
  }

  return {
    courses,
    currentCourse,
    loading,
    error,
    activeCategory,
    searchQuery,
    filteredCourses,
    enrolledCourses,
    loadCourses,
    loadCourse,
    setCategory,
    setSearch,
  }
})
