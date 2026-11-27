import { DiscountTypeEnum } from "@/types/discount-interface";
import { ProductRecomendationRes } from "@/types/recomendations-interface";

export const mocksRecomendationsClassic: ProductRecomendationRes[] = [
  {
    id: "3d50b81e-eb10-5ef6-95e1-411be8a37b9d",
    name: "Timeless Chocolate Scoop",
    imageUrl: "/products/classic1.png",
    description:
      "An all-time favorite with smooth, creamy texture and a nostalgic taste that brings back memories of childhood summers and pure joy.",
    rate: 5,
    price: 35000,
    discountType: null,
    discountValue: null,
    discountPrice: null,
  },
  {
    id: "14c81e3c-203b-5c4e-973d-dbcfad104203",
    name: "Classic Creamy Dream",
    imageUrl: "/products/classic2.png",
    description:
      "An all-time favorite with smooth, creamy texture and a nostalgic taste. Made with premium vanilla beans for an unmatched classic experience.",
    rate: 3,
    price: 32000,
    discountType: null,
    discountValue: null,
    discountPrice: null,
  },
  {
    id: "c2663815-5b4a-5f68-8538-3564b2bb8a01",
    name: "Classic Creamy Dream",
    imageUrl: "/products/classic3.png",
    description:
      "An all-time favorite with smooth, creamy texture and a nostalgic taste. Perfect as a base for sundaes or enjoyed on its own.",
    rate: 4,
    price: 40000,
    discountType: DiscountTypeEnum.PERCENTAGE,
    discountValue: 20,
    discountPrice: 32000,
  },
  {
    id: "c92e09f4-cf54-503d-9990-63e6ce36a2b6",
    name: "Timeless Chocolate Scoop",
    imageUrl: "/products/classic4.png",
    description:
      "An all-time favorite with smooth, creamy texture and a nostalgic taste, featuring premium cocoa sourced from the finest plantations.",
    rate: 5,
    price: 38000,
    discountType: null,
    discountValue: null,
    discountPrice: null,
  },
];
