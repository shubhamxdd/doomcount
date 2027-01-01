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
  const { status, probe, control, busy } = useServiceStatus();
  const [declined, setDeclined] = useState(false);
  const [heading, detail] = messages[status];
  const enabled = status === "connected" || status === "waiting";
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>DOOMCOUNT / V0</Text>
        <Text accessibilityRole="header" style={styles.heading}>
          Reels lab
        </Text>
        <View
          style={[styles.panel, status === "connected" && styles.connected]}
        >
          <Text accessibilityLiveRegion="polite" style={styles.title}>
            {heading}
          </Text>
          <Text style={styles.body}>{detail}</Text>
          <Text style={styles.label}>
            {probe?.running ? "TEST IN PROGRESS" : "TEST OFF"}
          </Text>
        </View>
        {probe &&
          (probe.running ||
            probe.samples > 0 ||
            probe.gaps > 0 ||
            probe.scrolls > 0) && (
            <>
              <View style={styles.summary}>
                <Text style={styles.label}>ESTIMATED VIEWS · 500 MS</Text>
                <Text style={styles.count}>{probe.qualified}</Text>
                <Text style={styles.body}>
                  Experimental results. Missing Instagram signals can cause
                  missed or extra views.
                </Text>
                {probe.running && (
                  <Pressable
                    accessibilityRole="button"
                    disabled={busy}
                    onPress={() => control("stop")}
                    style={styles.primary}
                  >
                    <Text style={styles.primaryText}>Stop test</Text>
                  </Pressable>
                )}
                {[
                  [
                    "Viewer entries / exits",
                    probe.entries + " / " + probe.exits,
                  ],
                  ["Pager changes", probe.changes],
                  ["Indexed events", probe.indexed],
                  ["Repeated positions", probe.repeats],
                  ["Pager events without index", probe.ambiguous],
                  ["All Instagram scrolls", probe.scrolls],
                  ["Comment panels", probe.comments],
                  ["Instagram samples", probe.samples],
                  ["Unreadable windows", probe.gaps],
                ].map(([label, value]) => (
                  <View key={label} style={styles.row}>
                    <Text style={styles.body}>{label}</Text>
                    <Text style={styles.value}>{value}</Text>
                  </View>
                ))}
                <Text style={styles.body}>
                  Signals seen ·{" "}
                  {["Pager", "Viewer", "Video"]
                    .filter((_, i) => probe.markers & (1 << i))
                    .join(", ") || "None"}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  disabled={busy}
                  onPress={() => control("reset")}
                  style={styles.secondary}
                >
                  <Text style={styles.secondaryText}>Reset results</Text>
                </Pressable>
              </View>
            </>
          )}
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
                  Android Accessibility allows DoomCount to inspect the active
                  window. During a test, it checks whether Instagram is active
                  and uses Instagram layout IDs, visibility and scroll positions
                  to estimate reel views. It ignores text, messages and
                  captions. No screenshots are taken.
                </Text>
                <Text style={styles.body}>
                  Tests are optional. Totals stay in memory on this phone and
                  are never uploaded. Turn access off in Android settings at any
                  time.
                </Text>
                {status === "connected" && !probe?.running && (
                  <>
                    <Text style={styles.body}>
                      Starting clears previous results. Switch to Instagram
                      after starting. The test ends after five minutes or when
                      you stop it.
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      disabled={busy}
                      onPress={() => control("start")}
                      style={styles.primary}
                    >
                      <Text style={styles.primaryText}>
                        Agree and start test
                      </Text>
                    </Pressable>
                  </>
                )}
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    enabled ? styles.secondary : styles.primary,
                    pressed && styles.pressed,
                  ]}
                  onPress={openSettings}
                >
                  <Text
                    style={enabled ? styles.secondaryText : styles.primaryText}
                  >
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
  summary: { backgroundColor: "#fff", padding: 20, borderRadius: 26, gap: 12 },
  count: {
    fontWeight: "900",
    fontSize: 60,
    color: "#211735",
    fontVariant: ["tabular-nums"],
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
  },
  value: {
    fontSize: 17,
    fontWeight: "800",
    color: "#211735",
    fontVariant: ["tabular-nums"],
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
