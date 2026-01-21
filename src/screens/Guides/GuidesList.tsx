// filepath: src/screens/Guides/GuidesList.tsx
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import {
    Dimensions,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Theme from '../../components/theme';
import { callEmergency } from '../../services/emergencyCall';
import { loadGuides } from '../../services/jsonLoader';
import { Guide } from '../../types/models';
import { RootStackParamList } from '../../types/navigation';

const { width } = Dimensions.get('window');
const H_PADDING = 16;
const GAP = 12;
const CARD_WIDTH = Math.round((width - H_PADDING * 2 - GAP) / 2);
const CARD_HEIGHT = 120;

// main Learn-mode categories
const CATEGORIES: { key: string; title: string }[] = [
    { key: 'Basic', title: 'BASIC' },
    { key: 'Trauma', title: 'TRAUMA' },
    { key: 'Medical', title: 'MEDICAL' },
];

// fallback items (used when no loaded guide assigned)
const FALLBACK_ITEMS: Record<string, string[]> = {
    Basic: [
        'Recovery position',
        'CPR Basics',
        'Unconscious person',
        'Choking',
        'Cardiac arrest',
    ],
    Trauma: ['Bleeding', 'Fractures', 'Burns', 'Sprains', 'Head injury'],
    Medical: ['Allergies', 'Asthma', 'Diabetic emergencies', 'Poisoning', 'Seizure'],
};

// mapping of panic-style terms to main categories (used for assignment)
const PANIC_TERM_TO_MAIN: Record<string, string> = {
    unconscious: 'Basic',
    'unconscious person': 'Basic',
    bleeding: 'Trauma',
    choking: 'Basic',
    burn: 'Trauma',
    burns: 'Trauma',
    fracture: 'Trauma',
    fractures: 'Trauma',
    poisoning: 'Medical',
    poison: 'Medical',
    allergic: 'Medical',
    allergy: 'Medical',
    'allergic reaction': 'Medical',
    cardiac: 'Basic',
    'cardiac arrest': 'Basic',
    seizure: 'Medical',
    heimlich: 'Basic',
    cpr: 'Basic',
    recovery: 'Basic',
    other: 'Basic',
};

function slugify(s: string) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

function normalizeText(s?: string) {
    return (s || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

type CardData = { id?: string; title: string; isFallback?: boolean };

export default function GuidesList() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [guides, setGuides] = useState<Guide[]>([]);
    const [query, setQuery] = useState('');

    useEffect(() => {
        let mounted = true;
        loadGuides()
            .then((data) => {
                if (mounted) setGuides(data || []);
            })
            .catch((e) => {
                console.warn('Failed loading guides', e);
                if (mounted) setGuides([]);
            });
        return () => {
            mounted = false;
        };
    }, []);

    // lookup map title -> id for quick resolution (helps fallback cards open GuideDetail when guide exists)
    const titleToId = useMemo(() => {
        const map: Record<string, string> = {};
        for (const g of guides) {
            const nt = normalizeText(g.title);
            if (nt) map[nt] = g.id;
            if (Array.isArray(g.keywords)) {
                for (const k of g.keywords) {
                    const kk = normalizeText(k);
                    if (kk && !map[kk]) map[kk] = g.id;
                }
            }
        }
        return map;
    }, [guides]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return guides;
        return guides.filter((g) => {
            const title = (g.title || '').toLowerCase();
            const inTitle = title.includes(q);
            const inKeywords = (g.keywords || []).some((k) => k.toLowerCase().includes(q));
            const inOverview = (g.overviewText || '').toLowerCase().includes(q);
            return inTitle || inKeywords || inOverview;
        });
    }, [guides, query]);

    // Assign each loaded guide to exactly one main category.
    const assignedByCategory = useMemo(() => {
        const map: Record<string, CardData[]> = {};
        const assignedIds = new Set<string>();
        const seenTitles = new Set<string>();

        // initialize
        CATEGORIES.forEach((c) => (map[c.key] = []));

        const mainKeys = CATEGORIES.map((c) => c.key);
        const loweredPanicTerms = Object.keys(PANIC_TERM_TO_MAIN);

        // 1) explicit category field
        for (const g of filtered) {
            const gCat = (g.category || '').trim();
            if (gCat) {
                const matchKey = mainKeys.find((k) => k.toLowerCase() === gCat.toLowerCase());
                if (matchKey && !assignedIds.has(g.id)) {
                    map[matchKey].push({ id: g.id, title: g.title });
                    assignedIds.add(g.id);
                    seenTitles.add((g.title || '').trim().toLowerCase());
                }
            }
        }

        // 2) panic-term mapping
        for (const g of filtered) {
            if (assignedIds.has(g.id)) continue;
            const titleLower = (g.title || '').toLowerCase();
            const keywordsLower = (g.keywords || []).map((k) => k.toLowerCase());
            let placed = false;
            for (const t of loweredPanicTerms) {
                if (titleLower.includes(t) || keywordsLower.some((k) => k.includes(t))) {
                    const main = PANIC_TERM_TO_MAIN[t];
                    if (main && !assignedIds.has(g.id)) {
                        map[main].push({ id: g.id, title: g.title });
                        assignedIds.add(g.id);
                        seenTitles.add((g.title || '').trim().toLowerCase());
                        placed = true;
                        break;
                    }
                }
            }
            if (placed) continue;
        }

        // 3) remaining -> try category keywords or default Basic
        for (const g of filtered) {
            if (assignedIds.has(g.id)) continue;
            const titleLower = (g.title || '').toLowerCase();
            const keywordsLower = (g.keywords || []).map((k) => k.toLowerCase());
            let placed = false;
            for (const main of mainKeys) {
                const term = main.toLowerCase();
                if (titleLower.includes(term) || keywordsLower.some((k) => k.includes(term))) {
                    map[main].push({ id: g.id, title: g.title });
                    assignedIds.add(g.id);
                    seenTitles.add((g.title || '').trim().toLowerCase());
                    placed = true;
                    break;
                }
            }
            if (!placed && !assignedIds.has(g.id)) {
                map['Basic'].push({ id: g.id, title: g.title });
                assignedIds.add(g.id);
                seenTitles.add((g.title || '').trim().toLowerCase());
            }
        }

        // 4) dedupe titles within each category
        for (const k of mainKeys) {
            const kept: CardData[] = [];
            for (const card of map[k]) {
                const t = (card.title || '').trim().toLowerCase();
                if (!kept.some((c) => (c.title || '').trim().toLowerCase() === t)) kept.push(card);
            }
            map[k] = kept;
        }

        // 5) fill empty categories with fallback items — but resolve IDs if guide exists
        for (const k of mainKeys) {
            if ((map[k] || []).length === 0) {
                const fallback = FALLBACK_ITEMS[k] ?? [k];
                const cards: CardData[] = [];
                for (const t of fallback) {
                    const tl = t.trim().toLowerCase();
                    if (seenTitles.has(tl)) continue;
                    const resolvedId = titleToId[normalizeText(t)];
                    cards.push({ id: resolvedId, title: t, isFallback: true });
                    seenTitles.add(tl);
                }
                map[k] = cards;
            }
        }

        // 6) ensure no duplicate card titles across categories (first occurrence kept)
        const globalSeen = new Set<string>();
        for (const k of mainKeys) {
            map[k] = map[k].filter((card) => {
                const tl = (card.title || '').trim().toLowerCase();
                if (globalSeen.has(tl)) return false;
                globalSeen.add(tl);
                return true;
            });
        }

        return map;
    }, [filtered, titleToId]);

    function navigateToGuideId(guideId: string) {
        navigation.navigate('GuideDetail' as any, { guideId });
    }

    function resolveAndOpen(title: string) {
        const norm = normalizeText(title);
        // existing search logic...
        let found =
            guides.find((g) => normalizeText(g.title) === norm) ??
            guides.find((g) => (g.keywords || []).map(normalizeText).includes(norm));

        if (!found) {
            found =
                guides.find((g) => normalizeText(g.title).includes(norm)) ??
                guides.find((g) => norm.includes(normalizeText(g.title)));
        }

        if (!found) {
            found = guides.find((g) =>
                (g.keywords || []).map(normalizeText).some((k) => k.includes(norm) || norm.includes(k))
            );
        }

        if (!found) {
            const words = norm.split(' ').filter(Boolean);
            if (words.length > 0) {
                found = guides.find((g) => {
                    const gTitle = normalizeText(g.title);
                    return words.some((w) => gTitle.includes(w) || (g.keywords || []).some((k) => normalizeText(k).includes(w)));
                });
            }
        }

        if (found) {
            navigateToGuideId(found.id);
            return;
        }

        // create a lightweight inline guide so GuideDetail can render immediately
        const inlineId = slugify(title);
        const inlineGuide: Guide = {
            id: inlineId,
            title: title,
            overviewText: '',
            steps: [],
            keywords: [],
            category: (PANIC_TERM_TO_MAIN[normalizeText(title)] as any) || 'Basic',
            whenToUse: [],
            // add other optional fields if your Guide type expects them
        } as Guide;

        // navigate passing inlineGuide — GuideDetail will prefer inlineGuide over loading
        navigation.navigate('GuideDetail' as any, { guideId: inlineId, inlineGuide, fallbackTitle: title });
    }

    const renderCardFromData = (card: CardData) => (
        <TouchableOpacity
                style={styles.card}
                onPress={() => (card.id ? navigateToGuideId(card.id) : resolveAndOpen(card.title))}
                accessibilityLabel={`Open guide ${card.title}`}
                activeOpacity={0.85}
            >
                <Text numberOfLines={2} style={styles.cardTitle}>
                    {card.title}
                </Text>
            </TouchableOpacity>
    );

    const renderCategory = ({ item }: { item: { key: string; title: string } }) => {
        const cards = assignedByCategory[item.key] || [];
        return (
            <View style={styles.categoryContainer}>
                <Text style={styles.categoryTitle}>{item.title}</Text>
                <FlatList
                    data={cards}
                    keyExtractor={(c) => c.id ?? c.title}
                    renderItem={({ item: c }) => renderCardFromData(c)}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    contentContainerStyle={styles.gridContent}
                    scrollEnabled={false}
                />
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
                <Header title="Learn mode" showBack={false} />

                <View style={styles.searchWrapper}>
                    <Input
                        placeholder="Search procedures..."
                        placeholderTextColor={Theme.Colors.muted}
                        value={query}
                        onChangeText={setQuery}
                        style={styles.searchInput}
                        accessibilityLabel="Search procedures"
                    />
                </View>

            <FlatList
                data={CATEGORIES}
                keyExtractor={(c) => c.key}
                renderItem={renderCategory}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={callEmergency}
                accessibilityLabel="Call emergency 112"
                activeOpacity={0.85}
            >
                <Text style={styles.fabText}>112</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: H_PADDING,
        paddingTop: 12,
        paddingBottom: 8,
    },
    hamburger: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: 'transparent',
    },
    headerTexts: { alignItems: 'center', flex: 1 },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: Theme.Colors.textPrimary,
    },

    searchWrapper: {
        paddingHorizontal: H_PADDING,
        paddingVertical: 10,
    },
    searchInput: {
        backgroundColor: Theme.Colors.surface,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        color: Theme.Colors.textPrimary,
        borderWidth: 1,
        borderColor: Theme.Colors.border,
    },

    listContent: {
        paddingBottom: 140,
        paddingTop: 8,
    },

    categoryContainer: {
        marginBottom: 20,
        paddingHorizontal: H_PADDING,
    },
    categoryTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: Theme.Colors.primary,
        marginBottom: 12,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },

    gridContent: {
        paddingBottom: 4,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: GAP,
    },

    card: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        backgroundColor: Theme.Colors.card,
        borderRadius: Theme.Radii.lg,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
        ...Theme.Shadows.card,
        elevation: 6,
        borderLeftWidth: 6,
        borderLeftColor: Theme.Colors.primary,
    },
    cardTitle: {
        color: Theme.Colors.textPrimary,
        fontSize: 18,
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: 22,
    },

    fab: {
        position: 'absolute',
        right: 18,
        bottom: 28,
        backgroundColor: Theme.Colors.danger,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
    },
    fabText: {
        color: Theme.Colors.textPrimary,
        fontWeight: '800',
        fontSize: 16,
    },
});
