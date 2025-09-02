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
      imagem: "../assets/comidas/sushi.jpg",
    },
    {
      id: "4",
      nome: "Pizza de Calabresa",
      imagem: "https://i.ibb.co/t4bJjmr/pizza.jpg",
    },
    {
      id: "5",
      nome: "Hambúrguer Artesanal",
      imagem: "https://i.ibb.co/1RBm6Sz/hamburguer.jpg",
    },
    {
      id: "6",
      nome: "Sushi",
      imagem: "../assets/comidas/sushi.jpg",
    },
    {
      id: "7",
      nome: "Pizza de Calabresa",
      imagem: "https://i.ibb.co/t4bJjmr/pizza.jpg",
    },
    {
      id: "8",
      nome: "Hambúrguer Artesanal",
      imagem: "https://i.ibb.co/1RBm6Sz/hamburguer.jpg",
    },
    {
      id: "9",
      nome: "Sushi",
      imagem: "../assets/comidas/sushi.jpg",
    },
  ]);
  const [pagina, setPagina] = useState(1);
  const itensPorPagina = 5;

  const totalPaginas = Math.ceil(produtos.length / itensPorPagina);
  const produtosPaginados = produtos.slice(
    (pagina - 1) * itensPorPagina,
    pagina * itensPorPagina
  );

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
        data={produtosPaginados}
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
        ListFooterComponent={
          <View style={styles.pagination}>
            <Button
              mode="outlined"
              disabled={pagina === 1}
              onPress={() => setPagina(pagina - 1)}
              style={styles.pageBtn}
              labelStyle={{ color: "#fff", fontWeight: "bold" }}
            >
              Anterior
            </Button>
            <Text style={{ color: "#fff", marginHorizontal: 10 }}>
              Página {pagina} de {totalPaginas}
            </Text>
            <Button
              mode="outlined"
              disabled={pagina === totalPaginas}
              onPress={() => setPagina(pagina + 1)}
              style={styles.pageBtn}
              labelStyle={{ color: "#fff", fontWeight: "bold" }}
            >
              Próxima
            </Button>
          </View>
        }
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
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  pageBtn: {
    borderColor: "#FFA500",
    borderWidth: 1,
    marginHorizontal: 5,
  },
});
