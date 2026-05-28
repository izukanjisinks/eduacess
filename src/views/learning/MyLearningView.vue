<template>
  <div class="learning-page">
    <h1 class="page-title">My Learning</h1>
    <p class="page-sub">Track your progress and continue where you left off.</p>

    <div v-if="enrolledCourses.length === 0" class="empty-state">
      <span class="material-symbols-outlined empty-icon">play_lesson</span>
      <h3>No enrolled courses yet</h3>
      <p>Find a course that interests you and start learning!</p>
      <RouterLink to="/courses" class="btn-primary">Browse Courses</RouterLink>
    </div>

    <div v-else class="enrolled-grid">
      <RouterLink
        v-for="course in enrolledCourses"
        :key="course.id"
        :to="`/courses/${course.id}`"
        class="enrolled-card"
      >
        <div class="card-thumb">
          <img :src="course.thumbnailUrl" :alt="course.title" />
          <div class="thumb-overlay">
            <span class="material-symbols-outlined play-btn">play_circle</span>
          </div>
        </div>
        <div class="card-body">
          <span class="category-chip">{{ course.category }}</span>
          <h3 class="card-title">{{ course.title }}</h3>
          <p class="inst-name">{{ course.instructor.name }}</p>
          <div class="progress-wrap">
            <div class="prog-bar">
              <div class="prog-fill" :style="{ width: `${course.progress}%` }" />
            </div>
            <span class="prog-text">{{ course.progress }}% complete</span>
          </div>
          <div class="card-footer">
            <span class="lec-count">{{ course.lectureCount }} lectures</span>
            <span class="duration">{{ course.duration }}</span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'

const courseStore = useCourseStore()
const { enrolledCourses } = storeToRefs(courseStore)

onMounted(() => courseStore.loadCourses())
</script>

<style scoped>
.learning-page {
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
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

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.875rem;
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

.enrolled-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.enrolled-card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;
}
.enrolled-card:hover {
  box-shadow: 0 8px 32px rgba(63,81,213,0.12);
  transform: translateY(-2px);
  border-color: var(--color-primary-light);
}

.card-thumb {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.card-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.enrolled-card:hover .card-thumb img {
  transform: scale(1.04);
}

.thumb-overlay {
  position: absolute;
  inset: 0;
  background: rgba(29,32,63,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
}
.enrolled-card:hover .thumb-overlay {
  opacity: 1;
}

.play-btn {
  font-size: 3rem;
  color: #fff;
  font-variation-settings: 'FILL' 1;
}

.card-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.category-chip {
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-primary);
  background: var(--color-surface-variant);
  padding: 0.2rem 0.5rem;
  border-radius: 9999px;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.card-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.35;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.inst-name {
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  margin: 0;
}

.progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.prog-bar {
  height: 6px;
  background: var(--color-border);
  border-radius: 9999px;
}

.prog-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 9999px;
}

.prog-text {
  font-size: 0.75rem;
  color: var(--color-primary);
  font-weight: 700;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  padding-top: 0.375rem;
  border-top: 1px solid var(--color-border);
}
</style>
