import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { JournalScreen } from "@/features/journal/JournalScreen";
import { colors } from "@/theme";

export default function JournalRoute() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.bg }}>
      <JournalScreen />
    </View>
  );
}
