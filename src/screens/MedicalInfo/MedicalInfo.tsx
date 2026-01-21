import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../../components/Card';
import FormField from '../../components/FormField';
import Header from '../../components/Header';
import SecondaryButton from '../../components/SecondaryButton';
import Theme from '../../components/theme';
import { loadProfile } from '../../storage/profileStorage';

export default function MedicalInfo() {
  const navigation: any = useNavigation();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      const p = await loadProfile();
      setProfile(p);
    });
    return unsub;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Header title="Medical Info" rightAction={<SecondaryButton title={profile ? 'Edit' : 'Create'} onPress={() => navigation.navigate('EditProfile')} />} />

      <View style={styles.content}>
        <Card>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}><Ionicons name="person-circle-outline" size={20} color={Theme.Colors.primary} /></View>
            <Text style={styles.sectionTitle}>Personal info</Text>
          </View>
          <FormField label="Name">
            <Text style={styles.valueText}>{profile?.name ?? '—'}</Text>
          </FormField>
          <FormField label="Blood type">
            <Text style={styles.valueText}>{profile?.bloodType ?? '—'}</Text>
          </FormField>
        </Card>

        <Card>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}><Ionicons name="medkit-outline" size={18} color={Theme.Colors.accent} /></View>
            <Text style={styles.sectionTitle}>Medical conditions</Text>
          </View>
          {(profile?.conditions?.length ?? 0) > 0 ? (
            profile.conditions.map((c: string) => <Text key={c} style={styles.valueText}>{c}</Text>)
          ) : (
            <Text style={styles.placeholder}>No conditions added</Text>
          )}
        </Card>

        <Card>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}><Ionicons name="warning-outline" size={18} color={Theme.Colors.accent} /></View>
            <Text style={styles.sectionTitle}>Allergies</Text>
          </View>
          {(profile?.allergies?.length ?? 0) > 0 ? (
            profile.allergies.map((a: string) => <Text key={a} style={styles.valueText}>{a}</Text>)
          ) : (
            <Text style={styles.placeholder}>No allergies listed</Text>
          )}
        </Card>

        <Card>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}><Ionicons name="call-outline" size={18} color={Theme.Colors.primary} /></View>
            <Text style={styles.sectionTitle}>Emergency contact</Text>
          </View>
          <FormField label="Contact">
            <Text style={styles.valueText}>{profile?.emergencyContact?.name ?? '—'}</Text>
            <Text style={styles.valueText}>{profile?.emergencyContact?.phone ?? '—'}</Text>
          </FormField>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.Colors.background,
    paddingTop: Theme.Spacing.large,
  },
  content: { padding: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  headerLeft: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 10, backgroundColor: Theme.Colors.surface, borderWidth: 1, borderColor: Theme.Colors.border },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Theme.Colors.textPrimary,
  },
  valueText: {
    fontSize: 15,
    color: Theme.Colors.textSecondary,
    marginBottom: 6,
  },
  placeholder: { color: Theme.Colors.muted, fontStyle: 'italic' },
});