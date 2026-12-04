import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Pressable, Text } from 'react-native';

export default function DrawerDemoLayout() {
  return (
    <Drawer screenOptions={{
      drawerActiveTintColor: '#007aff',
      drawerInactiveTintColor: '#3a3a3c',
      drawerStyle: { backgroundColor: '#FFFFFF' },
      headerStyle: { backgroundColor: '#FFFFFF' },
      headerTitleStyle: { color: '#1c1c1e' },
      sceneStyle: { backgroundColor: '#f2f2f7' },
      headerRight: () => (
        <Pressable accessibilityRole="button" onPress={() => router.dismissTo('/')} className="mr-4 px-2 py-3">
          <Text className="font-semibold text-accent">Back to Lessons</Text>
        </Pressable>
      ),
    }}>
      <Drawer.Screen name="index" options={{ title: 'Home', drawerLabel: 'Home' }} />
      <Drawer.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
  );
}
