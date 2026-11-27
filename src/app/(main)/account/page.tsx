"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {useAuth} from "@/providers/auth-provider";
import {accountRequest,refreshAccess,AccountsError,setAccessToken} from "@/services/accounts-api";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
export default function Page(){const {user,loading,logout,reload}=useAuth();const [busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function action(e:FormEvent<HTMLFormElement>,password=false){e.preventDefault();setBusy(true);setMessage("");const f=new FormData(e.currentTarget);try{
 if(password){const body={currentPassword:String(f.get("current")),newPassword:String(f.get("new"))};try{await accountRequest("/users/me/password","PUT",body);}catch(e){if(!(e instanceof AccountsError)||e.status!==401)throw e;await refreshAccess();await accountRequest("/users/me/password","PUT",body);}setAccessToken(null);window.location.assign("/login");}
 else{const body={name:String(f.get("name")).trim()||null,email:String(f.get("email")).trim()||null};try{await accountRequest("/users/me","PATCH",body);}catch(e){if(!(e instanceof AccountsError)||e.status!==401)throw e;await refreshAccess();await accountRequest("/users/me","PATCH",body);}await reload();setMessage("Profile updated.");}
 }catch(e){setMessage(e instanceof Error?e.message:"Request failed");}finally{setBusy(false);}}
 if(loading)return <p className="content-container py-12">Loading account…</p>;
 if(!user)return <p className="content-container py-12"><Link className="underline" href="/login">Sign in</Link> to manage your account.</p>;
 return <main className="content-container max-w-3xl py-12 grid gap-5"><h1 className="text-3xl font-bold text-pink-500">My account</h1><p>{user.username??user.email}</p>{user.mustChangePassword&&<p className="text-red-500">Change your temporary password before continuing.</p>}
 {!user.mustChangePassword&&<><nav className="flex flex-wrap gap-4"><Link className="underline" href="/orders">Orders</Link><Link className="underline" href="/account/addresses">Addresses</Link><Link className="underline" href="/account/vouchers">Vouchers</Link><Link className="underline" href="/notifications">Notifications</Link></nav><form key={user.id} className="bg-card border rounded-2xl p-5 grid gap-3" onSubmit={e=>action(e)}><h2 className="font-semibold">Profile</h2><label>Name<Input name="name" defaultValue={user.name??""}/></label><label>Email<Input name="email" type="email" defaultValue={user.email??""}/></label><Button disabled={busy}>Save profile</Button></form></>}
 <form className="bg-card border rounded-2xl p-5 grid gap-3" onSubmit={e=>action(e,true)}><h2 className="font-semibold">Change password</h2><label>Current password<Input name="current" type="password" autoComplete="current-password" required/></label><label>New password<Input name="new" type="password" autoComplete="new-password" required minLength={8}/></label><Button disabled={busy}>Change password</Button></form>{message&&<p role="status">{message}</p>}<Button variant="outline" disabled={busy} onClick={async()=>{setBusy(true);try{await logout();}catch(e){setMessage(e instanceof Error?e.message:"Sign out failed");}finally{setBusy(false);}}}>Sign out</Button></main>;
}
