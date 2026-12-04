import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, Text } from 'react-native';

export default function TabsDemoLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007aff',
        tabBarInactiveTintColor: '#8e8e93',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#d1d1d6' },
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleStyle: { color: '#1c1c1e' },
        sceneStyle: { backgroundColor: '#f2f2f7' },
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
