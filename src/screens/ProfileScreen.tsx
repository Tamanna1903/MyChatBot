import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useFirestore from "../hooks/useFirestore";
import { theme } from '../styles/theme';
import { ProfileStyles } from '../styles/ProfileStyles';



export default function ProfileScreen({navigation}:any){
    const styles = ProfileStyles(theme);
    const { userData, handleLogout, deleteuser } = useFirestore();
  

    return (
       <View style={styles.container}>
           <View style={styles.header}>
             <View style={styles.headerAvatar}>
               <Ionicons name="person-outline" size={32} color={theme.accent} />
             </View>
             <Text style={styles.name}>{userData?.name || 'User'}</Text>
             <Text style={styles.email}>{userData?.email || ''}</Text>
           </View>

           {/* Settings Section */}
           <View style={styles.body}>
           
             {/* Logout Button */}
             <TouchableOpacity 
               style={styles.logoutButton}
               onPress={handleLogout}
             >
               <Ionicons name="log-out-outline" size={18} color={theme.danger} />
               <Text style={styles.logoutText}>Logout</Text>
             </TouchableOpacity>
           </View>
       </View>
    );
}
