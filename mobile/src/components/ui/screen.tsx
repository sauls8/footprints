import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme";

export function ScreenTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{message}</Text>
    </View>
  );
}

export function Notice({ message }: { message: string }) {
  return (
    <View style={styles.notice}>
      <Text style={styles.noticeText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: "700", color: colors.ink, letterSpacing: -0.4 },
  subtitle: { fontSize: 15, lineHeight: 21, color: colors.muted },
  empty: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.lineStrong,
    backgroundColor: "rgba(255,253,249,0.7)",
    borderRadius: 18,
    padding: 20,
  },
  emptyText: { color: colors.soft, fontSize: 15, lineHeight: 22 },
  notice: {
    backgroundColor: colors.notice,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  noticeText: { color: colors.accent, fontSize: 14, lineHeight: 20 },
});
