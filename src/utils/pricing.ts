import { brand } from '@/config/brand';

export function deliveryFor(subtotal: number) {
  const { freeDeliveryThreshold, deliveryFee } = brand.delivery;
  if (subtotal <= 0) return 0;
  return subtotal >= freeDeliveryThreshold ? 0 : deliveryFee;
}

export function amountToFreeDelivery(subtotal: number) {
  return Math.max(0, brand.delivery.freeDeliveryThreshold - subtotal);
}
