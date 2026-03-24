import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: '#FAF7F2' },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="science" />
      <Stack.Screen name="isolation" />
      <Stack.Screen name="method" />
      <Stack.Screen name="procrastination" />
      <Stack.Screen name="step1" />
      <Stack.Screen name="step2" />
      <Stack.Screen name="step3" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}
