/// File: src/navigation/HospitalsStack.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HospitalDetail from '../screens/Hospitals/HospitalDetail';
import HospitalsList from '../screens/Hospitals/HospitalsList';
import HospitalsMap from '../screens/Hospitals/HospitalsMap';

const Stack = createNativeStackNavigator();

export default function HospitalsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HospitalsList" component={HospitalsList} />
      <Stack.Screen name="HospitalDetail" component={HospitalDetail} />
      <Stack.Screen name="HospitalsMap" component={HospitalsMap} />
    </Stack.Navigator>
  );
}