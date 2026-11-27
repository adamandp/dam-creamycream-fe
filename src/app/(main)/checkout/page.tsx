import { RequireCustomer } from "@/providers/auth-provider";
import CheckoutContent from "./checkout-content";

export default function Page() {

  return <RequireCustomer><CheckoutContent /></RequireCustomer>;
}
