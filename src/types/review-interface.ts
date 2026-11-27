export interface ReviewDto {
  productId: string;
  rating: number;
  comment?: string | null;
}
export interface ReviewRes {
  id: string;
  rate: number;
  comment: string | null;
  name: string;
  imageUrl: string | null;
  createdAt: string;
}
