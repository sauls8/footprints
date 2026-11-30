import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { FootprintsProvider } from "@/data/repository";
import { useSession } from "@/features/auth/useSession";
import { colors } from "@/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <FootprintsProvider>
        <StatusBar style="dark" />
        <SessionGate>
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
            <Stack.Screen name="sign-in" options={{ headerShown: false }} />
            <Stack.Screen name="visit/new" options={{ title: "New footprint" }} />
            <Stack.Screen name="visit/[id]" options={{ title: "Visit" }} />
            <Stack.Screen name="visit/edit/[id]" options={{ title: "Edit visit" }} />
            <Stack.Screen name="journal/new" options={{ title: "Field note" }} />
            <Stack.Screen name="journal/[id]" options={{ title: "Edit entry" }} />
          </Stack>
        </SessionGate>
      </FootprintsProvider>
    </SafeAreaProvider>
  );
}

function SessionGate({ children }: { children: React.ReactNode }) {
  const session = useSession();
  const segments = useSegments();
  const router = useRouter();
  const onSignIn = segments[0] === "sign-in";

  useEffect(() => {
    if (session === undefined) return;
    if (!session && !onSignIn) router.replace("/sign-in");
    if (session && onSignIn) router.replace("/");
  }, [session, onSignIn, router]);

  return (
    <View style={styles.gate}>
      {children}
      {session === undefined ? (
        <View style={styles.boot}>
          <Text style={styles.bootText}>Opening Footprints…</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  gate: { flex: 1 },
  boot: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  bootText: { color: colors.muted },
});
