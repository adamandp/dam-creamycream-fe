"use client";
import {RequireCustomer} from "@/providers/auth-provider";
import {commerce,errorMessage} from "@/services/commerce-api";
import {useQuery} from "@tanstack/react-query";
function Vouchers(){const q=useQuery({queryKey:["vouchers"],queryFn:commerce.vouchers});return <main className="content-container py-12 grid gap-4"><h1 className="text-3xl font-bold text-pink-500">My vouchers</h1>{q.isPending&&<p>Loading…</p>}{q.isError&&<p role="alert">{errorMessage(q.error)}</p>}{q.data?.length===0&&<p>No vouchers assigned to your account.</p>}{q.data?.map(v=><div key={v.id} className="bg-card border rounded-xl p-5"><strong>{v.vouchers.name}</strong><p>{v.vouchers.code} · {v.status}</p><p>Expires {new Date(v.expiredAt).toLocaleDateString()}</p></div>)}</main>}
export default function Page(){return <RequireCustomer><Vouchers/></RequireCustomer>}
