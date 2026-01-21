/// File: src/screens/LandingScreen.tsx
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedPressable from '../components/AnimatedPressable';
import Theme from '../components/theme';

const START_SECONDS = 5;

export default function LandingScreen() {
  const navigation = useNavigation<any>();
  const intervalRef = useRef<number | null>(null);
  const [seconds, setSeconds] = useState<number>(START_SECONDS);
  const navigatedRef = useRef(false);

  useEffect(() => {
    // start countdown
    intervalRef.current = (setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          // stop and navigate once
          clearInterval(intervalRef.current as any);
          intervalRef.current = null;
          if (!navigatedRef.current) {
            navigatedRef.current = true;
            navigation.replace('MainTabs', { screen: 'Panic' });
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000) as unknown) as number;

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current as any);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cancelAndNavigate = (tabName: string) => {
    if (navigatedRef.current) return;
    navigatedRef.current = true;
    if (intervalRef.current) {
      clearInterval(intervalRef.current as any);
      intervalRef.current = null;
    }
    navigation.replace('MainTabs', { screen: tabName });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FIRST AID APP+</Text>

      <Text style={styles.subtitle}>Panic mode will open automatically in</Text>

      <Text style={styles.countdown}>{seconds}</Text>

      <AnimatedPressable style={styles.primaryButton} onPress={() => cancelAndNavigate('Guides')}>
        <Text style={styles.buttonText}>Open Learn Mode</Text>
      </AnimatedPressable>

      <AnimatedPressable style={styles.secondaryButton} onPress={() => cancelAndNavigate('HealthLog')}>
        <Text style={styles.buttonText}>My Medical Info</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    color: Theme.Colors.textPrimary,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 8,
    color: Theme.Colors.textSecondary,
  },
  countdown: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 32,
    color: Theme.Colors.textPrimary,
  },
  primaryButton: {
    backgroundColor: Theme.Colors.primary,
    paddingVertical: 16,
    borderRadius: 30,
    width: '80%',
    marginBottom: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    backgroundColor: Theme.Colors.accent,
    paddingVertical: 16,
    borderRadius: 30,
    width: '80%',
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: Theme.Colors.textPrimary,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
