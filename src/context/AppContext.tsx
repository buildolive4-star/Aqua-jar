import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppNotification,
  CartItem,
  CategoryId,
  ChatMessage,
  Coupon,
  JarDepositRecord,
  Order,
  OrderStatus,
  Product,
  SavedAddress,
  ScreenId,
  SubscriptionFrequency,
  SubscriptionPlan,
  SupportComplaint,
  ToastMessage,
  UserProfile,
  WalletTransaction,
} from '../types';
import {
  COUPONS,
  INITIAL_ADDRESSES,
  INITIAL_COMPLAINTS,
  INITIAL_JAR_RECORDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_USER,
  INITIAL_WALLET_TXNS,
  PRODUCTS,
} from '../data/mockData';

const STORAGE_KEY = 'aqua_drop_prototype_v1';

interface CheckoutDraft {
  deliveryDate: string;
  timeSlot: string;
  paymentMethod: string;
  exchangeEmptyJars: boolean;
  instructions: string;
}

interface AppContextValue {
  // Navigation
  currentScreen: ScreenId;
  screenHistory: ScreenId[];
  navigate: (screen: ScreenId, opts?: { categoryId?: CategoryId | 'all'; productId?: string; orderId?: string; search?: string }) => void;
  goBack: () => void;
  selectedCategoryId: CategoryId | 'all';
  setSelectedCategoryId: (id: CategoryId | 'all') => void;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  selectedOrderId: string;
  setSelectedOrderId: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isScreenDrawerOpen: boolean;
  setIsScreenDrawerOpen: (open: boolean) => void;

  // User & Auth
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  loginUser: (data: { phone: string; name?: string; email?: string; referral?: string }) => void;
  logoutUser: () => void;

  // Addresses
  addresses: SavedAddress[];
  activeAddress: SavedAddress;
  selectAddress: (id: string) => void;
  addAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  deleteAddress: (id: string) => void;

  // Cart & Coupons
  cart: CartItem[];
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartQty: (productId: string) => number;
  cartCount: number;
  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => boolean;
  removeCoupon: () => void;
  cartTotals: {
    subtotal: number;
    discount: number;
    cashbackEarned: number;
    deliveryCharge: number;
    jarDeposit: number;
    returnableJarCount: number;
    total: number;
  };

  // Checkout & Orders
  checkoutDraft: CheckoutDraft;
  updateCheckoutDraft: (patch: Partial<CheckoutDraft>) => void;
  orders: Order[];
  placeOrder: (paymentMethodOverride?: string) => Order | null;
  advanceOrderStatus: (orderId: string) => void;
  reorderFromOrder: (orderId: string) => void;

  // Subscriptions
  subscriptions: SubscriptionPlan[];
  createSubscription: (plan: {
    productId: string;
    frequency: SubscriptionFrequency;
    jarQuantity: number;
    timeSlot: string;
    daysOfWeek: string[];
  }) => void;
  toggleSubscriptionStatus: (id: string) => void;
  cancelSubscription: (id: string) => void;
  updateSubscriptionSchedule: (id: string, patch: Partial<SubscriptionPlan>) => void;

  // Empty Jars
  jarsWithCustomer: number;
  jarsReturnedTotal: number;
  refundableDeposit: number;
  jarRecords: JarDepositRecord[];
  requestJarPickup: (count: number, slot: string, note: string) => void;
  completeJarReturn: (count: number) => void;

  // Wallet
  walletBalance: number;
  cashbackTotal: number;
  referralRewardsTotal: number;
  promoCredits: number;
  walletTxns: WalletTransaction[];
  addWalletMoney: (amount: number, via: string) => void;

  // Notifications
  notifications: AppNotification[];
  unreadNotifCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Support
  complaints: SupportComplaint[];
  createComplaint: (c: Omit<SupportComplaint, 'id' | 'createdAt' | 'status'>) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;

  // Helpers
  toasts: ToastMessage[];
  pushToast: (title: string, type?: ToastMessage['type']) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

interface PersistedState {
  user: UserProfile;
  addresses: SavedAddress[];
  activeAddressId: string;
  cart: CartItem[];
  appliedCouponCode: string | null;
  orders: Order[];
  subscriptions: SubscriptionPlan[];
  jarsWithCustomer: number;
  jarsReturnedTotal: number;
  refundableDeposit: number;
  jarRecords: JarDepositRecord[];
  walletBalance: number;
  cashbackTotal: number;
  referralRewardsTotal: number;
  promoCredits: number;
  walletTxns: WalletTransaction[];
  notifications: AppNotification[];
  complaints: SupportComplaint[];
}

const DEFAULT_PERSISTED: PersistedState = {
  user: INITIAL_USER,
  addresses: INITIAL_ADDRESSES,
  activeAddressId: INITIAL_ADDRESSES[0].id,
  cart: [
    { productId: 'prod-ad-20l', quantity: 2 },
    { productId: 'prod-can-5l', quantity: 1 },
  ],
  appliedCouponCode: null,
  orders: INITIAL_ORDERS,
  subscriptions: INITIAL_SUBSCRIPTIONS,
  jarsWithCustomer: 3,
  jarsReturnedTotal: 18,
  refundableDeposit: 450,
  jarRecords: INITIAL_JAR_RECORDS,
  walletBalance: 340,
  cashbackTotal: 95,
  referralRewardsTotal: 150,
  promoCredits: 50,
  walletTxns: INITIAL_WALLET_TXNS,
  notifications: INITIAL_NOTIFICATIONS,
  complaints: INITIAL_COMPLAINTS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_PERSISTED, ...parsed };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  // Navigation state (starts on Splash Screen #1, auto-navigates cleanly)
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | 'all'>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(INITIAL_ORDERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isScreenDrawerOpen, setIsScreenDrawerOpen] = useState<boolean>(false);

  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft>({
    deliveryDate: 'Today',
    timeSlot: 'Express 12 mins',
    paymentMethod: 'Google Pay (UPI)',
    exchangeEmptyJars: true,
    instructions: INITIAL_ADDRESSES[0].instructions,
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'support',
      text: 'Hi Rohan! Welcome to Aqua Drop Care. How can I help you with your water jar delivery today?',
      time: '09:30 AM',
    },
  ]);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const pushToast = (title: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const targetScreen = (event.state as { screen?: ScreenId } | null)?.screen;
      if (targetScreen && targetScreen !== 'splash') {
        setCurrentScreen(targetScreen);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else {
        setScreenHistory((prev) => {
          if (prev.length === 0) {
            setCurrentScreen('home');
            return [];
          }
          const next = [...prev];
          const last = next.pop()!;
          setCurrentScreen(last === 'splash' ? 'home' : last);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          return next;
        });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate: AppContextValue['navigate'] = (screen, opts) => {
    if (opts?.categoryId !== undefined) setSelectedCategoryId(opts.categoryId);
    if (opts?.productId) setSelectedProductId(opts.productId);
    if (opts?.orderId) setSelectedOrderId(opts.orderId);
    if (opts?.search !== undefined) setSearchQuery(opts.search);

    if (screen !== currentScreen) {
      setScreenHistory((prev) => [...prev.slice(-15), currentScreen]);
      setCurrentScreen(screen);
      try {
        if (screen !== 'splash') {
          window.history.pushState({ screen }, '');
        }
      } catch {
        // Ignore restricted iframe history API errors
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setIsScreenDrawerOpen(false);
  };

  const goBack = () => {
    setScreenHistory((prev) => {
      if (prev.length === 0) {
        setCurrentScreen('home');
        return [];
      }
      const next = [...prev];
      const last = next.pop()!;
      setCurrentScreen(last === 'splash' ? 'home' : last);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return next;
    });
  };

  const activeAddress = useMemo(() => {
    return (
      state.addresses.find((a) => a.id === state.activeAddressId) ||
      state.addresses[0] ||
      INITIAL_ADDRESSES[0]
    );
  }, [state.addresses, state.activeAddressId]);

  const appliedCoupon = useMemo(() => {
    if (!state.appliedCouponCode) return null;
    return COUPONS.find((c) => c.code === state.appliedCouponCode) || null;
  }, [state.appliedCouponCode]);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    let rawJarDeposit = 0;
    let returnableJarCount = 0;

    state.cart.forEach((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (!prod) return;
      subtotal += prod.price * item.quantity;
      if (prod.isReturnableJar) {
        returnableJarCount += item.quantity;
        rawJarDeposit += prod.jarDeposit * item.quantity;
      }
    });

    const jarDeposit = checkoutDraft.exchangeEmptyJars ? 0 : rawJarDeposit;
    const deliveryCharge = subtotal === 0 || subtotal >= 149 ? 0 : 19;

    let discount = 0;
    let cashbackEarned = 0;

    if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
      if (appliedCoupon.discountType === 'flat') {
        discount = appliedCoupon.value;
      } else if (appliedCoupon.discountType === 'percent') {
        const calc = Math.round((subtotal * appliedCoupon.value) / 100);
        discount = appliedCoupon.maxDiscount ? Math.min(calc, appliedCoupon.maxDiscount) : calc;
      } else if (appliedCoupon.discountType === 'cashback') {
        cashbackEarned = appliedCoupon.value;
      }
    }

    const total = Math.max(0, subtotal - discount + deliveryCharge + jarDeposit);

    return {
      subtotal,
      discount,
      cashbackEarned,
      deliveryCharge,
      jarDeposit,
      returnableJarCount,
      total,
    };
  }, [state.cart, appliedCoupon, checkoutDraft.exchangeEmptyJars]);

  const updateUser = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, ...patch },
    }));
  };

  const loginUser: AppContextValue['loginUser'] = ({ phone, name, email, referral }) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        phone: phone || prev.user.phone,
        name: name?.trim() ? name.trim() : prev.user.name,
        email: email?.trim() ? email.trim() : prev.user.email,
        appliedReferral: referral?.trim() || prev.user.appliedReferral,
        isLoggedIn: true,
      },
      walletBalance: referral?.trim() ? prev.walletBalance + 40 : prev.walletBalance,
    }));
    pushToast(
      referral?.trim()
        ? 'Signed in! ₹40 referral bonus added to your Aqua Wallet.'
        : 'Signed in to AQUA DROP successfully.'
    );
  };

  const logoutUser = () => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, isLoggedIn: false },
    }));
    pushToast('Signed out of your account.', 'info');
    navigate('auth');
  };

  const selectAddress = (id: string) => {
    const found = state.addresses.find((a) => a.id === id);
    setState((prev) => ({ ...prev, activeAddressId: id }));
    if (found) {
      setCheckoutDraft((d) => ({ ...d, instructions: found.instructions }));
      pushToast(`Delivering to ${found.label} (${found.pincode})`);
    }
  };

  const addAddress = (addr: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
    setState((prev) => ({
      ...prev,
      addresses: [newAddr, ...prev.addresses],
      activeAddressId: newAddr.id,
    }));
    setCheckoutDraft((d) => ({ ...d, instructions: newAddr.instructions }));
    pushToast(`Saved ${newAddr.label} address`);
  };

  const deleteAddress = (id: string) => {
    setState((prev) => {
      if (prev.addresses.length <= 1) return prev;
      const filtered = prev.addresses.filter((a) => a.id !== id);
      return {
        ...prev,
        addresses: filtered,
        activeAddressId: prev.activeAddressId === id ? filtered[0].id : prev.activeAddressId,
      };
    });
    pushToast('Address removed', 'info');
  };

  const addToCart = (productId: string, qty = 1) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setState((prev) => {
      const existing = prev.cart.find((c) => c.productId === productId);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.productId === productId ? { ...c, quantity: c.quantity + qty } : c
          )
        : [...prev.cart, { productId, quantity: qty }];
      return { ...prev, cart: nextCart };
    });
    if (prod) pushToast(`Added ${prod.name.split(' ').slice(0, 3).join(' ')} to cart`);
  };

  const updateCartQty = (productId: string, qty: number) => {
    setState((prev) => {
      if (qty <= 0) {
        return { ...prev, cart: prev.cart.filter((c) => c.productId !== productId) };
      }
      const exists = prev.cart.some((c) => c.productId === productId);
      const nextCart = exists
        ? prev.cart.map((c) => (c.productId === productId ? { ...c, quantity: qty } : c))
        : [...prev.cart, { productId, quantity: qty }];
      return { ...prev, cart: nextCart };
    });
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.productId !== productId),
    }));
    pushToast('Removed item from cart', 'info');
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [], appliedCouponCode: null }));
  };

  const getCartQty = (productId: string) => {
    return state.cart.find((c) => c.productId === productId)?.quantity || 0;
  };

  const applyCouponCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    const found = COUPONS.find((c) => c.code === clean);
    if (!found) {
      pushToast('Invalid coupon code. Try FIRST50 or AQUA20.', 'warning');
      return false;
    }
    const subtotal = state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find((x) => x.id === item.productId);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0);
    if (subtotal > 0 && subtotal < found.minOrder) {
      pushToast(`Add ₹${found.minOrder - subtotal} more to apply ${found.code}`, 'warning');
      return false;
    }
    setState((prev) => ({ ...prev, appliedCouponCode: found.code }));
    pushToast(`Coupon ${found.code} applied!`);
    return true;
  };

  const removeCoupon = () => {
    setState((prev) => ({ ...prev, appliedCouponCode: null }));
    pushToast('Coupon removed', 'info');
  };

  const updateCheckoutDraft = (patch: Partial<CheckoutDraft>) => {
    setCheckoutDraft((prev) => ({ ...prev, ...patch }));
  };

  const placeOrder = (paymentMethodOverride?: string): Order | null => {
    if (state.cart.length === 0) return null;
    const method = paymentMethodOverride || checkoutDraft.paymentMethod;
    const orderId = `AQD-${Math.floor(9000 + Math.random() * 999)}`;

    const items = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          brand: prod.brand,
          volume: prod.volume,
          quantity: item.quantity,
          price: prod.price,
          jarDeposit: checkoutDraft.exchangeEmptyJars ? 0 : prod.jarDeposit * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: Order = {
      id: orderId,
      createdAt: 'Just now',
      deliveryDate: checkoutDraft.deliveryDate,
      timeSlot: checkoutDraft.timeSlot,
      status: 'Order Confirmed',
      items,
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discount,
      deliveryCharge: cartTotals.deliveryCharge,
      jarDeposit: cartTotals.jarDeposit,
      total: cartTotals.total,
      paymentMethod: method,
      address: activeAddress,
      couponCode: appliedCoupon?.code,
      etaMinutes: 12,
      partner: {
        name: 'Karthik Gowda',
        phone: '+91 98450 21849',
        rating: 4.9,
        vehicleNumber: 'KA 03 EV 4821',
        deliveriesCompleted: 1421,
      },
    };

    const usedWallet = method.toLowerCase().includes('wallet');
    const walletDeduction = usedWallet ? Math.min(state.walletBalance, cartTotals.total) : 0;
    const cashbackCredit = cartTotals.cashbackEarned;

    setState((prev) => {
      const nextTxns = [...prev.walletTxns];
      if (walletDeduction > 0) {
        nextTxns.unshift({
          id: `TXN-${Date.now()}`,
          date: 'Just now',
          title: `Paid for Order #${orderId}`,
          category: 'Order Payment',
          amount: walletDeduction,
          type: 'debit',
        });
      }
      if (cashbackCredit > 0) {
        nextTxns.unshift({
          id: `TXN-${Date.now() + 1}`,
          date: 'Just now',
          title: `Cashback Credited — Order #${orderId}`,
          category: 'Cashback',
          amount: cashbackCredit,
          type: 'credit',
        });
      }

      const addedNewJars = checkoutDraft.exchangeEmptyJars ? 0 : cartTotals.returnableJarCount;
      const nextJarRecords = [...prev.jarRecords];
      if (addedNewJars > 0) {
        nextJarRecords.unshift({
          id: `JAR-${Math.floor(100 + Math.random() * 899)}`,
          date: 'Today',
          type: 'Deposit Paid',
          jarCount: addedNewJars,
          amount: cartTotals.jarDeposit,
          note: `Refundable deposit for Order #${orderId}`,
          status: 'Completed',
        });
      }

      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: `Order #${orderId} Confirmed`,
        message: `Your water delivery is confirmed (${checkoutDraft.timeSlot}). Track your rider live.`,
        timestamp: 'Just now',
        category: 'Order',
        read: false,
        targetScreen: 'tracking',
        targetOrderId: orderId,
      };

      return {
        ...prev,
        orders: [newOrder, ...prev.orders],
        cart: [],
        appliedCouponCode: null,
        walletBalance: prev.walletBalance - walletDeduction + cashbackCredit,
        cashbackTotal: prev.cashbackTotal + cashbackCredit,
        walletTxns: nextTxns,
        jarsWithCustomer: prev.jarsWithCustomer + addedNewJars,
        refundableDeposit: prev.refundableDeposit + cartTotals.jarDeposit,
        jarRecords: nextJarRecords,
        notifications: [newNotif, ...prev.notifications],
      };
    });

    setSelectedOrderId(orderId);
    pushToast(`Order #${orderId} placed successfully!`);
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string) => {
    const flow: OrderStatus[] = [
      'Order Confirmed',
      'Preparing Order',
      'Out for Delivery',
      'Delivered',
    ];
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const idx = flow.indexOf(ord.status);
        const nextStatus = idx === -1 ? 'Order Confirmed' : flow[Math.min(idx + 1, flow.length - 1)];
        const nextEta =
          nextStatus === 'Order Confirmed'
            ? 12
            : nextStatus === 'Preparing Order'
              ? 9
              : nextStatus === 'Out for Delivery'
                ? 5
                : 0;
        return { ...ord, status: nextStatus, etaMinutes: nextEta };
      }),
    }));
  };

  const reorderFromOrder = (orderId: string) => {
    const target = state.orders.find((o) => o.id === orderId);
    if (!target) return;
    setState((prev) => {
      const nextCart = [...prev.cart];
      target.items.forEach((item) => {
        const idx = nextCart.findIndex((c) => c.productId === item.productId);
        if (idx >= 0) {
          nextCart[idx] = { ...nextCart[idx], quantity: nextCart[idx].quantity + item.quantity };
        } else {
          nextCart.push({ productId: item.productId, quantity: item.quantity });
        }
      });
      return { ...prev, cart: nextCart };
    });
    pushToast(`Items from #${orderId} added to cart`);
    navigate('cart');
  };

  const createSubscription: AppContextValue['createSubscription'] = ({
    productId,
    frequency,
    jarQuantity,
    timeSlot,
    daysOfWeek,
  }) => {
    const prod: Product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    const discountedPrice = Math.round(prod.price * 0.92);
    const newSub: SubscriptionPlan = {
      id: `SUB-${Math.floor(2100 + Math.random() * 899)}`,
      productId: prod.id,
      productName: prod.name,
      brand: prod.brand,
      volume: prod.volume,
      frequency,
      jarQuantity,
      timeSlot,
      status: 'Active',
      nextDeliveryDate: `Tomorrow, ${timeSlot.split('–')[0].trim()}`,
      pricePerDelivery: discountedPrice * jarQuantity,
      monthlySavings: Math.round(
        (prod.price - discountedPrice) *
          jarQuantity *
          (frequency === 'Daily' ? 30 : frequency === 'Alternate Day' ? 15 : frequency === 'Weekly' ? 4 : 2)
      ),
      daysOfWeek,
      startDate: 'Today',
    };

    setState((prev) => ({
      ...prev,
      subscriptions: [newSub, ...prev.subscriptions],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `${frequency} Water Subscription Activated`,
          message: `${jarQuantity} × ${prod.name} scheduled for ${timeSlot}.`,
          timestamp: 'Just now',
          category: 'Subscription',
          read: false,
          targetScreen: 'subscriptions',
        },
        ...prev.notifications,
      ],
    }));
    pushToast(`${frequency} subscription created!`);
  };

  const toggleSubscriptionStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) => {
        if (sub.id !== id) return sub;
        const nextStatus = sub.status === 'Active' ? 'Paused' : 'Active';
        return {
          ...sub,
          status: nextStatus,
          nextDeliveryDate:
            nextStatus === 'Active'
              ? `Tomorrow, ${sub.timeSlot.split('–')[0].trim()}`
              : 'Paused until resumed',
        };
      }),
    }));
    pushToast('Subscription status updated');
  };

  const cancelSubscription = (id: string) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) =>
        sub.id === id
          ? { ...sub, status: 'Cancelled', nextDeliveryDate: 'Subscription cancelled' }
          : sub
      ),
    }));
    pushToast('Subscription cancelled', 'info');
  };

  const updateSubscriptionSchedule = (id: string, patch: Partial<SubscriptionPlan>) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) => (sub.id === id ? { ...sub, ...patch } : sub)),
    }));
    pushToast('Delivery schedule updated');
  };

  const requestJarPickup = (count: number, slot: string, note: string) => {
    const safeCount = Math.min(Math.max(1, count), Math.max(1, state.jarsWithCustomer));
    const rec: JarDepositRecord = {
      id: `JAR-${Math.floor(910 + Math.random() * 89)}`,
      date: 'Scheduled Today',
      type: 'Pickup Requested',
      jarCount: safeCount,
      amount: safeCount * 150,
      note: `${slot}${note ? ` · ${note}` : ''}`,
      status: 'Scheduled',
    };
    setState((prev) => ({
      ...prev,
      jarRecords: [rec, ...prev.jarRecords],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `Empty Jar Pickup Scheduled (${safeCount} Jar${safeCount > 1 ? 's' : ''})`,
          message: `Partner will collect your empty jars during ${slot}. ₹${safeCount * 150} refundable upon scan.`,
          timestamp: 'Just now',
          category: 'Delivery',
          read: false,
          targetScreen: 'empty-jars',
        },
        ...prev.notifications,
      ],
    }));
    pushToast(`Pickup scheduled for ${safeCount} empty jar${safeCount > 1 ? 's' : ''}`);
  };

  const completeJarReturn = (count: number) => {
    if (state.jarsWithCustomer <= 0) {
      pushToast('No empty jars currently held.', 'info');
      return;
    }
    const safeCount = Math.min(count, state.jarsWithCustomer);
    const refund = Math.min(safeCount * 150, state.refundableDeposit);

    setState((prev) => ({
      ...prev,
      jarsWithCustomer: Math.max(0, prev.jarsWithCustomer - safeCount),
      jarsReturnedTotal: prev.jarsReturnedTotal + safeCount,
      refundableDeposit: Math.max(0, prev.refundableDeposit - refund),
      walletBalance: prev.walletBalance + refund,
      jarRecords: [
        {
          id: `JAR-${Math.floor(950 + Math.random() * 49)}`,
          date: 'Just now',
          type: 'Deposit Refunded',
          jarCount: safeCount,
          amount: refund,
          note: `Returned ${safeCount} jar${safeCount > 1 ? 's' : ''} · Credited to Aqua Wallet`,
          status: 'Refunded',
        },
        ...prev.jarRecords.map((r) =>
          r.status === 'Scheduled' ? { ...r, status: 'Completed' as const } : r
        ),
      ],
      walletTxns: [
        {
          id: `TXN-${Date.now()}`,
          date: 'Just now',
          title: `Empty Jar Deposit Refund (${safeCount} Jar${safeCount > 1 ? 's' : ''})`,
          category: 'Deposit Refund',
          amount: refund,
          type: 'credit',
        },
        ...prev.walletTxns,
      ],
    }));
    pushToast(`Returned ${safeCount} jar${safeCount > 1 ? 's' : ''} · ₹${refund} refunded to Wallet!`);
  };

  const addWalletMoney = (amount: number, via: string) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + amount,
      walletTxns: [
        {
          id: `TXN-${Date.now()}`,
          date: 'Just now',
          title: `Added Money via ${via}`,
          category: 'Top-up',
          amount,
          type: 'credit',
        },
        ...prev.walletTxns,
      ],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `₹${amount} Added to Aqua Wallet`,
          message: `Instant top-up via ${via} successful. New balance: ₹${prev.walletBalance + amount}.`,
          timestamp: 'Just now',
          category: 'Payment',
          read: false,
          targetScreen: 'wallet',
        },
        ...prev.notifications,
      ],
    }));
    pushToast(`₹${amount} added to Aqua Wallet!`);
  };

  const unreadNotifCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    pushToast('All notifications marked as read', 'info');
  };

  const createComplaint: AppContextValue['createComplaint'] = (c) => {
    const newItem: SupportComplaint = {
      ...c,
      id: `CMP-${Math.floor(310 + Math.random() * 689)}`,
      createdAt: 'Just now',
      status: 'Open',
    };
    setState((prev) => ({
      ...prev,
      complaints: [newItem, ...prev.complaints],
    }));
    pushToast(`Ticket #${newItem.id} submitted. Team responds within 10 mins.`);
  };

  const sendChatMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: clean, time: now },
    ]);

    window.setTimeout(() => {
      let reply =
        'Thanks for reaching out! An Aqua Drop Care specialist has logged your query and will assist you immediately.';
      const lower = clean.toLowerCase();
      if (lower.includes('refund') || lower.includes('deposit')) {
        reply =
          'Your refundable jar deposit (₹150 per 20L jar) is credited instantly to your Aqua Wallet as soon as our rider scans your returned empty jar.';
      } else if (lower.includes('late') || lower.includes('where') || lower.includes('order')) {
        reply =
          'I checked your latest delivery — Karthik Gowda is en route from our Indiranagar Express Hub and expected at your door in ~6 minutes.';
      } else if (lower.includes('damage') || lower.includes('leak') || lower.includes('quality')) {
        reply =
          'We take hygiene very seriously! You can tap "Report Damaged Jar" below to trigger a free 20-minute replacement jar dispatch.';
      }
      setChatMessages((prev) => [
        ...prev,
        { id: `s-${Date.now()}`, sender: 'support', text: reply, time: now },
      ]);
    }, 650);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_PERSISTED);
    pushToast('Prototype data reset to fresh defaults', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        screenHistory,
        navigate,
        goBack,
        selectedCategoryId,
        setSelectedCategoryId,
        selectedProductId,
        setSelectedProductId,
        selectedOrderId,
        setSelectedOrderId,
        searchQuery,
        setSearchQuery,
        isScreenDrawerOpen,
        setIsScreenDrawerOpen,
        user: state.user,
        updateUser,
        loginUser,
        logoutUser,
        addresses: state.addresses,
        activeAddress,
        selectAddress,
        addAddress,
        deleteAddress,
        cart: state.cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        getCartQty,
        cartCount,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        cartTotals,
        checkoutDraft,
        updateCheckoutDraft,
        orders: state.orders,
        placeOrder,
        advanceOrderStatus,
        reorderFromOrder,
        subscriptions: state.subscriptions,
        createSubscription,
        toggleSubscriptionStatus,
        cancelSubscription,
        updateSubscriptionSchedule,
        jarsWithCustomer: state.jarsWithCustomer,
        jarsReturnedTotal: state.jarsReturnedTotal,
        refundableDeposit: state.refundableDeposit,
        jarRecords: state.jarRecords,
        requestJarPickup,
        completeJarReturn,
        walletBalance: state.walletBalance,
        cashbackTotal: state.cashbackTotal,
        referralRewardsTotal: state.referralRewardsTotal,
        promoCredits: state.promoCredits,
        walletTxns: state.walletTxns,
        addWalletMoney,
        notifications: state.notifications,
        unreadNotifCount,
        markNotificationRead,
        markAllNotificationsRead,
        complaints: state.complaints,
        createComplaint,
        chatMessages,
        sendChatMessage,
        toasts,
        pushToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
