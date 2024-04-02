import { createSlice } from "@reduxjs/toolkit";

type InitialState = {
  user: {
    $id: string | undefined;
    name: string | undefined;
    email: string | undefined;
    role: string | undefined;
  } | null;
};

const initialState: InitialState = {
  user:
    localStorage.getItem("user") &&
    JSON.parse(localStorage.getItem("user") as string),
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state: InitialState, action) => {
      state.user = action.payload;
    },

    logOut: (state) => {
      state.user = null;
    },
  },
});

export default authSlice.reducer;
export const { login, logOut } = authSlice.actions;
