import { useState } from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useServiceStatus } from "../tracking/useServiceStatus";

const messages = {
  checking: ["Checking…", "Reading the Android service status."],
  missing: [
    "Update needed",
    "Install the latest DoomCount development APK to test the service.",
  ],
  error: [
    "Status unknown",
    "Android did not return a status. We'll check again shortly.",
  ],
  off: [
    "Service off",
    "Android has not connected DoomCount. You can leave the service off.",
  ],
  waiting: [
    "Waiting for Android",
    "Access is enabled, but the service has not connected yet.",
  ],
  connected: [
    "Connected",
    "Android has connected the service. You can turn it off in Accessibility settings.",
  ],
} as const;

async function openSettings() {
  try {
    await Linking.sendIntent("android.settings.ACCESSIBILITY_SETTINGS");
  } catch {
    Alert.alert(
      "Could not open settings",
      "Open Android Settings, then Accessibility, and look for DoomCount.",
    );
  }
}

export default function HomeScreen() {
  const status = useServiceStatus();
  const [declined, setDeclined] = useState(false);
  const [heading, detail] = messages[status];
  const enabled = status === "connected" || status === "waiting";
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>DOOMCOUNT / V0</Text>
        <Text accessibilityRole="header" style={styles.heading}>
          Service check
        </Text>
        <View
          style={[styles.panel, status === "connected" && styles.connected]}
        >
          <Text accessibilityLiveRegion="polite" style={styles.title}>
            {heading}
          </Text>
          <Text style={styles.body}>{detail}</Text>
          <Text style={styles.label}>REEL COUNTING OFF</Text>
        </View>
        {(status === "off" || enabled) && (
          <>
            {declined && !enabled ? (
              <Pressable
                accessibilityRole="button"
                style={styles.secondary}
                onPress={() => setDeclined(false)}
              >
                <Text style={styles.secondaryText}>Review access</Text>
              </Pressable>
            ) : (
              <>
                <Text accessibilityRole="header" style={styles.title}>
                  Accessibility access
                </Text>
                <Text style={styles.body}>
                  DoomCount uses Android’s Accessibility Service to test whether
                  the service connects on this phone. This build requests no
                  Instagram events, cannot read screen content or perform
                  gestures, and does not save or share activity.
                </Text>
                <Text style={styles.body}>
                  Access is optional. In Android settings, choose DoomCount to
                  turn the service on or off.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.primary,
                    pressed && styles.pressed,
                  ]}
                  onPress={openSettings}
                >
                  <Text style={styles.primaryText}>
                    {enabled ? "Manage access" : "Agree and open settings"}
                  </Text>
                </Pressable>
                {!enabled && (
                  <Pressable
                    accessibilityRole="button"
                    style={styles.secondary}
                    onPress={() => setDeclined(true)}
                  >
                    <Text style={styles.secondaryText}>Not now</Text>
                  </Pressable>
                )}
              </>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FAF7EF" },
  content: { padding: 24, gap: 16 },
  label: {
    color: "#282138",
    letterSpacing: 1.5,
    fontWeight: "800",
    fontSize: 13,
  },
  panel: {
    backgroundColor: "#C6B4FF",
    borderRadius: 28,
    padding: 22,
    gap: 14,
    marginBottom: 10,
  },
  connected: { backgroundColor: "#BBEDAF" },
  heading: {
    fontSize: 38,
    letterSpacing: -1,
    fontWeight: "900",
    color: "#211735",
  },
  title: { fontSize: 23, fontWeight: "800", color: "#211735" },
  body: { fontSize: 16, lineHeight: 23, color: "#302548" },
  primary: { padding: 17, backgroundColor: "#282138", borderRadius: 20 },
  pressed: { opacity: 0.8 },
  primaryText: {
    color: "#FFFFFF",
    fontSize: 17,
    textAlign: "center",
    fontWeight: "700",
  },
  secondary: { padding: 14 },
  secondaryText: {
    color: "#302548",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  },
});
