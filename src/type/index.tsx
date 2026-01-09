import { actionsConfig } from "@/constants/constants";
import { defaultParams, TableParams } from "@/utils/param-type";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { ButtonProps } from "antd";
import { SearchProps } from "antd/es/input";
import { CSSProperties, ReactNode } from "react";
import type { TableProps as AntdTableProps, TooltipProps } from "antd";

export type SortField = {
  field: string;
  sort?: "asc" | "desc";
};

export type PaginableData<T> = {
  data: T[];
  first?: boolean;
  last?: boolean;
  pageSize: number;
  totalPage: number;
  totalRecords: number;
};

export type QueryParams = typeof defaultParams;

export type SortOrder = "asc" | "desc" | null;

export interface SearchBar extends SearchProps {
  isClearable?: boolean;
}

export type ButtonPropsWithFaIcon = ButtonProps & { faIcon?: IconDefinition };
export type Actions = keyof typeof actionsConfig;
export type ActionsConfigProps =
  | Record<Actions, ButtonPropsWithFaIcon>
  | Record<string, ButtonPropsWithFaIcon>;

export type TableQueryParams<P extends TableParams> = Pick<
  P,
  keyof TableParams
>;
export type SetTableQueryParams<P extends TableParams> = React.Dispatch<
  React.SetStateAction<Pick<P, keyof TableParams>>
>;

export interface BaseTableProps<T extends object> extends AntdTableProps<T> {
  childSpacing?: number;
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
  filter?: ReactNode;
  showSearch?: boolean;
  showActionsHeader?: boolean;
  actionButtons?: ReactNode;
  hasShadow?: boolean;
  searchBar?: SearchBar;
  searchBarTooltip?: TooltipProps;
  selectionCount?: ReactNode;
  errorMessage?: string;
  leftTopMessage?: string;
  hidePagination?: boolean;
}
