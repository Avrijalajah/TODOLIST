import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "students",
  initialState: [],
  reducers: {
    addStudent: (state, action) => {
      state.push({
        id: Date.now(),
        nama: action.payload.nama,
        kelas: action.payload.kelas,
        alamat: action.payload.alamat
      });
    },
    removeStudent: (state, action) => {
      return state.filter(s => s.id !== action.payload);
    }
  }
});

export const { addStudent, removeStudent } = studentSlice.actions;
export default studentSlice.reducer;