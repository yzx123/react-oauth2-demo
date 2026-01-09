import { menuItems } from "@/constants/menuItems";
import { Menu } from "antd";
import Sider from "antd/es/layout/Sider";
import { useLocation, useNavigate } from "react-router-dom";

export const SideMenu = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Sider width={200} style={{ background: "red" }}>
      <Menu
        mode="inline"
        defaultSelectedKeys={[pathname]}
        defaultOpenKeys={[pathname]}
        style={{ height: "100%", borderInlineEnd: 0 }}
        items={menuItems}
        onClick={(menu) => {
          navigate(menu.key);
        }}
      />
    </Sider>
  );
};
