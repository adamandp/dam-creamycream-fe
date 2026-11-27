"use client";
import {createContext,useContext,useEffect,useState,useCallback,useRef,type ReactNode} from "react";
import {useAppDispatch} from "@/lib/hooks";
import {checkoutSlice} from "@/lib/features/checkout-item";
import {useQueryClient} from "@tanstack/react-query";
import {useRouter,notFound} from "next/navigation";
import Link from "next/link";
import {accountRequest,customerProfile,refreshAccess,setAccessToken,AccountsError,type Customer} from "@/services/accounts-api";
import {customerFeaturesEnabled,isMocking} from "@/utils/api-config";
type Auth={user:Customer|null;loading:boolean;error:string|null;login:(username:string,password:string)=>Promise<void>;register:(username:string,password:string,confirmPassword:string)=>Promise<void>;logout:()=>Promise<void>;reload:()=>Promise<void>};
const Context=createContext<Auth|null>(null);
export function AuthProvider({children}:{children:ReactNode}){
  const [user,setUser]=useState<Customer|null>(null),[loading,setLoading]=useState(customerFeaturesEnabled),[error,setError]=useState<string|null>(null);
  const dispatch=useAppDispatch();
  const query=useQueryClient(), initialized=useRef(false);
  const clear=useCallback(()=>{setAccessToken(null);setUser(null);query.clear();dispatch(checkoutSlice.actions.clear());},[query,dispatch]);
  const reload=useCallback(async()=>{const profile=await customerProfile();if(profile.role!=="CUSTOMER")throw new AccountsError(403,"Customer account required");setUser(profile);},[]);
  useEffect(()=>{window.addEventListener("cream-session-expired",clear);return()=>window.removeEventListener("cream-session-expired",clear);},[clear]);
  useEffect(()=>{if(initialized.current||!customerFeaturesEnabled)return;initialized.current=true;if(isMocking){queueMicrotask(()=>{setUser({id:"mock",role:"CUSTOMER",name:"Mock Customer",username:"mock",email:null,mustChangePassword:false});setLoading(false);});return;}refreshAccess().then(reload).catch(e=>{if(e instanceof AccountsError&&[401,403].includes(e.status))clear();else setError(e instanceof Error?e.message:"Connection unavailable");}).finally(()=>setLoading(false));},[clear,reload]);
  async function login(username:string,password:string){const data=await accountRequest<{accessToken:string}>("/auth/login/customer","POST",{username,password},null);clear();setAccessToken(data.accessToken);await reload();setError(null);}
  async function register(username:string,password:string,confirmPassword:string){await accountRequest("/auth/register","POST",{username,password,confirmPassword},null);await login(username,password);}
  async function logout(){await accountRequest("/auth/logout","POST");clear();window.location.assign("/");}
  return <Context.Provider value={{user,loading,error,login,register,logout,reload}}>{children}</Context.Provider>;
}
export function useAuth(){const value=useContext(Context);if(!value)throw new Error("Missing AuthProvider");return value;}
export function RequireCustomer({children}:{children:ReactNode}){
  if(!customerFeaturesEnabled)notFound();
  const {user,loading,error}=useAuth();const router=useRouter();
  useEffect(()=>{if(!loading&&!user&&!error)router.replace("/login");},[loading,user,error,router]);
  if(loading)return <p className="content-container py-12">Loading account…</p>;
  if(!user)return <div className="content-container py-12">{error||"Sign in to continue."} <Link className="underline" href="/login">Sign in</Link></div>;
  if(user.mustChangePassword)return <p className="content-container py-12">Change your temporary password in <Link href="/account" className="underline">your account</Link> first.</p>;
  return children;
}
