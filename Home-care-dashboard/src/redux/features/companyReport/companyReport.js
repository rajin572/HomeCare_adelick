import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const companyReportApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllReport: build.query({
      query: ({ page, limit, role }) => ({
        url: `/report`,
        method: "GET",
        params: {
          page,
          limit,
          role,
        },
      }),
      providesTags: [tagTypes.companyReport],
    }),
    deleteReport: build.mutation({
      query: ({ id }) => ({
        url: `/report/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.companyReport],
    }),
  }),
});

export const { useGetAllReportQuery, useDeleteReportMutation } =
  companyReportApi;
