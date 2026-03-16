import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchWeatherByCoords,
  fetchWeatherByCity,
  fetchForecast,
} from "../services/weatherApi";
import { getLocation } from "../utils/location";

export const getWeatherByLocation = createAsyncThunk(
  "weather/getWeatherByLocation",
  async (_, { rejectWithValue }) => {
    try {
      const { latitude, longitude } = await getLocation();

      console.log("User Location:", latitude, longitude);

      const data = await fetchWeatherByCoords(latitude, longitude);
      console.log("Weather API Response:", data);
      return data;
    } catch (error) {
      console.log("Weather API ERROR:", error.response?.data || error.message);
      return rejectWithValue(error.message);
    }
  }
);

export const getWeatherByCity = createAsyncThunk(
  "weather/getWeatherByCity",
  async (city) => {
    const data = await fetchWeatherByCity(city);
    return data;
  }
);

export const getForecast = createAsyncThunk(
  "weather/getForecast",
  async ({ lat, lon }) => {
    const data = await fetchForecast(lat, lon);
    return data.list;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    weather: null,
    forecast: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getWeatherByLocation.pending, (state) => {
        state.loading = true;
      })
      .addCase(getWeatherByLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.weather = action.payload;
      })
      .addCase(getWeatherByLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(getWeatherByCity.pending, (state) => {
        state.loading = true;
      })
      .addCase(getWeatherByCity.fulfilled, (state, action) => {
        state.loading = false;
        state.weather = action.payload;
      })
      .addCase(getWeatherByCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getForecast.pending, (state) => {
        state.loading = true;
      })
      .addCase(getForecast.fulfilled, (state, action) => {
        state.loading = false;
        state.forecast = action.payload;
      })
      .addCase(getForecast.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default weatherSlice.reducer;
