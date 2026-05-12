import { NavigationContainer } from "@react-navigation/native";
import { useEffect } from "react";
import { initDB } from "./src/db/schema";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  useEffect(() => {
    initDB();
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}