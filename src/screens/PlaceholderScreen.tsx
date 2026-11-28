import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import type { IconName } from '../data/courses';

export default function PlaceholderScreen({ title, icon }: { title: string; icon: IconName }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={48} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 12 },
  sub: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
});
