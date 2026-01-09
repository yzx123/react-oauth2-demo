import { BaseTableProps, SetTableQueryParams, TableQueryParams } from "@/type";
import { defaultParams, TableParams } from "@/utils/param-type";
import {
  Flex,
  PaginationProps,
  Table,
  TableProps as AntdTableProps,
} from "antd";
import ActionsHeader from "../ActionHeader";
import { generateSortParams } from "@/utils/util";
import { useQueryParams } from "use-query-params";

export interface TableProps<
  T extends object,
  P extends TableParams = TableParams
> extends BaseTableProps<T> {
  queryParams?: TableQueryParams<P>;
  setQueryParams?: SetTableQueryParams<P>;
}
export const CustomTable = <T extends object, P extends TableParams>(
  props: TableProps<T, P>
) => {
  const {
    showActionsHeader,
    actionButtons,
    pagination,
    queryParams,
    setQueryParams,
    ...rest
  } = props;

  const [_urlQueryParams, setUrlQueryParams] = useQueryParams(defaultParams);
  const handleChangePagination: PaginationProps["onChange"] = (page, size) => {
    const current = page ?? 1;
    const pageSize = size ?? 10;
    if (!queryParams) {
      setUrlQueryParams({
        page: current,
        size: pageSize,
      });
    } else {
      setQueryParams?.((pre) => ({
        ...pre,
        page: current,
        size: pageSize,
      }));
    }
  };

  const handleTableChange: AntdTableProps<T>["onChange"] = (
    _pagination,
    _filters,
    sorter,
    { action }
  ) => {
    if (action === "sort") {
      const sortParams = generateSortParams(sorter);
      const hasSortParams = sortParams.length > 0;
      if (!queryParams) {
        setUrlQueryParams({
          sort: hasSortParams ? sortParams : null,
        });
      } else {
        setQueryParams?.((pre) => ({
          ...pre,
          sort: hasSortParams ? sortParams : null,
        }));
      }
    }
  };
  const onSearch = (value: string) => {
    if (!queryParams) {
      setUrlQueryParams({
        page: 1,
        q: value,
      });
    } else {
      setQueryParams?.((pre) => ({
        ...pre,
        page: 1,
        q: value,
      }));
    }
  };
  return (
    <Flex gap={16} vertical>
      {showActionsHeader && (
        <ActionsHeader actionButtons={actionButtons} searchBar={{ onSearch }} />
      )}
      <Table
        {...rest}
        onChange={handleTableChange}
        pagination={{
          ...pagination,
          onChange: handleChangePagination,
        }}
      />
    </Flex>
  );
};
