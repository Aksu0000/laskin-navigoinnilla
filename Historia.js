import React from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";

export default function Historia({ route }) {
    const { history } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historia</Text>
      <FlatList
        data={history}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (<Text style={styles.historyItem}>{item}</Text>)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 80,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  historyItem: {
    fontSize: 16,
    paddingVertical: 2,
  },
});