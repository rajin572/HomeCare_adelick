import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const adminCompanyApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminCompany: build.query({
      query: ({ page, search, limit }) => ({
        url: `/company`,
        method: "GET",
        params: {
          page,
          search,
          limit,
        },
      }),
      providesTags: [tagTypes.adminCompany],
    }),
    addCompany: build.mutation({
      query: (data) => ({
        url: `/company`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.adminCompany],
    }),
    blockCompany: build.mutation({
      query: ({ id }) => ({
        url: `/company/ban-company/${id}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.adminCompany],
    }),
    unblockCompany: build.mutation({
      query: ({ id }) => ({
        url: `/company/unBan-company/${id}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.adminCompany],
    }),
  }),
});

export const {
  useGetAdminCompanyQuery,
  useAddCompanyMutation,
  useBlockCompanyMutation,
  useUnblockCompanyMutation,
} = adminCompanyApi;
