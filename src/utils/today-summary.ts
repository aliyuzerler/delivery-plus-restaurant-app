import { tn } from '@/i18n/core';

/**
 * "3 orders" on the board's today summary (#27). Through tn() so Turkish gets its one/other forms
 * instead of an English word glued to the number.
 */
export function todayOrdersLabel(orders: number): string {
  return tn(orders, '{count} order', '{count} orders');
}
