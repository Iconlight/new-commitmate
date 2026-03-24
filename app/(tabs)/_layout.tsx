import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useColorScheme } from '@/components/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: '#FAF7F2' }}>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: '#FF2D78',
            tabBarInactiveTintColor: '#8B4513',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#FAF7F2',
              borderBottomColor: '#E6DCCF',
            },
            headerTitleStyle: {
              color: '#2C1810',
              fontWeight: '900',
              letterSpacing: 2,
              fontSize: 18,
            },
            tabBarStyle: {
              position: 'absolute',
              bottom: 24,
              left: 20,
              right: 20,
              height: 64,
              borderRadius: 32,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderTopWidth: 0,
              elevation: 5,
              paddingBottom: 0,
              overflow: 'hidden',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 12,
            },
            tabBarBackground: () => (
              <BlurView
                intensity={80}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
            ),
            tabBarShowLabel: false,
          }}>
          <Tabs.Screen
            name="index"
            options={{
              title: 'SQUAD',
              tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-group" size={28} color={color} />,
            }}
          />
          <Tabs.Screen
            name="calendar"
            options={{
              title: 'CALENDAR',
              tabBarIcon: ({ color }) => <MaterialCommunityIcons name="calendar-month" size={28} color={color} />,
            }}
          />
          <Tabs.Screen
            name="feed"
            options={{
              title: 'FEED',
              tabBarIcon: ({ color }) => <MaterialCommunityIcons name="view-stream" size={28} color={color} />,
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: 'PROFILE',
              tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-circle" size={28} color={color} />,
            }}
          />
        </Tabs>
      </View>
    </SafeAreaProvider>
  );
}
