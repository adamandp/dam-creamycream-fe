import {
  AddToCartDto,
  CartItemRes,
  RemoveFromCartDto,
} from "@/types/carts-interface";
import { WebResponse as WebRes } from "@/types/common-interface";
import axiosInstance from "@/utils/axios-instance";

export const cartApi = {
  getCart: async (): Promise<CartItemRes[]> => {
    const rows: CartItemRes[] = [];
    for(let page=1;page<=100;page++){
      const {data}=await axiosInstance.get<WebRes<CartItemRes[]>>("/carts/user",{params:{page,limit:100}});
      rows.push(...(data.data??[]));
      if(!data.paging||page>=data.paging.totalPages)break;
    }
    return rows;
  },

  addToCart: async (request: AddToCartDto): Promise<WebRes> => {
    return await axiosInstance
      .post<WebRes>("/carts/user/add", request)
      .then((res) => res.data);
  },

  removeFromCart: async (
    request: RemoveFromCartDto,
  ): Promise<WebRes> => {
    return await axiosInstance
      .post<WebRes>("/carts/user/remove", request)
      .then((res) => res.data);
  },
};
