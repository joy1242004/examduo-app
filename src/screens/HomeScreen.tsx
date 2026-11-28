import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CourseCard from '../components/CourseCard';
import {
  categories,
  courses,
  heroFlashCards,
  selectionYears,
  selectionsByExam,
  Course,
  HeroFlashCard,
} from '../data/courses';
import { colors, radius, shadow, spacing } from '../theme';
import type { RootStackParamList } from '../navigation/types';

const heroAvatar = require('../../assets/hero-avatar.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 24; // 12px padding on each side

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectionTab, setSelectionTab] = useState<'JEE Main' | 'JEE Advanced'>('JEE Main');
  const [selectionYear, setSelectionYear] = useState(2026);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroScrollRef = useRef<any>(null);
  const timerRef = useRef<any>(null);

  // Auto-cycle through the 3 hero flash cards every 4 seconds
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setHeroIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % heroFlashCards.length;
        heroScrollRef.current?.scrollTo({
          x: nextIndex * CARD_WIDTH,
          animated: true,
        });
        return nextIndex;
      });
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleHeroScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / CARD_WIDTH);
    if (index >= 0 && index < heroFlashCards.length && index !== heroIndex) {
      setHeroIndex(index);
    }
  };

  const scrollToHeroCard = (index: number) => {
    setHeroIndex(index);
    heroScrollRef.current?.scrollTo({
      x: index * CARD_WIDTH,
      animated: true,
    });
  };

  const handleEnroll = (course: Course) =>
    navigation.navigate('Practice', { title: course.title });

  // Current selections data depending on active exam tab (JEE Main vs JEE Advanced)
  const currentSelections = selectionsByExam[selectionTab];
  const currentCount = currentSelections.yearCounts[selectionYear] || currentSelections.yearCounts[2026];
  const currentToppers = currentSelections.toppers[selectionYear] || currentSelections.toppers[2026] || [];

  const Header = (
    <View style={styles.headerContainer}>
      {/* ── Top Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            <Image source={heroAvatar} style={styles.avatarImg} resizeMode="cover" />
          </View>
          <View style={styles.userMeta}>
            <Text style={styles.greeting}>Hi, Harsh</Text>
            <Pressable
              style={styles.targetBadge}
              onPress={() =>
                setSelectionTab((prev) => (prev === 'JEE Main' ? 'JEE Advanced' : 'JEE Main'))
              }
            >
              <Text style={styles.targetExam}>{selectionTab}</Text>
              <View style={styles.targetDot} />
              <Text style={styles.targetYear}>Target 2027</Text>
              <Ionicons name="chevron-down" size={13} color={colors.primaryText} />
            </Pressable>
          </View>
        </View>

        <View style={styles.topActions}>
          <Pressable style={styles.iconBtn} accessibilityLabel="Cart">
            <Ionicons name="cart-outline" size={24} color={colors.textPrimary} />
          </Pressable>
          <Pressable style={styles.iconBtn} accessibilityLabel="Notifications">
            <Ionicons name="notifications-outline" size={23} color={colors.textPrimary} />
            <View style={styles.notifDot} />
          </Pressable>
        </View>
      </View>

      {/* ── Search Input ── */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          placeholder="Search courses, test series"
          placeholderTextColor={colors.textPlaceholder}
          style={styles.searchInput}
        />
      </View>

      {/* ── 3 Hero Flash Cards (Horizontal Paged Carousel) ── */}
      <ScrollView
        ref={heroScrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleHeroScroll}
        decelerationRate="fast"
        style={styles.carouselContainer}
      >
        {heroFlashCards.map((card: HeroFlashCard) => (
          <View key={card.id} style={[styles.heroCard, { width: CARD_WIDTH }]}>
            {/* Left Column Text Content */}
            <View style={styles.heroContent}>
              {card.badgeType === 'free' ? (
                <View style={styles.heroBadgeRow}>
                  <View style={styles.freeBadge}>
                    <Text style={styles.freeBadgeText}>FREE</Text>
                  </View>
                  <Text style={styles.heroBadgeSecondary}>{card.tagSecondary}</Text>
                </View>
              ) : (
                <View style={styles.heroBadgeRow}>
                  <Text style={styles.heroBadge}>{card.tagPrimary}</Text>
                  <Text style={styles.heroBadgeDot}>·</Text>
                  <Text style={styles.heroBadgeSecondary}>{card.tagSecondary}</Text>
                </View>
              )}

              <Text style={styles.heroTitle}>{card.title}</Text>

              <View style={styles.heroPriceRow}>
                <Text style={styles.heroPrice}>{card.price}</Text>
                <Text style={styles.heroStartDate}>{card.subtitle}</Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.heroEnrollBtn,
                  pressed && styles.heroEnrollBtnPressed,
                ]}
                onPress={() => navigation.navigate('Practice', { title: card.title.replace('\n', ' ') })}
              >
                <Text style={styles.heroEnrollBtnText}>{card.buttonText}</Text>
              </Pressable>
            </View>

            {/* Right Column Illustration */}
            <View style={styles.heroIllustrationWrap}>
              <Image
                source={card.image}
                style={styles.heroCharacterImg}
                resizeMode="contain"
              />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* ── Banner Carousel Dots ── */}
      <View style={styles.carouselDots}>
        {heroFlashCards.map((_, i) => (
          <Pressable
            key={i}
            onPress={() => scrollToHeroCard(i)}
            style={[styles.dot, heroIndex === i && styles.dotActive]}
          />
        ))}
      </View>

      {/* ── Recommended For You Header ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recommended for you</Text>
      </View>

      {/* ── Filter Chips ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsScroll}
      >
        {categories.map((c) => {
          const active = c === activeCategory;
          return (
            <Pressable
              key={c}
              onPress={() => setActiveCategory(c)}
              style={[styles.filterChip, active && styles.filterChipActive]}
            >
              <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                {c}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  const SelectionsSection = (
    <View style={styles.selectionsWrap}>
      {/* Section Title */}
      <Text style={styles.sectionTitle}>Our selections</Text>

      {/* Proof Card Container */}
      <View style={styles.proofCard}>
        {/* Toggle tabs: JEE Main vs JEE Advanced */}
        <View style={styles.subTabsContainer}>
          <Pressable
            style={[
              styles.subTab,
              selectionTab === 'JEE Main' && styles.subTabActive,
            ]}
            onPress={() => setSelectionTab('JEE Main')}
          >
            <Text
              style={[
                styles.subTabText,
                selectionTab === 'JEE Main' && styles.subTabTextActive,
              ]}
            >
              JEE Main
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.subTab,
              selectionTab === 'JEE Advanced' && styles.subTabActive,
            ]}
            onPress={() => setSelectionTab('JEE Advanced')}
          >
            <Text
              style={[
                styles.subTabText,
                selectionTab === 'JEE Advanced' && styles.subTabTextActive,
              ]}
            >
              JEE Advanced
            </Text>
          </Pressable>
        </View>

        {/* Dynamic selection statistics based on tab & year */}
        <View style={styles.statContainer}>
          <Text style={styles.bigStatNumber}>{currentCount.toLocaleString()}</Text>
          <Text style={styles.statLabel}>selections in {selectionYear}</Text>
          <Text style={styles.statSubLabel}>{currentSelections.subLabel}</Text>
        </View>

        {/* Year Chips Row */}
        <View style={styles.yearChipsRow}>
          {selectionYears.map((year) => {
            const active = year === selectionYear;
            return (
              <Pressable
                key={year}
                onPress={() => setSelectionYear(year)}
                style={[styles.yearChip, active && styles.yearChipActive]}
              >
                <Text style={[styles.yearChipText, active && styles.yearChipTextActive]}>
                  {year}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Dynamic Toppers Cards for the active exam & year */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.toppersScroll}
      >
        {currentToppers.map((topper) => (
          <View key={topper.id} style={styles.topperCard}>
            {topper.image ? (
              <Image source={topper.image} style={styles.topperAvatar} />
            ) : (
              <View style={styles.topperInitials}>
                <Text style={styles.topperInitialsText}>{topper.initials}</Text>
              </View>
            )}

            <View style={styles.topperInfo}>
              <Text style={styles.topperName} numberOfLines={1}>
                {topper.name}
              </Text>
              <Text style={styles.topperExam}>{topper.exam}</Text>
            </View>

            <View style={styles.topperRankBadge}>
              <Text style={styles.topperRankText}>{topper.rank}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={Header}
        renderItem={({ item }) => <CourseCard course={item} onEnroll={handleEnroll} />}
        ListFooterComponent={SelectionsSection}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 90,
  },
  headerContainer: {
    paddingTop: 8,
  },

  // Top Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 0.6,
    borderColor: '#e1e1e1',
    backgroundColor: '#f5f5f5',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  userMeta: {
    marginLeft: 10,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.textPrimary,
    lineHeight: 20,
  },
  targetBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  targetExam: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primaryText,
  },
  targetDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.primary,
  },
  targetYear: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primaryText,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    position: 'relative',
    padding: 4,
  },
  notifDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff3b30',
  },

  // Search Bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: radius.md,
    borderWidth: 0.833,
    borderColor: colors.border,
    height: 44,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
  },

  // Carousel
  carouselContainer: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  heroCard: {
    backgroundColor: '#0284c7',
    borderRadius: 12,
    overflow: 'hidden',
    padding: 16,
    minHeight: 224,
    position: 'relative',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroContent: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'space-between',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
  },
  heroBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#eeeeee',
  },
  freeBadge: {
    backgroundColor: '#ff9800',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  freeBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#ffffff',
  },
  heroBadgeDot: {
    fontSize: 12,
    fontWeight: '900',
    color: '#eeeeee',
  },
  heroBadgeSecondary: {
    fontSize: 12,
    fontWeight: '700',
    color: '#eeeeee',
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    lineHeight: 25,
    marginBottom: 14,
  },
  heroPriceRow: {
    marginBottom: 14,
  },
  heroPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
  },
  heroStartDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e9e9e9',
    marginTop: 2,
  },
  heroEnrollBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 7,
    alignSelf: 'flex-start',
  },
  heroEnrollBtnPressed: {
    opacity: 0.9,
  },
  heroEnrollBtnText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1689bc',
  },
  heroIllustrationWrap: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    width: 165,
    height: 165,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    zIndex: 1,
  },
  heroCharacterImg: {
    width: '100%',
    height: '100%',
  },

  // Carousel Dots
  carouselDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
    marginBottom: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.dotInactive,
  },
  dotActive: {
    width: 17,
    backgroundColor: colors.primary,
  },

  // Section Headers
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.textPrimary,
  },

  // Filter Chips
  chipsScroll: {
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 14.4,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textSecondary,
  },
  filterChipTextActive: {
    color: colors.primaryText,
  },

  // Selections Section
  selectionsWrap: {
    marginTop: 16,
  },
  proofCard: {
    backgroundColor: colors.surface,
    borderWidth: 0.833,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 14,
    marginTop: 10,
    alignItems: 'center',
    ...shadow.card,
  },
  subTabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.tabTrackBg,
    borderRadius: 11,
    padding: 3,
    width: '100%',
    height: 40,
  },
  subTab: {
    flex: 1,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subTabActive: {
    backgroundColor: colors.primarySoft,
  },
  subTabText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#777777',
  },
  subTabTextActive: {
    color: '#1484b5',
  },

  // Big Stat
  statContainer: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  bigStatNumber: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.textPrimary,
    lineHeight: 56,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textBody,
    marginTop: 2,
  },
  statSubLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 2,
  },

  // Year Chips
  yearChipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 4,
    marginTop: 4,
  },
  yearChip: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 0.833,
    borderColor: '#e9e9e9',
    backgroundColor: colors.surface,
  },
  yearChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  yearChipText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6c6c6c',
  },
  yearChipTextActive: {
    color: colors.primaryText,
  },

  // Topper Chips
  toppersScroll: {
    paddingVertical: 12,
    gap: 8,
  },
  topperCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSoft,
    borderWidth: 0.833,
    borderColor: colors.border,
    borderRadius: 14,
    height: 64,
    padding: 8,
    minWidth: 236,
  },
  topperAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
  },
  topperInitials: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topperInitialsText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1685b8',
  },
  topperInfo: {
    flex: 1,
    marginLeft: 8,
    marginRight: 6,
  },
  topperName: {
    fontSize: 13,
    fontWeight: '900',
    color: colors.textPrimary,
  },
  topperExam: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 2,
  },
  topperRankBadge: {
    backgroundColor: colors.primarySoft,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  topperRankText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1482b2',
  },
});
