import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CheckoutSession, OrderSummary } from '@/types/enrollment'

export const useEnrollmentStore = defineStore('enrollment', () => {
  const checkoutSession = ref<CheckoutSession | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const discountCode = ref('')
  const discountApplied = ref(false)

  const orderSummary = ref<OrderSummary>({
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
  })

  function initCheckout(session: CheckoutSession) {
    checkoutSession.value = session
    discountApplied.value = false
    discountCode.value = ''
    recalculate()
  }

  function recalculate() {
    if (!checkoutSession.value) return
    const subtotal = checkoutSession.value.coursePrice
    const discount = discountApplied.value ? Math.round(subtotal * 0.15) : 0
    const tax = Math.round((subtotal - discount) * 0.08)
    orderSummary.value = {
      subtotal,
      discount,
      tax,
      total: subtotal - discount + tax,
      discountCode: discountApplied.value ? discountCode.value : undefined,
    }
  }

  async function applyDiscount(code: string) {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 600))
    if (code.toUpperCase() === 'LEARN15') {
      discountCode.value = code
      discountApplied.value = true
      recalculate()
      loading.value = false
      return true
    }
    loading.value = false
    return false
  }

  async function submitCheckout(): Promise<{ success: boolean; orderId: string }> {
    loading.value = true
    error.value = null
    try {
      await new Promise(resolve => setTimeout(resolve, 1200))
      checkoutSession.value = null
      return { success: true, orderId: `ORD-${Date.now()}` }
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Payment failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    checkoutSession,
    loading,
    error,
    discountCode,
    discountApplied,
    orderSummary,
    initCheckout,
    applyDiscount,
    submitCheckout,
  }
})
