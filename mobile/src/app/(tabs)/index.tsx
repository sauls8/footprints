import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "react-native";
import { MapScreen } from "@/features/map/MapScreen";
import { colors } from "@/theme";

export default function MapRoute() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.bg }}>
      <MapScreen />
    </View>
  );
}
