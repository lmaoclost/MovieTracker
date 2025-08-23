import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../services/api";
import { useRouter } from "expo-router";
import { styles } from "../styles/index.style";

export default function Home() {
  const [movieSearch, setMovieSearch] = useState("");
  const router = useRouter();

  async function handleMovieSearch() {
    if (movieSearch.length === 0) {
      alert("Campo de pesquisa deve ser preenchido.");
      return;
    }

    try {
      const response = await api(movieSearch);
      router.push({
        pathname: "/movie",
        params: { ...response }
      });
    } catch (error) {
      Alert.alert("Ocorreu um problema, tente novamente");
    }
  }

  const handleGoToFavorites = () => {
    router.push("/favorites");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.projectName}>MovieTracker</Text>
      <Text style={styles.title}>Digite o código do IMDB ou o nome do filme</Text>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome ou IMDB do filme"
          placeholderTextColor="#6B6B6B"
          onChangeText={setMovieSearch}
          value={movieSearch}
        />
        <TouchableOpacity
          style={styles.button}
          onPress={handleMovieSearch}
        >
          <Text style={styles.buttonText}>Procurar</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={handleGoToFavorites}
      >
        <Text style={styles.buttonText}>Meus favoritos</Text>
      </TouchableOpacity>
    </View>
  );
}
