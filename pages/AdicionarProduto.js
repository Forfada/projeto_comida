import React, { useState, useEffect } from "react";
import { View, StyleSheet, Image, TouchableOpacity, Text, Alert } from "react-native";
import { Button, TextInput } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";

export default function AdicionarProduto({ route, navigation }) {
  const { produtos, setProdutos, editar } = route.params || {};

  const [nome, setNome] = useState("");
  const [imagem, setImagem] = useState(null);

  useEffect(() => {
    if (editar) {
      setNome(editar.nome);
      setImagem(editar.imagem);
    }
  }, [editar]);

  
  const escolherImagem = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão necessária", "Conceda acesso à galeria para escolher uma imagem.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImagem(result.assets[0].uri);
    }
  };

  const salvarProduto = () => {
    if (nome.trim() === "" || !imagem) {
      Alert.alert("Atenção", "Preencha o nome e escolha uma imagem.");
      return;
    }

    if (editar) {
      // edita
      setProdutos(
        produtos.map((p) =>
          p.id === editar.id ? { ...p, nome: nome, imagem: imagem } : p
        )
      );
    } else {
      // adiciona
      setProdutos([
        ...produtos,
        { id: Date.now().toString(), nome: nome, imagem: imagem },
      ]);
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{editar ? "✏️ Editar Produto" : "➕ Novo Produto"}</Text>

      <TextInput
        mode="outlined"
        label="Nome do Produto"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
        theme={{
          colors: { text: "#fff", placeholder: "#fff", primary: "#FFA500" },
        }}
        textColor="#fff"
      />

        <TouchableOpacity style={styles.imgPicker} onPress={escolherImagem}>
        {imagem ? (
            <>
            <Image source={{ uri: imagem }} style={styles.preview} />
            <Text style={styles.chooseText}>📷 Escolher imagem</Text>
            </>
        ) : (
            <Text style={styles.chooseText}>📷 Escolher imagem</Text>
        )}
        </TouchableOpacity>

      <Button
        mode="contained"
        onPress={salvarProduto}
        style={styles.button}
        labelStyle={{ text: "#fff",color: "#000", fontWeight: "bold" }}
      >
        {editar ? "Salvar Alterações" : "Adicionar Produto"}
        
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  
  chooseText: {
    position: "absolute",
    color: "#fff",
    fontWeight: "bold",
    alignSelf: "center",
    bottom: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    borderRadius: 4,
    },
 container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFA500",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    marginBottom: 10,
    backgroundColor: "#111",
  },
  imgPicker: {
    backgroundColor: "#111",
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  preview: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#FFA500",
    marginTop: 10,
  },
});
