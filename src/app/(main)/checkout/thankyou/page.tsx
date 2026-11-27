import { redirect, notFound } from "next/navigation";
import {customerFeaturesEnabled} from "@/utils/api-config";
export default function Page(){if(!customerFeaturesEnabled)notFound();redirect("/orders");}
