import { beforeEach, describe, expect, it, vi } from 'vitest';

import { registerForPushNotifications, unregisterForPushNotifications } from './push';
import * as api from '@/services/api';

/**
 * Faz 5.5 (#229): the push client — what reaches the backend, and the owner's rule that a
 * refusal (no permission, not a device) must stay silent.
 */

vi.mock('expo-device', () => ({ isDevice: true }));
vi.mock('expo-notifications', () => ({
  setNotificationHandler: vi.fn(),
  setNotificationChannelAsync: vi.fn(),
  getPermissionsAsync: vi.fn(),
  requestPermissionsAsync: vi.fn(),
  getExpoPushTokenAsync: vi.fn(),
  AndroidImportance: { HIGH: 4 },
  AndroidNotificationVisibility: { PRIVATE: 1 },
}));
vi.mock('react-native', () => ({ Platform: { OS: 'ios' } }));

const notifications = vi.mocked(await import('expo-notifications'));

describe('registerForPushNotifications', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(api, 'apiPost').mockResolvedValue(undefined);
    vi.spyOn(api, 'apiDelete').mockResolvedValue(undefined);
  });

  it('registers the Expo token after a granted permission', async () => {
    notifications.getPermissionsAsync.mockResolvedValue({ granted: true } as never);
    notifications.getExpoPushTokenAsync.mockResolvedValue({ data: 'ExponentPushToken[t1]' } as never);

    await registerForPushNotifications();

    expect(api.apiPost).toHaveBeenCalledWith('/api/notifications/devices', { token: 'ExponentPushToken[t1]', platform: 'ios' }, true);
  });

  it('stays silent when the user denied permission and cannot be asked again', async () => {
    notifications.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: false } as never);

    await registerForPushNotifications();

    expect(notifications.requestPermissionsAsync).not.toHaveBeenCalled();
    expect(api.apiPost).not.toHaveBeenCalled();
  });

  it('does not register when the permission prompt is refused', async () => {
    notifications.getPermissionsAsync.mockResolvedValue({ granted: false, canAskAgain: true } as never);
    notifications.requestPermissionsAsync.mockResolvedValue({ granted: false } as never);

    await registerForPushNotifications();

    expect(api.apiPost).not.toHaveBeenCalled();
  });
});

describe('unregisterForPushNotifications', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(api, 'apiPost').mockResolvedValue(undefined);
    vi.spyOn(api, 'apiDelete').mockResolvedValue(undefined);
  });

  it('sends the token in the DELETE body', async () => {
    await unregisterForPushNotifications('ExponentPushToken[t1]');
    expect(api.apiDelete).toHaveBeenCalledWith('/api/notifications/devices', { token: 'ExponentPushToken[t1]' }, true);
  });
});
