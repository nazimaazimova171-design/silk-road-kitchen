import { Stack } from 'expo-router/stack';

import { stackScreenOptions } from '@/constants/stack-options';

export default function MenuStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Menu' }} />
      <Stack.Screen name="[id]" options={{ title: 'Dish details' }} />
    </Stack>
  );
}
