import { useMutation } from "@tanstack/react-query";
import { Service } from "./api";

export const useGetToken = () => {
  return useMutation({
    mutationFn: (code: string) => {
      return Service.getToken(code);
      // return Service.getTokenWithMock(code);
    },
    onError: (error) => {
      console.log("error", error);
    },
  });
};
