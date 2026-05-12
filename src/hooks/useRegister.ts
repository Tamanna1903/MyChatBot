import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useState } from "react";
import { auth, db } from "../config/firebase";
import { doc, setDoc } from "firebase/firestore";
function useRegister(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const [name,setName]=useState("");
    const handleRegister = async () => {
    try{
        const res=await createUserWithEmailAndPassword(auth,email,password);
        await updateProfile(res.user,{
            displayName:name
        });
        console.log("Dispaly name:",res.user.displayName);
        await setDoc(
            doc(db,"users",res.user.uid),{
                name,
                email,
                uid:res.user.uid,
                createdAt:new Date().toISOString(),
            });
            console.log("Saved to Firestore");
            console.log("User created:", res.user);
            navigation.navigate("Main" as never);



    }
catch(err:any){
    console.log("Error:",err.message);
}
return{email,setEmail,password,setPassword,name,setName,handleRegister}};}

export default useRegister;