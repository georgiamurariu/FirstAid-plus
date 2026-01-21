import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Image, Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AnimatedPressable from '../../components/AnimatedPressable';
import Header from '../../components/Header';
import Theme from '../../components/theme';
import { loadGuides } from '../../services/jsonLoader';
import { Guide } from '../../types/models';

const tabs = ['Overview', 'Steps', 'Video', 'Quiz'];

// lightweight suggestion list for common procedures — YouTube IDs
const VIDEO_SUGGESTIONS: Record<string, { id: string; title: string }[]> = {
  unconscious: [
    { id: 'm6Pi7h3MZ2k', title: 'Basic CPR & Recovery Position' },
  ],
  bleeding: [
    { id: 'K6JZ7k5s1a4', title: 'Stop Bleeding — Direct Pressure' },
  ],
  choking: [
    { id: 'g1Vn3m8r9K0', title: 'Heimlich Maneuver (Choking)' },
  ],
  burn: [
    { id: 'xBv1j2kL5p0', title: 'First Aid for Burns' },
  ],
  fracture: [
    { id: 'q3Pp2r9c4d1', title: 'Immobilising a Fracture' },
  ],
};

export default function GuideDetail() {
  const route = useRoute();
  const navigation = useNavigation();
  const { guideId, fallbackTitle, inlineGuide } = route.params as {
    guideId?: string;
    fallbackTitle?: string;
    inlineGuide?: Guide;
  };
  const [selectedTab, setSelectedTab] = useState('Overview');
  const [currentGuide, setCurrentGuide] = useState<Guide | null>(inlineGuide ?? null);
  const [loading, setLoading] = useState(!inlineGuide);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  

  useEffect(() => {
    if (inlineGuide) {
      setCurrentGuide(inlineGuide);
      setLoading(false);
      return;
    }

    let mounted = true;
    setLoading(true);
    loadGuides()
      .then((guides: Guide[]) => {
        if (!mounted) return;
        const guide = guideId ? guides.find((g: Guide) => g.id === guideId) || null : null;
        setCurrentGuide(guide);
      })
      .catch((e) => {
        console.warn('Failed loading guides in GuideDetail', e);
        setCurrentGuide(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [guideId, inlineGuide]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!currentGuide) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundTitle}>Guide not available</Text>
        <Text style={styles.notFoundText}>
          {fallbackTitle ? `${fallbackTitle} — no detailed guide available.` : 'This guide could not be found.'}
        </Text>

        <AnimatedPressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back</Text>
        </AnimatedPressable>
      </View>
    );
  }

  const renderOverview = () => (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 12 }}>
      <AnimatedPressable style={styles.overviewCard}>
        <Text style={styles.sectionTitle}>What is it?</Text>
        <Text style={styles.sectionText}>{currentGuide.overviewText || ''}</Text>
      </AnimatedPressable>

      <AnimatedPressable style={styles.overviewCard}>
        <Text style={styles.sectionTitle}>When to use it</Text>
        {(currentGuide.whenToUse || []).map((item: any, idx: number) => (
          <View key={idx} style={styles.overviewListItem}>
            <Text style={styles.listBullet}>•</Text>
            <Text style={styles.listItemText}>{item}</Text>
          </View>
        ))}
      </AnimatedPressable>

      <AnimatedPressable style={styles.overviewCard}>
        <Text style={styles.sectionTitle}>When NOT to use it</Text>
        {(currentGuide.whenNotToUse || []).map((item: any, idx: number) => (
          <View key={`not-${idx}`} style={styles.overviewListItem}>
            <Text style={styles.listBullet}>•</Text>
            <Text style={styles.listItemText}>{item}</Text>
          </View>
        ))}
      </AnimatedPressable>
    </ScrollView>
  );

  const renderSteps = () => (
      <FlatList
      data={currentGuide.steps || []}
      contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 24 }}
      renderItem={({ item }) => (
        <AnimatedPressable style={styles.stepCard}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: Theme.Colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Text style={{ color: Theme.Colors.textPrimary, fontWeight: '800' }}>{item.stepNumber}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>{item.title}</Text>
              <Text style={styles.stepDescription}>{item.description}</Text>
            </View>
          </View>
        </AnimatedPressable>
      )}
      keyExtractor={(item) => String(item.stepNumber)}
    />
  );

  const renderVideo = () => (
    <View style={{ paddingHorizontal: 12, paddingBottom: 24 }}>
      {/* Prefer explicit guide.videoIds if provided, otherwise try title-based suggestions */}
      {(() => {
        const vids: { id: string; title: string }[] = [];
        if ((currentGuide as any).videoIds && Array.isArray((currentGuide as any).videoIds)) {
          for (const v of (currentGuide as any).videoIds) vids.push({ id: String(v), title: '' });
        }

        if (vids.length === 0) {
          const key = (currentGuide.id || currentGuide.title || '').toString().toLowerCase();
          for (const k of Object.keys(VIDEO_SUGGESTIONS)) {
            if (key.includes(k)) {
              vids.push(...VIDEO_SUGGESTIONS[k]);
            }
          }
        }

        if (vids.length === 0) {
          return (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>{currentGuide.videoText || 'Instructional video coming soon.'}</Text>
            </View>
          );
        }

        return vids.map((v) => {
          const thumb = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
          const url = `https://www.youtube.com/watch?v=${v.id}`;
          return (
            <AnimatedPressable key={v.id} style={styles.videoCard} onPress={() => Linking.openURL(url)} accessibilityLabel={`Open video ${v.title}`}>
              <Image source={{ uri: thumb }} style={styles.videoThumb} />
              <View style={styles.videoMeta}>
                <Text style={styles.videoTitle}>{v.title || 'Watch video'}</Text>
                <Text style={styles.videoHint}>Open in YouTube</Text>
              </View>
            </AnimatedPressable>
          );
        });
      })()}
    </View>
  );

  const renderQuiz = () => {
    const qlist = currentGuide.quiz || [];
    if (qlist.length === 0) {
      return (
        <View style={styles.placeholderContainer}>
          <Text style={styles.placeholderText}>What is the first action you should take?</Text>
          <Text style={styles.placeholderText}>When should you call emergency services?</Text>
        </View>
      );
    }

    const current = qlist[quizIndex];

    function next() {
      setQuizIndex((i) => Math.min(i + 1, qlist.length - 1));
      setSelectedOption(null);
    }

    function prev() {
      setQuizIndex((i) => Math.max(i - 1, 0));
      setSelectedOption(null);
    }

    return (
      <View style={styles.quizContainer}>
        <AnimatedPressable style={styles.flashCard}>
          <Text style={styles.flashTitle}>Question {quizIndex + 1} of {qlist.length}</Text>
          <Text style={styles.flashText} numberOfLines={6}>
            {current.q || ''}
          </Text>

          {/* Multiple-choice options (fixed order: correct first, then distractors) */}
          {(() => {
            const correct = current.a || '';
            const otherAnswers = qlist.map((qq: any) => qq.a).filter((a: any) => a && a !== correct);
            const options = [correct, ...otherAnswers.slice(0, 4)];

            return (
              <View style={{ width: '100%', marginTop: 12 }}>
                {options.map((opt, i) => {
                  const isSelected = selectedOption === i;
                  const isCorrect = opt === correct;
                  return (
                    <AnimatedPressable
                      key={i}
                      style={[
                        styles.optionButton,
                        isSelected && styles.optionSelected,
                        isSelected && (isCorrect ? styles.optionCorrect : styles.optionWrong),
                      ]}
                      onPress={() => setSelectedOption(i)}
                      disabled={false}
                    >
                      <Text style={styles.optionText}>{opt}</Text>
                    </AnimatedPressable>
                  );
                })}
              </View>
            );
          })()}
        </AnimatedPressable>

        <View style={styles.flashFooter}>
          <AnimatedPressable style={styles.navButton} onPress={prev} disabled={quizIndex === 0}>
            <Text style={[styles.navButtonText, quizIndex === 0 && styles.disabledText]}>Prev</Text>
          </AnimatedPressable>

          <View style={{ width: 12 }} />

          <AnimatedPressable style={styles.navButton} onPress={next} disabled={quizIndex === qlist.length - 1 || selectedOption === null}>
            <Text style={[styles.navButtonText, (quizIndex === qlist.length - 1 || selectedOption === null) && styles.disabledText]}>Next</Text>
          </AnimatedPressable>
        </View>
        
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={currentGuide.title} />
      <View style={styles.tabMenu}>
        {tabs.map((tab) => (
          <AnimatedPressable
            key={tab}
            style={[styles.tabButton, selectedTab === tab && styles.activeTabButton]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabButtonText, selectedTab === tab && styles.activeTabButtonText]}>
              {tab}
            </Text>
          </AnimatedPressable>
        ))}
      </View>
      <View style={styles.contentContainer}>
        {selectedTab === 'Overview' && renderOverview()}
        {selectedTab === 'Steps' && renderSteps()}
        {selectedTab === 'Video' && renderVideo()}
        {selectedTab === 'Quiz' && renderQuiz()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.Colors.background, padding: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: Theme.Colors.primary },
  menuIcon: { fontSize: 24, color: Theme.Colors.primary },

  tabMenu: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, gap: 8 },
  tabButton: { flex: 1, paddingVertical: 10, paddingHorizontal: 8, borderRadius: Theme.Radii.md, backgroundColor: Theme.Colors.surface, borderWidth: 1, borderColor: Theme.Colors.border, alignItems: 'center', marginHorizontal: 4 },
  activeTabButton: { backgroundColor: Theme.Colors.primary, borderColor: Theme.Colors.primary },
  tabButtonText: { fontSize: 15, color: Theme.Colors.textSecondary, fontWeight: '700' },
  activeTabButtonText: { color: Theme.Colors.textPrimary },

  contentContainer: { flex: 1 },

  sectionTitle: { fontSize: 18, fontWeight: '700', color: Theme.Colors.textPrimary, marginBottom: 8 },
  sectionText: { fontSize: 16, color: Theme.Colors.textPrimary, marginBottom: 12 },
  listItem: { fontSize: 16, color: Theme.Colors.textPrimary, marginBottom: 6 },
  overviewCard: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  stepCard: {
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.lg,
    padding: 14,
    marginBottom: 12,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: Theme.Colors.border,
    ...Theme.Shadows.card,
  },
  overviewListItem: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 6 },
  listBullet: { color: Theme.Colors.primary, marginRight: 8, fontSize: 14, lineHeight: 20 },
  listItemText: { flex: 1, color: Theme.Colors.textPrimary, fontSize: 15 },

  stepContainer: { marginBottom: 14 },
  stepTitle: { fontSize: 16, fontWeight: '700', color: Theme.Colors.textPrimary },
  stepDescription: { fontSize: 15, color: Theme.Colors.textPrimary },

  videoCard: { flexDirection: 'row', backgroundColor: Theme.Colors.card, borderRadius: Theme.Radii.md, overflow: 'hidden', marginBottom: 12, alignItems: 'center', borderWidth: 1, borderColor: Theme.Colors.border },
  videoThumb: { width: 140, height: 78, resizeMode: 'cover' },
  videoMeta: { padding: 12, flex: 1 },
  videoTitle: { color: Theme.Colors.textPrimary, fontWeight: '800', marginBottom: 6 },
  videoHint: { color: Theme.Colors.muted, fontSize: 12 },

  placeholderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 16, color: Theme.Colors.textPrimary },

  quizItem: { marginBottom: 12 },
  quizQ: { fontSize: 16, fontWeight: '700', color: Theme.Colors.textPrimary },
  quizA: { fontSize: 15, color: Theme.Colors.textPrimary },
  quizContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
  flashCard: {
    width: '100%',
    maxWidth: 640,
    backgroundColor: Theme.Colors.card,
    borderRadius: Theme.Radii.md,
    padding: 20,
    alignItems: 'flex-start',
    ...Theme.Shadows.card,
  },
  flashTitle: { fontSize: 14, color: Theme.Colors.primary, fontWeight: '700', marginBottom: 8 },
  flashText: { fontSize: 18, color: Theme.Colors.textPrimary, lineHeight: 24, marginBottom: 8 },
  flashFlipHint: { fontSize: 12, color: Theme.Colors.muted, alignSelf: 'flex-end' },
  flashFooter: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 12, paddingHorizontal: 6 },
  navButton: { paddingVertical: 8, paddingHorizontal: 16 },
  navButtonText: { color: Theme.Colors.primary, fontWeight: '700' },
  disabledText: { opacity: 0.35 },
  saveButton: { backgroundColor: Theme.Colors.surface, paddingHorizontal: 18, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: Theme.Colors.border },
  saveButtonActive: { backgroundColor: Theme.Colors.primaryDark },
  saveButtonText: { color: Theme.Colors.primary, fontWeight: '700' },
  /* seeAnswer / answerBox removed per user request */
  optionButton: { backgroundColor: Theme.Colors.surface, paddingVertical: 12, paddingHorizontal: 14, borderRadius: Theme.Radii.sm, borderWidth: 1, borderColor: Theme.Colors.border, marginBottom: 10, minHeight: 50, justifyContent: 'center' },
  optionText: { color: Theme.Colors.textPrimary },
  optionSelected: { borderColor: Theme.Colors.primary, ...Theme.Shadows.glow },
  optionCorrect: { borderColor: Theme.Colors.success, backgroundColor: Theme.Colors.successBackground },
  optionWrong: { borderColor: Theme.Colors.danger, backgroundColor: Theme.Colors.errorBackground },

  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 18, color: Theme.Colors.textPrimary },

  notFoundContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  notFoundTitle: { fontSize: 22, fontWeight: '700', color: Theme.Colors.textPrimary, marginBottom: 12 },
  notFoundText: { color: Theme.Colors.primary, textAlign: 'center', marginBottom: 20, fontSize: 16 },
  backButton: { backgroundColor: Theme.Colors.primaryDark, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  backButtonText: { color: Theme.Colors.textPrimary, fontWeight: '700' }
});

