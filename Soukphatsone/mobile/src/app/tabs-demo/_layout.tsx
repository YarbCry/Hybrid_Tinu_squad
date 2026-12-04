import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, Text } from 'react-native';

export default function TabsDemoLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#D81B7A',
        tabBarInactiveTintColor: '#8A5F7E',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#F6C9DA' },
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleStyle: { color: '#3B1030' },
        sceneStyle: { backgroundColor: '#FFF0F6' },
        headerRight: () => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.dismissTo('/')}
            className="mr-4 px-2 py-3">
            <Text className="font-semibold text-accent">Back to Lessons</Text>
          </Pressable>
        ),
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
