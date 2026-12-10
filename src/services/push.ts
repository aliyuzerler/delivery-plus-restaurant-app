import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { apiDelete, apiPost } from '@/services/api';
import { getSessionSnapshot, subscribeSession } from '@/services/session';

/**
 * Faz 5.5 (#229): push registration for this install, mirroring the owner's decision that a
 * notification must never reach the wrong user:
 * - the token is requested only after the user granted permission, and only when signed in;
 * - it is registered on the backend per signed-in user (the server upserts by the globally
 *   unique token, so a re-login on the same device moves the push to the new user);
 * - it is unregistered on sign-out, so the next owner of the device is not pushed the
 *   previous user's order updates;
 * - a foreground notification shows as an alert (the default would be silent on Android).
 */

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

/** Registers (or re-registers after a re-login) this install for pushes; silent on any refusal. */
export async function registerForPushNotifications(): Promise<void> {
  if (!Device.isDevice) return; // simulators/emulators get no push tokens
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('orders', {
      name: 'Sipariş bildirimleri',
      importance: Notifications.AndroidImportance.HIGH,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PRIVATE,
    });
  }
  const existing = await Notifications.getPermissionsAsync();
  let granted = existing.granted;
  if (!granted && existing.canAskAgain) {
    granted = (await Notifications.requestPermissionsAsync()).granted;
  }
  if (!granted) return;
  // The Expo push token (ExponentPushToken[...]): it addresses the install through Expo's
  // push service, which is what notification-service's Expo provider sends to.
  const token = (await Notifications.getExpoPushTokenAsync()).data;
  await apiPost('/api/notifications/devices', { token, platform: Platform.OS }, true);
}

/** Unregisters on sign-out; the backend answers {removed:false} quietly for unknown tokens. */
export async function unregisterForPushNotifications(token: string): Promise<void> {
  await apiDelete('/api/notifications/devices', { token }, true);
}

/** The token of this install, or null when none was minted yet (or a simulator). */
export async function currentPushToken(): Promise<string | null> {
  if (!Device.isDevice) return null;
  try {
    return (await Notifications.getExpoPushTokenAsync()).data;
  } catch {
    return null;
  }
}

/** A tapped notification routes to the notifications screen. */
export function notificationTarget(): '/notifications' {
  return '/notifications';
}
