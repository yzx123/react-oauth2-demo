import LoadingModal from "@/components/LoadingModal";
import { useGetToken } from "@/module-main/service";
import { formatDate } from "@/utils/date.time";
import { notification } from "antd";
import Cookies from "js-cookie";
import { useEffect } from "react";

const LoginCallback = () => {
  const { mutateAsync } = useGetToken();
  const code = new URLSearchParams(window.location.search).get("code") ?? "";
  if (code === "") {
    window.location.href = "/";
  }
  useEffect(() => {
    mutateAsync(code)
      .then((data) => {
        const accessToken = data.access_token;
        if (accessToken) {
          Cookies.set("token", accessToken, {
            expires: 1 / 24,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
          });
          window.location.href = "/products";
        }
      })
      .catch(() => {
        notification.error({
          message: "Login failed, please try again",
          description: formatDate(new Date()),
        });
        window.location.href = "/";
      });
  }, [code]);

  return <LoadingModal />;
};

export default LoginCallback;
