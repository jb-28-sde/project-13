import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userData: {
    name: "Jaibhim",
    email: "jaibhimb@gmail.com",
    phoneNumber: "9987654321",
  },
  walletBalance: 0,
  savedLocations: ["123 Downtown ,raipur", "456, Canada,"],
  currentTrip: {
    pickup: "",
    drop: "",
    selectedMode: "",
  },
};

export const appSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = { ...state.userData, ...action.payload };
    },
    addWalletBalance: (state, action) => {
      state.walletBalance += parseFloat(action.payload);
    },
    setCurrentTrip: (state, action) => {
      state.currentTrip = { ...state.currentTrip, ...action.payload };
    },
    resetCurrentTrip: (state) => {
      state.currentTrip = {
        pickup: "",
        drop: "",
        selectedMode: "",
      };
    },
  },
});

export const {
  setUserData,
  addWalletBalance,
  setCurrentTrip,
  resetCurrentTrip,
} = appSlice.actions;

export default appSlice.reducer;