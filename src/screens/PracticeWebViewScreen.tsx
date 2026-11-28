import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WebView as RNWebView, WebViewNavigation } from 'react-native-webview';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, spacing } from '../theme';
import type { RootStackParamList } from '../navigation/types';

export const PRACTICE_URL = 'https://examduo.ai/cat/practice';

// react-native-webview's bundled prop types collapse to `never` under the
// current TypeScript version, so expose just the bits we use.
interface WebViewHandle {
  goBack(): void;
  reload(): void;
}
const WebView = RNWebView as unknown as React.ComponentClass<any>;

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

export default function PracticeWebViewScreen({ navigation, route }: Props) {
  const webRef = useRef<WebViewHandle>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  // Android hardware back: go back inside the page first, then leave to Home.
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (canGoBack) {
          webRef.current?.goBack();
          return true;
        }
        return false;
      });
      return () => sub.remove();
    }, [canGoBack]),
  );

  const retry = () => {
    setFailed(false);
    setLoading(true);
    webRef.current?.reload();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.back}
          accessibilityRole="button"
          accessibilityLabel="Back to home"
          hitSlop={8}
        >
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          {route.params?.title ?? 'Practice'}
        </Text>
        <Pressable onPress={retry} hitSlop={8} accessibilityLabel="Reload">
          <Ionicons name="reload" size={20} color={colors.textMuted} />
        </Pressable>
      </View>

      {failed ? (
        <View style={styles.center}>
          <Ionicons name="cloud-offline-outline" size={44} color={colors.textMuted} />
          <Text style={styles.errorText}>Couldn’t load the page. Check your connection.</Text>
          <Pressable style={styles.retry} onPress={retry}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      ) : null}

      <WebView
        ref={webRef as React.RefObject<any>}
        source={{ uri: PRACTICE_URL }}
        style={[styles.web, failed && { display: 'none' }]}
        javaScriptEnabled
        domStorageEnabled
        onNavigationStateChange={(s: WebViewNavigation) => setCanGoBack(s.canGoBack)}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => setFailed(true)}
        onHttpError={() => setFailed(true)}
      />

      {loading && !failed ? (
        <View pointerEvents="none" style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: { marginRight: spacing.md },
  title: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.text },
  web: { flex: 1 },
  loader: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 56, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  errorText: { marginTop: spacing.md, color: colors.textMuted, textAlign: 'center' },
  retry: { marginTop: spacing.lg, backgroundColor: colors.primary, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 28 },
  retryText: { color: '#fff', fontWeight: '700' },
});
