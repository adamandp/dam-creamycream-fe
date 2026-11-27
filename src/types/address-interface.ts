export interface AddressRes {
  id: string;
  userId: string;
  recipientName: string;
  recipientPhoneNumber: string;
  destinationId?: number | null;
  province: string;
  city: string;
  subdistrict: string;
  village: string;
  postalCode: string;
  address: string;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
}
