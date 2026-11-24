import { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { colors } from "@/theme";

export function PhotoStrip({ photos }: { photos: string[] }) {
  if (photos.length === 0) return null;
  return (
    <View style={styles.row}>
      {photos.map((uri) => (
        <Photo key={uri} uri={uri} />
      ))}
    </View>
  );
}

function Photo({ uri }: { uri: string }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <Image source={{ uri }} style={styles.photo} onError={() => setVisible(false)} />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  photo: {
    width: 104,
    height: 104,
    borderRadius: 14,
    backgroundColor: colors.chip,
  },
});
