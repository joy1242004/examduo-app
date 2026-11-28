import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow, spacing } from '../theme';
import { useWifiStatus } from '../hooks/useWifiStatus';

const AUTO_DISMISS_MS = 3000;

/** Mount once near the root. Shows a pop-up whenever Wi-Fi toggles. */
export default function WifiPopup() {
  const event = useWifiStatus();
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(event);

  useEffect(() => {
    if (!event) return;
    setShown(event);
    setVisible(true);
    const t = setTimeout(() => setVisible(false), AUTO_DISMISS_MS);
    return () => clearTimeout(t);
  }, [event]);

  if (!shown) return null;
  const connected = shown.connected;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setVisible(false)}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View
            style={[
              styles.iconWrap,
              { backgroundColor: connected ? '#E7F8F0' : '#FEECEB' },
            ]}
          >
            <Ionicons
              name={connected ? 'wifi' : 'cloud-offline-outline'}
              size={32}
              color={connected ? colors.success : colors.danger}
            />
          </View>
          <Text style={styles.message}>
            {connected ? 'Connected to Wi-Fi Network' : 'Not Connected to Wi-Fi Network'}
          </Text>
          <Pressable style={styles.button} onPress={() => setVisible(false)}>
            <Text style={styles.buttonText}>OK</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20,20,43,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadow,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  message: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: 10,
    paddingHorizontal: 40,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
