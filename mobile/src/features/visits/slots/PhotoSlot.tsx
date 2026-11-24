/**
 * T6 photo slot. The visit form mounts this and stores the returned file paths.
 * A visit holds at most 3 photos. Denied permission does not block saving.
 */
import { useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Notice } from "@/components/ui/screen";
import { PHOTO_CAP, removeStoredPhoto, storePhoto } from "@/services/photos";
import { colors } from "@/theme";

export function PhotoSlot({
  photos,
  onChange,
}: {
  photos: string[];
  onChange: (photos: string[]) => void;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function addFrom(source: "camera" | "library") {
    if (photos.length >= PHOTO_CAP) {
      Alert.alert("Photo limit", "A visit can hold 3 photos.");
      return;
    }
    setNotice(null);
    const permission =
      source === "camera"
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setNotice(
        source === "camera"
          ? "Camera permission is off. You can still save the visit."
          : "Photo library permission is off. You can still save the visit.",
      );
      return;
    }
    setBusy(true);
    try {
      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ["images"],
              quality: 0.7,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ["images"],
              quality: 0.7,
            });
      if (result.canceled || !result.assets[0]) {
        setBusy(false);
        return;
      }
      const stored = await storePhoto(result.assets[0].uri);
      onChange([...photos, stored].slice(0, PHOTO_CAP));
    } catch {
      setNotice("That photo could not be saved. The rest of the visit is fine.");
    } finally {
      setBusy(false);
    }
  }

  function removeAt(index: number) {
    const uri = photos[index];
    if (uri) removeStoredPhoto(uri);
    onChange(photos.filter((_, item) => item !== index));
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Photos</Text>
      <View style={styles.row}>
        {photos.map((uri, index) => (
          <View key={uri} style={styles.thumbWrap}>
            <Image source={{ uri }} style={styles.thumb} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Remove photo"
              onPress={() => removeAt(index)}
              style={styles.remove}
            >
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add photo"
          onPress={() => void addFrom("library")}
          style={styles.action}
          disabled={busy}
        >
          <Text style={styles.actionText}>{busy ? "Saving…" : "Add photo"}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Take photo"
          onPress={() => void addFrom("camera")}
          style={styles.action}
          disabled={busy}
        >
          <Text style={styles.actionText}>Take photo</Text>
        </Pressable>
      </View>
      {notice ? <Notice message={notice} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  label: { color: colors.soft, fontSize: 14, fontWeight: "600" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  thumbWrap: { width: 96 },
  thumb: { width: 96, height: 96, borderRadius: 12, backgroundColor: colors.chip },
  remove: { paddingVertical: 4 },
  removeText: { color: colors.accent, fontSize: 12 },
  actions: { flexDirection: "row", gap: 8 },
  action: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
  },
  actionText: { color: colors.ink, fontWeight: "600" },
});
