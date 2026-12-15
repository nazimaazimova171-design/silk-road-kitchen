import { Stack } from 'expo-router/stack';

import { stackScreenOptions } from '@/constants/stack-options';

export default function HomeStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Silk Road Kitchen' }} />
      <Stack.Screen name="book" options={{ title: 'Book a table' }} />
      <Stack.Screen name="pre-order" options={{ title: 'Pre-order' }} />
      <Stack.Screen
        name="confirmed"
        options={{
          title: 'Booking confirmed',
          headerBackVisible: false,
          headerLeft: () => null,
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
