import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing } from '../theme';
import type { Course } from '../data/courses';

interface Props {
  course: Course;
  onEnroll: (course: Course) => void;
}

const courseThumb = require('../../assets/course-champ.png');

function CourseCard({ course, onEnroll }: Props) {
  return (
    <View style={styles.card}>
      {/* Thumbnail */}
      <View style={styles.thumbWrap}>
        <Image source={courseThumb} style={styles.thumbImage} resizeMode="cover" />
      </View>

      <View style={styles.body}>
        {/* Title */}
        <Text style={styles.title} numberOfLines={1}>
          {course.title}
        </Text>

        {/* Date */}
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={styles.dateText}>{course.dateRange}</Text>
        </View>

        {/* Price & Action */}
        <View style={styles.footer}>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>₹{course.price.toLocaleString()}</Text>
            <Text style={styles.originalPrice}>₹{course.originalPrice.toLocaleString()}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{course.discountPct}% OFF</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Enroll in ${course.title}`}
            onPress={() => onEnroll(course)}
            style={({ pressed }) => [
              styles.enrollButton,
              pressed && styles.enrollButtonPressed,
            ]}
          >
            <Text style={styles.enrollText}>Enroll</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default React.memo(CourseCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 0.833,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    ...shadow.card,
  },
  thumbWrap: {
    width: 76,
    height: 76,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0a649d',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
    lineHeight: 18,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  dateText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '900',
    color: colors.textPrimary,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.strikethrough,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: colors.orangeBadgeBg,
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.orangeBadgeText,
  },
  enrollButton: {
    backgroundColor: colors.primary,
    borderBottomWidth: 3,
    borderBottomColor: colors.buttonShadow,
    borderRadius: 10,
    height: 30,
    minWidth: 58,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  enrollButtonPressed: {
    opacity: 0.9,
    transform: [{ translateY: 1 }],
  },
  enrollText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 12,
  },
});
