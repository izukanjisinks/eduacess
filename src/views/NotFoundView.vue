<template>
  <div class="not-found-page">
    <div class="not-found-card">
      <span class="not-found-code mono">404</span>
      <span class="material-symbols-outlined not-found-icon">search_off</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <RouterLink to="/dashboard" class="btn-primary">Go to Dashboard</RouterLink>
      <RouterLink to="/courses" class="btn-outline">Browse Courses</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-background);
  padding: 2rem;
}

.not-found-card {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 400px;
}

.not-found-code {
  font-size: 6rem;
  font-weight: 800;
  color: var(--color-border);
  line-height: 1;
}

.not-found-icon {
  font-size: 3rem;
  color: var(--color-text-muted);
  margin-top: -1rem;
}

h1 {
  font-size: 1.625rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

p {
  color: var(--color-text-secondary);
  margin: 0;
}

.mono {
  font-family: 'JetBrains Mono', monospace;
}
</style>
