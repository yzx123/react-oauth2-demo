import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./App.css";
import { ErrorBoundary } from "react-error-boundary";
import { ConfigProvider } from "antd";
import { routes } from "./app-routes";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./config/react-query-config";
import { setupMockServer } from "./_mocks/browser";
import { Page404 } from "./components/ErrorPages";

const fallbackRender = () => <Page404 />;

setupMockServer();

function App() {
  const router = createBrowserRouter([
    {
      ErrorBoundary: Page404,
      hasErrorBoundary: true,
      children: [...routes],
    },
  ]);
  return (
    <ErrorBoundary fallbackRender={fallbackRender}>
      <ConfigProvider wave={{ disabled: true }}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </ConfigProvider>
    </ErrorBoundary>
  );
}

export default App;
