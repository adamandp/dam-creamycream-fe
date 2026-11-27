"use client";
import {Bell} from "lucide-react";
import Link from "next/link";
import {useQuery} from "@tanstack/react-query";
import {commerce} from "@/services/commerce-api";
export default function NotificationButton({size="size-c-5"}:{size?:string}){
 const q=useQuery({queryKey:["notices"],queryFn:commerce.notices,refetchInterval:60000});
 return <Link href="/notifications" aria-label="Notifications" className="relative"><Bell className={size}/>{q.data?.some(n=>!n.isRead)&&<span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-pink-500"/>}</Link>;
}
