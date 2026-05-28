<template>
  <div class="lecture-page">
    <LoadingSpinner v-if="loading" label="Loading lecture..." />

    <template v-else-if="course && lecture">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <RouterLink to="/courses">Courses</RouterLink>
        <span class="material-symbols-outlined">chevron_right</span>
        <RouterLink :to="`/courses/${course.id}`">{{ course.title }}</RouterLink>
        <span class="material-symbols-outlined">chevron_right</span>
        <span>{{ lecture.title }}</span>
      </div>

      <div class="lecture-layout">
        <!-- Main content -->
        <div class="lecture-main">
          <!-- Video area -->
          <div class="video-area" :class="{ locked: !isUnlocked }">
            <template v-if="isUnlocked">
              <div class="video-player">
                <div class="video-placeholder">
                  <div class="play-btn-large" @click="playing = !playing">
                    <span class="material-symbols-outlined">{{ playing ? 'pause_circle' : 'play_circle' }}</span>
                  </div>
                  <img :src="course.thumbnailUrl" class="video-bg" :alt="lecture.title" />
                  <div class="video-overlay" />
                  <div class="video-title-overlay">{{ lecture.title }}</div>
                </div>
                <!-- Player controls -->
                <div class="player-controls">
                  <button class="ctrl-btn" @click="playing = !playing">
                    <span class="material-symbols-outlined">{{ playing ? 'pause' : 'play_arrow' }}</span>
                  </button>
                  <button class="ctrl-btn">
                    <span class="material-symbols-outlined">skip_next</span>
                  </button>
                  <div class="progress-track">
                    <div class="progress-fill" :style="{ width: `${playProgress}%` }" />
                  </div>
                  <span class="time-label mono">{{ currentTime }} / {{ lecture.duration }}</span>
                  <button class="ctrl-btn" @click="muted = !muted">
                    <span class="material-symbols-outlined">{{ muted ? 'volume_off' : 'volume_up' }}</span>
                  </button>
                  <button class="ctrl-btn">
                    <span class="material-symbols-outlined">fullscreen</span>
                  </button>
                </div>
              </div>
            </template>

            <template v-else>
              <!-- Locked state -->
              <div class="locked-hero">
                <img :src="course.thumbnailUrl" class="locked-bg" :alt="lecture.title" />
                <div class="lock-overlay">
                  <div class="lock-card">
                    <span class="material-symbols-outlined lock-icon">lock</span>
                    <h2 class="lock-title">This lecture is locked</h2>
                    <p class="lock-desc">Enroll in this course to unlock all {{ course.lectureCount }} lectures and get lifetime access.</p>
                    <RouterLink :to="`/checkout/${course.id}`" class="btn-primary unlock-btn">
                      <span class="material-symbols-outlined">shopping_cart</span>
                      Enroll for ${{ course.price }}
                    </RouterLink>
                    <button class="btn-outline preview-btn" @click="showPreview = true">
                      <span class="material-symbols-outlined">play_circle</span>
                      Watch Free Preview
                    </button>
                  </div>
                </div>
              </div>
            </template>
          </div>

          <!-- Tabs -->
          <div class="tabs">
            <button
              v-for="tab in tabs"
              :key="tab.key"
              class="tab-btn"
              :class="{ active: activeTab === tab.key }"
              @click="activeTab = tab.key"
            >
              <span class="material-symbols-outlined">{{ tab.icon }}</span>
              {{ tab.label }}
            </button>
          </div>

          <div class="tab-content">
            <!-- Overview -->
            <div v-if="activeTab === 'overview'">
              <h2 class="content-title">{{ lecture.title }}</h2>
              <p class="content-desc">{{ lecture.description }}</p>
              <div class="lecture-meta-row">
                <span class="lec-meta-chip">
                  <span class="material-symbols-outlined">schedule</span>
                  {{ lecture.duration }}
                </span>
                <span v-if="lecture.isPreview" class="lec-meta-chip preview">
                  <span class="material-symbols-outlined">play_circle</span>
                  Free Preview
                </span>
              </div>
            </div>

            <!-- Resources -->
            <div v-else-if="activeTab === 'resources'">
              <h3 class="tab-heading">Lecture Resources</h3>
              <div v-if="lecture.resources.length === 0" class="empty-tab">
                <span class="material-symbols-outlined">folder_open</span>
                No resources for this lecture.
              </div>
              <div v-else class="resources-list">
                <a
                  v-for="res in lecture.resources"
                  :key="res.id"
                  :href="res.url"
                  target="_blank"
                  class="resource-item"
                >
                  <span class="material-symbols-outlined res-icon">
                    {{ resourceIcon(res.type) }}
                  </span>
                  <div class="res-info">
                    <p class="res-name">{{ res.title }}</p>
                    <p class="res-meta">{{ res.type.toUpperCase() }}{{ res.size ? ` · ${res.size}` : '' }}</p>
                  </div>
                  <span class="material-symbols-outlined">download</span>
                </a>
              </div>
            </div>

            <!-- Notes -->
            <div v-else-if="activeTab === 'notes'">
              <h3 class="tab-heading">My Notes</h3>
              <div v-if="!isUnlocked" class="locked-tab">
                <span class="material-symbols-outlined">lock</span>
                <p>Enroll to take personal notes synced to this lecture.</p>
              </div>
              <div v-else>
                <textarea
                  v-model="notes"
                  placeholder="Write your notes here..."
                  class="notes-area"
                  rows="10"
                />
                <button class="btn-primary" style="margin-top:0.75rem">Save Notes</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar: course outline -->
        <aside class="lecture-sidebar">
          <div class="sidebar-header-block">
            <h3 class="sidebar-course-title">{{ course.title }}</h3>
            <div v-if="course.isEnrolled" class="sidebar-progress">
              <div class="sp-bar"><div class="sp-fill" :style="{ width: `${course.progress}%` }" /></div>
              <span>{{ course.progress }}% complete</span>
            </div>
          </div>

          <div class="outline-list">
            <div v-for="section in course.sections" :key="section.id" class="outline-section">
              <p class="outline-section-title">{{ section.title }}</p>
              <button
                v-for="lec in section.lectures"
                :key="lec.id"
                class="outline-lecture"
                :class="{
                  active: lec.id === lectureId,
                  completed: lec.isCompleted,
                  locked: !course.isEnrolled && !lec.isPreview
                }"
                @click="navigateTo(lec.id)"
              >
                <span class="material-symbols-outlined ol-icon">
                  {{ lec.isCompleted ? 'check_circle' : (!course.isEnrolled && !lec.isPreview ? 'lock' : 'play_circle') }}
                </span>
                <span class="ol-title">{{ lec.title }}</span>
                <span class="ol-dur mono">{{ lec.duration }}</span>
              </button>
            </div>
          </div>

          <div v-if="!course.isEnrolled" class="sidebar-enroll-cta">
            <p class="enroll-pitch">Get full access to all lectures</p>
            <RouterLink :to="`/checkout/${course.id}`" class="btn-primary" style="width:100%;justify-content:center">
              Enroll — ${{ course.price }}
            </RouterLink>
          </div>
        </aside>
      </div>
    </template>

    <div v-else class="not-found">
      <span class="material-symbols-outlined" style="font-size:3rem;color:var(--color-text-muted)">error</span>
      <p>Lecture not found.</p>
      <RouterLink to="/courses" class="btn-outline">Back to Courses</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import type { Lecture } from '@/types/course'

const route = useRoute()
const router = useRouter()
const courseStore = useCourseStore()
const { currentCourse: course, loading } = storeToRefs(courseStore)

const lectureId = computed(() => route.params.lectureId as string)

const lecture = computed<Lecture | undefined>(() =>
  course.value?.sections.flatMap(s => s.lectures).find(l => l.id === lectureId.value)
)

const isUnlocked = computed(() =>
  course.value?.isEnrolled || lecture.value?.isPreview
)

const playing = ref(false)
const muted = ref(false)
const playProgress = ref(0)
const currentTime = ref('0:00')
const notes = ref('')
const showPreview = ref(false)
const activeTab = ref<'overview' | 'resources' | 'notes'>('overview')

const tabs = [
  { key: 'overview', label: 'Overview', icon: 'info' },
  { key: 'resources', label: 'Resources', icon: 'folder' },
  { key: 'notes', label: 'Notes', icon: 'edit_note' },
] as const

function resourceIcon(type: string): string {
  const icons: Record<string, string> = { pdf: 'picture_as_pdf', code: 'code', link: 'link', zip: 'folder_zip' }
  return icons[type] ?? 'attachment'
}

function navigateTo(id: string) {
  if (!course.value) return
  const lec = course.value.sections.flatMap(s => s.lectures).find(l => l.id === id)
  if (!lec) return
  if (!course.value.isEnrolled && !lec.isPreview) return
  router.push(`/courses/${course.value.id}/lecture/${id}`)
}

onMounted(async () => {
  const courseId = route.params.courseId as string
  if (!course.value || course.value.id !== courseId) {
    await courseStore.loadCourse(courseId)
  }
})
</script>

<style scoped>
.lecture-page {
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  flex-wrap: wrap;
}
.breadcrumb a {
  color: var(--color-primary);
  text-decoration: none;
}
.breadcrumb .material-symbols-outlined {
  font-size: 1rem;
}

.lecture-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1.5rem;
  align-items: start;
}

.lecture-main {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Video */
.video-area {
  border-radius: 0.75rem;
  overflow: hidden;
  background: #000;
  position: relative;
}

.video-player {
  position: relative;
}

.video-placeholder {
  position: relative;
  aspect-ratio: 16/9;
  cursor: pointer;
  overflow: hidden;
}

.video-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
}

.video-title-overlay {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  text-shadow: 0 1px 4px rgba(0,0,0,0.5);
}

.play-btn-large {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}
.play-btn-large .material-symbols-outlined {
  font-size: 5rem;
  color: rgba(255,255,255,0.9);
  font-variation-settings: 'FILL' 1;
  transition: transform 0.2s;
}
.play-btn-large:hover .material-symbols-outlined {
  transform: scale(1.1);
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1rem;
  background: #1a1a2e;
}

.ctrl-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: rgba(255,255,255,0.8);
  padding: 0.25rem;
  display: flex;
  align-items: center;
  border-radius: 0.25rem;
  transition: color 0.15s;
}
.ctrl-btn:hover {
  color: #fff;
}

.progress-track {
  flex: 1;
  height: 4px;
  background: rgba(255,255,255,0.2);
  border-radius: 9999px;
  overflow: hidden;
  cursor: pointer;
}

.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 9999px;
  width: 28%;
}

.time-label {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.7);
  white-space: nowrap;
}

/* Locked */
.locked-hero {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.locked-bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(3px) brightness(0.4);
}

.lock-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(29,32,63,0.6);
  backdrop-filter: blur(2px);
}

.lock-card {
  background: rgba(255,255,255,0.97);
  border-radius: 0.875rem;
  padding: 2rem 1.75rem;
  text-align: center;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.875rem;
  box-shadow: 0 8px 40px rgba(0,0,0,0.3);
}

.lock-icon {
  font-size: 2.5rem;
  color: var(--color-primary);
}

.lock-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

.lock-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin: 0;
}

.unlock-btn, .preview-btn {
  width: 100%;
  justify-content: center;
  padding: 0.75rem;
}

/* Tabs */
.tabs {
  display: flex;
  border-bottom: 2px solid var(--color-border);
  margin-top: 1rem;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: -2px;
  transition: all 0.15s;
  font-family: inherit;
}
.tab-btn:hover {
  color: var(--color-primary);
}
.tab-btn.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.tab-content {
  padding: 1.25rem 0;
}

.content-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 0.5rem;
}

.content-desc {
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin: 0 0 1rem;
}

.lecture-meta-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.lec-meta-chip {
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
.lec-meta-chip.preview {
  color: var(--color-primary);
  background: rgba(63,81,213,0.08);
}

.tab-heading {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.75rem;
}

.empty-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  padding: 1rem;
}

.resources-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.resource-item {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.875rem 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.625rem;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, background 0.15s;
}
.resource-item:hover {
  border-color: var(--color-primary);
  background: var(--color-surface-variant);
}

.res-icon {
  color: var(--color-primary);
  font-size: 1.5rem;
}

.res-info {
  flex: 1;
}

.res-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 0.125rem;
}

.res-meta {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin: 0;
}

.locked-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem;
  color: var(--color-text-muted);
  text-align: center;
}

.notes-area {
  width: 100%;
  padding: 0.875rem;
  border: 1.5px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 0.9375rem;
  font-family: inherit;
  resize: vertical;
  outline: none;
  line-height: 1.6;
}
.notes-area:focus {
  border-color: var(--color-primary);
}

/* Sidebar */
.lecture-sidebar {
  position: sticky;
  top: 80px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  overflow: hidden;
  max-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
}

.sidebar-header-block {
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.sidebar-course-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.5rem;
  line-height: 1.35;
}

.sidebar-progress {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: var(--color-primary);
  font-weight: 600;
}

.sp-bar {
  height: 4px;
  background: var(--color-border);
  border-radius: 9999px;
}

.sp-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 9999px;
}

.outline-list {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
}

.outline-section {
  padding: 0 0.5rem 0.5rem;
}

.outline-section-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  padding: 0.5rem 0.5rem 0.25rem;
  margin: 0;
}

.outline-lecture {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.5rem;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 0.375rem;
  text-align: left;
  font-family: inherit;
  transition: background 0.15s;
  color: var(--color-text-secondary);
}
.outline-lecture:hover:not(.locked) {
  background: var(--color-surface-variant);
  color: var(--color-text-primary);
}
.outline-lecture.active {
  background: rgba(63,81,213,0.08);
  color: var(--color-primary);
  font-weight: 600;
}
.outline-lecture.completed .ol-icon {
  color: var(--color-success);
}
.outline-lecture.locked {
  cursor: default;
  opacity: 0.5;
}

.ol-icon {
  font-size: 1rem;
  flex-shrink: 0;
  color: var(--color-primary);
}

.ol-title {
  flex: 1;
  font-size: 0.8125rem;
  line-height: 1.35;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.ol-dur {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.sidebar-enroll-cta {
  padding: 1rem;
  border-top: 1px solid var(--color-border);
}

.enroll-pitch {
  font-size: 0.8125rem;
  color: var(--color-text-secondary);
  text-align: center;
  margin: 0 0 0.625rem;
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem;
  text-align: center;
}

.mono {
  font-family: 'JetBrains Mono', monospace;
}

@media (max-width: 900px) {
  .lecture-layout {
    grid-template-columns: 1fr;
  }
  .lecture-sidebar {
    position: static;
    max-height: none;
  }
}
</style>
