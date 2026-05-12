import { useEffect } from "react";
import { View,Text,Image } from "react-native";
import { theme } from '../styles/theme';
import { SplashStyles } from "../styles/SplashStyles";
export default function SplashScreen({navigation}:any){
    const styles = SplashStyles(theme);
    useEffect(()=>{
        setTimeout(()=>{
        navigation.navigate(
            "Login" as never
        )
        },3000

        )
    },[]);

    return(
        <View style={styles.splashcontainer}>
            <Image source={require("../../assets/ChatBotLogo.png")}/>
            <Text>SplashScreen ChatBot</Text>
        </View>
    )
}