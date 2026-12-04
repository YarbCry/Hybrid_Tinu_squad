import { Text, View } from 'react-native';

export default function DrawerHome() {
  return (
    <View className="flex-1 items-center justify-center bg-surface p-6">
      <Text className="text-2xl font-bold text-ink">Home page</Text>
      <Text className="mt-3 text-center text-muted">Open the side menu to change screens.</Text>
    </View>
  );
}
