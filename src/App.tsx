/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { NavigationShell } from './components/NavigationShell';
import { ToastContainer } from './components/ToastContainer';

// All 20 Connected AQUA DROP Screens
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { AuthScreen } from './screens/AuthScreen';
import { LocationScreen } from './screens/LocationScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { ProductListingScreen } from './screens/ProductListingScreen';
import { ProductDetailsScreen } from './screens/ProductDetailsScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { OrderHistoryScreen } from './screens/OrderHistoryScreen';
import { SubscriptionsScreen } from './screens/SubscriptionsScreen';
import { EmptyJarsScreen } from './screens/EmptyJarsScreen';
import { WalletScreen } from './screens/WalletScreen';
import { OffersScreen } from './screens/OffersScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SupportScreen } from './screens/SupportScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'splash':
      return <SplashScreen />;
    case 'onboarding':
      return <OnboardingScreen />;
    case 'auth':
      return <AuthScreen />;
    case 'location':
      return <LocationScreen />;
    case 'home':
      return <HomeScreen />;
    case 'categories':
      return <CategoriesScreen />;
    case 'products':
      return <ProductListingScreen />;
    case 'product-details':
      return <ProductDetailsScreen />;
    case 'cart':
      return <CartScreen />;
    case 'checkout':
      return <CheckoutScreen />;
    case 'payment':
      return <PaymentScreen />;
    case 'tracking':
      return <OrderTrackingScreen />;
    case 'orders':
      return <OrderHistoryScreen />;
    case 'subscriptions':
      return <SubscriptionsScreen />;
    case 'empty-jars':
      return <EmptyJarsScreen />;
    case 'wallet':
      return <WalletScreen />;
    case 'offers':
      return <OffersScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'profile':
      return <ProfileScreen />;
    case 'support':
      return <SupportScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <NavigationShell>
        <ScreenRouter />
      </NavigationShell>
      <ToastContainer />
    </AppProvider>
  );
}
