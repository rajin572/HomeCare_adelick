import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const adminDashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllUser: build.query({
      query: () => ({
        url: `/users`,
        method: "GET",
      }),
    }),
    userCount: build.query({
      query: () => ({
        url: `/users/userCount`,
        method: "GET",
      }),
      providesTags: [tagTypes.adminCompany],
    }),
    allRatio: build.query({
      query: ({ year }) => ({
        url: `/users/all-ratio`,
        method: "GET",
        params: {
          year,
        },
      }),
      providesTags: [tagTypes.adminCompany],
    }),
    getStaticContent: build.query({
      query: ({ type }) => ({
        url: `static-contents`,
        method: "GET",
        params: { type },
      }),
      providesTags: [tagTypes.staticContent],
    }),
    addStaticContent: build.mutation({
      query: (data) => ({
        url: `/static-contents`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
  }),
});

export const {
  useGetAllUserQuery,
  useUserCountQuery,
  useAllRatioQuery,
  useGetStaticContentQuery,
  useAddStaticContentMutation,
} = adminDashboardApi;
