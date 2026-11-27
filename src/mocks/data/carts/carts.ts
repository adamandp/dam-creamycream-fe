import { CartItemRes } from "@/types/carts-interface";

export const mocksCarts: CartItemRes[] = [
  {
    id: "66d45e80-6757-5675-9842-a00d59b9ea82",
    name: "Choco Berry Cake Dream",
    imageUrl: "/products/cake1.png",
    category: "Cake",
    price: 45000,
    discountPrice: null,
    qty: 2,
  },
  {
    id: "4171ca01-3f71-5aaa-a669-2b6e51862198",
    name: "Velvet Cake Delight",
    imageUrl: "/products/cake2.png",
    category: "Cake",
    price: 65000,
    discountPrice: 45500,
    qty: 1,
  },
  {
    id: "3d50b81e-eb10-5ef6-95e1-411be8a37b9d",
    name: "Timeless Chocolate Scoop",
    imageUrl: "/products/classic1.png",
    category: "Classic",
    price: 35000,
    discountPrice: null,
    qty: 3,
  },
  {
    id: "14c81e3c-203b-5c4e-973d-dbcfad104203",
    name: "Classic Creamy Dream",
    imageUrl: "/products/classic2.png",
    category: "Classic",
    price: 32000,
    discountPrice: null,
    qty: 1,
  },
  {
    id: "c2663815-5b4a-5f68-8538-3564b2bb8a01",
    name: "Classic Creamy Dream",
    imageUrl: "/products/classic3.png",
    category: "Classic",
    price: 40000,
    discountPrice: 32000,
    qty: 2,
  },
];
