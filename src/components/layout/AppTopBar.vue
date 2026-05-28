<template>
  <header class="top-bar">
    <div class="top-bar-left">
      <button class="menu-toggle" @click="$emit('toggle-sidebar')">
        <span class="material-symbols-outlined">menu</span>
      </button>
      <div class="search-wrap">
        <span class="material-symbols-outlined search-icon">search</span>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search courses, topics..."
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
    </div>
    <div class="top-bar-right">
      <button class="icon-btn" title="Notifications">
        <span class="material-symbols-outlined">notifications</span>
        <span class="notif-dot" />
      </button>
      <RouterLink to="/profile" class="user-chip">
        <img :src="user?.avatar || defaultAvatar" :alt="user?.name" class="chip-avatar" />
        <span class="chip-name">{{ user?.name?.split(' ')[0] }}</span>
      </RouterLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCourseStore } from '@/stores/courses'
import { storeToRefs } from 'pinia'

defineEmits(['toggle-sidebar'])

const router = useRouter()
const authStore = useAuthStore()
const courseStore = useCourseStore()
const { user } = storeToRefs(authStore)
const defaultAvatar = 'https://i.pravatar.cc/150?img=11'
const searchQuery = ref('')

function handleSearch() {
  if (!searchQuery.value.trim()) return
  courseStore.setSearch(searchQuery.value)
  router.push('/courses')
}
</script>

<style scoped>
.top-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 64px;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  gap: 1rem;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
}

.menu-toggle {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
  padding: 0.375rem;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  transition: color 0.15s, background 0.15s;
}
.menu-toggle:hover {
  color: var(--color-primary);
  background: var(--color-surface-variant);
}

.search-wrap {
  position: relative;
  flex: 1;
  max-width: 480px;
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  font-size: 1.125rem;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.5rem 0.875rem 0.5rem 2.5rem;
  border: 1.5px solid var(--color-border);
  border-radius: 9999px;
  background: var(--color-background);
  color: var(--color-text-primary);
  font-size: 0.875rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s;
}
.search-input:focus {
  border-color: var(--color-primary);
  background: var(--color-surface);
}
.search-input::placeholder {
  color: var(--color-text-muted);
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.icon-btn {
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
  padding: 0.375rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  transition: color 0.15s, background 0.15s;
}
.icon-btn:hover {
  color: var(--color-primary);
  background: var(--color-surface-variant);
}

.notif-dot {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 8px;
  height: 8px;
  background: var(--color-error);
  border-radius: 50%;
  border: 2px solid var(--color-surface);
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem 0.25rem 0.25rem;
  border-radius: 9999px;
  border: 1.5px solid var(--color-border);
  text-decoration: none;
  transition: border-color 0.15s, background 0.15s;
  background: var(--color-background);
}
.user-chip:hover {
  border-color: var(--color-primary);
  background: var(--color-surface-variant);
}

.chip-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
}

.chip-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-primary);
}
</style>
