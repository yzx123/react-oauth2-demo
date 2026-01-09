import LoadingModal from "@/components/LoadingModal";
import { CustomTable } from "@/components/Table";
import { ActionsConfigProps } from "@/type";
import { defaultParams } from "@/utils/param-type";
import { generateActionButtons } from "@/utils/util";
import { Flex, Modal, Typography } from "antd";
import { useQueryParams } from "use-query-params";
import { productListTableColumn } from "./config";
import { useState } from "react";
import type { Key } from "react";
import { Product } from "@/module-product/type/Products";
import { useGetProductsList } from "@/module-product/service";

const ProductList = () => {
  const [queryParams, _setQueryParams] = useQueryParams(defaultParams);
  const [selectProduct, setSelectProduct] = useState<Product>();

  const { data, isLoading } = useGetProductsList(queryParams as never);

  const toBcContinue = (title: string) => {
    Modal.info({
      title,
      content: "To be continue...",
    });
  };
  const actionButtonsConfig: ActionsConfigProps = {
    create: {
      onClick: () => {
        toBcContinue("Create product");
      },
    },

    edit: {
      onClick: () => {
        if (selectProduct?.id) {
          toBcContinue("Edit product");
        }
      },
      disabled: !selectProduct?.id,
    },
  };

  const actionButton = generateActionButtons(actionButtonsConfig);

  const handleSelectedRowChange = (_: Key[], selectedRows: Product[]) => {
    if (selectedRows.length > 0) {
      setSelectProduct(selectedRows[0]);
    }
  };
  const handleView = (id: string) => {
    console.log("id", id);
    toBcContinue("View product");
  };

  return (
    <>
      {isLoading && <LoadingModal />}
      <Flex vertical gap={8}>
        <Typography.Title level={4}>Product list</Typography.Title>
        <CustomTable
          rowKey="id"
          dataSource={data?.data ?? []}
          columns={productListTableColumn(handleView)}
          pagination={{
            total: data?.totalRecords,
            pageSize: data?.pageSize,
          }}
          showActionsHeader={true}
          actionButtons={actionButton}
          rowSelection={{
            type: "radio",
            onChange: handleSelectedRowChange,
            selectedRowKeys: [selectProduct?.id ?? ""],
          }}
        />
      </Flex>
    </>
  );
};
export default ProductList;
