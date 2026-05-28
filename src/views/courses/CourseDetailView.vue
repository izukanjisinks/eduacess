<template>
  <div class="detail-page">
    <LoadingSpinner v-if="loading" label="Loading course..." />

    <div v-else-if="!course" class="not-found">
      <span class="material-symbols-outlined" style="font-size:3rem;color:var(--color-text-muted)">sentiment_dissatisfied</span>
      <h2>Course not found</h2>
      <RouterLink to="/courses" class="btn-outline">Back to Catalog</RouterLink>
    </div>

    <template v-else>
      <!-- Hero -->
      <div class="course-hero">
        <div class="hero-content">
          <div class="breadcrumb">
            <RouterLink to="/courses">Courses</RouterLink>
            <span class="material-symbols-outlined">chevron_right</span>
            <span>{{ course.category }}</span>
          </div>
          <span v-if="course.isPremium" class="premium-pill">
            <span class="material-symbols-outlined" style="font-size:1rem">workspace_premium</span>
            Premium
          </span>
          <h1 class="hero-title">{{ course.title }}</h1>
          <p class="hero-desc">{{ course.shortDescription }}</p>
          <div class="hero-meta">
            <div class="rating-block">
              <span class="material-symbols-outlined star">star</span>
              <strong>{{ course.rating }}</strong>
              <span class="muted">({{ course.reviewCount.toLocaleString() }} reviews)</span>
            </div>
            <span class="dot" />
            <span class="muted">{{ course.studentCount.toLocaleString() }} students</span>
            <span class="dot" />
            <span class="level-tag">{{ course.level }}</span>
          </div>
          <div class="instructor-info">
            <img :src="course.instructor.avatar" :alt="course.instructor.name" class="inst-img" />
            <div>
              <p class="inst-by">Created by</p>
              <p class="inst-name">{{ course.instructor.name }}</p>
            </div>
          </div>
          <div class="hero-chips">
            <span class="info-chip">
              <span class="material-symbols-outlined">schedule</span>
              {{ course.duration }}
            </span>
            <span class="info-chip">
              <span class="material-symbols-outlined">play_circle</span>
              {{ course.lectureCount }} lectures
            </span>
            <span class="info-chip">
              <span class="material-symbols-outlined">translate</span>
              {{ course.language }}
            </span>
            <span v-if="course.certificate" class="info-chip">
              <span class="material-symbols-outlined">workspace_premium</span>
              Certificate
            </span>
          </div>
        </div>
        <div class="hero-card">
          <img :src="course.thumbnailUrl" :alt="course.title" class="hero-thumb" />
          <div class="hero-cta">
            <div class="price-block">
              <span v-if="course.originalPrice" class="orig-price">${{ course.originalPrice }}</span>
              <span class="price">${{ course.price }}</span>
              <span v-if="course.originalPrice" class="discount-pct">
                {{ Math.round((1 - course.price / course.originalPrice) * 100) }}% off
              </span>
            </div>
            <template v-if="course.isEnrolled">
              <div class="enrolled-progress">
                <div class="prog-bar"><div class="prog-fill" :style="{ width: `${course.progress}%` }" /></div>
                <span>{{ course.progress }}% complete</span>
              </div>
              <RouterLink
                :to="`/courses/${course.id}/lecture/${firstLectureId}`"
                class="btn-primary cta-btn"
              >
                <span class="material-symbols-outlined">play_arrow</span>
                Continue Learning
              </RouterLink>
            </template>
            <template v-else>
              <RouterLink :to="`/checkout/${course.id}`" class="btn-primary cta-btn">
                Enroll Now
              </RouterLink>
              <button class="btn-outline cta-btn" @click="tryPreview">
                <span class="material-symbols-outlined">play_circle</span>
                Preview Course
              </button>
            </template>
            <p class="guarantee">30-day money-back guarantee</p>
          </div>
        </div>
      </div>

      <!-- Curriculum -->
      <div class="curriculum-section">
        <h2 class="section-title">Course Curriculum</h2>
        <div class="sections-list">
          <div v-for="section in course.sections" :key="section.id" class="section-block">
            <button class="section-header" @click="toggleSection(section.id)">
              <span class="material-symbols-outlined">{{ openSections.has(section.id) ? 'expand_less' : 'expand_more' }}</span>
              <span class="section-title-text">{{ section.title }}</span>
              <span class="muted section-count">{{ section.lectures.length }} lectures</span>
            </button>
            <Transition name="expand">
              <div v-if="openSections.has(section.id)" class="lectures-list">
                <div
                  v-for="lecture in section.lectures"
                  :key="lecture.id"
                  class="lecture-row"
                  :class="{ locked: !course.isEnrolled && !lecture.isPreview }"
                >
                  <span class="material-symbols-outlined lec-icon">
                    {{ lecture.isCompleted ? 'check_circle' : (lecture.isPreview ? 'play_circle' : 'lock') }}
                  </span>
                  <span class="lec-title">{{ lecture.title }}</span>
                  <span class="lec-meta">
                    <span v-if="lecture.isPreview && !course.isEnrolled" class="preview-tag">Preview</span>
                    <span class="lec-dur">{{ lecture.duration }}</span>
                  </span>
                  <RouterLink
                    v-if="course.isEnrolled || lecture.isPreview"
                    :to="`/courses/${course.id}/lecture/${lecture.id}`"
                    class="watch-link"
                  >
                    Watch
                  </RouterLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <!-- About instructor -->
      <div class="instructor-section">
        <h2 class="section-title">About the Instructor</h2>
        <div class="instructor-card">
          <img :src="course.instructor.avatar" :alt="course.instructor.name" class="inst-card-img" />
          <div>
            <h3 class="inst-card-name">{{ course.instructor.name }}</h3>
            <p class="inst-card-title">{{ course.instructor.title }}</p>
            <div class="inst-stats">
              <span><strong>{{ course.instructor.rating }}</strong> Rating</span>
              <span><strong>{{ course.instructor.totalStudents.toLocaleString() }}</strong> Students</span>
              <span><strong>{{ course.instructor.totalCourses }}</strong> Courses</span>
            </div>
            <p class="inst-bio">{{ course.instructor.bio }}</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'

const route = useRoute()
const courseStore = useCourseStore()
const { currentCourse: course, loading } = storeToRefs(courseStore)

const openSections = ref<Set<string>>(new Set())

const firstLectureId = computed(() => {
  if (!course.value?.sections.length) return ''
  return course.value.sections[0]?.lectures[0]?.id ?? ''
})

function toggleSection(id: string) {
  if (openSections.value.has(id)) {
    openSections.value.delete(id)
  } else {
    openSections.value.add(id)
  }
}

function tryPreview() {
  // navigate to first preview lecture
  const preview = course.value?.sections.flatMap(s => s.lectures).find(l => l.isPreview)
  if (preview) {
    // handled by RouterLink — just a placeholder
  }
}

onMounted(async () => {
  const id = route.params.id as string
  await courseStore.loadCourse(id)
  // open first section by default
  if (course.value?.sections.length) {
    openSections.value.add(course.value.sections[0].id)
  }
})
</script>

<style scoped>
.detail-page {
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem;
  text-align: center;
}

.course-hero {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 2rem;
  align-items: start;
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
}
.breadcrumb a {
  color: var(--color-primary);
  text-decoration: none;
}
.breadcrumb .material-symbols-outlined {
  font-size: 1rem;
}

.premium-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: #F5A623;
  color: #1D203F;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  width: fit-content;
}

.hero-title {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-surface-dark);
  line-height: 1.25;
  margin: 0;
}

.hero-desc {
  font-size: 1.0625rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.rating-block {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.star {
  color: #F5A623;
  font-variation-settings: 'FILL' 1;
}

.muted {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.dot {
  width: 4px;
  height: 4px;
  background: var(--color-text-muted);
  border-radius: 50%;
}

.level-tag {
  background: var(--color-surface-variant);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.625rem;
  border-radius: 9999px;
}

.instructor-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.inst-img {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
}

.inst-by {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 0;
}

.inst-name {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

.hero-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.info-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  background: var(--color-surface-variant);
  color: var(--color-text-secondary);
  font-size: 0.8125rem;
  font-weight: 500;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
}
.info-chip .material-symbols-outlined {
  font-size: 1rem;
  color: var(--color-primary);
}

.hero-card {
  position: sticky;
  top: 80px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(63,81,213,0.1);
}

.hero-thumb {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
}

.hero-cta {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.price-block {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.orig-price {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.price {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-text-primary);
}

.discount-pct {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-success);
  background: rgba(34,197,94,0.1);
  padding: 0.125rem 0.5rem;
  border-radius: 9999px;
}

.enrolled-progress {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: var(--color-primary);
  font-weight: 600;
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

.cta-btn {
  width: 100%;
  justify-content: center;
  padding: 0.75rem;
  font-size: 1rem;
}

.guarantee {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-align: center;
  margin: 0;
}

.curriculum-section, .instructor-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-title {
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--color-surface-dark);
  margin: 0;
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.section-block {
  border: 1px solid var(--color-border);
  border-radius: 0.625rem;
  overflow: hidden;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.875rem 1rem;
  background: var(--color-surface);
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
  transition: background 0.15s;
}
.section-header:hover {
  background: var(--color-surface-variant);
}

.section-title-text {
  flex: 1;
  font-weight: 700;
  font-size: 0.9375rem;
  color: var(--color-text-primary);
}

.section-count {
  font-size: 0.8125rem;
}

.lectures-list {
  border-top: 1px solid var(--color-border);
}

.lecture-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--color-border);
  transition: background 0.15s;
}
.lecture-row:last-child {
  border-bottom: none;
}
.lecture-row:hover {
  background: var(--color-surface-variant);
}
.lecture-row.locked {
  opacity: 0.6;
}

.lec-icon {
  font-size: 1.125rem;
  color: var(--color-primary);
  flex-shrink: 0;
}

.lec-title {
  flex: 1;
  font-size: 0.875rem;
  color: var(--color-text-primary);
}

.lec-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.preview-tag {
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-surface-variant);
  padding: 0.125rem 0.5rem;
  border-radius: 9999px;
}

.lec-dur {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  font-family: 'JetBrains Mono', monospace;
}

.watch-link {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
}
.watch-link:hover {
  text-decoration: underline;
}

.instructor-card {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
}

.inst-card-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.inst-card-name {
  font-size: 1.125rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem;
}

.inst-card-title {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin: 0 0 0.75rem;
}

.inst-stats {
  display: flex;
  gap: 1.25rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.inst-stats span {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.inst-bio {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}

.expand-enter-active, .expand-leave-active {
  transition: opacity 0.2s ease;
}
.expand-enter-from, .expand-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .course-hero {
    grid-template-columns: 1fr;
  }
  .hero-card {
    position: static;
  }
}
</style>
