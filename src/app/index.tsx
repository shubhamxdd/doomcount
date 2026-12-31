import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>DOOMCOUNT / V0</Text>
        <View style={styles.panel}>
          <Text accessibilityRole="header" style={styles.heading}>
            Your thumb is off duty.
          </Text>
          <Text style={styles.detail}>
            Tracking is unavailable in this build. No reels are being counted.
          </Text>
        </View>
        <Text style={styles.label}>ANDROID · APP SHELL</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FAF7EF" },
  content: {
    flexGrow: 1,
    justifyContent: "space-between",
    padding: 24,
    gap: 32,
  },
  label: {
    color: "#282138",
    letterSpacing: 2,
    fontWeight: "800",
    fontSize: 13,
  },
  panel: {
    backgroundColor: "#C6B4FF",
    borderRadius: 32,
    padding: 28,
    gap: 20,
  },
  heading: {
    fontSize: 46,
    letterSpacing: -1.5,
    fontWeight: "900",
    color: "#211735",
  },
  detail: { fontSize: 18, lineHeight: 26, color: "#302548" },
});
