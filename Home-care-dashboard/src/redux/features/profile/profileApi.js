import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query({
      query: ({ id, role }) => ({
        url: `users/user-details`,
        method: "GET",
        params: {
          id,
          role,
        },
      }),
      providesTags: [tagTypes.profile],
    }),
    updateProfile: build.mutation({
      query: (data) => ({
        url: `/users`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: [tagTypes.profile],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
