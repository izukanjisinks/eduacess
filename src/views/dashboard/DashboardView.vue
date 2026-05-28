<template>
  <div class="dashboard">
    <div class="dash-header">
      <div>
        <h1 class="dash-title">Good {{ greeting }}, {{ firstName }} 👋</h1>
        <p class="dash-sub">Here's what's happening with your learning today.</p>
      </div>
      <RouterLink to="/courses" class="btn-primary">
        <span class="material-symbols-outlined">add</span>
        Browse Courses
      </RouterLink>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <div class="stat-icon-wrap" :style="{ background: stat.bg }">
          <span class="material-symbols-outlined stat-icon" :style="{ color: stat.color }">{{ stat.icon }}</span>
        </div>
        <div class="stat-info">
          <p class="stat-value">{{ stat.value }}</p>
          <p class="stat-label">{{ stat.label }}</p>
        </div>
        <div v-if="stat.change !== undefined" class="stat-change" :class="stat.change >= 0 ? 'up' : 'down'">
          <span class="material-symbols-outlined">{{ stat.change >= 0 ? 'trending_up' : 'trending_down' }}</span>
          {{ Math.abs(stat.change) }}%
        </div>
      </div>
    </div>

    <div class="dash-body">
      <!-- Continue learning -->
      <div class="dash-section">
        <div class="section-header">
          <h2 class="section-title">Continue Learning</h2>
          <RouterLink to="/my-learning" class="see-all">See all <span class="material-symbols-outlined">arrow_forward</span></RouterLink>
        </div>
        <div v-if="enrolledCourses.length === 0" class="empty-section">
          <span class="material-symbols-outlined">play_lesson</span>
          <p>You haven't enrolled in any courses yet.</p>
          <RouterLink to="/courses" class="btn-outline">Find a Course</RouterLink>
        </div>
        <div v-else class="continue-list">
          <RouterLink
            v-for="course in enrolledCourses"
            :key="course.id"
            :to="`/courses/${course.id}`"
            class="continue-card"
          >
            <img :src="course.thumbnailUrl" :alt="course.title" class="continue-thumb" />
            <div class="continue-info">
              <p class="continue-title">{{ course.title }}</p>
              <p class="continue-inst">{{ course.instructor.name }}</p>
              <div class="continue-progress">
                <div class="prog-track">
                  <div class="prog-fill" :style="{ width: `${course.progress}%` }" />
                </div>
                <span class="prog-pct">{{ course.progress }}%</span>
              </div>
            </div>
            <span class="material-symbols-outlined continue-arrow">play_circle</span>
          </RouterLink>
        </div>
      </div>

      <!-- Sidebar: recommended + achievements -->
      <div class="dash-aside">
        <div class="dash-section">
          <div class="section-header">
            <h2 class="section-title">Recommended</h2>
            <RouterLink to="/courses" class="see-all">See all <span class="material-symbols-outlined">arrow_forward</span></RouterLink>
          </div>
          <div class="recommended-list">
            <RouterLink
              v-for="course in recommendedCourses"
              :key="course.id"
              :to="`/courses/${course.id}`"
              class="rec-card"
            >
              <img :src="course.thumbnailUrl" :alt="course.title" class="rec-thumb" />
              <div class="rec-info">
                <p class="rec-title">{{ course.title }}</p>
                <p class="rec-price">${{ course.price }}</p>
              </div>
              <span v-if="course.isPremium" class="rec-premium">Premium</span>
            </RouterLink>
          </div>
        </div>

        <div class="dash-section">
          <h2 class="section-title">Achievements</h2>
          <div class="achievements-grid">
            <div v-for="ach in achievements" :key="ach.id" class="ach-item" :class="{ earned: ach.isEarned }">
              <span class="material-symbols-outlined ach-icon">{{ ach.icon }}</span>
              <p class="ach-title">{{ ach.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'

const authStore = useAuthStore()
const courseStore = useCourseStore()
const { user } = storeToRefs(authStore)
const { enrolledCourses, courses } = storeToRefs(courseStore)

const firstName = computed(() => user.value?.name?.split(' ')[0] ?? 'Learner')

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
})

const stats = computed(() => [
  { label: 'Enrolled Courses', value: enrolledCourses.value.length, icon: 'menu_book', bg: 'rgba(63,81,213,0.1)', color: 'var(--color-primary)', change: 50 },
  { label: 'Hours Learned', value: '28h', icon: 'schedule', bg: 'rgba(245,166,35,0.1)', color: '#F5A623', change: 12 },
  { label: 'Completed', value: '0', icon: 'check_circle', bg: 'rgba(34,197,94,0.1)', color: 'var(--color-success)', change: 0 },
  { label: 'Certificates', value: '0', icon: 'workspace_premium', bg: 'rgba(168,85,247,0.1)', color: '#a855f7' },
])

const recommendedCourses = computed(() => courses.value.filter(c => !c.isEnrolled).slice(0, 3))

const achievements = [
  { id: 'a1', title: 'First Step', icon: 'emoji_events', isEarned: true },
  { id: 'a2', title: 'Week Streak', icon: 'local_fire_department', isEarned: true },
  { id: 'a3', title: 'Fast Learner', icon: 'bolt', isEarned: false },
  { id: 'a4', title: 'Top Student', icon: 'military_tech', isEarned: false },
]

onMounted(() => {
  courseStore.loadCourses()
})
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.dash-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.dash-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-surface-dark);
  margin: 0 0 0.25rem;
}

.dash-sub {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 0.625rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon {
  font-size: 1.5rem;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 0.125rem;
}

.stat-label {
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  margin: 0;
}

.stat-change {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
}
.stat-change.up {
  background: rgba(34,197,94,0.1);
  color: var(--color-success);
}
.stat-change.down {
  background: rgba(239,68,68,0.1);
  color: var(--color-error);
}
.stat-change .material-symbols-outlined {
  font-size: 0.875rem;
}

.dash-body {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1.5rem;
  align-items: start;
}

.dash-section {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
}

.dash-aside {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

.see-all {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
  transition: opacity 0.15s;
}
.see-all:hover {
  opacity: 0.75;
}
.see-all .material-symbols-outlined {
  font-size: 1rem;
}

.empty-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 2rem;
  text-align: center;
  color: var(--color-text-muted);
}
.empty-section .material-symbols-outlined {
  font-size: 2.5rem;
}

.continue-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.continue-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem;
  border-radius: 0.625rem;
  border: 1px solid var(--color-border);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, background 0.15s;
}
.continue-card:hover {
  border-color: var(--color-primary);
  background: var(--color-surface-variant);
}

.continue-thumb {
  width: 64px;
  height: 48px;
  border-radius: 0.375rem;
  object-fit: cover;
  flex-shrink: 0;
}

.continue-info {
  flex: 1;
  overflow: hidden;
}

.continue-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.2rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.continue-inst {
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  margin: 0 0 0.5rem;
}

.continue-progress {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.prog-track {
  flex: 1;
  height: 4px;
  background: var(--color-border);
  border-radius: 9999px;
}

.prog-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 9999px;
}

.prog-pct {
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-primary);
}

.continue-arrow {
  color: var(--color-primary);
  font-size: 1.75rem;
  flex-shrink: 0;
  font-variation-settings: 'FILL' 1;
}

.recommended-list {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin-bottom: 0;
}

.rec-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  padding: 0.625rem;
  border-radius: 0.5rem;
  transition: background 0.15s;
  position: relative;
}
.rec-card:hover {
  background: var(--color-surface-variant);
}

.rec-thumb {
  width: 52px;
  height: 38px;
  border-radius: 0.375rem;
  object-fit: cover;
  flex-shrink: 0;
}

.rec-info {
  flex: 1;
  overflow: hidden;
}

.rec-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rec-price {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

.rec-premium {
  font-size: 0.625rem;
  font-weight: 700;
  background: #F5A623;
  color: #1D203F;
  padding: 0.125rem 0.375rem;
  border-radius: 9999px;
}

.achievements-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.625rem;
  margin-top: 0.75rem;
}

.ach-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding: 1rem 0.5rem;
  border-radius: 0.625rem;
  border: 1.5px solid var(--color-border);
  background: var(--color-background);
  opacity: 0.5;
  transition: all 0.15s;
}
.ach-item.earned {
  opacity: 1;
  border-color: var(--color-primary);
  background: rgba(63,81,213,0.05);
}

.ach-icon {
  font-size: 1.75rem;
  color: var(--color-text-muted);
}
.ach-item.earned .ach-icon {
  color: var(--color-primary);
  font-variation-settings: 'FILL' 1;
}

.ach-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  text-align: center;
  margin: 0;
}

@media (max-width: 1000px) {
  .dash-body {
    grid-template-columns: 1fr;
  }
}
</style>
