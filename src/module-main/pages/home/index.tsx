import { useUserInfo } from "@/hooks/useUserInfo";

export const Home = () => {
  const { userInfo } = useUserInfo();

  return (
    <div className="container">
      <h1>Login success!</h1>
      {userInfo && (
        <div className="user-info">
          <img src={userInfo.avatar_url} alt="avatar" width="80" />
          <p>User name: {userInfo.login}</p>
          <p>Email: {userInfo.email || "unpublished"}</p>
        </div>
      )}
    </div>
  );
};
export default Home;
