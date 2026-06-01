import { useState } from "react";
import useFirestore from "../hooks/useFirestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RegisterStyles } from "../styles/RegisterStyles";
import { theme } from "../styles/theme";

const styles=RegisterStyles(theme);

export default function RegisterScreen({navigation}:any){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const[showPassword,setShowPassword]=useState(false);
    const{saveUser}=useFirestore();
    
    const handleSave=async()=>{
        if(!name|| !email){
            alert("Name and email are required");
            return;
        }
        try{
            await createUserWithEmailAndPassword(auth,email,password);
            await saveUser(name,email,password);
            navigation.navigate("Main" as never);
        }
        catch(err:any){
            alert(err.message);
        }
    }

    return(
        <View style={styles.container}>
          <View style={styles.top}>
                <View style={styles.avatarRing}>
                  <Ionicons name="person-outline" size={28} color={theme.accent} />
                </View>
                <Text style={styles.title}>
                  Sign Up To Get{' '}
                  <Text style={styles.titleAccent}>Started!</Text>
                </Text>
              </View>
               <View style={styles.body}>
           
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
                {/*Password */}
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

            
                <TouchableOpacity style={styles.btnPrimary} onPress={handleSave}>
                        <Text style={styles.btnPrimaryText}>Sign Up</Text>
                    </TouchableOpacity>
                    
                <View style={styles.rowBetween}>
                    <Text style={styles.signupRow}>Have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
                    <Text style={styles.signupLink}>Login</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}