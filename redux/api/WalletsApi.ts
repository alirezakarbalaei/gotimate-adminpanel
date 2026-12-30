import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { delay, mockWalletsResponse } from "@/lib/mockData";
import type { ApiResponse, WalletsContent } from "@/lib/types";

export const WalletsApi = createApi({
  reducerPath: "walletsApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getWallets: build.query<ApiResponse<WalletsContent>, void>({
      queryFn: async () => {
        await delay();
        return { data: mockWalletsResponse };
      },
    }),
  }),
});

export const { useGetWalletsQuery } = WalletsApi;
