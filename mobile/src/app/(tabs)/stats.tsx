import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatsScreen } from "@/features/stats/StatsScreen";
import { colors } from "@/theme";

export default function StatsRoute() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.bg }}>
      <StatsScreen />
    </View>
  );
}
