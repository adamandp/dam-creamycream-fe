import axios from "@/utils/axios-instance";
import {isAxiosError} from "axios";
import type {WebResponse} from "@/types/common-interface";
import type {ShipmentMethodRes} from "@/types/shipment-interface";
import type {AddressRes} from "@/types/address-interface";
export type Line={productId:string;quantity:number;discountId?:string|null};
export type CheckoutBody={order:{addressId:string;voucherIds?:string[]};orderItems:Line[];shipment:{courier:string;service:string}};
export type Order={id:string;status:string;finalPrice:number;totalPrice:number;createdAt:string;orderItems?:{id:string;productId:string;quantity:number;finalPrice:number}[];shipments?:{courier:string;service:string;cost:number;trackingNumber:string|null}[]};
export type Payment={status:string;amount?:number;methodType?:string;externalPaymentId?:string|null;initializationStartedAt?:string|null;expiryDate?:string|null;expiresAt?:string|null;paymentMethod?:string;paymentInstructions?:{qrCodeUrl?:string;virtualAccounts?:{bank:string;va_number:string}[];virtualAccountNumber?:string;billKey?:string;billerCode?:string;paymentCode?:string;store?:string;stores?:string[];redirectUrl?:string;deepLinkUrl?:string;openOvoApp?:boolean}};
export type Method={code:string;stores?:string[];clientKey?:string|null;sandbox:boolean};
export type Voucher={id:string;voucherId:string;status:string;expiredAt:string;vouchers:{name:string;code:string;group:string;minimumPurchase:number;isActive:boolean;startDate:string;endDate:string}};
export type Destination={id:number;label:string;province_name:string;city_name:string;district_name:string;subdistrict_name:string;zip_code:string|number|null};
export type Notice={id:string;isRead:boolean;createdAt:string;notifications:{title:string;message:string}};
export const errorMessage=(e:unknown)=>isAxiosError(e)?(typeof e.response?.data?.message==="string"?e.response.data.message:typeof e.response?.data?.errors==="string"?e.response.data.errors:e.message):e instanceof Error?e.message:"Request failed";
async function data<T>(path:string){return (await axios.get<WebResponse<T>>(path)).data.data as T;}
async function post<T>(path:string,body?:unknown){return (await axios.post<WebResponse<T>>(path,body)).data.data as T;}
export const commerce={
 quote:(addressId:string,items:Line[],voucherIds:string[])=>post<ShipmentMethodRes[]>("/shipments/quote",{addressId,items,voucherIds}),
 checkout:async(body:CheckoutBody,key:string)=>(await axios.post<WebResponse<{orderId:string;paymentId:string;finalPrice:number;status:string}>>("/orders/checkout",body,{headers:{"Idempotency-Key":key},timeout:30000})).data.data!,
 orders:async(page:number)=>(await axios.get<WebResponse<Order[]>>("/orders/me",{params:{page,limit:20}})).data,
 order:(id:string)=>data<Order>("/orders/"+id),
 methods:()=>data<Method[]>("/payments/methods"),
 payment:(id:string)=>data<Payment>("/payments/"+id),
 instructions:(id:string)=>data<Payment|null>("/payments/"+id+"/instructions"),
 start:async(id:string,paymentMethod:string,customer:{name:string;email:string;phone:string})=>(await axios.post<WebResponse<Payment>>("/payments/"+id+"/start",{paymentMethod,customer},{timeout:30000})).data.data!,
 sync:(id:string)=>post<Payment>("/payments/"+id+"/sync"),
 cancel:(id:string)=>post<Payment>("/payments/"+id+"/cancel"),
 destinations:async(q:string)=>(await axios.get<WebResponse<Destination[]>>("/shipments/destinations/search",{params:{q}})).data.data??[],
 addresses:()=>data<AddressRes[]>("/addresses/user"),
 createAddress:(body:Omit<AddressRes,"id"|"userId"|"createdAt"|"updatedAt">)=>post<AddressRes>("/addresses",body),
 updateAddress:async(id:string,body:Omit<AddressRes,"id"|"userId"|"createdAt"|"updatedAt">)=>{await axios.patch("/addresses/"+id,body);},
 deleteAddress:async(id:string)=>{await axios.delete("/addresses/"+id);},
 vouchers:()=>data<Voucher[]>("/user-vouchers/user"),
 notices:async()=>{try{return (await data<Notice[]>("/user-notifications/me?limit=100"))??[];}catch(e){if(isAxiosError(e)&&e.response?.status===404)return [];throw e;}},
 readNotice:async(id:string)=>{await axios.patch("/user-notifications/"+id);}
};
