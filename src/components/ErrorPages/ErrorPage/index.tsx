import { useNavigate } from "react-router-dom";
import { Button, Row, Space, Typography } from "antd";

import styles from "./style.module.scss";

type ErrorInfo = {
  title: string;
  paragraph: string;
};

export const ErrorPage = ({ code }: { code: string }) => {
  const mappedErrorInfo: Record<string, ErrorInfo> = {
    error404: {
      title: "Oops! Page cannot be found",
      paragraph: "It looks like the page you are looking for no longer exists.",
    },
    error503: {
      title: "The page you are looking for is temporarily unavailable",
      paragraph: "You may wish to try again later",
    },
  };
  const navigate = useNavigate();
  const handleClose = () => {
    navigate("/products");
  };

  const errorInfo = mappedErrorInfo[`error${code}`];

  return (
    <div className={styles["error-page"]}>
      <Space direction="vertical" size={40}>
        <Row align="middle" justify="center">
          <div className={styles["img-container"]}>
            <img src="/error.png" alt={errorInfo?.title} />
            <span className={styles["error-code"]}>{code}</span>
          </div>
        </Row>
        <Row align="middle" justify="center">
          <Space direction="vertical" align="center" size="large">
            <Space direction="vertical" align="center" size={13}>
              <Typography.Title>{errorInfo?.title}</Typography.Title>
              <Typography.Paragraph>
                {errorInfo?.paragraph}
              </Typography.Paragraph>
            </Space>
            <Button onClick={handleClose}>Go to homepage</Button>
          </Space>
        </Row>
      </Space>
    </div>
  );
};
