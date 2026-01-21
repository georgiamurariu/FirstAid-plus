import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';
import Theme from '../../components/theme';
import { loadHospitals } from '../../services/jsonLoader';
import { Hospital } from '../../types/models';

export default function HospitalDetail({ route }: any) {
  const { id } = route.params;
  const [hospital, setHospital] = useState<Hospital | null>(null);

  useEffect(() => {
    loadHospitals().then((h) => setHospital(h.find(x => x.id === id) || null));
  }, [id]);

  if (!hospital) return <SafeAreaView><Text>Loading...</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{hospital.name}</Text>
      {hospital.address ? <Text style={styles.text}>{hospital.address}</Text> : null}
      {hospital.phone ? <Text style={styles.text}>Phone: {hospital.phone}</Text> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: Theme.Colors.background, flex: 1 },
  title: { fontSize: 20, fontWeight: '800', color: Theme.Colors.textPrimary },
  text: { marginTop: 8, color: Theme.Colors.textPrimary },
});
