import { DiscountTypeEnum } from "@/types/discount-interface";
import { ProductRecomendationRes } from "@/types/recomendations-interface";

export const mocksOffersRecomendations: ProductRecomendationRes[] = [
  {
    id: "948b92de-6ea9-51b2-b7dc-77aaf303b49e",
    name: "Double Delight Cone",
    imageUrl: "/products/cornetto2.png",
    description:
      "Crispy cone filled with layers of creamy delight and surprise toppings, featuring a double swirl of vanilla and dark chocolate bliss.",
    rate: 3,
    price: 28000,
    discountType: DiscountTypeEnum.PERCENTAGE,
    discountValue: 10,
    discountPrice: 25200,
  },
  {
    id: "9d3aa808-ec2d-5ae4-b594-d45b3e5f03ed",
    name: "Almond Swirl Cone",
    imageUrl: "/products/cornetto3.png",
    description:
      "Crispy cone filled with layers of creamy delight and surprise toppings, topped with caramelized almonds for an extra crunch in every bite.",
    rate: 4,
    price: 27000,
    discountType: DiscountTypeEnum.PERCENTAGE,
    discountValue: 10,
    discountPrice: 24300,
  },
  {
    id: "6ee86c16-0d56-5817-99d1-02d9654c49d3",
    name: "Fruity Chill Mix",
    imageUrl: "/products/fruit-based3.png",
    description:
      "Refreshing fruit flavors packed into a cool, colorful scoop. Featuring a mix of summer berries and a hint of refreshing lime.",
    rate: 5,
    price: 35000,
    discountType: DiscountTypeEnum.PERCENTAGE,
    discountValue: 10,
    discountPrice: 31500,
  },
  {
    id: "8481e50e-401f-5c38-9d08-b066557b49eb",
    name: "Sicilian Lemon Gelato",
    imageUrl: "/products/gelato3.png",
    description:
      "Authentic Italian gelato made with premium ingredients and bold flavor. The perfect balance of tartness and silky smooth texture.",
    rate: 5,
    price: 50000,
    discountType: DiscountTypeEnum.PERCENTAGE,
    discountValue: 20,
    discountPrice: 40000,
  },
  {
    id: "18242cc1-fdd2-5058-b93f-bc5c3426266d",
    name: "Oatmilk Berry Cool",
    imageUrl: "/products/vegan6.png",
    description:
      "Dairy-free frozen dessert made from natural plant-based ingredients. Refreshingly light and ethically sourced, a berry lover's vegan dream.",
    rate: 5,
    price: 55000,
    discountType: DiscountTypeEnum.FIXED,
    discountValue: 5000,
    discountPrice: 50000,
  },
];
