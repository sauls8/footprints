import { File, Paths } from "expo-file-system";
import * as DocumentPicker from "expo-document-picker";
import * as Sharing from "expo-sharing";
import type { ExportDocument, FootprintsState } from "@/domain/types";
import { parseExport } from "@/data/model";

export function toExportDocument(state: FootprintsState): ExportDocument {
  return {
    schemaVersion: 1,
    visits: state.visits,
    journal: state.journal,
  };
}

export async function shareExport(state: FootprintsState) {
  const file = new File(Paths.cache, "footprints-export.json");
  if (file.exists) file.delete();
  file.create();
  await file.write(JSON.stringify(toExportDocument(state), null, 2));
  const available = await Sharing.isAvailableAsync();
  if (!available) {
    throw new Error("Sharing is not available on this device.");
  }
  await Sharing.shareAsync(file.uri, {
    mimeType: "application/json",
    UTI: "public.json",
    dialogTitle: "Export footprints",
  });
}

export async function pickImportFile(): Promise<
  | { ok: true; state: FootprintsState }
  | { ok: false; reason: "cancel" | "invalid" }
> {
  const picked = await DocumentPicker.getDocumentAsync({
    type: ["application/json", "text/json", "text/plain"],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (picked.canceled) return { ok: false, reason: "cancel" };
  const asset = picked.assets[0];
  if (!asset) return { ok: false, reason: "invalid" };
  try {
    const text = await new File(asset.uri).text();
    const parsed = parseExport(text);
    if (!parsed) return { ok: false, reason: "invalid" };
    return { ok: true, state: { visits: parsed.visits, journal: parsed.journal } };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
