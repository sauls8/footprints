/**
 * T7 export and T8 import. The stats screen mounts this slot and does not own the file flow.
 */
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { PrimaryButton, QuietButton } from "@/components/ui/buttons";
import { Notice } from "@/components/ui/screen";
import { useFootprints } from "@/data/repository";
import { pickImportFile, shareExport } from "@/services/transfer";

export function ExportSlot() {
  const { visits, journal, replaceAll } = useFootprints();
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onExport() {
    setBusy(true);
    setNotice(null);
    try {
      await shareExport({ visits, journal });
    } catch {
      setNotice("Export did not finish. Your saved visits were not changed.");
    } finally {
      setBusy(false);
    }
  }

  async function onImport() {
    setNotice(null);
    const picked = await pickImportFile();
    if (!picked.ok) {
      if (picked.reason === "invalid") {
        setNotice("That file is not a Footprints export. Current data was left alone.");
      }
      return;
    }
    const next = picked.state;
    Alert.alert(
      "Replace visits on this phone?",
      "Import replaces the visits and journal entries stored here.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Replace",
          style: "destructive",
          onPress: () => replaceAll(next),
        },
      ],
    );
  }

  return (
    <View style={styles.wrap}>
      <PrimaryButton
        label={busy ? "Preparing export…" : "Export"}
        onPress={() => void onExport()}
        disabled={busy}
      />
      <QuietButton label="Import" onPress={() => void onImport()} />
      {notice ? <Notice message={notice} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10, marginTop: 20 },
});
