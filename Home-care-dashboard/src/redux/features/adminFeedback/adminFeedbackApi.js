import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const adminFeedbackApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllFeedback: build.query({
      query: ({ page, limit, role }) => ({
        url: `/feedback/admin`,
        method: "GET",
        params: {
          page,
          limit,
          role,
        },
      }),
      providesTags: [tagTypes.adminFeedback],
    }),
    deleteFeedback: build.mutation({
      query: ({ id }) => ({
        url: `/feedback/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.adminFeedback],
    }),
  }),
});

export const { useGetAllFeedbackQuery, useDeleteFeedbackMutation } =
  adminFeedbackApi;
