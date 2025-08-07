import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/auth";

const reduxStore = configureStore({
  reducer: {
    auth: authSlice,
  },
});

export type RootState = ReturnType<typeof reduxStore.getState>;
export default reduxStore;
