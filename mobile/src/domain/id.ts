export function createId() {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function roundCoord(value: number) {
  return Number(value.toFixed(5));
}

export const DEFAULT_LAT = 41.88;
export const DEFAULT_LNG = -87.62;
