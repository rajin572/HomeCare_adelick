import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/auth";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation({
      query: (loginData) => ({
        url: `${auth_url}/local`,
        method: "POST",
        body: loginData,
      }),
      invalidatesTags: [tagTypes.user],
    }),
    forgetPassword: build.mutation({
      query: (userEmail) => {
        return {
          url: `${auth_url}/forget-password`,
          method: "POST",
          body: userEmail,
        };
      },
      invalidatesTags: [tagTypes.user],
    }),
    forgetOtpVerify: build.mutation({
      query: (otpData) => {
        return {
          url: `${auth_url}/verify-otp`,
          method: "POST",
          body: otpData,
        };
      },
      invalidatesTags: [tagTypes.user],
    }),

    resetPassword: build.mutation({
      query: (resetData) => {
        return {
          url: `${auth_url}/reset-password`,
          method: "POST",
          body: resetData,
        };
      },
      invalidatesTags: [tagTypes.user],
    }),
    changePassword: build.mutation({
      query: (resetData) => {
        return {
          url: `${auth_url}/change-password`,
          method: "PATCH",
          body: resetData,
        };
      },
      invalidatesTags: [tagTypes.user],
    }),
  }),
});

export const {
  useLoginMutation,
  useForgetPasswordMutation,
  useForgetOtpVerifyMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;
