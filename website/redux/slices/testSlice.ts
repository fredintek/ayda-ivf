import { createSlice } from "@reduxjs/toolkit";

interface InitialStateType {
  tester: boolean;
}

const initialState: InitialStateType = {
  tester: false,
};

const testSlice = createSlice({
  name: "test",
  initialState,
  reducers: {
    // regular Reducers
    setTester: (state, action) => {
      state.tester = !state.tester;
    },
  },
});

export default testSlice.reducer;
