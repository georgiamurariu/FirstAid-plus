import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Theme from '../../components/theme';
import { saveIncident } from '../../storage/healthLogStorage';

export default function AddIncident({ navigation }: any) {
  const [type, setType] = useState('');
  const [notes, setNotes] = useState('');
  const [typeOpen, setTypeOpen] = useState(false);

  const INCIDENT_TYPES = [
    'Fall',
    'Head injury',
    'Bleeding',
    'Burn',
    'Fracture',
    'Allergic reaction',
    'Other',
  ];

  const onSave = async () => {
    if (!type.trim()) {
      Alert.alert('Please add a type for the incident');
      return;
    }
    await saveIncident({ type: type.trim(), notes: notes.trim() });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Add Incident" />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.help}>Quickly log what happened so you can track and share details later.</Text>

        <Card>
          <Text style={styles.label}>Incident type</Text>

          <TouchableOpacity style={styles.dropdownRow} onPress={() => setTypeOpen((v) => !v)} activeOpacity={0.8}>
            <Text style={[styles.inputText, !type && styles.placeholderText]}>{type || 'Select incident type'}</Text>
            <Text style={styles.chev}>▾</Text>
          </TouchableOpacity>

          {typeOpen && (
            <View style={styles.dropdownList}>
              {INCIDENT_TYPES.map((t) => (
                <TouchableOpacity key={t} onPress={() => { setType(t); setTypeOpen(false); }} style={styles.dropdownItem} activeOpacity={0.8}>
                  <Text style={styles.dropdownItemText}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Card>

        <Card>
          <Text style={styles.label}>Notes (optional)</Text>
          <TextInput placeholder="Details..." placeholderTextColor={Theme.Colors.muted} value={notes} onChangeText={setNotes} style={[styles.input, styles.textArea, { color: Theme.Colors.textPrimary }]} multiline />
        </Card>

        <Button title="Save Incident" onPress={onSave} variant="primary" disabled={!type.trim()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: Theme.Colors.background, flex: 1 },
  heading: { fontSize: 22, fontWeight: '900', color: Theme.Colors.textPrimary, marginBottom: 6 },
  help: { color: Theme.Colors.textSecondary, marginBottom: 12 },
  label: { color: Theme.Colors.primary, fontWeight: '700', marginBottom: 6 },
  input: { backgroundColor: Theme.Colors.card, borderRadius: 10, padding: 12, borderWidth: 1, borderColor: Theme.Colors.border, marginBottom: 12 },
  textArea: { minHeight: 120, textAlignVertical: 'top' },
  saveButton: { backgroundColor: Theme.Colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 12, elevation: 3 },
  saveButtonDisabled: { backgroundColor: Theme.Colors.disabled },
  saveButtonText: { color: Theme.Colors.textPrimary, fontWeight: '800' },
  dropdown: { backgroundColor: Theme.Colors.card, borderRadius: 10, padding: 12, borderWidth: 1, borderColor: Theme.Colors.border, marginBottom: 8 },
  inputText: { color: Theme.Colors.textPrimary },
  placeholderText: { color: Theme.Colors.muted },
  dropdownList: { backgroundColor: Theme.Colors.card, borderRadius: 10, borderWidth: 1, borderColor: Theme.Colors.border, overflow: 'hidden', marginBottom: 12 },
  dropdownItem: { paddingVertical: 12, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: Theme.Colors.background },
  dropdownItemText: { color: Theme.Colors.textPrimary },
  dropdownRow: { backgroundColor: Theme.Colors.surface, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: Theme.Colors.border, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chev: { color: Theme.Colors.muted, marginLeft: 8 },
});
