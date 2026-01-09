import { GITHUB_OAUTH_CONFIG } from "@/constants/oauth";
import axios from "axios";

export namespace Service {
  export const getToken = (code: string) => {
    return axios
      .post(
        `http://localhost:3001/api/github/token`,
        {
          code,
          redirect_uri: GITHUB_OAUTH_CONFIG.redirectUri,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => res.data);
  };

  export const getTokenWithMock = (code: string) => {
    return axios
      .post(
        "/api/github/login/oauth/access_token/mock",
        {
          code,
          redirect_uri: GITHUB_OAUTH_CONFIG.redirectUri,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      )
      .then((res) => res.data);
  };
}
