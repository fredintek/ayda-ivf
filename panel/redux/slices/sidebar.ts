import { createSlice } from "@reduxjs/toolkit";

interface InitialStateType {
  isOpen: boolean;
}

const initialState: InitialStateType = {
  isOpen: false,
};

const sideBarSlice = createSlice({
  name: "sideBar",
  initialState,
  reducers: {
    // regular Reducers
    toggleSidebar: (state, action) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { toggleSidebar } = sideBarSlice.actions;

export default sideBarSlice.reducer;
