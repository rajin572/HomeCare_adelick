import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const adminCompanyApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminServiceUser: build.query({
      query: ({ page, search, limit, company }) => ({
        url: `/users/?role=user`,
        method: "GET",
        params: {
          page,
          search,
          limit,
          company,
        },
      }),
      providesTags: [tagTypes.adminServiceUser],
    }),
  }),
});

export const { useGetAdminServiceUserQuery } = adminCompanyApi;
