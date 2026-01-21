import React, { useEffect, useState } from 'react';
import { Linking, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from '../../components/AnimatedPressable';
import HospitalCard from '../../components/HospitalCard';
import Theme from '../../components/theme';
import { Hospital } from '../../types/models';

type HospitalWithDistance = Hospital & { distanceKm?: number };

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function HospitalsList({ navigation }: any) {
  const [region, setRegion] = useState<any | null>(null);
  // defensive lazy require for react-native-maps to avoid crashes in environments
  // where native module isn't installed (Expo managed / web dev). If missing,
  // we'll render a non-fatal fallback UI.
  let MapViewComp: any = null;
  let MarkerComp: any = null;
  let PROVIDER_GOOGLE: any = null;
  try {
    // require inside component so bundler doesn't throw at module evaluation time
    // when native module isn't available.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const maps = require('react-native-maps');
    MapViewComp = maps.default || maps.MapView || maps;
    MarkerComp = maps.Marker || maps;
    PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
  } catch (e) {
    MapViewComp = null;
    MarkerComp = null;
    PROVIDER_GOOGLE = null;
  }

  // center the map around the CLUJ_HOSPITALS set
  useEffect(() => {
    if (CLUJ_HOSPITALS.length === 0) return;
    const latAvg = CLUJ_HOSPITALS.reduce((s, h) => s + (h.location?.lat ?? 0), 0) / CLUJ_HOSPITALS.length;
    const lngAvg = CLUJ_HOSPITALS.reduce((s, h) => s + (h.location?.lng ?? 0), 0) / CLUJ_HOSPITALS.length;
    setRegion({ latitude: latAvg, longitude: lngAvg, latitudeDelta: 0.08, longitudeDelta: 0.08 });
  }, []);

  const CLUJ_HOSPITALS: HospitalWithDistance[] = [
    { id: 'cluj-1', name: 'Spitalul Clinic Județean de Urgență Cluj-Napoca', address: 'Str. Clinicilor 3-5, Cluj-Napoca', phone: '+40 264 123 456', location: { lat: 46.770439, lng: 23.588044 } },
    { id: 'cluj-2', name: 'Spitalul Clinic de Boli Infecțioase Cluj-Napoca', address: 'Str. Moților 1, Cluj-Napoca', phone: '+40 264 234 567', location: { lat: 46.769, lng: 23.587 } },
    { id: 'cluj-3', name: 'Spitalul Clinic Municipal Cluj-Napoca', address: 'Calea Mănăștur 12, Cluj-Napoca', phone: '+40 264 345 678', location: { lat: 46.761, lng: 23.558 } },
    { id: 'cluj-4', name: 'Spitalul de Copii Cluj-Napoca', address: 'Str. Clinicilor 2, Cluj-Napoca', phone: '+40 264 456 789', location: { lat: 46.7695, lng: 23.5875 } },
    { id: 'cluj-5', name: 'Spitalul de Recuperare Cluj-Napoca', address: 'Str. Recuperării 10, Cluj-Napoca', phone: '+40 264 567 890', location: { lat: 46.772, lng: 23.595 } },
  ];

  function openMapsFor(lat: number, lng: number, label?: string) {
    const q = `${lat},${lng}`;
    const name = label ? encodeURIComponent(label) : '';
    const url = `https://www.google.com/maps/search/?api=1&query=${q}${name ? `%20(${name})` : ''}`;
    Linking.openURL(url).catch((e) => console.warn('Failed to open maps', e));
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text style={{ color: Theme.Colors.primary, fontWeight: '800', fontSize: 16, marginBottom: 8, textAlign: 'center' }}>Hospitals in Cluj-Napoca</Text>
        </View>

        {region ? (
          MapViewComp ? (
            <MapViewComp
              provider={PROVIDER_GOOGLE}
              style={styles.map}
              initialRegion={region}
              showsUserLocation
            >
              {CLUJ_HOSPITALS.map((h) => (h.location ? (
                <MarkerComp
                  key={h.id}
                  coordinate={{ latitude: h.location.lat, longitude: h.location.lng }}
                  title={h.name}
                  description={h.address}
                />
              ) : null))}
            </MapViewComp>
          ) : (
            <View style={[styles.map, { alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={{ color: Theme.Colors.muted }}>Map unavailable in this environment</Text>
            </View>
          )
        ) : null}

        <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
          {CLUJ_HOSPITALS.map((item) => (
            <View key={item.id} style={{ marginBottom: 12 }}>
              <HospitalCard name={item.name} address={item.address} distance={undefined} onPress={() => {}} />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 8, marginTop: 8 }}>
                <AnimatedPressable onPress={() => openMapsFor(item.location!.lat, item.location!.lng, item.name)} style={{ paddingHorizontal: 12, paddingVertical: 8, backgroundColor: Theme.Colors.surface, borderRadius: 12, borderWidth: 1, borderColor: Theme.Colors.border }}>
                  <Text style={{ color: Theme.Colors.primary, fontWeight: '700' }}>Open in Maps</Text>
                </AnimatedPressable>
              </View>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.Colors.background },
  map: { height: 200, width: '100%', marginBottom: 12 },
});
