import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { GoBackNavbar } from "../components/GoBackNavbar";

export default function Layout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#121212' }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="movie/index"
          options={{
            headerShown: true,
            header: () => <GoBackNavbar />
          }}
        />
        <Stack.Screen
          name="favorites/index"
          options={{
            headerShown: true,
            header: () => <GoBackNavbar />
          }}
        />
      </Stack>
    </SafeAreaView>
  );
}
