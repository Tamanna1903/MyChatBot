import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useFirestore from "../hooks/useFirestore";
import { theme } from '../styles/theme';
import { ProfileStyles } from '../styles/ProfileStyles';


export default function ProfileScreen({navigation}:any){
    const styles = ProfileStyles(theme);

    

    return (
       <View style={styles.container}>
           <Text style={styles.name}>Profile Screen</Text>
           
          
       </View>
    );
}
