<template>
  <div class="checkout-page">
    <div class="checkout-header">
      <RouterLink to="/courses" class="back-link">
        <span class="material-symbols-outlined">arrow_back</span>
        Back to Courses
      </RouterLink>
      <h1 class="page-title">Secure Checkout</h1>
      <div class="ssl-badge">
        <span class="material-symbols-outlined">lock</span>
        SSL Secured
      </div>
    </div>

    <!-- Success state -->
    <div v-if="success" class="success-card">
      <span class="material-symbols-outlined success-icon">check_circle</span>
      <h2>Enrollment Confirmed!</h2>
      <p>You're now enrolled in <strong>{{ confirmedTitle }}</strong>. Start learning right away.</p>
      <p class="order-id mono">Order ID: {{ orderId }}</p>
      <RouterLink :to="`/courses/${courseId}`" class="btn-primary">
        <span class="material-symbols-outlined">play_lesson</span>
        Start Learning
      </RouterLink>
    </div>

    <div v-else-if="course" class="checkout-body">
      <!-- Left: Payment form -->
      <div class="payment-section">
        <div class="section-card">
          <h2 class="section-heading">Payment Method</h2>
          <div class="payment-methods">
            <button
              class="method-btn"
              :class="{ active: paymentMethod === 'credit_card' }"
              @click="paymentMethod = 'credit_card'"
            >
              <span class="material-symbols-outlined">credit_card</span>
              Credit Card
            </button>
            <button
              class="method-btn"
              :class="{ active: paymentMethod === 'apple_pay' }"
              @click="paymentMethod = 'apple_pay'"
            >
              <span class="material-symbols-outlined">phone_iphone</span>
              Apple Pay
            </button>
            <button
              class="method-btn"
              :class="{ active: paymentMethod === 'google_pay' }"
              @click="paymentMethod = 'google_pay'"
            >
              <span class="material-symbols-outlined">payments</span>
              Google Pay
            </button>
          </div>
        </div>

        <!-- Credit card form -->
        <Transition name="slide">
          <div v-if="paymentMethod === 'credit_card'" class="section-card">
            <h2 class="section-heading">Card Details</h2>
            <form class="card-form" @submit.prevent="handleCheckout">
              <div class="field-group">
                <label class="field-label">Cardholder Name</label>
                <input
                  v-model="cardForm.cardholderName"
                  type="text"
                  placeholder="John Doe"
                  class="input-field"
                  required
                />
              </div>
              <div class="field-group">
                <label class="field-label">Card Number</label>
                <div class="card-number-wrap">
                  <input
                    v-model="cardForm.cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    maxlength="19"
                    class="input-field"
                    @input="formatCardNumber"
                    required
                  />
                  <div class="card-icons">
                    <span class="card-icon visa">VISA</span>
                    <span class="card-icon mc">MC</span>
                  </div>
                </div>
              </div>
              <div class="field-row">
                <div class="field-group">
                  <label class="field-label">Expiry Date</label>
                  <input
                    v-model="cardForm.expiry"
                    type="text"
                    placeholder="MM/YY"
                    maxlength="5"
                    class="input-field"
                    required
                  />
                </div>
                <div class="field-group">
                  <label class="field-label">CVC</label>
                  <input
                    v-model="cardForm.cvc"
                    type="text"
                    placeholder="123"
                    maxlength="4"
                    class="input-field"
                    required
                  />
                </div>
              </div>
              <button type="submit" class="btn-primary submit-btn" :disabled="loading">
                <LoadingSpinner v-if="loading" :size="18" />
                <span v-else class="material-symbols-outlined">lock</span>
                {{ loading ? 'Processing...' : `Pay $${orderSummary.total}` }}
              </button>
            </form>
          </div>
        </Transition>

        <!-- Digital wallet -->
        <div v-if="paymentMethod !== 'credit_card'" class="section-card wallet-pay">
          <div class="wallet-icon-wrap">
            <span class="material-symbols-outlined wallet-icon">{{ paymentMethod === 'apple_pay' ? 'phone_iphone' : 'payments' }}</span>
          </div>
          <p>You'll be redirected to {{ paymentMethod === 'apple_pay' ? 'Apple Pay' : 'Google Pay' }} to complete your payment.</p>
          <button class="btn-primary submit-btn" @click="handleCheckout" :disabled="loading">
            <LoadingSpinner v-if="loading" :size="18" />
            <template v-else>
              Pay ${{ orderSummary.total }} with {{ paymentMethod === 'apple_pay' ? 'Apple Pay' : 'Google Pay' }}
            </template>
          </button>
        </div>
      </div>

      <!-- Right: Order summary -->
      <aside class="order-sidebar">
        <div class="section-card">
          <h2 class="section-heading">Order Summary</h2>

          <!-- Course card -->
          <div class="course-summary">
            <img :src="course.thumbnailUrl" :alt="course.title" class="course-thumb" />
            <div class="course-info">
              <p class="course-summary-title">{{ course.title }}</p>
              <p class="course-summary-inst">{{ course.instructor.name }}</p>
              <div class="course-summary-rating">
                <span class="material-symbols-outlined star-sm">star</span>
                {{ course.rating }} · {{ course.reviewCount.toLocaleString() }} reviews
              </div>
            </div>
          </div>

          <hr class="divider" />

          <!-- Discount code -->
          <div class="discount-row">
            <input
              v-model="discountInput"
              type="text"
              placeholder="Discount code (try LEARN15)"
              class="input-field discount-input"
            />
            <button
              class="apply-btn"
              @click="applyDiscount"
              :disabled="enrollmentStore.loading"
            >
              Apply
            </button>
          </div>
          <p v-if="discountApplied" class="discount-success">
            <span class="material-symbols-outlined" style="font-size:1rem">check_circle</span>
            15% discount applied!
          </p>
          <p v-else-if="discountError" class="discount-error">{{ discountError }}</p>

          <hr class="divider" />

          <!-- Price breakdown -->
          <div class="price-breakdown">
            <div class="price-row-item">
              <span>Subtotal</span>
              <span>${{ orderSummary.subtotal }}</span>
            </div>
            <div v-if="orderSummary.discount > 0" class="price-row-item discount">
              <span>Discount ({{ discountInput }})</span>
              <span>-${{ orderSummary.discount }}</span>
            </div>
            <div class="price-row-item">
              <span>Tax (8%)</span>
              <span>${{ orderSummary.tax }}</span>
            </div>
            <hr class="divider" />
            <div class="price-row-item total">
              <span>Total</span>
              <span>${{ orderSummary.total }}</span>
            </div>
          </div>

          <p class="guarantee-note">
            <span class="material-symbols-outlined" style="font-size:1rem">verified_user</span>
            30-day money-back guarantee. No questions asked.
          </p>
        </div>

        <div class="what-you-get">
          <h3 class="wyg-title">What you'll get</h3>
          <ul class="wyg-list">
            <li><span class="material-symbols-outlined">all_inclusive</span> Lifetime access</li>
            <li><span class="material-symbols-outlined">phone_android</span> Access on all devices</li>
            <li v-if="course.certificate"><span class="material-symbols-outlined">workspace_premium</span> Certificate of completion</li>
            <li><span class="material-symbols-outlined">play_circle</span> {{ course.lectureCount }} on-demand lectures</li>
            <li><span class="material-symbols-outlined">folder</span> Downloadable resources</li>
          </ul>
        </div>
      </aside>
    </div>

    <LoadingSpinner v-else label="Loading..." />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useCourseStore } from '@/stores/courses'
import { useEnrollmentStore } from '@/stores/enrollment'
import { storeToRefs } from 'pinia'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import type { PaymentMethod } from '@/types/enrollment'

const route = useRoute()
const router = useRouter()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()
const { currentCourse: course } = storeToRefs(courseStore)
const { orderSummary, discountApplied, loading } = storeToRefs(enrollmentStore)

const courseId = computed(() => route.params.courseId as string)
const paymentMethod = ref<PaymentMethod>('credit_card')
const discountInput = ref('')
const discountError = ref('')
const success = ref(false)
const orderId = ref('')
const confirmedTitle = ref('')

const cardForm = ref({
  cardholderName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
})

function formatCardNumber(e: Event) {
  const input = e.target as HTMLInputElement
  let val = input.value.replace(/\D/g, '').slice(0, 16)
  cardForm.value.cardNumber = val.replace(/(.{4})/g, '$1 ').trim()
}

async function applyDiscount() {
  discountError.value = ''
  const ok = await enrollmentStore.applyDiscount(discountInput.value)
  if (!ok) discountError.value = 'Invalid or expired discount code.'
}

async function handleCheckout() {
  try {
    const result = await enrollmentStore.submitCheckout()
    confirmedTitle.value = course.value?.title ?? ''
    orderId.value = result.orderId
    success.value = true
  } catch {
    // error handled in store
  }
}

onMounted(async () => {
  if (!course.value || course.value.id !== courseId.value) {
    await courseStore.loadCourse(courseId.value)
  }
  if (course.value) {
    enrollmentStore.initCheckout({
      courseId: course.value.id,
      courseTitle: course.value.title,
      coursePrice: course.value.price,
      originalPrice: course.value.originalPrice,
      paymentMethod: 'credit_card',
    })
  }
})
</script>

<style scoped>
.checkout-page {
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.checkout-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.back-link {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--color-primary);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: opacity 0.15s;
}
.back-link:hover {
  opacity: 0.75;
}

.page-title {
  flex: 1;
  font-size: 1.625rem;
  font-weight: 800;
  color: var(--color-surface-dark);
  margin: 0;
}

.ssl-badge {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-success);
  background: rgba(34,197,94,0.08);
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
}

/* Success */
.success-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.875rem;
  padding: 3rem 2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 480px;
  margin: 0 auto;
}

.success-icon {
  font-size: 4rem;
  color: var(--color-success);
  font-variation-settings: 'FILL' 1;
}

.success-card h2 {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0;
}

.success-card p {
  color: var(--color-text-secondary);
  margin: 0;
}

.order-id {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

/* Layout */
.checkout-body {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 1.5rem;
  align-items: start;
}

.payment-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
}

.section-heading {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text-primary);
  margin: 0 0 1rem;
}

/* Payment methods */
.payment-methods {
  display: flex;
  gap: 0.625rem;
}

.method-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding: 0.875rem 0.5rem;
  border: 2px solid var(--color-border);
  border-radius: 0.625rem;
  background: var(--color-surface);
  cursor: pointer;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  transition: all 0.15s;
  font-family: inherit;
}
.method-btn .material-symbols-outlined {
  font-size: 1.375rem;
}
.method-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-surface-variant);
}
.method-btn.active {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: rgba(63,81,213,0.05);
}

/* Card form */
.card-form {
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
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 0.9375rem;
  font-family: inherit;
  transition: border-color 0.15s ease;
  outline: none;
}
.input-field:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(63,81,213,0.08);
}
.input-field::placeholder {
  color: var(--color-text-muted);
}

.card-number-wrap {
  position: relative;
}

.card-icons {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  gap: 0.25rem;
}

.card-icon {
  font-size: 0.5625rem;
  font-weight: 800;
  padding: 0.125rem 0.3125rem;
  border-radius: 0.1875rem;
}
.card-icon.visa {
  background: #1a1f71;
  color: #fff;
}
.card-icon.mc {
  background: #eb001b;
  color: #fff;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  padding: 0.875rem;
  font-size: 1rem;
  gap: 0.5rem;
}
.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Wallet pay */
.wallet-pay {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  padding: 2rem;
}

.wallet-icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--color-surface-variant);
  display: flex;
  align-items: center;
  justify-content: center;
}

.wallet-icon {
  font-size: 2rem;
  color: var(--color-primary);
}

/* Order sidebar */
.order-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: sticky;
  top: 80px;
}

.course-summary {
  display: flex;
  gap: 0.875rem;
  margin-bottom: 0.75rem;
}

.course-thumb {
  width: 80px;
  height: 56px;
  border-radius: 0.375rem;
  object-fit: cover;
  flex-shrink: 0;
}

.course-info {
  flex: 1;
}

.course-summary-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.35;
  margin: 0 0 0.25rem;
}

.course-summary-inst {
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  margin: 0 0 0.25rem;
}

.course-summary-rating {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  gap: 0.125rem;
}

.star-sm {
  font-size: 0.875rem;
  color: #F5A623;
  font-variation-settings: 'FILL' 1;
}

.divider {
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 0.75rem 0;
}

.discount-row {
  display: flex;
  gap: 0.5rem;
}

.discount-input {
  flex: 1;
  font-size: 0.875rem;
}

.apply-btn {
  padding: 0.5rem 1rem;
  background: var(--color-surface-dark);
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: opacity 0.15s;
  white-space: nowrap;
}
.apply-btn:hover {
  opacity: 0.85;
}
.apply-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.discount-success {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: var(--color-success);
  font-weight: 600;
  margin: 0.375rem 0 0;
}

.discount-error {
  font-size: 0.8125rem;
  color: var(--color-error);
  margin: 0.375rem 0 0;
}

.price-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.price-row-item {
  display: flex;
  justify-content: space-between;
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

.price-row-item.discount {
  color: var(--color-success);
}

.price-row-item.total {
  font-size: 1.0625rem;
  font-weight: 800;
  color: var(--color-text-primary);
}

.guarantee-note {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0.5rem 0 0;
}

.what-you-get {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
}

.wyg-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 0.75rem;
}

.wyg-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.wyg-list li {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.wyg-list .material-symbols-outlined {
  font-size: 1.125rem;
  color: var(--color-primary);
}

.slide-enter-active, .slide-leave-active {
  transition: all 0.25s ease;
}
.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.mono {
  font-family: 'JetBrains Mono', monospace;
}

@media (max-width: 900px) {
  .checkout-body {
    grid-template-columns: 1fr;
  }
  .order-sidebar {
    position: static;
    order: -1;
  }
  .payment-methods {
    flex-wrap: wrap;
  }
}
</style>
