import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNotification: build.query({
      query: ({ page, limit, role, company }) => ({
        url: `/notifications`,
        method: "GET",
        params: {
          page,
          limit,
          role,
          company,
        },
      }),
      providesTags: [tagTypes.notification],
    }),
    readNotification: build.mutation({
      query: ({ id }) => ({
        url: `/notifications/read/${id}`,
        method: "PUT",
      }),
      invalidatesTags: [tagTypes.notification],
    }),
  }),
});

export const { useGetNotificationQuery, useReadNotificationMutation } =
  notificationApi;
