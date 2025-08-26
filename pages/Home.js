import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Button } from "react-native-paper";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍔 Bem-vindo ao Comidas Jesus!</Text>
      <Text style={styles.subtitle}>Peça sua comida favorita online.</Text>

      <Button
        mode="contained"
        onPress={() => navigation.navigate("Produtos")}
        style={styles.button}
        labelStyle={{ color: "#000", fontWeight: "bold" }}
      >
        Ver Cardápio
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFA500",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FFA500",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
});
