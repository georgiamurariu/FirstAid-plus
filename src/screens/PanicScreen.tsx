import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import AnimatedPressable from '../components/AnimatedPressable';
import ChoiceCard from '../components/ChoiceCard';
import EmergencyCTA from '../components/EmergencyCTA';
import Header from '../components/Header';
import StepCard from '../components/StepCard';
import Theme from '../components/theme';
import EmergencyFacade from '../services/EmergencyFacade';

const EMERGENCY_OPTIONS = [
  { id: 'unconscious', label: 'Unconscious person' },
  { id: 'bleeding', label: 'Bleeding' },
  { id: 'choking', label: 'Choking' },
  { id: 'burn', label: 'Burn' },
  { id: 'fracture', label: 'Fracture' },
  { id: 'poisoning', label: 'Poisoning' },
  { id: 'allergic', label: 'Allergic reaction' },
  { id: 'cardiac', label: 'Cardiac arrest' },
  { id: 'seizure', label: 'Seizure' },
  { id: 'other', label: 'Other / Unknown' },
];

type Step = {
  title: string;
  text: string;
};

const EMERGENCY_STEPS: Record<string, Step[]> = {
  unconscious: [
    { title: 'Make the area safe', text: 'Check for danger (traffic, fire, electricity). Do not put yourself at risk.' },
    { title: 'Check responsiveness', text: 'Shout: "Are you okay?" Gently tap shoulders.' },
    { title: 'Check breathing (max 10s)', text: 'Open airway (head tilt, chin lift). Look, listen, feel.' },
    { title: 'Call emergency services (112)', text: 'Call immediately if no response or abnormal breathing. Put phone on speaker.' },
    { title: 'Act based on breathing', text: 'Breathing → recovery position and monitor. Not breathing → start CPR.' },
  ],
  bleeding: [
    { title: 'Ensure safety', text: 'Protect yourself if possible.' },
    { title: 'Apply direct pressure', text: 'Use hands, cloth or bandage. Press firmly on the wound.' },
    { title: 'Elevate if possible', text: 'Raise the injured area above heart level.' },
    { title: 'Do NOT remove objects', text: 'If something is stuck, press around it—do not remove.' },
    { title: 'Call 112', text: 'Heavy bleeding, spurting blood, or bleeding not stopping.' },
  ],
  choking: [
    { title: 'If the person CAN cough', text: 'Encourage coughing. Do not interfere.' },
    { title: 'If cannot breathe or speak', text: 'Call 112 immediately.' },
    { title: 'Give 5 back blows', text: 'Deliver sharp blows between the shoulder blades.' },
    { title: 'Give 5 abdominal thrusts', text: 'Above the belly button, inward and upward.' },
    { title: 'Repeat 5 + 5', text: 'Until object clears or person collapses. If unconscious → start CPR.' },
  ],
  burn: [
    { title: 'Stop the burning', text: 'Remove from heat source.' },
    { title: 'Cool the burn', text: 'Cool with running water for 20 minutes.' },
    { title: 'Remove tight items', text: 'Remove rings, watches, clothing if not stuck.' },
    { title: 'Cover the burn', text: 'Use a clean, non-stick dressing or cling film.' },
    { title: 'Call 112 if', text: 'Burn is large, deep, or on face/hands/genitals.' },
  ],
  fracture: [
    { title: 'Keep person still', text: 'Do not move the injured area.' },
    { title: 'Immobilize', text: 'Support with splint or padding.' },
    { title: 'Apply cold pack', text: 'Reduce swelling (wrap ice in cloth).' },
    { title: 'Do NOT straighten', text: 'Do not try to straighten a deformed limb.' },
    { title: 'Call 112 if', text: 'Severe pain, deformity, or open fracture.' },
  ],
  poisoning: [
    { title: 'Remove source', text: 'Move away from the poison.' },
    { title: 'Check ABCs', text: 'Check breathing and consciousness.' },
    { title: 'Call 112 immediately', text: 'Inform dispatcher about substance if known.' },
    { title: 'Do NOT induce vomiting', text: 'Do not induce vomiting unless instructed.' },
    { title: 'If unconscious', text: 'Place in recovery position.' },
  ],
  allergic: [
    { title: 'Remove allergen', text: 'Remove allergen if possible.' },
    { title: 'Check breathing', text: 'Assess breathing and responsiveness.' },
    { title: 'Use epinephrine', text: 'If available, use EpiPen immediately.' },
    { title: 'Call 112', text: 'Call emergency services right away.' },
    { title: 'Lay person flat', text: 'Raise legs if dizzy; keep still.' },
  ],
  cardiac: [
    { title: 'Check responsiveness', text: 'Shout and check for response.' },
    { title: 'Call 112 immediately', text: 'Call for help and ask for an AED.' },
    { title: 'Start CPR', text: 'Push hard and fast in centre of chest. Rate 100–120/min.' },
    { title: 'Use AED', text: 'Attach AED as soon as available and follow prompts.' },
    { title: 'Continue', text: 'Continue until help arrives or person recovers.' },
  ],
  seizure: [
    { title: 'Protect from injury', text: 'Clear the area and cushion the head.' },
    { title: 'Do NOT restrain', text: 'Do not hold them down or place objects in the mouth.' },
    { title: 'Do NOT put anything in mouth', text: 'Never force items into mouth.' },
    { title: 'Time the seizure', text: 'If >5 minutes, call 112.' },
    { title: 'After seizure', text: 'Place in recovery position and monitor.' },
  ],
  other: [
    { title: 'Ensure safety', text: 'Make the scene safe for you and the casualty.' },
    { title: 'Check ABCs', text: 'Check responsiveness and breathing.' },
    { title: 'Call 112 if unsure', text: 'Call emergency services and follow dispatcher instructions.' },
    { title: 'Follow instructions', text: 'Follow dispatcher and stay with person if safe.' },
    { title: 'Reassure', text: 'Keep person calm and monitor vital signs.' },
  ],
};

const GLOBAL_DONTS = [
  'Do NOT leave the person alone',
  'Do NOT give food or drink',
  'Do NOT delay calling emergency services',
  'Do NOT panic — follow steps calmly',
];

export default function PanicScreen() {
  const navigation = useNavigation<any>();
  const [openId, setOpenId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const { width } = Dimensions.get('window');
  const H_PADDING = 20;
  const GAP = 12;
  const CARD_WIDTH = Math.round((width - H_PADDING * 2 - GAP) / 2);

  function openEmergency(id: string) {
    setOpenId(id);
    setStepIndex(0);
  }

  function closeModal() {
    setOpenId(null);
    setStepIndex(0);
  }

  const steps = openId ? EMERGENCY_STEPS[openId] ?? EMERGENCY_STEPS.other : [];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Panic mode" />
      <View style={{ paddingHorizontal: H_PADDING, paddingTop: 6 }}>
        <Text style={styles.subtitle}>What happened?</Text>
      </View>

      <FlatList
        data={EMERGENCY_OPTIONS}
        keyExtractor={(i) => i.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: GAP }}
        contentContainerStyle={{ paddingHorizontal: H_PADDING, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={{ width: CARD_WIDTH }}>
            <ChoiceCard title={item.label} onPress={() => openEmergency(item.id)} />
          </View>
        )}
      />

      <EmergencyCTA onMap={() => navigation.navigate('Hospitals')} onCall={() => EmergencyFacade.callEmergency()} />

      <Modal visible={!!openId} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeaderRowAccent}>
              <View style={styles.headerLeftRow}>
                <Ionicons name="alert-circle" size={26} color={Theme.Colors.textPrimary} />
                <Text style={styles.modalTitleAccent}>
                  {openId ? EMERGENCY_OPTIONS.find((e) => e.id === openId)?.label : ''}
                </Text>
              </View>

              <AnimatedPressable onPress={closeModal} accessibilityLabel="Close" style={{ padding: 6 }}>
                  <Ionicons name="close" size={24} color={Theme.Colors.textPrimary} />
                </AnimatedPressable>
            </View>

            <ScrollView style={styles.stepArea} contentContainerStyle={styles.stepContent}>
              <StepCard stepNumber={Math.min(stepIndex + 1, steps.length)} total={steps.length} title={steps[stepIndex]?.title || ''} text={steps[stepIndex]?.text || ''} />

              <View style={styles.controlsRow}>
                <AnimatedPressable
                  style={[styles.controlButton, stepIndex === 0 && styles.disabledButton]}
                  onPress={() => setStepIndex((s) => Math.max(0, s - 1))}
                  disabled={stepIndex === 0}
                >
                  <Text style={styles.controlText}>Prev</Text>
                </AnimatedPressable>

                <AnimatedPressable
                  style={styles.nextButton}
                  onPress={() => {
                    if (stepIndex < steps.length - 1) setStepIndex((s) => s + 1);
                    else closeModal();
                  }}
                >
                  <Text style={styles.nextButtonText}>
                    {stepIndex < steps.length - 1 ? 'Next' : 'Done'}
                  </Text>
                </AnimatedPressable>
              </View>

              <View style={styles.footerRow}>
                <View style={styles.donts}>
                  {GLOBAL_DONTS.map((d) => (
                    <Text key={d} style={styles.dontText} numberOfLines={1}>
                      • {d}
                    </Text>
                  ))}
                </View>

                <AnimatedPressable style={styles.callFloating} onPress={() => EmergencyFacade.callEmergency()}>
                  <Ionicons name="call" size={16} color={Theme.Colors.textPrimary} style={{ marginRight: 8 }} />
                  <Text style={styles.callFloatingText}>Call 112</Text>
                </AnimatedPressable>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.Colors.background },
  header: { padding: 20, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: Theme.Colors.textPrimary },
  subtitle: { fontSize: 16, color: Theme.Colors.primary, marginTop: 6 },

  list: { paddingHorizontal: 12, paddingBottom: 24 },
  row: { justifyContent: 'space-between', marginBottom: 12 },

  card: {
    backgroundColor: Theme.Colors.card,
    flex: 1,
    marginHorizontal: 8,
    minHeight: 96,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    minWidth: 140,
    borderLeftWidth: 4,
    borderLeftColor: Theme.Colors.primary,
    ...Theme.Shadows.card,
  },
  cardText: { color: Theme.Colors.textPrimary, fontSize: 16, fontWeight: '600', textAlign: 'center' },

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 14,
    borderTopWidth: 1,
    borderColor: Theme.Colors.border,
    backgroundColor: Theme.Colors.card,
  },
  bottomAction: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: Theme.Colors.primary,
    minWidth: 120,
    alignItems: 'center',
  },
  bottomActionText: { color: Theme.Colors.textPrimary, fontWeight: '700' },
  callAction: { backgroundColor: Theme.Colors.danger },
  callText: { color: Theme.Colors.textPrimary },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end', alignItems: 'center' },
  modal: {
    width: '100%',
    height: '68%',
    backgroundColor: Theme.Colors.card,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 0,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  modalHeaderRowAccent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Theme.Colors.primaryDark, paddingHorizontal: 16, paddingVertical: 12 },
  headerLeftRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modalTitleAccent: { fontSize: 18, fontWeight: '800', color: Theme.Colors.textPrimary, marginLeft: 12 },

  stepArea: { flex: 1, paddingHorizontal: 16, paddingTop: 14 },
  stepContent: { paddingBottom: 18 },
  stepCounter: { color: Theme.Colors.muted, marginBottom: 6 },
  stepTitle: { fontSize: 18, fontWeight: '700', color: Theme.Colors.textPrimary, marginBottom: 8 },
  stepText: { fontSize: 16, color: Theme.Colors.textPrimary, lineHeight: 22 },

  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  controlButton: {
    backgroundColor: Theme.Colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.Colors.border,
  },
  disabledButton: { opacity: 0.5 },
  controlText: { color: Theme.Colors.textPrimary, fontWeight: '600' },

  nextButton: {
    backgroundColor: Theme.Colors.primaryDark,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  nextButtonText: { color: Theme.Colors.textPrimary, fontWeight: '700' },

  footerRow: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 6 },
  donts: { flex: 1, paddingRight: 12 },
  dontText: { color: Theme.Colors.muted, fontSize: 12 },
  callFloating: {
    backgroundColor: Theme.Colors.danger,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 26,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  callFloatingText: { color: Theme.Colors.textPrimary, fontWeight: '800', fontSize: 14 },
});
