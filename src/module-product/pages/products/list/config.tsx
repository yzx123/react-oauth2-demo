import { Product } from "@/module-product/type/Products";
import { formatDayjsDate } from "@/utils/date.time";
import { Typography } from "antd";
import { ColumnsType } from "antd/es/table";
import { Dayjs } from "dayjs";

export const productListTableColumn = (
  handleClick: (id: string) => void
): ColumnsType<Product> => [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: true,
    width: "20%",
    render: (value: string, record) => {
      return (
        <Typography.Link
          onClick={() => handleClick(record?.id ?? "")}
          underline
        >
          {value}
        </Typography.Link>
      );
    },
  },
  {
    title: "Description",
    dataIndex: "description",
    key: "description",
    sorter: true,
    width: "50%",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    sorter: true,
    width: "10%",
  },
  {
    title: "Create Time",
    dataIndex: "createTime",
    key: "createTime",
    sorter: true,
    render: (value?: Dayjs) => (!!value ? formatDayjsDate(value) : "-"),
    width: "10%",
  },
  {
    title: "Update Time",
    dataIndex: "updateTime",
    key: "updateTime",
    sorter: true,
    render: (value?: Dayjs) => (!!value ? formatDayjsDate(value) : "-"),
    width: "10%",
  },
];
