import { baseApi } from "@/redux/baseApi";

export const walletApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    walletByUserId: builder.query({
      query: (userId) => ({
        url: `/wallet/user/${userId}`,
        method: "GET",
      }),
    }),
    walletByWalletNumber: builder.query({
      query: (walletNumber) => ({
        url: `/wallet/${walletNumber}`,
        method: "GET",
      }),
    }),
    blockWallet: builder.mutation({
      query: (userId) => ({
        url: `/user/${userId}/block`,
        method: "PATCH",
      }),
    }),
    unblockWallet: builder.mutation({
      query: (userId) => ({
        url: `/user/${userId}/unblock`,
        method: "PATCH",
      }),
    }),
  }),
});

export const {
  useBlockWalletMutation,
  useWalletByWalletNumberQuery,
  useWalletByUserIdQuery,
  useUnblockWalletMutation,
} = walletApi;
