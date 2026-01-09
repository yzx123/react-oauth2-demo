import { setupWorker } from "msw";
import { handlers } from "./handlers.js";
import { isDevMode } from "../utils/util.js";

export const worker = setupWorker(...handlers);
export const setupMockServer = () => {
  if (isDevMode) {
    import("./handlers.js").then(({ handlers = [] }) => {
      const worker = setupWorker(...handlers);
      worker.start({
        onUnhandledRequest: "bypass",
      });
    });
  }
};
