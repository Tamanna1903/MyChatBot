import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import useNomLogin from "../hooks/useLogin";
import { LoginStyles } from '../styles/LoginStyles';
import { theme } from '../styles/theme';
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import useGoogleLogin from "../hooks/useGoogleLogin";
const styles = LoginStyles(theme);


export default function LoginScreen({navigation}:any){
    const{request,promptAsync}=useGoogleLogin();
    const { email, setEmail, password, setPassword, handleLogin} = useNomLogin();
    
    const[showPassword,setShowPassword]=useState(false);
    return (
  <View style={styles.container}>

    {/* Avatar */}
    <View style={styles.top}>
      <View style={styles.avatarRing}>
        <Ionicons name="person-outline" size={28} color={theme.accent} />
      </View>
      <Text style={styles.title}>
        Welcome{' '}
        <Text style={styles.titleAccent}>Back!</Text>
      </Text>
    </View>

    <View style={styles.body}>

      {/* Email */}
      <View>
        <Text style={styles.fieldLabel}>Email</Text>
        <View style={styles.inputField}>
          <Ionicons name="mail-outline" size={16} color={theme.text.hint} />
          <TextInput
            style={styles.inputText}
            placeholder="Enter your email"
            placeholderTextColor={theme.text.hint}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>

      {/* Password */}
      <View>
        <Text style={styles.fieldLabel}>Password</Text>
        <View style={styles.inputField}>
          <Ionicons name="lock-closed-outline" size={16} color={theme.text.hint} />
          <TextInput
            style={styles.inputText}
            placeholder="Enter your password"
            placeholderTextColor={theme.text.hint}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={16}
              color={theme.text.hint}
            />
          </TouchableOpacity>
        </View>
      </View>

     
     

      {/* Login button */}
      <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}>
        <Text style={styles.btnPrimaryText}>Sign In</Text>
      </TouchableOpacity>

      {/* Sign up */}
      <View style={styles.rowBetween}>
        <Text style={styles.signupRow}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register' as never)}>
          <Text style={styles.signupLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={styles.dividerRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or continue with</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social buttons */}
      <View style={styles.socialGrid}>
        <TouchableOpacity style={styles.btnOutline} onPress={()=>promptAsync()} disabled={!request}>
          <Ionicons name="logo-google" size={16} color={theme.text.muted} />
          <Text style={styles.btnOutlineText}>Google</Text>
        </TouchableOpacity>
        
      </View>

    </View>
  </View>
);
}