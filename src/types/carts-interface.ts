interface AddToCartDto {
  productId: string;
  quantity: number;
}

interface RemoveFromCartDto {
  productId: string;
  quantity: number;
}

interface CartItemRes {
  id: string;
  name: string;
  imageUrl: string | null;
  category: string;
  price: number;
  discountPrice: number | null;
  qty: number;
  discountId?: string | null;
}

export type { AddToCartDto, RemoveFromCartDto, CartItemRes };
