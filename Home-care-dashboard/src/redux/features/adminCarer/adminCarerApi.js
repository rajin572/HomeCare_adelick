import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const adminCarerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminCarer: build.query({
      query: ({ page, search, limit, company }) => ({
        url: `/users/?role=carer`,
        method: "GET",
        params: {
          page,
          search,
          limit,
          company,
        },
      }),
      providesTags: [tagTypes.adminCarer],
    }),
  }),
});

export const { useGetAdminCarerQuery } = adminCarerApi;
