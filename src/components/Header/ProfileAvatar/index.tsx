import type { MouseEvent, ReactNode } from "react";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { MenuProps } from "antd";
import { Button, Dropdown, Flex, Space, Typography } from "antd";

import styles from "./styles.module.scss";
import Avatar from "./Avatar";
import Cookies from "js-cookie";
import UserAvatarInfo from "./UserAvatarInfo";
import { useUserInfo } from "@/hooks/useUserInfo";

const { Text } = Typography;

const menuItemKeys = {
  myProfile: "MY-PROFILE",
  signOut: "SIGN-OUT",
};

const ProfileAvatar = () => {
  const { userInfo } = useUserInfo();

  const handleSignOut = () => {
    Cookies.remove("token");
    window.location.replace("/");
  };

  const renderDropdown = (menu: ReactNode) =>
    userInfo ? (
      <Flex vertical className={styles.content}>
        <UserAvatarInfo user={userInfo} />
        {menu}
      </Flex>
    ) : null;

  const handleClick = (event: MouseEvent) => {
    event.stopPropagation();
  };

  const items: MenuProps["items"] = [
    { type: "divider" },
    {
      label: <Text onClick={handleClick}>My profile</Text>,
      key: menuItemKeys.myProfile,
    },
    {
      label: (
        <Text
          strong
          className={styles["sign-out-item"]}
          onClick={handleSignOut}
        >
          Sign out
        </Text>
      ),
      key: menuItemKeys.signOut,
    },
  ];

  return (
    <Dropdown
      menu={{ items }}
      trigger={["click"]}
      overlayClassName={styles["dropdown-menu"]}
      dropdownRender={renderDropdown}
    >
      <Button
        type="text"
        className={styles["profile-menu-btn"]}
        data-testid="dropdown-button"
      >
        <Avatar name={userInfo?.login} data-testid="avatar" />
        <Space size={4}>
          <Flex vertical>
            <Text className={styles.user_info_text}>{userInfo?.login}</Text>
          </Flex>
          <FontAwesomeIcon icon={faChevronDown} fontSize={14} />
        </Space>
      </Button>
    </Dropdown>
  );
};

export default ProfileAvatar;
