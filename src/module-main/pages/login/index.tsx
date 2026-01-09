import { GITHUB_OAUTH_CONFIG } from "../../../constants/oauth";

export const Login = () => {
  const getAuthorizeUrl = () => {
    const params = new URLSearchParams({
      client_id: GITHUB_OAUTH_CONFIG.clientId,
      redirect_uri: GITHUB_OAUTH_CONFIG.redirectUri,
      scope: GITHUB_OAUTH_CONFIG.scope,
      response_type: "code",
    });
    return `${GITHUB_OAUTH_CONFIG.authorizeUrl}?${params.toString()}`;
  };

  const handleLogin = () => {
    window.location.href = getAuthorizeUrl();
  };

  return (
    <div className="container login-page">
      <h1>React OAuth2 With GitHub</h1>
      <button onClick={handleLogin} className="login-btn">
        GitHub Login
      </button>
    </div>
  );
};
export default Login;
