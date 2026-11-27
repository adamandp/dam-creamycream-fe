import { WebResponse as WebRes } from "@/types/common-interface";
import { ShipmentCostDto, ShipmentMethodRes } from "@/types/shipment-interface";
import axiosInstance from "@/utils/axios-instance";

export const shipmentApi = {
  getShipmentMethods: async (request: ShipmentCostDto): Promise<ShipmentMethodRes[]> => {
    return (await axiosInstance.post<WebRes<ShipmentMethodRes[]>>("/shipments/cost", request)).data.data ?? [];
  },
};
