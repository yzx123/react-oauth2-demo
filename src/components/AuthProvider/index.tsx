import { UserInfo } from "@/type/User";
import Cookies from "js-cookie";
import { createContext, useMemo, useState } from "react";
import LoadingModal from "../LoadingModal";
import { useGetCurrentUserInfo } from "./service";
import { Page503 } from "../ErrorPages";

interface UseAuthProps {
  token: string;
  setToken: (newToken: string) => void;
  userInfo: UserInfo;
}

export const AuthContext = createContext<UseAuthProps>({
  token: "",
  userInfo: {} as any,
  setToken: () => {},
});
AuthContext.displayName = "AuthContext";

export const AuthProvider = ({ children }: React.PropsWithChildren) => {
  const [token, setTokenState] = useState(Cookies.get("token"));

  if (!token) {
    window.location.replace("/login");
    return;
  }
  const setToken = (newToken: string) => {
    setTokenState(newToken);
  };

  const { data, isLoading, isError } = useGetCurrentUserInfo(token);
  const contextValue = useMemo(
    () => ({
      userInfo: data,
      token: token,
      setToken,
    }),
    [token, data]
  );

  if (isLoading) return <LoadingModal />;
  if (isError) return <Page503 />;
  return (
    <AuthContext.Provider value={contextValue as UseAuthProps}>
      {children}
    </AuthContext.Provider>
  );
};
