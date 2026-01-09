import { rest } from "msw";
import { mockProducts } from "./data/product";
import _ from "lodash";
import { Product } from "@/module-product/type/Products";

const KEY_PRODUCT_LIST = "product_list";
const pageSize = 10;
export const handlers = [
  rest.get("/api/products/list", (req, res, ctx) => {
    let pageNumber = Number(req.url.searchParams.get("page"));
    let searchFilter = req.url.searchParams.get("q");
    let sort = req.url.searchParams.get("sort");
    if (!pageNumber || pageNumber <= 1) pageNumber = 1;
    let data = JSON.parse(
      localStorage.getItem(KEY_PRODUCT_LIST) ?? "[]"
    ) as Product[];
    let filteredData = _.cloneDeep(data);

    if (searchFilter) {
      filteredData = filteredData.filter(
        (item) =>
          item.name.includes(searchFilter) ||
          item.description?.includes(searchFilter)
      );
    }
    if (sort && sort.length) {
      let [field, dir] = sort[0].split(":");
      let sortDir: "asc" | "desc" = "asc";

      if (dir.toLowerCase() === "desc") {
        sortDir = "desc";
      }
      filteredData = _.orderBy(filteredData, field, sortDir);
    }
    const totalRecords = filteredData.length;
    const totalPage =
      totalRecords === 0 ? 0 : Math.trunc((totalRecords - 1) / pageSize) + 1;
    filteredData = filteredData.slice(
      pageSize * (pageNumber - 1),
      pageSize * pageNumber
    );

    let resp = {
      data: filteredData,
      first: !pageNumber || pageNumber === 1,
      last: pageNumber === totalPage,
      pageSize,
      totalPage,
      totalRecords,
    };

    return res(ctx.status(200), ctx.json(resp));
  }),
  rest.post("/api/github/login/oauth/access_token/mock", (_, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        access_token: "ssss",
      })
    );
  }),
  rest.post("/api/github/user/mock", (_, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        name: "test_name_with_mock",
        avatar_url: "",
        login: "test_name_with_mock",
        email: "test_name_with_mock@test.com",
      })
    );
  }),
];

if (!localStorage.getItem(KEY_PRODUCT_LIST)) {
  localStorage.setItem(KEY_PRODUCT_LIST, JSON.stringify(mockProducts));
}
