export interface DashboardStat {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: string
}

export interface ProgressItem {
  courseId: string
  courseTitle: string
  progress: number
  lastAccessed: string
  nextLecture: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  earnedAt?: string
  isEarned: boolean
}
