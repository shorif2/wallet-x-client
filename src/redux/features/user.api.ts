import { baseApi } from "@/redux/baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/login",
        method: "POST",
        data: userInfo,
      }),
    }),
    getUserByID: builder.query({
      query: (userId) => ({
        url: `/user/${userId}`,
        method: "GET",
      }),
      providesTags: ["USER"],
    }),
    allUsers: builder.query({
      query: () => ({
        url: `/user/all-users`,
        method: "GET",
      }),
      providesTags: ["USER"],
    }),
    blockUser: builder.mutation({
      query: (userId) => ({
        url: `/user/${userId}/block`,
        method: "PATCH",
      }),
    }),
    unblockUser: builder.mutation({
      query: (userId) => ({
        url: `/user/${userId}/unblock`,
        method: "PATCH",
      }),
    }),
  }),
});

export const {
  useGetUserByIDQuery,
  useAllUsersQuery,
  useBlockUserMutation,
  useUnblockUserMutation,
  useRegisterMutation,
} = userApi;
