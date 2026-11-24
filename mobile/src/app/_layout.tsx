import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { FootprintsProvider } from "@/data/repository";
import { colors } from "@/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <FootprintsProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.bg },
            headerTintColor: colors.accent,
            headerTitleStyle: { color: colors.ink },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="visit/new" options={{ title: "New footprint" }} />
          <Stack.Screen name="visit/[id]" options={{ title: "Visit" }} />
          <Stack.Screen name="visit/edit/[id]" options={{ title: "Edit visit" }} />
          <Stack.Screen name="journal/new" options={{ title: "Field note" }} />
          <Stack.Screen name="journal/[id]" options={{ title: "Edit entry" }} />
        </Stack>
      </FootprintsProvider>
    </SafeAreaProvider>
  );
}
