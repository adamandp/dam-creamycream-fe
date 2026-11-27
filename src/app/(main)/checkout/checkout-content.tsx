"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import {useAppSelector,useAppDispatch} from "@/lib/hooks";
import {checkoutSlice} from "@/lib/features/checkout-item";
import {cartApi} from "@/services/cart-api";
import {commerce,errorMessage,type CheckoutBody} from "@/services/commerce-api";
import {useAuth} from "@/providers/auth-provider";
import {Button} from "@/components/ui/button";
import {rupiahFormatter} from "@/utils/rupiah-formatter";
export default function CheckoutContent(){
 const selected=useAppSelector(s=>s.checkoutSlice.items),dispatch=useAppDispatch(),query=useQueryClient(),router=useRouter(),{user}=useAuth();
 const [addressId,setAddressId]=useState(""),[shipping,setShipping]=useState<{key:string;code:string;service:string;cost:number}|null>(null),[voucherIds,setVouchers]=useState<string[]>([]);
 const cart=useQuery({queryKey:["carts"],queryFn:cartApi.getCart});
 const addresses=useQuery({queryKey:["addresses"],queryFn:commerce.addresses});
 const vouchers=useQuery({queryKey:["vouchers"],queryFn:commerce.vouchers});
 const items=(cart.data??[]).filter(i=>selected.some(s=>s.id===i.id));
 const lines=items.map(i=>({productId:i.id,quantity:i.qty,discountId:i.discountId??null})).sort((a,b)=>a.productId.localeCompare(b.productId));
 const key=JSON.stringify({addressId,lines,voucherIds});
 const quotes=useQuery({queryKey:["quote",key],queryFn:()=>commerce.quote(addressId,lines,voucherIds),enabled:!!addressId&&lines.length>0&&lines.length===selected.length});
 const current=shipping?.key===key?shipping:null;
 const subtotal=items.reduce((n,i)=>n+(i.discountPrice??i.price)*i.qty,0);
 const checkout=useMutation({mutationFn:async()=>{
  if(!user||!current||!lines.length||lines.length!==selected.length)throw new Error("Select valid checkout items, address and courier.");
  const body:CheckoutBody={order:{addressId,voucherIds},orderItems:lines,shipment:{courier:current.code,service:current.service}};
  const storage="cream-checkout:"+user.id;const fingerprint=JSON.stringify(body);
  let attempt:{fingerprint:string;id:string}|null=null;try{attempt=JSON.parse(sessionStorage.getItem(storage)||"null");}catch{}
  const id=attempt?.fingerprint===fingerprint?attempt.id:crypto.randomUUID();
  sessionStorage.setItem(storage,JSON.stringify({fingerprint,id}));
  const order=await commerce.checkout(body,id);sessionStorage.removeItem(storage);return order;
 },onSuccess:order=>{dispatch(checkoutSlice.actions.clear());void query.invalidateQueries({queryKey:["carts"]});void query.invalidateQueries({queryKey:["orders"]});void query.invalidateQueries({queryKey:["vouchers"]});router.push("/orders/"+order.orderId);}});
 return <main className="content-container py-12 grid gap-5 max-w-4xl"><h1 className="text-3xl font-bold text-pink-500">Checkout</h1>
 {cart.isPending?<p>Loading cart…</p>:cart.isError?<p role="alert">{errorMessage(cart.error)}</p>:items.length===0||items.length!==selected.length?<p>Select available items in <Link className="underline" href="/carts">your cart</Link> first.</p>:<>
 <section className="rounded-2xl border bg-card p-5 grid gap-3"><h2 className="font-semibold">Delivery address</h2>{addresses.isError&&<p role="alert">{errorMessage(addresses.error)}</p>}{addresses.isPending&&<p>Loading addresses…</p>}{addresses.data?.map(a=><label key={a.id} className="flex gap-3 border rounded-xl p-3"><input type="radio" name="address" checked={addressId===a.id} disabled={!a.destinationId||checkout.isPending} onChange={()=>setAddressId(a.id)}/><span>{a.recipientName} · {a.address}, {a.city}{!a.destinationId&&" (shipping destination missing)"}</span></label>)}<Link href="/account/addresses" className="text-pink-500 underline">Manage delivery addresses</Link></section>
 <section className="rounded-2xl border bg-card p-5 grid gap-3"><h2 className="font-semibold">Vouchers</h2>{vouchers.isError&&<p role="alert">{errorMessage(vouchers.error)}</p>}{(vouchers.data??[]).filter(v=>v.status==="CLAIMED"&&v.vouchers.isActive&&new Date(v.expiredAt)>new Date()&&new Date(v.vouchers.endDate)>new Date()&&new Date(v.vouchers.startDate)<=new Date()).map(v=><label key={v.id} className="flex gap-3"><input type="checkbox" checked={voucherIds.includes(v.voucherId)} disabled={checkout.isPending||(!voucherIds.includes(v.voucherId)&&(voucherIds.length>=2||subtotal<v.vouchers.minimumPurchase||(vouchers.data??[]).some(x=>voucherIds.includes(x.voucherId)&&x.vouchers.group===v.vouchers.group)))} onChange={e=>setVouchers(old=>e.target.checked?[...old,v.voucherId]:old.filter(id=>id!==v.voucherId))}/>{v.vouchers.name} ({v.vouchers.code})</label>)}{!vouchers.isPending&&!vouchers.data?.some(v=>v.status==="CLAIMED")&&<p>No claimed vouchers.</p>}</section>
 <section className="rounded-2xl border bg-card p-5 grid gap-3"><h2 className="font-semibold">Shipping</h2>{!addressId?<p>Choose an address first.</p>:quotes.isFetching?<p>Calculating shipping…</p>:quotes.isError?<p role="alert">{errorMessage(quotes.error)} <button onClick={()=>void quotes.refetch()} className="underline">Retry</button></p>:quotes.data?.length===0?<p>No available courier.</p>:quotes.data?.map(s=><label key={s.code+s.service} className="flex gap-3 border rounded-xl p-3"><input name="shipping" type="radio" checked={current?.code===s.code&&current?.service===s.service} disabled={checkout.isPending} onChange={()=>setShipping({key,code:s.code,service:s.service,cost:s.cost})}/><span>{s.name} · {s.service} · {s.etd} · {rupiahFormatter.format(s.cost)}</span></label>)}</section>
 <section className="rounded-2xl border bg-card p-5 grid gap-3"><h2 className="font-semibold">Order summary</h2>{items.map(i=><div key={i.id} className="flex justify-between"><span>{i.name} × {i.qty}</span><span>{rupiahFormatter.format((i.discountPrice??i.price)*i.qty)}</span></div>)}<p>Estimated total: <strong>{rupiahFormatter.format(subtotal+(current?.cost??0))}</strong></p><p className="text-sm text-muted-foreground">Final amount, vouchers and shipping are verified by the server before payment.</p>{checkout.isError&&<p role="alert" className="text-red-500">{errorMessage(checkout.error)}. Retry unchanged or check <Link href="/orders" className="underline">orders</Link> before creating another checkout.</p>}<Button disabled={!current||quotes.isFetching||quotes.isError||checkout.isPending} onClick={()=>checkout.mutate()}>{checkout.isPending?"Creating order…":"Create order"}</Button></section></>}</main>;
}
