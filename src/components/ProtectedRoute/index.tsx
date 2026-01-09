import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import { AuthProvider } from "../AuthProvider";
import MainLayout from "../MainLayout";

const ProtectedRoute = () => {
  return (
    <QueryParamProvider adapter={ReactRouter6Adapter}>
      <AuthProvider>
        <MainLayout />
      </AuthProvider>
    </QueryParamProvider>
  );
};

export default ProtectedRoute;
