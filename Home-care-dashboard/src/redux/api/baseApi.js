/* eslint-disable no-unused-vars */
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { tagTypesList } from "../tagTypes";
import { getBaseUrl } from "../../helpers/config/envConfig";
import { getFromLocalStorage } from "../../utils/localStorage";
import Cookies from "js-cookie";
import { clearAuth } from "../features/auth/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  // credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = Cookies.get("advocate_accessToken");

    const otpVerifyToken = getFromLocalStorage("advocate_otpVerifyToken");
    const changePassToken = getFromLocalStorage("advocate_otp_match_token");

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    if (otpVerifyToken) {
      headers.set("Forget-password", `Forget-password ${otpVerifyToken}`);
    }

    if (changePassToken) {
      headers.set("Forget-password", `Forget-password ${changePassToken}`);
    }

    return headers;
  },
});

const baseQueryWithAuthCheck = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error) {
    const { status, data } = result.error;

    if (status === 401 || status === 500) {
      console.warn("Token expired or invalid. Logging out user...");

      // Dispatch logout action
      Cookies.remove("advocate_accessToken");
      api.dispatch(clearAuth());
      window.location.reload();
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithAuthCheck,
  endpoints: () => ({}),
  tagTypes: tagTypesList,
});
