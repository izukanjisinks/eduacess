<template>
  <div class="spinner-wrap" :class="{ overlay }">
    <div class="spinner" :style="{ width: `${size}px`, height: `${size}px` }" />
    <p v-if="label" class="spinner-label">{{ label }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  label?: string
  overlay?: boolean
}>(), {
  size: 40,
  overlay: false,
})
</script>

<style scoped>
.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 2rem;
}
.spinner-wrap.overlay {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.8);
  z-index: 10;
}

.spinner {
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.spinner-label {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
