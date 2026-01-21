/// File: src/navigation/GuidesStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import GuideDetail from '../screens/Guides/GuideDetail';
import GuidesList from '../screens/Guides/GuidesList';

const Stack = createNativeStackNavigator();

export default function GuidesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GuidesList" component={GuidesList} />
      <Stack.Screen name="GuideDetail" component={GuideDetail} />
    </Stack.Navigator>
  );
}