import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme";

export function Stars({
  value,
  onChange,
}: {
  value: number;
  onChange?: (next: number) => void;
}) {
  return (
    <View style={styles.row} accessibilityRole="adjustable" accessibilityLabel={`Rating ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        const mark = (
          <Text style={[styles.star, filled ? styles.filled : styles.empty]}>★</Text>
        );
        if (!onChange) return <View key={star}>{mark}</View>;
        return (
          <Pressable
            key={star}
            accessibilityRole="button"
            accessibilityLabel={`${star} star${star === 1 ? "" : "s"}`}
            onPress={() => onChange(star)}
            hitSlop={6}
          >
            {mark}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 4 },
  star: { fontSize: 22 },
  filled: { color: colors.accent },
  empty: { color: colors.lineStrong },
});
