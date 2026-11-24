/**
 * T5 location slot. The visit form mounts this and keeps the draft.
 * Geocode writes place, city, and country only when those fields are still empty.
 * Permission is requested only from Use my location.
 */
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { PrimaryButton } from "@/components/ui/buttons";
import { Notice } from "@/components/ui/screen";
import { readCurrentCoordinates, suggestPlace } from "@/services/location";

export interface LocationFields {
  lat: number;
  lng: number;
  placeName: string;
  city: string;
  country: string;
}

export function LocationSlot({
  value,
  autoGeocode,
  onChange,
}: {
  value: LocationFields;
  autoGeocode: boolean;
  onChange: (patch: Partial<LocationFields>) => void;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const valueRef = useRef(value);
  valueRef.current = value;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!autoGeocode) return;
    let cancelled = false;
    void (async () => {
      const result = await suggestPlace(valueRef.current.lat, valueRef.current.lng);
      if (cancelled) return;
      if (!result.ok) {
        setNotice(result.message);
        return;
      }
      applySuggestion(result.suggestion);
    })();
    return () => {
      cancelled = true;
    };
  }, [autoGeocode]);

  function applySuggestion(suggestion: { placeName: string; city: string; country: string }) {
    const current = valueRef.current;
    const patch: Partial<LocationFields> = {};
    if (!current.placeName.trim() && suggestion.placeName) patch.placeName = suggestion.placeName;
    if (!current.city.trim() && suggestion.city) patch.city = suggestion.city;
    if (!current.country.trim() && suggestion.country) patch.country = suggestion.country;
    if (Object.keys(patch).length > 0) onChangeRef.current(patch);
  }

  async function useMyLocation() {
    setBusy(true);
    setNotice(null);
    const read = await readCurrentCoordinates();
    if (!read.ok) {
      setNotice(read.message);
      setBusy(false);
      return;
    }
    onChangeRef.current({ lat: read.lat, lng: read.lng });
    valueRef.current = { ...valueRef.current, lat: read.lat, lng: read.lng };
    const suggestion = await suggestPlace(read.lat, read.lng);
    if (!suggestion.ok) setNotice(suggestion.message);
    else applySuggestion(suggestion.suggestion);
    setBusy(false);
  }

  return (
    <View style={styles.wrap}>
      <PrimaryButton
        label={busy ? "Finding you…" : "Use my location"}
        onPress={() => void useMyLocation()}
        disabled={busy}
      />
      {notice ? <Notice message={notice} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
});
