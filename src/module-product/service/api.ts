import { BASE_PATH } from "@/constants/constants";
import { PaginableData, QueryParams } from "@/type";
import axios from "axios";
import { Product } from "../type/Products";

const API_MODULE = `${BASE_PATH}/products`;

export namespace Service {
  export const getProductList = (param: QueryParams) => {
    return axios
      .get<PaginableData<Product>>(`${API_MODULE}/list`, { params: param })
      .then((res) => res.data);
  };
}
