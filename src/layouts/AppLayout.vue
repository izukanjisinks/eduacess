<template>
  <div class="app-shell">
    <AppSidebar :collapsed="sidebarCollapsed" @toggle="sidebarCollapsed = !sidebarCollapsed" />
    <div class="main-area" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
      <AppTopBar @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed" />
      <main class="page-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopBar from '@/components/layout/AppTopBar.vue'

const sidebarCollapsed = ref(false)
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
  background-color: var(--color-background);
}

.main-area {
  flex: 1;
  margin-left: 256px;
  transition: margin-left 0.3s ease;
  min-width: 0;
}

.main-area.sidebar-collapsed {
  margin-left: 72px;
}

.page-content {
  padding: 2rem;
  min-height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-content > * {
  width: 100%;
}

@media (max-width: 768px) {
  .main-area {
    margin-left: 0;
  }
}
</style>
