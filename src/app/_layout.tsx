import { Tabs } from 'expo-router/js-tabs';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { ColorValue } from 'react-native';

import { Colors } from '@/constants/theme';
import { BookingProvider } from '@/state/booking-context';

// Tab bar: Home · Menu · My bookings. Every tab has its own stack of screens,
// so the tab bar stays visible on every screen (as in docs/wireframes/).
export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.textMuted,
          tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
          tabBarStyle: { height: 72, paddingTop: 6, paddingBottom: 10, backgroundColor: Colors.card },
        }}>
        <Tabs.Screen
          name="(home)"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <TabIcon ios="house.fill" android="home" color={color} />,
          }}
        />
        <Tabs.Screen
          name="menu"
          options={{
            title: 'Menu',
            tabBarIcon: ({ color }) => (
              <TabIcon ios="fork.knife" android="restaurant_menu" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="bookings"
          options={{
            title: 'My bookings',
            tabBarIcon: ({ color }) => (
              <TabIcon ios="calendar" android="event_note" color={color} />
            ),
          }}
        />
      </Tabs>
    </BookingProvider>
  );
}

type TabIconProps = {
  ios: 'house.fill' | 'fork.knife' | 'calendar';
  android: 'home' | 'restaurant_menu' | 'event_note';
  color: ColorValue;
};

function TabIcon({ ios, android, color }: TabIconProps) {
  return <SymbolView name={{ ios, android, web: android }} tintColor={color} size={28} />;
}
