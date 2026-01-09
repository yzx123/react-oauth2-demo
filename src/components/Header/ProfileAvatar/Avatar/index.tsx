import { memo } from "react";
import type { AvatarProps as AntAvatarProps } from "antd";
import { Avatar as AntAvatar } from "antd";

import styles from "./index.module.scss";

interface AvatarProps extends AntAvatarProps {
  name?: string;
}

const CustomAvatar = (props: AvatarProps) => {
  const { name, ...rest } = props;

  const initials = (): string | null => {
    const trimmedName = name && name.trim();

    if (!trimmedName) return null;
    const nameArray = trimmedName.split(" ");

    if (nameArray.length === 1) return nameArray[0].charAt(0).toUpperCase();

    const [firstChar, lastChar] = [
      nameArray[0].charAt(0),
      nameArray[1].charAt(0),
    ];

    return (firstChar + lastChar).toUpperCase();
  };

  return (
    <AntAvatar
      size={30}
      shape="circle"
      alt={name}
      className={styles["custom-avatar"]}
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...rest}
    >
      {initials()}
    </AntAvatar>
  );
};

const Avatar = memo(CustomAvatar);

export default Avatar;
