import AsyncStorage from '@react-native-async-storage/async-storage';
import { Incident } from '../types/models';

const KEY = 'firstaid_incidents_v1';

function generateId() {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

export async function loadIncidents(): Promise<Incident[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Incident[]) : [];
  } catch (e) {
    console.warn('loadIncidents error', e);
    return [];
  }
}

export async function saveIncident(data: Partial<Incident>) {
  const list = await loadIncidents();
  const newItem: Incident = {
    id: data.id || generateId(),
    date: data.date || new Date().toISOString(),
    type: (data as any).type || 'manual',
    notes: data.notes || ''
  };
  list.unshift(newItem);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
