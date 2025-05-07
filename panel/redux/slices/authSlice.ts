import apiSlice from "../api";
import { UserRole } from "@/constants/auth.constants";
import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

type UserType = {
  id: number;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  role: UserRole;
};

interface LoginErrorResponse {
  message?: string;
  error?: string;
  statusCode?: number;
}

interface InitialStateType {
  token: string | null;
  user: Partial<UserType> | null;
  forgotPasswordEmail: string;
}

const initialState: InitialStateType = {
  token: null,
  user: {},
  forgotPasswordEmail: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action) => {
      state.token = action.payload;
    },

    setForgotPassword: (state, action) => {
      state.forgotPasswordEmail = action.payload;
    },

    logoutUser: (state, action) => {
      state.token = null;
      state.user = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(apiSlice.endpoints.login.matchFulfilled, (state, action) => {
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
        toast.success(action.payload.message);
        window.location.reload();
      })
      .addMatcher(apiSlice.endpoints.login.matchRejected, (state, action) => {
        const errData = action.payload?.data as LoginErrorResponse;
        toast.error(errData?.message as string);
      })
      .addMatcher(apiSlice.endpoints.logout.matchFulfilled, (state, action) => {
        state.user = {};
        state.token = "";
        window.location.reload();
      })
      .addMatcher(apiSlice.endpoints.logout.matchRejected, (state, action) => {
        const errData = action.payload?.data as LoginErrorResponse;
        toast.error(errData?.message as string);
      });
  },
});

export const { setAccessToken, logoutUser, setForgotPassword } =
  authSlice.actions;

export default authSlice.reducer;
