export type Customer = {id:string; username:string|null; name:string|null; email:string|null; role:string; mustChangePassword:boolean};
let token:string|null=null;
let generation=0;
let pending:Promise<string>|null=null;
export const accessToken=()=>token;
export function setAccessToken(value:string|null){token=value;generation++;}
export class AccountsError extends Error {constructor(public status:number,message:string){super(message);}}
export async function accountRequest<T>(path:string,method="GET",body?:unknown,bearer=token):Promise<T>{
  const response=await fetch("/api/store-auth"+path,{method,credentials:"same-origin",cache:"no-store",headers:{"X-Store-CSRF":"1",...(body===undefined?{}:{"Content-Type":"application/json"}),...(bearer?{Authorization:"Bearer "+bearer}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
  const result=await response.json().catch(()=>null);
  if(!response.ok)throw new AccountsError(response.status,typeof result?.errors==="string"?result.errors:typeof result?.message==="string"?result.message:"Request failed ("+response.status+")");
  return result?.data as T;
}
export function refreshAccess():Promise<string>{
  if(!pending){
    const epoch=generation;
    const run=async()=>{const data=await accountRequest<{accessToken:string}>("/sessions/refresh","POST",undefined,null);if(epoch!==generation)throw new AccountsError(401,"Session changed");token=data.accessToken;return token;};
    pending=(typeof navigator!=="undefined"&&navigator.locks?(async()=>await navigator.locks.request("cream-customer-refresh",run))():run()).catch(e=>{if(e instanceof AccountsError&&e.status===401&&epoch===generation){setAccessToken(null);if(typeof window!=="undefined")window.dispatchEvent(new Event("cream-session-expired"));}throw e;}).finally(()=>{pending=null;});
  }
  return pending!;
}
export async function customerProfile(){return accountRequest<Customer>("/users/me");}
