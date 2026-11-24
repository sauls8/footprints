import { Directory, File, Paths } from "expo-file-system";
import { createId } from "@/domain/id";

export const PHOTO_CAP = 3;

function photoDirectory() {
  const dir = new Directory(Paths.document, "photos");
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return dir;
}

export async function storePhoto(sourceUri: string) {
  const dest = new File(photoDirectory(), `${createId()}.jpg`);
  const source = new File(sourceUri);
  await source.copy(dest);
  return dest.uri;
}

export function removeStoredPhoto(uri: string) {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // A missing copy should not block removing it from the visit.
  }
}

export function removeStoredPhotos(uris: string[]) {
  uris.forEach(removeStoredPhoto);
}
