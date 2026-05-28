<template>
  <div class="profile-page">
    <div class="profile-hero">
      <div class="avatar-wrap">
        <img :src="user?.avatar || defaultAvatar" :alt="user?.name" class="avatar" />
        <button class="avatar-edit">
          <span class="material-symbols-outlined">photo_camera</span>
        </button>
      </div>
      <div class="profile-info">
        <h1 class="profile-name">{{ user?.name }}</h1>
        <p class="profile-email">{{ user?.email }}</p>
        <span class="role-badge">{{ user?.role }}</span>
      </div>
    </div>

    <div class="profile-body">
      <div class="profile-section">
        <h2 class="section-heading">Personal Information</h2>
        <form class="profile-form" @submit.prevent="saveProfile">
          <div class="field-group">
            <label class="field-label">Full Name</label>
            <input v-model="form.name" type="text" class="input-field" />
          </div>
          <div class="field-group">
            <label class="field-label">Email Address</label>
            <input v-model="form.email" type="email" class="input-field" />
          </div>
          <div class="field-group">
            <label class="field-label">Bio</label>
            <textarea v-model="form.bio" rows="3" class="input-field textarea" placeholder="Tell us about yourself..." />
          </div>
          <button type="submit" class="btn-primary">Save Changes</button>
        </form>
      </div>

      <div class="profile-section">
        <h2 class="section-heading">Learning Stats</h2>
        <div class="stats-list">
          <div class="stat-row">
            <span class="material-symbols-outlined stat-ico">menu_book</span>
            <span class="stat-desc">Enrolled Courses</span>
            <strong>{{ user?.enrolledCourses.length ?? 0 }}</strong>
          </div>
          <div class="stat-row">
            <span class="material-symbols-outlined stat-ico">schedule</span>
            <span class="stat-desc">Total Hours Learned</span>
            <strong>28h</strong>
          </div>
          <div class="stat-row">
            <span class="material-symbols-outlined stat-ico">workspace_premium</span>
            <span class="stat-desc">Certificates Earned</span>
            <strong>0</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const authStore = useAuthStore()
const { user } = storeToRefs(authStore)
const defaultAvatar = 'https://i.pravatar.cc/150?img=11'

const form = ref({ name: '', email: '', bio: '' })

watch(user, (u) => {
  if (u) {
    form.value.name = u.name
    form.value.email = u.email
    form.value.bio = ''
  }
}, { immediate: true })

function saveProfile() {
  // would call API in real implementation
}
</script>

<style scoped>
.profile-page {
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.profile-hero {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.875rem;
}

.avatar-wrap {
  position: relative;
  flex-shrink: 0;
}

.avatar {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-primary);
}

.avatar-edit {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  border: 2px solid #fff;
  cursor: pointer;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.avatar-edit .material-symbols-outlined {
  font-size: 0.875rem;
}

.profile-name {
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 0.25rem;
}

.profile-email {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin: 0 0 0.5rem;
}

.role-badge {
  display: inline-block;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  text-transform: capitalize;
}

.profile-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  align-items: start;
}

.profile-section {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-heading {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.field-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.input-field {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border-radius: 0.5rem;
  border: 1.5px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 0.9375rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s;
}
.input-field:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(63,81,213,0.08);
}
.input-field.textarea {
  resize: vertical;
  line-height: 1.6;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem;
  background: var(--color-background);
  border-radius: 0.5rem;
  border: 1px solid var(--color-border);
}

.stat-ico {
  color: var(--color-primary);
  font-size: 1.25rem;
}

.stat-desc {
  flex: 1;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.stat-row strong {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text-primary);
}

@media (max-width: 700px) {
  .profile-body {
    grid-template-columns: 1fr;
  }
}
</style>
