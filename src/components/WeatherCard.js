import React from "react";
import { View, Text, StyleSheet } from "react-native";

const WeatherCard = ({ weather }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weather.name}</Text>

      <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>

      <Text>{weather.weather[0].main}</Text>

      <Text>Humidity: {weather.main.humidity}%</Text>

      <Text>Wind: {weather.wind.speed} m/s</Text>
    </View>
  );
};

export default WeatherCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
    marginTop: 20,
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
  },
  temp: {
    fontSize: 42,
  },
});
