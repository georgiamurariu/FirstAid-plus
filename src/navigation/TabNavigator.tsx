import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Theme from '../components/theme';
import PanicScreen from '../screens/PanicScreen';
import GuidesStack from './GuidesStack';
import HealthLogStack from './HealthLogStack';
import HospitalsStack from './HospitalsStack';
import MedicalInfoStack from './MedicalInfoStack';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }: { route: any }) => ({
        headerShown: false,
        tabBarActiveTintColor: Theme.Colors.primary,
        tabBarInactiveTintColor: Theme.Colors.muted,
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 12 },
        tabBarStyle: {
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
          backgroundColor: Theme.Colors.card,
          borderTopWidth: 0,
          elevation: 8,
        },
        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
          let iconName: any = 'ellipse-outline';

          if (route.name === 'Panic') {
            iconName = 'alert-circle-outline';
          } else if (route.name === 'Guides') {
            iconName = 'book-outline';
          } else if (route.name === 'Hospitals') {
            iconName = 'medkit-outline';
          } else if (route.name === 'HealthLog') {
            iconName = 'clipboard-outline';
          } else if (route.name === 'MedicalInfo') {
            iconName = 'information-circle-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Panic"
        component={PanicScreen}
        options={{ title: 'Panic' }}
      />
      <Tab.Screen
        name="Guides"
        component={GuidesStack}
        options={{ title: 'Guides' }}
      />
      <Tab.Screen
        name="Hospitals"
        component={HospitalsStack}
        options={{ title: 'Hospitals' }}
      />
      <Tab.Screen
        name="HealthLog"
        component={HealthLogStack}
        options={{ title: 'Health Log' }}
      />
      <Tab.Screen
        name="MedicalInfo"
        component={MedicalInfoStack}
        options={{ title: 'Info' }}
      />
    </Tab.Navigator>
  );
}
