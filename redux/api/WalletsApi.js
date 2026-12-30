import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { delay, mockWalletsResponse } from "@/lib/mockData";

export const WalletsApi = createApi({
  reducerPath: "walletsApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (build) => ({
    getWallets: build.query({
      queryFn: async () => {
        await delay();
        return { data: mockWalletsResponse };
      },
    }),
  }),
});

export const { useGetWalletsQuery } = WalletsApi;
