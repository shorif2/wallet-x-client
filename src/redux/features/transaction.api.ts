import { baseApi } from "@/redux/baseApi";

export const transactionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addMoney: builder.mutation({
      query: (amount) => ({
        url: "/transaction/add",
        method: "POST",
        data: amount,
      }),
    }),
    sendMoney: builder.mutation({
      query: (data) => ({
        url: "/transaction/send",
        method: "POST",
        data: data,
      }),
    }),
    withdrawMoney: builder.mutation({
      query: (data) => ({
        url: "/transaction/withdraw",
        method: "POST",
        data: data,
      }),
    }),

    myTransactionHistory: builder.query({
      query: () => ({
        url: `/transaction/my-history`,
        method: "GET",
      }),
    }),
    transactionById: builder.query({
      query: (trncId) => ({
        url: `/transaction/${trncId}`,
        method: "GET",
      }),
    }),
    allTransactions: builder.query({
      query: (query) => ({
        url: `/transaction?${query}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useAddMoneyMutation,
  useAllTransactionsQuery,
  useSendMoneyMutation,
  useWithdrawMoneyMutation,
  useMyTransactionHistoryQuery,
  useTransactionByIdQuery,
} = transactionApi;
