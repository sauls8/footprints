import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton } from "@/components/ui/buttons";
import { Notice } from "@/components/ui/screen";
import { supabase } from "@/services/supabase";
import { colors } from "@/theme";

export function AuthScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    const trimmed = email.trim();
    if (!trimmed || !password) {
      setError("Add an email and a password.");
      setNotice(null);
      return;
    }
    if (password.length < 6) {
      setError("Use at least 6 characters for the password.");
      setNotice(null);
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    if (mode === "sign-up") {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: trimmed,
        password,
      });
      setBusy(false);
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      if (!data.session) {
        setNotice("Check your email to confirm the account, then sign in.");
      }
      return;
    }
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: trimmed,
      password,
    });
    setBusy(false);
    if (signInError) setError(signInError.message);
  }

  const creating = mode === "sign-up";

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { paddingTop: insets.top + 28, paddingBottom: insets.bottom + 20 }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.brand}>Footprints</Text>
      <Text style={styles.subtitle}>
        {creating
          ? "Create an account for this phone’s journal."
          : "Sign in to your private travel journal."}
      </Text>
      {error ? <Notice message={error} /> : null}
      {notice ? <Notice message={notice} /> : null}
      <Text style={styles.label}>Email</Text>
      <TextInput
        accessibilityLabel="Email"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        textContentType="emailAddress"
        value={email}
        onChangeText={setEmail}
        placeholder="you@school.edu"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      <Text style={styles.label}>Password</Text>
      <TextInput
        accessibilityLabel="Password"
        secureTextEntry
        textContentType={creating ? "newPassword" : "password"}
        value={password}
        onChangeText={setPassword}
        placeholder="At least 6 characters"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      <PrimaryButton
        label={busy ? "Please wait…" : creating ? "Create account" : "Sign in"}
        onPress={() => void submit()}
        disabled={busy}
      />
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setMode(creating ? "sign-in" : "sign-up");
          setError(null);
          setNotice(null);
        }}
      >
        <Text style={styles.switch}>
          {creating ? "Already have an account? Sign in" : "New here? Create an account"}
        </Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 24,
    gap: 12,
  },
  brand: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.ink,
    letterSpacing: -0.6,
  },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 22, marginBottom: 8 },
  label: { color: colors.soft, fontSize: 14, fontWeight: "600" },
  input: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    color: colors.ink,
    fontSize: 16,
  },
  switch: { color: colors.accent, fontWeight: "600", textAlign: "center", marginTop: 8 },
});
