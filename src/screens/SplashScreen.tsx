import { useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { theme } from '../styles/theme';
import { SplashStyles } from "../styles/SplashStyles";

export default function SplashScreen({ navigation }: any) {
  const styles = SplashStyles(theme);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("Login" as never);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.splashcontainer}>
      <Image
        source={require("../../assets/ChatBotLogo.png")}
        style={{ width: 150, height: 150, resizeMode: 'contain' }}
      />
      <Text style={{ color: theme.text.primary, fontSize: 18, marginTop: 16 }}>
        SplashScreen ChatBot
      </Text>
    </View>
  );
}