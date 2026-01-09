declare module "src/mocks/browser" {
  import type { SetupWorker } from "msw";
  export const worker: SetupWorker;
}

declare module "./mocks/browser" {
  import type { SetupWorker } from "msw";
  export const worker: SetupWorker;
}
