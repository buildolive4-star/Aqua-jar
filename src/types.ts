export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'location'
  | 'home'
  | 'categories'
  | 'products'
  | 'product-details'
  | 'cart'
  | 'checkout'
  | 'payment'
  | 'tracking'
  | 'orders'
  | 'subscriptions'
  | 'empty-jars'
  | 'wallet'
  | 'offers'
  | 'notifications'
  | 'profile'
  | 'support';

export type CategoryId =
  | 'jar-20l'
  | 'jar-10l'
  | 'can-5l'
  | 'bottle-2l'
  | 'bottle-1l'
  | 'bottle-packs'
  | 'premium-mineral';

export interface ProductCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  volumeLabel: string;
  description: string;
  imageKey: 'jar20' | 'can10' | 'bottlePack' | 'premiumMineral';
  startingPrice: number;
  eta: string;
  productCount: number;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  name: string;
  brand: string;
  volume: string;
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockNote: string;
  deliveryEstimate: string;
  jarDeposit: number;
  isReturnableJar: boolean;
  isPopular?: boolean;
  isSpecialOffer?: boolean;
  imageKey: 'jar20' | 'can10' | 'bottlePack' | 'premiumMineral';
  description: string;
  waterQuality: {
    tds: string;
    ph: string;
    purification: string;
    minerals: string;
    certification: string;
  };
  brandDetails: string;
  offersText: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface SavedAddress {
  id: string;
  label: 'Home' | 'Office' | 'Other';
  customName?: string;
  line1: string;
  area: string;
  city: string;
  pincode: string;
  instructions: string;
  lat: number;
  lng: number;
  isDefault?: boolean;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  category: 'First Order' | 'Subscription' | 'Cashback' | 'Referral' | 'Flat Offer';
  discountType: 'flat' | 'percent' | 'cashback';
  value: number;
  maxDiscount?: number;
  minOrder: number;
  expiry: string;
}

export type OrderStatus =
  | 'Order Confirmed'
  | 'Preparing Order'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'
  | 'Pending';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  brand: string;
  volume: string;
  quantity: number;
  price: number;
  jarDeposit: number;
}

export interface Order {
  id: string;
  createdAt: string;
  deliveryDate: string;
  timeSlot: string;
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  jarDeposit: number;
  total: number;
  paymentMethod: string;
  address: SavedAddress;
  couponCode?: string;
  etaMinutes: number;
  partner: {
    name: string;
    phone: string;
    rating: number;
    vehicleNumber: string;
    deliveriesCompleted: number;
  };
}

export type SubscriptionFrequency = 'Daily' | 'Alternate Day' | 'Weekly' | 'Monthly';

export interface SubscriptionPlan {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  volume: string;
  frequency: SubscriptionFrequency;
  jarQuantity: number;
  timeSlot: string;
  status: 'Active' | 'Paused' | 'Cancelled';
  nextDeliveryDate: string;
  pricePerDelivery: number;
  monthlySavings: number;
  daysOfWeek?: string[];
  startDate: string;
}

export interface JarDepositRecord {
  id: string;
  date: string;
  type: 'Deposit Paid' | 'Deposit Refunded' | 'Pickup Requested' | 'Jars Returned';
  jarCount: number;
  amount: number;
  note: string;
  status: 'Completed' | 'Scheduled' | 'Refunded';
}

export interface WalletTransaction {
  id: string;
  date: string;
  title: string;
  category: 'Top-up' | 'Order Payment' | 'Cashback' | 'Referral' | 'Deposit Refund' | 'Promo Credit';
  amount: number;
  type: 'credit' | 'debit';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'Order' | 'Delivery' | 'Subscription' | 'Payment' | 'Offer';
  read: boolean;
  targetScreen?: ScreenId;
  targetOrderId?: string;
}

export interface SupportComplaint {
  id: string;
  createdAt: string;
  type: 'Damaged Jar' | 'Water Quality' | 'Refund Request' | 'Late Delivery' | 'Other';
  orderId?: string;
  subject: string;
  description: string;
  status: 'Open' | 'Under Review' | 'Resolved';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'support';
  text: string;
  time: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  referralCode: string;
  appliedReferral?: string;
  isLoggedIn: boolean;
  language: 'English' | 'Hindi' | 'Kannada' | 'Tamil' | 'Marathi';
  notificationSettings: {
    orderUpdates: boolean;
    deliveryReminders: boolean;
    subscriptionReminders: boolean;
    offersPromos: boolean;
    pushEnabled: boolean;
  };
}

export interface ToastMessage {
  id: string;
  title: string;
  type?: 'success' | 'info' | 'warning';
}
