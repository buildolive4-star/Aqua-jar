import heroWaterDelivery from '../assets/images/hero_water_delivery_1796108012557.jpg';
import onboardingFreshWater from '../assets/images/onboarding_fresh_water_1796108012443.jpg';
import productJar20l from '../assets/images/product_jar_20l_1796108014458.jpg';
import productCan5l10l from '../assets/images/product_can_5l_10l_1796108015919.jpg';
import productBottlePack from '../assets/images/product_bottle_pack_1796108016929.jpg';
import productPremiumMineral from '../assets/images/product_premium_mineral_1796108017730.jpg';

export const APP_IMAGES = {
  hero: heroWaterDelivery,
  onboarding: onboardingFreshWater,
  jar20: productJar20l,
  can10: productCan5l10l,
  bottlePack: productBottlePack,
  premiumMineral: productPremiumMineral,
} as const;

export type ProductImageKey = 'jar20' | 'can10' | 'bottlePack' | 'premiumMineral';
