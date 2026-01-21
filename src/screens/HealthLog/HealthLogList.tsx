import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Theme from '../../components/theme';
import { loadIncidents } from '../../storage/healthLogStorage';
import { Incident } from '../../types/models';

export default function HealthLogList({ navigation }: any) {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    loadIncidents().then(setIncidents);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Health Log" showBack={false} rightAction={<Button title="Add" onPress={() => navigation.navigate('AddIncident')} variant="primary" />} />
      <FlatList
        data={incidents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12, paddingBottom: 28 }}
        renderItem={({item}) => (
          <Card style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.accentStripeContainer}>
                <View style={styles.accentStripe} />
              </View>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <View style={styles.iconWrap}>
                    <Ionicons name="pulse" size={18} color={Theme.Colors.primary} />
                  </View>
                  <Text style={styles.cardTitle}>{item.type}</Text>
                </View>

                {item.notes ? <Text style={styles.cardText}>{item.notes}</Text> : <Text style={styles.cardTextMuted}>No details</Text>}

                <Text style={styles.cardDate}>{new Date(item.date).toLocaleString?.() || item.date}</Text>
              </View>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.Colors.background },
  headerTop: { alignItems: 'center', paddingTop: 12, paddingBottom: 8 },
  addRect: { flexDirection: 'row', alignItems: 'center', backgroundColor: Theme.Colors.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, elevation: 3 },
  addRectText: { color: Theme.Colors.textPrimary, fontWeight: '800' },
  headerRow: { alignItems: 'center', paddingVertical: 6 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: Theme.Colors.textPrimary },
  headerSubtitle: { color: Theme.Colors.textSecondary, marginTop: 6 },
  card: { borderRadius: 12, padding: 0, marginBottom: 12, alignSelf: 'center', width: '100%', maxWidth: 820, overflow: 'hidden' },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  accentStripeContainer: { width: 12, alignItems: 'center', paddingVertical: 12, backgroundColor: 'transparent' },
  accentStripe: { width: 6, borderRadius: 6, backgroundColor: Theme.Colors.primary, height: '80%' },
  cardBody: { flex: 1, padding: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  iconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: Theme.Colors.surface, alignItems: 'center', justifyContent: 'center', marginRight: 10, borderWidth: 1, borderColor: Theme.Colors.border },
  cardTitle: { fontWeight: '800', color: Theme.Colors.textPrimary, fontSize: 16 },
  cardText: { color: Theme.Colors.textPrimary, marginTop: 6 },
  cardTextMuted: { color: Theme.Colors.muted },
  cardDate: { marginTop: 8, color: Theme.Colors.muted, fontSize: 12 }
});
