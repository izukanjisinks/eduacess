<template>
  <aside class="sidebar" :class="{ collapsed }">
    <div class="sidebar-header">
      <div class="logo">
        <span class="logo-icon material-symbols-outlined">school</span>
        <Transition name="fade">
          <span v-if="!collapsed" class="logo-text">EduAccess<span class="logo-accent">Pro</span></span>
        </Transition>
      </div>
      <button class="collapse-btn" @click="$emit('toggle')" :title="collapsed ? 'Expand' : 'Collapse'">
        <span class="material-symbols-outlined">{{ collapsed ? 'chevron_right' : 'chevron_left' }}</span>
      </button>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section">
        <p v-if="!collapsed" class="nav-label">Main</p>
        <RouterLink
          v-for="item in mainNav"
          :key="item.name"
          :to="item.to"
          class="nav-item"
          :title="collapsed ? item.label : undefined"
        >
          <span class="material-symbols-outlined nav-icon">{{ item.icon }}</span>
          <Transition name="fade">
            <span v-if="!collapsed" class="nav-label-text">{{ item.label }}</span>
          </Transition>
          <span v-if="!collapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
        </RouterLink>
      </div>

      <div class="nav-section">
        <p v-if="!collapsed" class="nav-label">Account</p>
        <RouterLink
          v-for="item in accountNav"
          :key="item.name"
          :to="item.to"
          class="nav-item"
          :title="collapsed ? item.label : undefined"
        >
          <span class="material-symbols-outlined nav-icon">{{ item.icon }}</span>
          <Transition name="fade">
            <span v-if="!collapsed" class="nav-label-text">{{ item.label }}</span>
          </Transition>
        </RouterLink>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div v-if="user" class="user-info" :class="{ compact: collapsed }">
        <img :src="user.avatar || defaultAvatar" :alt="user.name" class="user-avatar" />
        <Transition name="fade">
          <div v-if="!collapsed" class="user-details">
            <p class="user-name">{{ user.name }}</p>
            <p class="user-role">{{ user.role }}</p>
          </div>
        </Transition>
      </div>
      <button class="logout-btn" @click="handleLogout" :title="collapsed ? 'Logout' : undefined">
        <span class="material-symbols-outlined">logout</span>
        <Transition name="fade">
          <span v-if="!collapsed">Logout</span>
        </Transition>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

defineProps<{ collapsed: boolean }>()
defineEmits(['toggle'])

const router = useRouter()
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

const defaultAvatar = 'https://i.pravatar.cc/150?img=11'

const enrolledCount = computed(() => user.value?.enrolledCourses.length ?? 0)

const mainNav = computed(() => [
  { name: 'dashboard', to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { name: 'courses', to: '/courses', icon: 'menu_book', label: 'Browse Courses' },
  { name: 'my-learning', to: '/my-learning', icon: 'play_lesson', label: 'My Learning', badge: enrolledCount.value || undefined },
])

const accountNav = [
  { name: 'profile', to: '/profile', icon: 'person', label: 'Profile' },
]

async function handleLogout() {
  authStore.logout()
  await router.push('/login')
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 256px;
  background-color: var(--color-surface-dark);
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  z-index: 100;
  overflow: hidden;
}
.sidebar.collapsed {
  width: 72px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1rem;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  min-height: 64px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  overflow: hidden;
  white-space: nowrap;
}

.logo-icon {
  color: var(--color-primary-light);
  font-size: 1.625rem;
  flex-shrink: 0;
}

.logo-text {
  font-size: 1.0625rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.01em;
}

.logo-accent {
  color: var(--color-primary-light);
}

.collapse-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: rgba(255,255,255,0.5);
  padding: 0.25rem;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  transition: color 0.15s, background 0.15s;
  flex-shrink: 0;
}
.collapse-btn:hover {
  color: #fff;
  background: rgba(255,255,255,0.08);
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.nav-section {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-label {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.35);
  padding: 0 0.5rem;
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  color: rgba(255,255,255,0.65);
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: 500;
  transition: all 0.15s ease;
  white-space: nowrap;
  overflow: hidden;
}
.nav-item:hover {
  color: #fff;
  background: rgba(255,255,255,0.07);
}
.nav-item.router-link-active {
  color: #fff;
  background: var(--color-primary);
}

.nav-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.nav-label-text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-badge {
  background: var(--color-accent-gold);
  color: #1D203F;
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.125rem 0.4375rem;
  border-radius: 9999px;
  flex-shrink: 0;
}

.sidebar-footer {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding: 0.875rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  overflow: hidden;
}
.user-info.compact {
  justify-content: center;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 2px solid rgba(255,255,255,0.15);
}

.user-details {
  overflow: hidden;
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-role {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.45);
  text-transform: capitalize;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 0.75rem;
  background: transparent;
  border: none;
  cursor: pointer;
  color: rgba(255,255,255,0.45);
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.5rem;
  width: 100%;
  transition: all 0.15s;
  font-family: inherit;
  white-space: nowrap;
  overflow: hidden;
}
.logout-btn:hover {
  color: #fff;
  background: rgba(239,68,68,0.15);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }
  .sidebar.mobile-open {
    transform: translateX(0);
  }
}
</style>
