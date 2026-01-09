import { Flex, Layout } from "antd";

import styles from "./styles.module.scss";
import ProfileAvatar from "./ProfileAvatar";

/**
 * Interface for the Header component props.
 * @interface HeaderProps
 * @property {CSSProperties} headerStyle - The style object for the header.
 */
interface HeaderProps {
  className?: string;
}

const Header = (props: Readonly<HeaderProps>) => {
  const { className } = props;

  return (
    <Layout.Header className={className} aria-label="Layout Header">
      <Flex justify="end" align="center" className={styles.container}>
        <Flex justify="space-between" align="center">
          <ProfileAvatar />
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default Header;
