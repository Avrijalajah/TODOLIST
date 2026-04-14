import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./Studentslice.js";

const store = configureStore({
  reducer: {
    students: studentReducer
  }
});

export { store };