import { Text, View } from 'react-native';

type InfoCardProps = {
  label: string;
  value: string;
};

export function InfoCard({ label, value }: InfoCardProps) {
  return (
    <View className="mt-6 rounded-3xl border border-white/80 bg-white/80 p-5">
      <Text className="text-sm text-neutral-600">{label}</Text>
      <Text className="mt-1 text-3xl font-black text-neutral-900">{value}</Text>
    </View>
  );
}

