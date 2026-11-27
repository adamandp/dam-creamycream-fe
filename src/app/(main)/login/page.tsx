"use client";
import {useState,type FormEvent} from "react";
import {useRouter} from "next/navigation";
import {useAuth} from "@/providers/auth-provider";
import {customerFeaturesEnabled} from "@/utils/api-config";
import {notFound} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
export default function Login(){
  const {login,register,loading}=useAuth();const router=useRouter();
  const [signUp,setSignUp]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
  async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const f=new FormData(e.currentTarget);try{const username=String(f.get("username")),password=String(f.get("password"));if(signUp)await register(username,password,String(f.get("confirm")));else await login(username,password);router.replace("/");}catch(e){setError(e instanceof Error?e.message:"Unable to sign in");}finally{setBusy(false);}}
  if(!customerFeaturesEnabled)notFound();
  return <main className="content-container py-16"><form onSubmit={submit} className="mx-auto max-w-md grid gap-4 rounded-3xl border bg-card p-8"><h1 className="text-3xl font-bold text-pink-500">{signUp?"Create account":"Sign in"}</h1><label>Username<Input name="username" required autoComplete="username" minLength={3} maxLength={50}/></label><label>Password<Input name="password" type="password" autoComplete={signUp?"new-password":"current-password"} required minLength={8}/></label>{signUp&&<label>Confirm password<Input name="confirm" type="password" autoComplete="new-password" required/></label>}{error&&<p role="alert" className="text-red-500">{error}</p>}<Button disabled={busy||loading}>{busy?"Please wait…":signUp?"Register":"Sign in"}</Button><button type="button" className="underline" onClick={()=>setSignUp(!signUp)}>{signUp?"Already registered? Sign in":"Create an account"}</button></form></main>;
}
