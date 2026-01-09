import { useQuery } from "@tanstack/react-query";
import { AuthService } from "./api";

export const useGetCurrentUserInfo = (token?: string) => {
  return useQuery({
    queryKey: ["useGetCurrentUserInfo", token],
    queryFn: async () => {
      return AuthService.getUser(token);
    },
    enabled: !!token,
  });
};
