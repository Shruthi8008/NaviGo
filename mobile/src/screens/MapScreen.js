import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';

const DEFAULT_URL = process.env.EXPO_PUBLIC_WEB_URL || 'http://172.23.50.66:5173';

const PRESET_SERVERS = [
  { label: 'Wi-Fi Network', url: 'http://172.23.50.66:5173' },
  { label: 'Hotspot Network', url: 'http://192.168.137.1:5173' },
  { label: 'Android Emulator', url: 'http://10.0.2.2:5173' },
  { label: 'Localhost', url: 'http://localhost:5173' },
];

export default function MapScreen() {
  const webViewRef = useRef(null);
  const [targetUrl, setTargetUrl] = useState(DEFAULT_URL);
  const [inputUrl, setInputUrl] = useState(DEFAULT_URL);
  const [hasError, setHasError] = useState(false);
  const [errorDetails, setErrorDetails] = useState('');
  const [key, setKey] = useState(0); // Used to force reload WebView
  const [showSettings, setShowSettings] = useState(false);

  // Request location permission on initial app launch
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.log('[Location] Foreground permission not granted');
        }
      } catch (err) {
        console.warn('[Location Permission Request Error]', err);
      }
    })();
  }, []);

  const handleRetry = () => {
    setHasError(false);
    setErrorDetails('');
    setKey((prev) => prev + 1);
  };

  const handleSelectPreset = (url) => {
    setTargetUrl(url);
    setInputUrl(url);
    setHasError(false);
    setErrorDetails('');
    setKey((prev) => prev + 1);
  };

  const handleApplyCustomUrl = () => {
    let cleanUrl = inputUrl.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'http://' + cleanUrl;
    }
    setTargetUrl(cleanUrl);
    setInputUrl(cleanUrl);
    setHasError(false);
    setErrorDetails('');
    setKey((prev) => prev + 1);
  };

  const renderErrorView = (syntheticEvent) => {
    const nativeEvent = syntheticEvent?.nativeEvent || {};
    const description = nativeEvent.description || 'Connection refused or host unreachable';
    
    return (
      <SafeAreaView style={styles.errorContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
        <ScrollView contentContainerStyle={styles.errorScroll}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🛡️ NaviGo Mobile</Text>
          </View>

          <Text style={styles.errorTitle}>Unable to Connect to Web App</Text>
          <Text style={styles.errorSubtitle}>
            The mobile app cannot reach the frontend web server at:
          </Text>

          <View style={styles.urlBox}>
            <Text style={styles.urlText}>{targetUrl}</Text>
          </View>

          <Text style={styles.errorDetailText}>
            Error: {errorDetails || description}
          </Text>

          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>🔄 Retry Connection</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <Text style={styles.sectionHeader}>⚡ Quick-Switch Server IP</Text>
          <Text style={styles.sectionDesc}>
            Tap a preset matching your connectivity environment:
          </Text>

          <View style={styles.presetGrid}>
            {PRESET_SERVERS.map((item) => (
              <TouchableOpacity
                key={item.url}
                style={[
                  styles.presetChip,
                  targetUrl === item.url && styles.presetChipActive,
                ]}
                onPress={() => handleSelectPreset(item.url)}
              >
                <Text
                  style={[
                    styles.presetLabel,
                    targetUrl === item.url && styles.presetLabelActive,
                  ]}
                >
                  {item.label}
                </Text>
                <Text style={styles.presetUrl}>{item.url}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionHeader}>✏️ Custom Web Server URL</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.textInput}
              value={inputUrl}
              onChangeText={setInputUrl}
              placeholder="e.g. http://192.168.1.100:5173"
              placeholderTextColor="#666"
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity style={styles.applyButton} onPress={handleApplyCustomUrl}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.guideBox}>
            <Text style={styles.guideTitle}>📋 Developer Checklist:</Text>
            <Text style={styles.guideStep}>
              1. Start Backend: <Text style={styles.codeText}>cd server && npm run dev</Text>
            </Text>
            <Text style={styles.guideStep}>
              2. Start Web App: <Text style={styles.codeText}>cd client && npm run dev</Text>
            </Text>
            <Text style={styles.guideStep}>
              3. Verify Mobile and PC are on the same Wi-Fi / Hotspot network.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  };

  const handleWebViewMessage = async (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'GET_LOCATION') {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          webViewRef.current?.injectJavaScript(`
            if (window.__onNativeLocationError) {
              window.__onNativeLocationError('Location permission denied on device.');
            }
            true;
          `);
          return;
        }

        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const lat = loc.coords.latitude;
        const lng = loc.coords.longitude;

        let addressName = `Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
        try {
          const geocode = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
          if (geocode && geocode.length > 0) {
            const item = geocode[0];
            const parts = [
              item.name || item.street || item.streetNumber,
              item.district || item.subregion || item.neighborhood,
              item.city,
            ].filter(Boolean);
            if (parts.length > 0) {
              addressName = parts.join(', ');
            }
          }
        } catch (e) {
          console.warn('[ReverseGeocodeNative Error]', e);
        }

        const payload = JSON.stringify({
          type: 'LOCATION_SUCCESS',
          lat,
          lng,
          addressName,
        });

        webViewRef.current?.postMessage(payload);

        webViewRef.current?.injectJavaScript(`
          if (window.__onNativeLocationReceived) {
            window.__onNativeLocationReceived(${lat}, ${lng}, ${JSON.stringify(addressName)});
          }
          true;
        `);
      }
    } catch (err) {
      console.warn('[WebView Message Error]', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F1A" />
      {hasError ? (
        renderErrorView()
      ) : (
        <WebView
          key={key}
          ref={webViewRef}
          source={{ uri: targetUrl }}
          style={styles.webview}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          geolocationEnabled={true}
          onMessage={handleWebViewMessage}
          startInLoadingState={true}
          scalesPageToFit={true}
          mixedContentMode="always"
          originWhitelist={['*']}
          allowsInlineMediaPlayback={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6C3FC5" />
              <Text style={styles.loadingText}>Loading NaviGo...</Text>
              <Text style={styles.loadingUrl}>{targetUrl}</Text>
            </View>
          )}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            setHasError(true);
            setErrorDetails(nativeEvent.description || nativeEvent.title || 'Network error');
          }}
          onHttpError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            if (nativeEvent.statusCode >= 400) {
              setHasError(true);
              setErrorDetails(`HTTP Error ${nativeEvent.statusCode}`);
            }
          }}
          onRenderProcessGone={() => {
            setHasError(true);
            setErrorDetails('WebView process terminated');
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  webview: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0F0F1A',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    color: '#EEEEFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 14,
  },
  loadingUrl: {
    color: '#8888AA',
    fontSize: 12,
    marginTop: 6,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  errorScroll: {
    padding: 20,
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#1E1B4B',
    borderColor: '#6C3FC5',
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  badgeText: {
    color: '#A78BFA',
    fontSize: 13,
    fontWeight: '700',
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  urlBox: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  urlText: {
    color: '#38BDF8',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  errorDetailText: {
    color: '#F87171',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#6C3FC5',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#6C3FC5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#1E293B',
    width: '100%',
    marginVertical: 20,
  },
  sectionHeader: {
    color: '#E2E8F0',
    fontSize: 16,
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  sectionDesc: {
    color: '#64748B',
    fontSize: 13,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  presetGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  presetChip: {
    width: '48%',
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  presetChipActive: {
    borderColor: '#6C3FC5',
    backgroundColor: '#2E1065',
  },
  presetLabel: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  presetLabelActive: {
    color: '#C084FC',
    fontWeight: '700',
  },
  presetUrl: {
    color: '#64748B',
    fontSize: 11,
    fontFamily: 'monospace',
  },
  inputRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    color: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
  },
  applyButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  guideBox: {
    backgroundColor: '#0F172A',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
    width: '100%',
    marginTop: 4,
  },
  guideTitle: {
    color: '#F1F5F9',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  guideStep: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 6,
    lineHeight: 18,
  },
  codeText: {
    color: '#38BDF8',
    fontFamily: 'monospace',
    fontWeight: '600',
  },
});
