import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, Text } from 'react-native';

export default function TabsDemoLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6C3BFF',
        tabBarInactiveTintColor: '#5B5B66',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#1B1B1F' },
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleStyle: { color: '#1B1B1F' },
        sceneStyle: { backgroundColor: '#DFF3E6' },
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
