import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./../utils/i18n";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar
        style="dark" // or "light"
        hidden={false} // IMPORTANT
      />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}
