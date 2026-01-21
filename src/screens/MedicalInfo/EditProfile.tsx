import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../../components/Button';
import SecondaryButton from '../../components/SecondaryButton';
import Theme from '../../components/theme';
import { loadProfile, saveProfile } from '../../storage/profileStorage';
import { MedicalProfile } from '../../types/models';

export default function EditProfile({ navigation }: any) {
  const [name, setName] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [allergies, setAllergies] = useState('');
  const [conditions, setConditions] = useState('');
  const [emName, setEmName] = useState('');
  const [emPhone, setEmPhone] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const p = await loadProfile();
      if (p) {
        setName(p.name || '');
        setBloodType(p.bloodType || '');
        setAllergies((p.allergies || []).join(', '));
        setConditions((p.conditions || []).join(', '));
        setEmName(p.emergencyContact?.name || '');
        setEmPhone(p.emergencyContact?.phone || '');
      }
    })();
  }, []);

  const onSave = async () => {
    const profile: MedicalProfile = {
      name: name.trim() || '—',
      bloodType: bloodType.trim() || undefined,
      allergies: allergies.split(',').map(s => s.trim()).filter(Boolean),
      conditions: conditions.split(',').map(s => s.trim()).filter(Boolean),
      emergencyContact: emName.trim() || emPhone.trim() ? { name: emName.trim(), phone: emPhone.trim() } : undefined,
    };
    await saveProfile(profile);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }}>
        <Text style={styles.heading}>Create / Edit Profile</Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={[styles.input, focused === 'name' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="Jane Doe"
          placeholderTextColor={Theme.Colors.muted}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
        />

        <Text style={styles.label}>Blood type</Text>
        <TextInput
          value={bloodType}
          onChangeText={setBloodType}
          style={[styles.input, focused === 'blood' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="A+, O-, etc."
          placeholderTextColor={Theme.Colors.muted}
          onFocus={() => setFocused('blood')}
          onBlur={() => setFocused(null)}
        />

        <Text style={styles.label}>Allergies (comma separated)</Text>
        <TextInput
          value={allergies}
          onChangeText={setAllergies}
          style={[styles.input, focused === 'allergies' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="Peanuts, Penicillin"
          placeholderTextColor={Theme.Colors.muted}
          onFocus={() => setFocused('allergies')}
          onBlur={() => setFocused(null)}
        />

        <Text style={styles.label}>Medical conditions (comma separated)</Text>
        <TextInput
          value={conditions}
          onChangeText={setConditions}
          style={[styles.input, focused === 'conditions' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="Asthma, Diabetes"
          placeholderTextColor={Theme.Colors.muted}
          onFocus={() => setFocused('conditions')}
          onBlur={() => setFocused(null)}
        />

        <Text style={styles.subHeading}>Emergency contact</Text>
        <Text style={styles.label}>Name</Text>
        <TextInput
          value={emName}
          onChangeText={setEmName}
          style={[styles.input, focused === 'emName' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="Contact name"
          placeholderTextColor={Theme.Colors.muted}
          onFocus={() => setFocused('emName')}
          onBlur={() => setFocused(null)}
        />
        <Text style={styles.label}>Phone</Text>
        <TextInput
          value={emPhone}
          onChangeText={setEmPhone}
          style={[styles.input, focused === 'emPhone' && styles.inputFocus, { color: Theme.Colors.textPrimary }]}
          placeholder="+40 7xx xxx xxx"
          placeholderTextColor={Theme.Colors.muted}
          keyboardType="phone-pad"
          onFocus={() => setFocused('emPhone')}
          onBlur={() => setFocused(null)}
        />

        <View style={styles.buttonRow}>
          <SecondaryButton title="Cancel" onPress={() => navigation.goBack()} style={styles.cancelBtn} />
          <Button title="Save" onPress={onSave} style={styles.saveBtn} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.Colors.background, padding: 16 },
  heading: { fontSize: 20, fontWeight: '900', color: Theme.Colors.textPrimary, marginBottom: 12 },
  subHeading: { fontSize: 16, fontWeight: '800', color: Theme.Colors.primary, marginTop: 12 },
  label: { color: Theme.Colors.primary, fontWeight: '700', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: Theme.Colors.card, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: Theme.Colors.border },
  inputFocus: { borderColor: Theme.Colors.primary, ...Theme.Shadows.glow },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  cancelBtn: { flex: 1, marginRight: 12, paddingVertical: 12 },
  saveBtn: { flex: 1, paddingVertical: 12 },
  saveButtonText: { color: Theme.Colors.textPrimary, fontWeight: '900' },
});
