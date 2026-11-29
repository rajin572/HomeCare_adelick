import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  accessToken: null,
  userInfo: null,
  // Add more user-related state if needed
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
    },
    clearAuth: (state) => {
      state.accessToken = null;
      state.userInfo = null;
      Cookies.remove("advocate_accessToken");
    },
  },
});

export const { setAccessToken, setUserInfo, clearAuth, getUserInfo } =
  authSlice.actions;
export const selectToken = (state) => state.auth.accessToken;
export const selectUser = (state) => state.auth.userInfo;

export default authSlice.reducer;
