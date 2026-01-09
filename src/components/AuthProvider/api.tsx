import axios from "axios";
import { GITHUB_OAUTH_CONFIG } from "@/constants/oauth";
import { UserInfo } from "@/type/User";

export namespace AuthService {
  export const getUser = (token?: string) => {
    return axios
      .get<UserInfo>(GITHUB_OAUTH_CONFIG.userInfoUrl, {
        headers: { Authorization: `token ${token}` },
      })
      .then((res) => res.data)
      .catch(() => {
        throw new Error("Unauthenticated");
      });
  };
}
