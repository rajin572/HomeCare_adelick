import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const companyDashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    companyAllRatio: build.query({
      query: ({ year, company }) => ({
        url: `/users/ratio`,
        method: "GET",
        params: {
          year,
          company,
        },
      }),
      providesTags: [tagTypes.companyRatio],
    }),
    companyuUserCount: build.query({
      query: ({ id }) => ({
        url: `/users/userCount`,
        method: "GET",
        params: {
          company: id,
        },
      }),
      providesTags: [tagTypes.companyRatio],
    }),
  }),
});

export const { useCompanyAllRatioQuery, useCompanyuUserCountQuery } =
  companyDashboardApi;
