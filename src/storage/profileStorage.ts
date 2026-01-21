import AsyncStorage from '@react-native-async-storage/async-storage';
import { MedicalProfile } from '../types/models';

const PROFILE_KEY = '@app_medical_profile';

export async function saveProfile(profile: MedicalProfile) {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn('Failed to save profile', e);
    throw e;
  }
}

export async function loadProfile(): Promise<MedicalProfile | null> {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MedicalProfile;
  } catch (e) {
    console.warn('Failed to load profile', e);
    return null;
  }
}

export async function clearProfile() {
  try {
    await AsyncStorage.removeItem(PROFILE_KEY);
  } catch (e) {
    console.warn('Failed to clear profile', e);
  }
}
