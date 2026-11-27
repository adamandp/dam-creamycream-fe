import { notFound } from "next/navigation";
import { customerFeaturesEnabled } from "@/utils/api-config";
import { RequireCustomer } from "@/providers/auth-provider";
import CheckoutContent from "./checkout-content";

export default function Page() {
  if (!customerFeaturesEnabled) notFound();
  return <RequireCustomer><CheckoutContent /></RequireCustomer>;
}
