import { mainRoutes } from "./module-main/app-routes";
import { productRoutes } from "./module-product/app-routes";

export const routes = [...mainRoutes(), ...productRoutes()];
