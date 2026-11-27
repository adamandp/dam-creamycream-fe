"use client";
import {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import Link from "next/link";
import {RequireCustomer} from "@/providers/auth-provider";
import {commerce,errorMessage} from "@/services/commerce-api";
import {Button} from "@/components/ui/button";
import {rupiahFormatter} from "@/utils/rupiah-formatter";
function Orders(){const [page,setPage]=useState(1);const q=useQuery({queryKey:["orders",page],queryFn:()=>commerce.orders(page)});return <main className="content-container py-12 grid gap-4"><h1 className="text-3xl font-bold text-pink-500">Orders</h1>{q.isPending&&<p>Loading…</p>}{q.isError&&<p role="alert">{errorMessage(q.error)}</p>}{q.data?.data?.length===0&&<p>No orders yet.</p>}{q.data?.data?.map(o=><Link href={"/orders/"+o.id} key={o.id} className="rounded-xl bg-card border p-5 grid gap-2"><strong>{o.id}</strong><span>{o.status} · {rupiahFormatter.format(o.finalPrice)}</span><small>{new Date(o.createdAt).toLocaleString()}</small></Link>)}<div className="flex gap-2"><Button disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</Button><Button disabled={page>=(q.data?.paging?.totalPages??1)} onClick={()=>setPage(p=>p+1)}>Next</Button></div></main>}
export default function Page(){return <RequireCustomer><Orders/></RequireCustomer>}
