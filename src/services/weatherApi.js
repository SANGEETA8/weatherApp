import axios from "axios";

const API_KEY = "7dda95010b23dde6350cf34aab47a341";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Create axios instance
const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});

// Common params
const defaultParams = {
  appid: API_KEY,
  units: "metric",
};

/* Fetch weather using coordinates */
export const fetchWeatherByCoords = async (lat, lon) => {
  const params = new URLSearchParams({
    ...defaultParams,
    lat,
    lon,
  });

  const res = await weatherApi.get(`?${params.toString()}`);
  return res.data;
};

/* Fetch weather using city */
export const fetchWeatherByCity = async (city) => {
  const params = new URLSearchParams({
    ...defaultParams,
    q: city,
  });

  const res = await weatherApi.get(`?${params.toString()}`);
  return res.data;
};

export const fetchForecast = async (lat, lon) => {
  const res = await weatherApi.get(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        ...defaultParams,
        lat,
        lon,
      },
    }
  );

  return res.data;
};
