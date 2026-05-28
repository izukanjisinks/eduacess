import { mockCourses } from '@/services/mock/courses'
import type { Course, CourseFilter } from '@/types/course'

export async function fetchCourses(filter?: CourseFilter): Promise<Course[]> {
  await new Promise(resolve => setTimeout(resolve, 400))
  let courses = [...mockCourses]

  if (filter?.category && filter.category !== 'All') {
    courses = courses.filter(c => c.category === filter.category)
  }
  if (filter?.search) {
    const q = filter.search.toLowerCase()
    courses = courses.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.shortDescription.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q))
    )
  }
  if (filter?.level) {
    courses = courses.filter(c => c.level === filter.level)
  }

  return courses
}

export async function fetchCourseById(id: string): Promise<Course | null> {
  await new Promise(resolve => setTimeout(resolve, 300))
  return mockCourses.find(c => c.id === id) ?? null
}

export async function enrollInCourse(courseId: string): Promise<{ success: boolean }> {
  await new Promise(resolve => setTimeout(resolve, 600))
  return { success: true }
}
