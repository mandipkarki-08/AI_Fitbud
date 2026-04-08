import { ReactNode } from 'react';
import { Text, View } from 'react-native';

type ScreenShellProps = {
  title: string;
  subtitle: string;
  children?: ReactNode;
};

export function ScreenShell({ title, subtitle, children }: ScreenShellProps) {
  return (
    <View className="flex-1 bg-neutral-100 px-6 pt-16">
      <Text className="text-3xl font-extrabold text-neutral-900">{title}</Text>
      <Text className="mt-2 text-sm text-neutral-600">{subtitle}</Text>
      {children}
    </View>
  );
}

