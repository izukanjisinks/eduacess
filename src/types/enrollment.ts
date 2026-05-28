export type PaymentMethod = 'credit_card' | 'apple_pay' | 'google_pay'

export interface CardDetails {
  cardholderName: string
  cardNumber: string
  expiry: string
  cvc: string
}

export interface CheckoutSession {
  courseId: string
  courseTitle: string
  coursePrice: number
  originalPrice?: number
  discount?: number
  discountCode?: string
  paymentMethod: PaymentMethod
  cardDetails?: CardDetails
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  enrolledAt: string
  completedAt?: string
  progress: number
  lastAccessedLectureId?: string
  certificateUrl?: string
}

export interface OrderSummary {
  subtotal: number
  discount: number
  tax: number
  total: number
  discountCode?: string
}
