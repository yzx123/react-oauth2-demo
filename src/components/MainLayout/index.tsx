import { Layout } from "antd";
import { type ReactNode, Suspense } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Outlet } from "react-router-dom";

import LoadingModal from "@/components/LoadingModal";

import { AuthProvider } from "../AuthProvider";
import Header from "../Header";
import { SideMenu } from "../SiderMenu";
import styles from "./index.module.scss";

const { Content } = Layout;

interface MainLayoutProps {
  children?: ReactNode;
}

const MainLayout = (props: Readonly<MainLayoutProps>) => {
  const { children } = props;

  return (
    <HelmetProvider>
      <Helmet titleTemplate="%s | React OAuth2 Demo">
        <title>React OAuth2 Demo</title>
      </Helmet>
      <AuthProvider>
        <Layout className={styles.layout}>
          <Layout style={{ height: "100vh" }}>
            <Header className={styles.header} />
            <Layout>
              <SideMenu />
              <Layout style={{ padding: "24px 16px" }}>
                <Suspense fallback={<LoadingModal />}>
                  <Content>{children ?? <Outlet />}</Content>
                </Suspense>
              </Layout>
            </Layout>
          </Layout>
        </Layout>
      </AuthProvider>
    </HelmetProvider>
  );
};

export default MainLayout;
