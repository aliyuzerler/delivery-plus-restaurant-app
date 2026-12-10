import { Redirect, Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';

import { BrandColors } from '@/constants/theme';
import { signOut } from '@/services/api';
import { useAuthSession } from '@/services/session';
import { OWNER_ROLE } from '@/utils/order-status';

export default function AppLayout() {
  const { hydrated, session } = useAuthSession();
  const router = useRouter();
  const notAnOwner = Boolean(session && session.user.role !== OWNER_ROLE);

  // Faz 5.5 (#229): a tapped "new order" push lands on the kitchen board — the screen the
  // order needs. Consumed once per tap, so re-renders do not re-navigate.
  const lastResponse = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (lastResponse) router.push('/');
  }, [lastResponse, router]);

  useEffect(() => {
    // Sign-in already refuses other roles; this covers a session stored by an older build or another app.
    if (notAnOwner) void signOut();
  }, [notAnOwner]);

  if (!hydrated) {
    return null;
  }

  if (!session || notAnOwner) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: BrandColors.background } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="onboarding" />
    </Stack>
  );
}
