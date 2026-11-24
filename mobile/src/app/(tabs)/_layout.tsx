import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { colors } from "@/theme";

function iconColor(color: unknown) {
  return typeof color === "string" ? color : colors.muted;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.bgDeep,
          borderTopColor: colors.line,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Map",
          tabBarAccessibilityLabel: "Map",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map" color={iconColor(color)} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="visits"
        options={{
          title: "Visits",
          tabBarAccessibilityLabel: "Visits",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass" color={iconColor(color)} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: "Journal",
          tabBarAccessibilityLabel: "Journal",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" color={iconColor(color)} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarAccessibilityLabel: "Stats",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="stats-chart" color={iconColor(color)} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
