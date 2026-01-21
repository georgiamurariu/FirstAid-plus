import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import EditProfile from '../screens/MedicalInfo/EditProfile';
import MedicalInfo from '../screens/MedicalInfo/MedicalInfo';

const Stack = createNativeStackNavigator();

export default function MedicalInfoStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MedicalInfoMain" component={MedicalInfo} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
    </Stack.Navigator>
  );
}
