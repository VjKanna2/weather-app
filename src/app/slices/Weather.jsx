import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentWeather: {
        data: {},
        addedOn: null
    },
    searchResponse: {}
}

export const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        storeCurrentWeather: (state, action) => {
            state.currentWeather.data = action.payload
            state.currentWeather.addedOn = new Date().toISOString();
        },
        storeSearchResponse: (state, action) => {
            const { key, value } = action.payload;
            state.searchResponse[key] = [value, new Date().toISOString()];

            const keys = Object.keys(state.searchResponse);
            if (keys.length > 20) delete state.searchResponse[keys[0]];
        }
    }
})

export const currentLocationWeather = state => state.weather.currentWeather.data;
export const weatherUpdatedOn = state => state.weather.currentWeather.addedOn;
export const savedSearchReponse = state => state.weather.searchResponse;

export const { storeCurrentWeather, storeSearchResponse } = weatherSlice.actions;

export default weatherSlice.reducer;
