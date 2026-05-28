<template>
  <RouterLink :to="`/courses/${course.id}`" class="course-card">
    <div class="card-thumb">
      <img :src="course.thumbnailUrl" :alt="course.title" class="thumb-img" loading="lazy" />
      <span v-if="course.isPremium" class="premium-badge">
        <span class="material-symbols-outlined" style="font-size:0.875rem">workspace_premium</span>
        Premium
      </span>
      <span class="level-badge">{{ course.level }}</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="category-chip">{{ course.category }}</span>
        <span v-if="course.isEnrolled" class="enrolled-badge">
          <span class="material-symbols-outlined" style="font-size:0.8rem">check_circle</span>
          Enrolled
        </span>
      </div>
      <h3 class="card-title">{{ course.title }}</h3>
      <p class="card-desc">{{ course.shortDescription }}</p>
      <div class="instructor-row">
        <img :src="course.instructor.avatar" :alt="course.instructor.name" class="inst-avatar" />
        <span class="inst-name">{{ course.instructor.name }}</span>
      </div>
      <div v-if="course.isEnrolled && course.progress > 0" class="progress-wrap">
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${course.progress}%` }" />
        </div>
        <span class="progress-text">{{ course.progress }}% complete</span>
      </div>
      <div class="card-footer">
        <div class="rating-row">
          <span class="material-symbols-outlined star-icon">star</span>
          <span class="rating-val">{{ course.rating }}</span>
          <span class="review-count">({{ course.reviewCount.toLocaleString() }})</span>
        </div>
        <div class="price-row">
          <span v-if="course.originalPrice" class="orig-price">${{ course.originalPrice }}</span>
          <span class="price">${{ course.price }}</span>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Course } from '@/types/course'

defineProps<{ course: Course }>()
</script>

<style scoped>
.course-card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}
.course-card:hover {
  box-shadow: 0 8px 32px 0 rgba(63,81,213,0.12);
  transform: translateY(-2px);
  border-color: var(--color-primary-light);
}

.card-thumb {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
  background: var(--color-surface-variant);
}
.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.course-card:hover .thumb-img {
  transform: scale(1.04);
}

.premium-badge {
  position: absolute;
  top: 0.625rem;
  left: 0.625rem;
  background: #F5A623;
  color: #1D203F;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.625rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.level-badge {
  position: absolute;
  top: 0.625rem;
  right: 0.625rem;
  background: rgba(29,32,63,0.75);
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  backdrop-filter: blur(4px);
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  flex: 1;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.category-chip {
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-surface-variant);
  padding: 0.2rem 0.5rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.enrolled-badge {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--color-success);
}

.card-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}

.card-desc {
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}

.instructor-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.inst-avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
}

.inst-name {
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.progress-bar {
  height: 4px;
  background: var(--color-border);
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 9999px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 0.75rem;
  color: var(--color-primary);
  font-weight: 600;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.375rem;
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

.rating-row {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.star-icon {
  color: #F5A623;
  font-size: 1rem;
  font-variation-settings: 'FILL' 1;
}

.rating-val {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.review-count {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.375rem;
}

.orig-price {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.price {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-primary);
}
</style>
