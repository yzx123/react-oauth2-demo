import { actionsConfig } from "@/constants/constants";
import { Actions, ActionsConfigProps, SortOrder } from "@/type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Flex } from "antd";
import {
  SorterResult,
  SortOrder as AntdSortOrder,
} from "antd/es/table/interface";
import { merge } from "lodash";
import { ReactNode } from "react";

export const isDevMode = import.meta.env.MODE === "development";

export function formatTextInput(value = ""): string {
  return value.trim();
}

export function mapSortOrder(order?: AntdSortOrder): SortOrder {
  if (!order) return null;

  return order === "ascend" ? "asc" : "desc";
}

export function generateSortParams<T>(
  sorter: SorterResult<T> | SorterResult<T>[]
): string[] {
  if (Array.isArray(sorter)) {
    return sorter.reduce<string[]>((acc, sort) => {
      const order = mapSortOrder(sort.order);
      const key = sort.columnKey;

      return key && order ? [...acc, `${key}:${order}`] : acc;
    }, []);
  }

  const order = mapSortOrder(sorter.order);
  const key = sorter.columnKey;

  return order && key ? [`${key}:${order}`] : [];
}

export function generateActionButtons(config: ActionsConfigProps): ReactNode {
  return (
    <Flex gap={8}>
      {Object.keys(config).map((button) => {
        const customProps = config[button as Actions] || {};
        const defaultProps = actionsConfig[button as Actions] || {};
        const mergedProps = merge({}, defaultProps, customProps);
        const { faIcon, icon, children, ...buttonProps } = mergedProps || {};

        return (
          <Button
            key={button}
            icon={faIcon ? <FontAwesomeIcon icon={faIcon} /> : icon}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            // eslint-disable-next-line react/jsx-props-no-spreading
            {...buttonProps}
          >
            {children}
          </Button>
        );
      })}
    </Flex>
  );
}
