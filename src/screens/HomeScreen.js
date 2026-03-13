import React, { useEffect } from "react";
import {
  View,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import WeatherCard from "../components/WeatherCard";
import SearchBar from "../components/SearchBar";
import ForecastList from "../components/ForecastList";

import {
  getWeatherByLocation,
  getWeatherByCity,
  getForecast,
} from "../redux/weatherSlice";

const HomeScreen = () => {
  const dispatch = useDispatch();

  const { weather, loading, forecast } = useSelector((state) => state.weather);

  // Run only once when screen loads
  useEffect(() => {
    dispatch(getWeatherByLocation());
  }, []);

  // Log weather whenever it changes (for debugging)
  useEffect(() => {
    if (weather?.coord) {
      dispatch(
        getForecast({
          lat: weather.coord.lat,
          lon: weather.coord.lon,
        })
      );
    }
  }, [weather]);

  return (
    <View style={styles.container}>
      <SearchBar onSearch={(city) => dispatch(getWeatherByCity(city))} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {weather && <WeatherCard weather={weather} />}
      {forecast?.length > 0 && <ForecastList forecast={forecast} />}
      <TouchableOpacity
        style={styles.refreshButton}
        onPress={() => dispatch(getWeatherByLocation())}
      >
        <Text style={styles.buttonText}>Refresh Weather</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  refreshButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
