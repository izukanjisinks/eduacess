<template>
  <div class="login-page">
    <div class="login-left">
      <div class="brand">
        <span class="material-symbols-outlined brand-icon">school</span>
        <span class="brand-name">EduAccess<span class="brand-accent">Pro</span></span>
      </div>
      <div class="hero-text">
        <h1>Learn without <span class="gradient-text">limits</span></h1>
        <p>Access 500+ expert-led courses in development, design, AI, and business. Start your journey today.</p>
      </div>
      <div class="stats-row">
        <div class="stat">
          <strong>500+</strong>
          <span>Courses</span>
        </div>
        <div class="stat">
          <strong>200K+</strong>
          <span>Students</span>
        </div>
        <div class="stat">
          <strong>4.9★</strong>
          <span>Rating</span>
        </div>
      </div>
      <div class="testimonial">
        <img src="https://i.pravatar.cc/150?img=20" alt="Student" class="test-avatar" />
        <blockquote>
          "EduAccess Pro completely transformed my career. The courses are practical and the quality is unmatched."
          <cite>— Maya R., Software Engineer</cite>
        </blockquote>
      </div>
    </div>

    <div class="login-right">
      <div class="login-card">
        <h2 class="login-title">Welcome back</h2>
        <p class="login-sub">Sign in to continue learning</p>

        <form class="login-form" @submit.prevent="handleLogin">
          <div class="field-group">
            <label class="field-label">Email address</label>
            <div class="input-wrap">
              <span class="material-symbols-outlined input-icon">mail</span>
              <input
                v-model="credentials.email"
                type="email"
                placeholder="you@example.com"
                class="input-field with-icon"
                required
                autocomplete="email"
              />
            </div>
          </div>

          <div class="field-group">
            <div class="label-row">
              <label class="field-label">Password</label>
              <a href="#" class="forgot-link">Forgot password?</a>
            </div>
            <div class="input-wrap">
              <span class="material-symbols-outlined input-icon">lock</span>
              <input
                v-model="credentials.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                class="input-field with-icon with-suffix"
                required
                autocomplete="current-password"
              />
              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
              >
                <span class="material-symbols-outlined">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
              </button>
            </div>
          </div>

          <div v-if="error" class="error-banner">
            <span class="material-symbols-outlined">error</span>
            {{ error }}
          </div>

          <button type="submit" class="btn-primary login-btn" :disabled="loading">
            <LoadingSpinner v-if="loading" :size="18" />
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="divider-row">
          <span class="divider-line" />
          <span class="divider-text">or continue with</span>
          <span class="divider-line" />
        </div>

        <div class="social-btns">
          <button class="social-btn">
            <img src="https://www.google.com/favicon.ico" alt="Google" width="16" />
            Google
          </button>
          <button class="social-btn">
            <span class="material-symbols-outlined" style="font-size:1.125rem">corporate_fare</span>
            SSO
          </button>
        </div>

        <p class="signup-link">
          Don't have an account?
          <a href="#">Create one free</a>
        </p>

        <p class="demo-hint">
          <span class="material-symbols-outlined" style="font-size:0.875rem">info</span>
          Demo: any email + 6+ char password
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { loading, error } = storeToRefs(authStore)

const showPassword = ref(false)
const credentials = ref({ email: '', password: '' })

async function handleLogin() {
  try {
    await authStore.signIn(credentials.value)
    const redirect = (route.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } catch {
    // error shown via store
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

/* Left panel */
.login-left {
  background: var(--color-surface-dark);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.brand-icon {
  font-size: 1.75rem;
  color: var(--color-primary-light);
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: #fff;
}

.brand-accent {
  color: var(--color-primary-light);
}

.hero-text h1 {
  font-size: 2.75rem;
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  margin: 0 0 1rem;
}

.gradient-text {
  background: linear-gradient(135deg, #6070E8, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-text p {
  font-size: 1.0625rem;
  color: rgba(255,255,255,0.65);
  line-height: 1.6;
  margin: 0;
}

.stats-row {
  display: flex;
  gap: 2rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat strong {
  font-size: 1.5rem;
  font-weight: 800;
  color: #fff;
}

.stat span {
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.5);
}

.testimonial {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.25rem;
  background: rgba(255,255,255,0.06);
  border-radius: 0.75rem;
  border: 1px solid rgba(255,255,255,0.1);
}

.test-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

blockquote {
  margin: 0;
  font-size: 0.9375rem;
  color: rgba(255,255,255,0.8);
  line-height: 1.55;
  font-style: italic;
}

cite {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.45);
  font-style: normal;
  font-weight: 600;
}

/* Right panel */
.login-right {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--color-background);
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.login-title {
  font-size: 1.625rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

.login-sub {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  margin: -0.75rem 0 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.forgot-link {
  font-size: 0.8125rem;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;
}
.forgot-link:hover {
  text-decoration: underline;
}

.input-wrap {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.125rem;
  color: var(--color-text-muted);
  pointer-events: none;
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
.input-field::placeholder {
  color: var(--color-text-muted);
}
.input-field.with-icon {
  padding-left: 2.5rem;
}
.input-field.with-suffix {
  padding-right: 2.75rem;
}

.password-toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-text-muted);
  display: flex;
  padding: 0;
  transition: color 0.15s;
}
.password-toggle:hover {
  color: var(--color-primary);
}

.error-banner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(239,68,68,0.08);
  border: 1px solid rgba(239,68,68,0.25);
  border-radius: 0.5rem;
  padding: 0.625rem 0.875rem;
  font-size: 0.875rem;
  color: var(--color-error);
  font-weight: 500;
}

.login-btn {
  width: 100%;
  justify-content: center;
  padding: 0.75rem;
  font-size: 1rem;
  margin-top: 0.25rem;
}
.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.divider-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.divider-text {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.social-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.625rem;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.625rem;
  border: 1.5px solid var(--color-border);
  border-radius: 0.5rem;
  background: transparent;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  font-family: inherit;
  transition: all 0.15s;
}
.social-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-surface-variant);
}

.signup-link {
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin: 0;
}
.signup-link a {
  color: var(--color-primary);
  font-weight: 700;
  text-decoration: none;
}
.signup-link a:hover {
  text-decoration: underline;
}

.demo-hint {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  justify-content: center;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  background: var(--color-surface-variant);
  padding: 0.5rem;
  border-radius: 0.375rem;
  margin: 0;
}

@media (max-width: 768px) {
  .login-page {
    grid-template-columns: 1fr;
  }
  .login-left {
    display: none;
  }
  .login-right {
    min-height: 100vh;
  }
}
</style>
