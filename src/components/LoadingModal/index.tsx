import { createPortal } from "react-dom";
import { Spin, Typography } from "antd";

import styles from "./index.module.scss";
import { JSX } from "react";

const { Text } = Typography;

const LoadingModal = (): JSX.Element => {
  return createPortal(
    <div className={styles["loading-modal"]} data-testid="loading-modal">
      <div className={styles.backdrop} />
      <Spin
        tip={
          <Text strong>
            We are preparing data for you, please wait for a moment...
          </Text>
        }
      >
        <div className={styles["custom-loading-modal-container"]} />
      </Spin>
    </div>,
    document.body
  );
};

export default LoadingModal;
