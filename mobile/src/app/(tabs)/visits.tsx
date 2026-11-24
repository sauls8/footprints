import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { VisitsScreen } from "@/features/visits/VisitsScreen";
import { colors } from "@/theme";

export default function VisitsRoute() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.bg }}>
      <VisitsScreen />
    </View>
  );
}
