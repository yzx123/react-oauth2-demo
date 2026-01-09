import type { SetupWorker, RestHandler } from "msw";

declare module "*mocks/browser" {
  // 导出 worker 实例，与 browser.js 中的导出完全一致
  export const worker: SetupWorker;
}

declare module "*mocks/handlers" {
  export const handlers: RestHandler[];
}
