import { QueryCache, QueryClient } from "@tanstack/react-query";
import axios from "axios";

import { notification } from "antd";
import { formatDate } from "@/utils/date.time";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000,
    },
  },
  queryCache: new QueryCache({
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const isNetworkError = error.code === "ERR_NETWORK";

        if (isNetworkError) {
          notification.error({
            message: "Net work error",
            description: formatDate(new Date()),
          });
        }
      }

      return error;
    },
  }),
});
