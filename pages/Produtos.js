import React, { useState } from "react";
import { View, StyleSheet, FlatList, Image, Alert } from "react-native";
import { Button, Card, IconButton, Text } from "react-native-paper";

export default function Produtos({ navigation }) {
  const [produtos, setProdutos] = useState([
    {
      id: "1",
      nome: "Pizza de Calabresa",
      imagem: "https://i.ibb.co/t4bJjmr/pizza.jpg",
    },
    {
      id: "2",
      nome: "Hambúrguer Artesanal",
      imagem: "https://i.ibb.co/1RBm6Sz/hamburguer.jpg",
    },
    {
      id: "3",
      nome: "Sushi",
      imagem: "https://i.ibb.co/93F82dd/lasanha.jpg",
    },
  ]);

  const excluirProduto = (id) => {
    Alert.alert("Confirmar exclusão", "Deseja realmente excluir este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => setProdutos(produtos.filter((p) => p.id !== id)),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍽️ Cardápio</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Image source={{ uri: item.imagem }} style={styles.imagem} />
            <Card.Title
              title={item.nome}
              titleStyle={{ color: "#fff" }}
              right={() => (
                <View style={{ flexDirection: "row" }}>
                  <IconButton
                    icon="pencil"
                    iconColor="#FFA500"
                    onPress={() =>
                      navigation.navigate("AdicionarProduto", {
                        produtos,
                        setProdutos,
                        editar: item,
                      })
                    }
                  />
                  <IconButton
                    icon="delete"
                    iconColor="red"
                    onPress={() => excluirProduto(item.id)}
                  />
                </View>
              )}
            />
          </Card>
        )}
      />

      <Button
        mode="contained"
        onPress={() => navigation.navigate("AdicionarProduto", { produtos, setProdutos })}
        style={styles.button}
        labelStyle={{ color: "#fff", fontWeight: "bold" }}
      >
        ➕ Adicionar Produto
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFA500",
    marginBottom: 15,
    textAlign: "center",
  },
  card: {
    marginBottom: 15,
    backgroundColor: "#111",
    borderRadius: 10,
    overflow: "hidden",
  },
  imagem: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  button: {
    backgroundColor: "#FFA500",
    marginTop: 10,
  },
});
