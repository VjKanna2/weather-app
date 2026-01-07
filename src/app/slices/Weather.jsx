import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: null,
    addedOn: null
}

export const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        updateWeather: (state, action) => {
            state.data = action.payload
            state.addedOn = new Date().toISOString();
        }
    }
})

export const currentLocationWeather = state => state.weather.data;
export const weatherUpdatedOn = state => state.weather.addedOn;

export const { updateWeather } = weatherSlice.actions;

export default weatherSlice.reducer;
