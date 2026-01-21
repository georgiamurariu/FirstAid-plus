/// File: src/navigation/HealthLogStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AddIncident from '../screens/HealthLog/AddIncident';
import HealthLogList from '../screens/HealthLog/HealthLogList';

const Stack = createNativeStackNavigator();

export default function HealthLogStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HealthLogList" component={HealthLogList} />
      <Stack.Screen name="AddIncident" component={AddIncident} />
    </Stack.Navigator>
  );
}