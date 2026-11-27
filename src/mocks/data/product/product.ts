import { DiscountTypeEnum } from "@/types/discount-interface";
import { ProductRes } from "@/types/product-interface";

export const mocksProduct: ProductRes = {
  id: "c2663815-5b4a-5f68-8538-3564b2bb8a01",
  name: "Classic Creamy Dream",
  imageUrl: "/products/classic3.png",
  description:
    "An all-time favorite with smooth, creamy texture and a nostalgic taste. Perfect as a base for sundaes or enjoyed on its own.",
  rate: 4,
  sales: 100,
  category: "Classic",
  price: 40000,
  discountType: DiscountTypeEnum.PERCENTAGE,
  discountValue: 20,
  discountPrice: 32000,
};
