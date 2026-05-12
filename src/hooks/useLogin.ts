import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { auth } from "../config/firebase";

function useNomLogin(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");

    const handleLogin=async()=>{
        try{
            const res=await signInWithEmailAndPassword(auth,email,password);
            navigation.navigate("Main" as never);

        }catch(err:any){
            console.log("Error",err.message);
        
        }
    }
    return{ email,setEmail,password,setPassword,handleLogin}
}
export default useNomLogin;