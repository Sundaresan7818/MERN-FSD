import {createContext,useContext,useEffect,useState} from "react";import * as auth from "../api/authApi";
const C=createContext();export const useAuth=()=>useContext(C);
export function AuthProvider({children}){const [user,setUser]=useState(null),[loading,setLoading]=useState(true);
useEffect(()=>{auth.me().then(r=>setUser(r.data.data)).catch(()=>setUser(null)).finally(()=>setLoading(false));},[]);
const signIn=async data=>{const r=await auth.login(data);setUser(r.data.data);return r.data;};
const signUp=async data=>auth.register(data);
const signOut=async()=>{try{await auth.logout();}finally{setUser(null);}};
return <C.Provider value={{user,loading,signIn,signUp,signOut,setUser}}>{children}</C.Provider>;}