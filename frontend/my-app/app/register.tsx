import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View className="flex-1 bg-neutral-100 px-6 pt-16">
      <Pressable
        className="absolute left-6 top-14 z-10 h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white"
        onPress={() => router.push('/')}>
        <Ionicons name="arrow-back" size={22} color="#111111" />
      </Pressable>

      <View className="mb-5">
        <Text className="text-4xl font-extrabold text-neutral-900">Create Account</Text>
        <Text className="mt-2 text-sm text-neutral-600">Start your personalized workout plan.</Text>
      </View>

      <View className="rounded-2xl border border-neutral-200 bg-white p-5">
        <Text className="mb-1.5 text-xs font-semibold text-neutral-800">Full Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your name "
          placeholderTextColor="#8a8a8a"
          className="mb-3.5 h-12 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 text-neutral-900"
        />

        <Text className="mb-1.5 text-xs font-semibold text-neutral-800">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@example.com"
          placeholderTextColor="#8a8a8a"
          className="mb-3.5 h-12 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 text-neutral-900"
        />

        <Text className="mb-1.5 text-xs font-semibold text-neutral-800">Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="••••••••"
          placeholderTextColor="#8a8a8a"
          className="mb-3.5 h-12 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 text-neutral-900"
        />

        <Pressable className="mt-1 h-12 items-center justify-center rounded-xl bg-neutral-900">
          <Text className="text-base font-bold text-white">Register</Text>
        </Pressable>

        <View className="my-4 flex-row items-center">
          <View className="h-px flex-1 bg-neutral-200" />
          <Text className="mx-2.5 text-xs text-neutral-500">or continue with</Text>
          <View className="h-px flex-1 bg-neutral-200" />
        </View>

        <Pressable className="mb-2.5 h-12 flex-row items-center justify-center rounded-xl border border-neutral-300 bg-white">
          <Text className="mr-2.5 text-[15px] font-extrabold text-neutral-900">G</Text>
          <Text className="text-sm font-semibold text-neutral-800">Continue with Google</Text>
        </Pressable>

        <Pressable className="mb-2.5 h-12 flex-row items-center justify-center rounded-xl border border-neutral-300 bg-white">
          <Ionicons name="logo-apple" size={18} color="#151515" />
          <Text className="ml-2.5 text-sm font-semibold text-neutral-800">Continue with Apple</Text>
        </Pressable>

        <View className="mt-2.5 flex-row justify-center">
          <Text className="text-sm text-neutral-500">Already have an account? </Text>
          <Link href="/login" className="text-sm font-bold text-neutral-900">
            Login
          </Link>
        </View>
      </View>
    </View>
  );
}

