import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Laskin from "./Laskin";
import Historia from "./Historia";
import { StyleSheet, Text, View, Button, TextInput, FlatList } from 'react-native';

const Stack = createNativeStackNavigator();

export default function App() {

  const [history, setHistory] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Laskin">
        <Stack.Screen name="Laskin">
          {(props) => (
            <Laskin {...props} history={history} setHistory={setHistory} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Historia">
          {(props) => <Historia {...props} history={history} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 180,
    padding: 20,
  },

  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    textAlign: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "50%",
    marginTop: 10,
    marginBottom: 20,
  },

  result: {
    fontSize: 18,
    fontWeight: "bold",
    paddingBottom: 10,
  },

   historyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 30,
  },

  historyItem: {
    fontSize: 16,
    paddingVertical: 2,
  },

});