import { QueryParams } from "@/type";
import { useQuery } from "@tanstack/react-query";
import { Service } from "./api";

export const useGetProductsList = (param: QueryParams) => {
  return useQuery({
    queryKey: ["useGetProductsList", param],
    queryFn: () => Service.getProductList(param),
  });
};
