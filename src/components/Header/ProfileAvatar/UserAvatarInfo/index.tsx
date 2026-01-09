import { Flex, Typography } from "antd";

import Avatar from "../Avatar";

import styles from "./styles.module.scss";
import { UserInfo } from "@/type/User";

const { Text } = Typography;

const UserAvatarInfo = ({ user }: Readonly<{ user: UserInfo }>) => {
  const { login, email } = user;

  return (
    <Flex align="center" className={styles["user-avatar-info"]}>
      <Avatar name={login} />
      <Flex vertical>
        <Text strong>{login}</Text>
        <Text>{email}</Text>
      </Flex>
    </Flex>
  );
};

export default UserAvatarInfo;
