import { createHomeStyles } from "@/assets/styles/home.style";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";

export default function Index() {
  const { toggleDarkMode, colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  return (
    <LinearGradient colors={ colors.gradients.background } style={ homeStyles.container }>
      <StatusBar barStyle={ colors.statusBarStyle } />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />
        <Text>Edit app/index.tsx to edit this miyau .</Text>
        <TouchableOpacity onPress={toggleDarkMode}>
          <Text>toggle the mode</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
}
