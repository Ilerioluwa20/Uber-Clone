import { createSlice } from "@reduxjs/toolkit";

// Initial navigation state
const initialState = {
  origin: null,
  destination: null,
  travelTimeInformation: null,
  selectedRide: null, // ✅ Added this
};

export const navSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    setOrigin: (state, action) => {
      state.origin = action.payload;
    },
    setDestination: (state, action) => {
      state.destination = action.payload;
    },
    setTravelTimeInformation: (state, action) => {
      state.travelTimeInformation = action.payload;
    },
    setSelectedRide: (state, action) => {
      state.selectedRide = action.payload; // ✅ Added this reducer
    },
  },
});

// Export actions
export const {
  setOrigin,
  setDestination,
  setTravelTimeInformation,
  setSelectedRide, // ✅ Exported this
} = navSlice.actions;

// Export selectors
export const selectOrigin = (state) => state.nav.origin;
export const selectDestination = (state) => state.nav.destination;
export const selectTravelTimeInformation = (state) =>
  state.nav.travelTimeInformation;
export const selectSelectedRide = (state) => state.nav.selectedRide; // ✅ Optional selector

// Export reducer
export default navSlice.reducer;
