import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const companyUsersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUser: build.query({
      query: ({ page, search, limit, role, company }) => ({
        url: `/users`,
        method: "GET",
        params: {
          page,
          search,
          limit,
          role,
          company,
        },
      }),
      providesTags: [tagTypes.companyUser],
    }),
    singleServiceUser: build.query({
      query: ({ id }) => ({
        url: `/users/user-details`,
        method: "GET",
        params: {
          id,
        },
      }),
      providesTags: [tagTypes.singleServiceUser],
    }),
    addUser: build.mutation({
      query: (data) => ({
        url: `/auth/sign-up`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.companyUser, tagTypes?.companyRatio],
    }),
    blockUser: build.mutation({
      query: ({ id }) => ({
        url: `/users/ban/${id}`,
        method: "PUT",
      }),
      invalidatesTags: [
        tagTypes.companyUser,
        tagTypes?.companyReport,
        tagTypes?.companyRatio,
      ],
    }),
    unblockUser: build.mutation({
      query: ({ id }) => ({
        url: `/users/unBan/${id}`,
        method: "PUT",
      }),
      invalidatesTags: [
        tagTypes.companyUser,
        tagTypes?.companyReport,
        tagTypes?.companyRatio,
      ],
    }),
    getCarerList: build.query({
      query: ({ page, search, limit, serviceuser }) => ({
        url: `/company/carerlist`,
        method: "GET",
        params: {
          page,
          search,
          limit,
          // company,
          serviceuser,
        },
      }),
      providesTags: [tagTypes.companyUser],
    }),
    assignCarer: build.mutation({
      query: (data) => ({
        url: `/carer`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.companyUser, tagTypes?.singleServiceUser],
    }),
    removeCarer: build.mutation({
      query: (data) => ({
        url: `/carer/remove`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.companyUser, tagTypes?.singleServiceUser],
    }),
  }),
});

export const {
  useGetUserQuery,
  useSingleServiceUserQuery,
  useAddUserMutation,
  useBlockUserMutation,
  useUnblockUserMutation,
  useGetCarerListQuery,
  useAssignCarerMutation,
  useRemoveCarerMutation,
} = companyUsersApi;
