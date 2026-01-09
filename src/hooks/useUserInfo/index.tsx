import { AuthContext } from "@/components/AuthProvider";
import { useContext } from "react";

export const useUserInfo = () => {
  const { userInfo, token, setToken } = useContext(AuthContext);
  return {
    userInfo,
    token,
    setToken,
  };
};
