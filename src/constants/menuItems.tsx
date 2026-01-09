import { AppstoreOutlined, MailOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";

type MenuItem = Required<MenuProps>["items"][number];

export const menuItems: MenuItem[] = [
  {
    key: "/home",
    label: "Home",
    icon: <MailOutlined />,
  },
  {
    key: "/products",
    label: "Products",
    icon: <AppstoreOutlined />,
  },
];
