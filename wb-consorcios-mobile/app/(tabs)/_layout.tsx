
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const PURPLE = '#5426B8';
const MUTED = '#A5A1AD';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: PURPLE,
        tabBarInactiveTintColor: MUTED,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 67,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EEEAF4',
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 7,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home-outline"
              color={typeof color === 'string' ? color : MUTED}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="clientes"
        options={{
          title: 'Clientes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="people-outline"
              color={typeof color === 'string' ? color : MUTED}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="propostas"
        options={{
          title: 'Propostas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="document-text-outline"
              color={typeof color === 'string' ? color : MUTED}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="comissoes"
        options={{
          title: 'Comissões',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="wallet-outline"
              color={typeof color === 'string' ? color : MUTED}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Conta',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              color={typeof color === 'string' ? color : MUTED}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}

