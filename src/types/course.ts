export type CourseCategory = 'All' | 'Development' | 'Design' | 'Business' | 'AI & ML' | 'Marketing' | 'Data Science'

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export interface Instructor {
  id: string
  name: string
  avatar: string
  title: string
  bio: string
  rating: number
  totalStudents: number
  totalCourses: number
}

export interface Lecture {
  id: string
  title: string
  description: string
  duration: string
  videoUrl?: string
  thumbnailUrl?: string
  isPreview: boolean
  isCompleted: boolean
  resources: LectureResource[]
  notes?: string
}

export interface LectureResource {
  id: string
  title: string
  type: 'pdf' | 'code' | 'link' | 'zip'
  url: string
  size?: string
}

export interface CourseSection {
  id: string
  title: string
  lectures: Lecture[]
}

export interface Course {
  id: string
  title: string
  description: string
  shortDescription: string
  category: CourseCategory
  level: CourseLevel
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  studentCount: number
  duration: string
  lectureCount: number
  thumbnailUrl: string
  previewVideoUrl?: string
  instructor: Instructor
  sections: CourseSection[]
  tags: string[]
  isPremium: boolean
  isEnrolled: boolean
  progress: number
  updatedAt: string
  language: string
  certificate: boolean
}

export interface CourseFilter {
  category: CourseCategory
  level?: CourseLevel
  priceRange?: [number, number]
  rating?: number
  search?: string
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  courseId: string
  rating: number
  comment: string
  createdAt: string
}
