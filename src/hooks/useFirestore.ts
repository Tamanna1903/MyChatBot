import { useState, useEffect } from "react";
import { db, auth } from "../config/firebase";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";  
import { Alert } from "react-native";

const useFirestore =()=>{
const[userData,setUserData]=useState<any>(null);
 const [error, setError] = useState<any>(null);

 useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          }
        } catch (err: any) {
          setError(err.message);
        }
      }
    });
    return unsubscribe;
  }, []);
   const saveUser = async (name: string, email: string, password: string) => {
    try {
      const user = auth.currentUser;
      if (user) {
        await setDoc(doc(db, "users", user.uid), { name, email });
        setUserData({ name, email });
      }
    } catch (err: any) {
      setError(err.message);
    }
  };
  const deleteuser=async()=>{
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete this account",
      [
        {text:"Cancel",style:"cancel"},
        {text:"Delete",style:"destructive",
          onPress:async()=>{
       try {
         const user = auth.currentUser;
          if (!user) {
      alert("No user logged in");
      return;
    }
          await deleteDoc(doc(db, "users",user.uid));
          console.log("firestore deleted");

          await user.delete();
          console.log("Auth deleted")

          navigation.navigate("Login" as never);
        } catch (err: any) {
          console.log("Error:", err.message);
        }}}]);
      };
      
      const handleLogout=async()=>{
        await signOut(auth);
     }

  return { userData, error, saveUser,deleteuser,handleLogout };
};



export default useFirestore;
