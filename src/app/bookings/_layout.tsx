import { Stack } from 'expo-router/stack';

import { stackScreenOptions } from '@/constants/stack-options';

export default function BookingsStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'My bookings' }} />
    </Stack>
  );
}
