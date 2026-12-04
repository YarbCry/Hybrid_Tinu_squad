import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

export default function ImportCard({ children }: { children: ReactNode }) {
  return <View className="gap-4 rounded-none border-[3px] border-line bg-surface p-5">{children}</View>;
}

export function ImportNote({ label, code }: { label: string; code: string }) {
  return (
    <View className="gap-1">
      <Text className="font-semibold text-ink">{label}</Text>
      <Text selectable className="font-mono text-soft">{code}</Text>
    </View>
  );
}
