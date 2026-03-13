import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

const ForecastList = ({ forecast }) => {
  // show one forecast per day
  const dailyForecast = forecast.filter((_, i) => i % 8 === 0);

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={dailyForecast}
      keyExtractor={(item) => item.dt.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.day}>
            {new Date(item.dt * 1000).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </Text>

          <Text style={styles.temp}>{Math.round(item.main.temp)}°C</Text>

          <Text style={styles.condition}>{item.weather[0].main}</Text>
        </View>
      )}
    />
  );
};

export default ForecastList;

const styles = StyleSheet.create({
  list: {
    marginTop: 20,
    paddingBottom: 10,
  },

  card: {
    width: 100,
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginRight: 12,
    alignItems: "center",
    elevation: 4,
  },

  day: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },

  temp: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 5,
  },

  condition: {
    fontSize: 14,
    color: "#666",
    textTransform: "capitalize",
  },
});
