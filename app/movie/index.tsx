// UserRepositories.tsx
import { useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../../styles/index.style";
import { Movie } from "@/@types/movie";

export default function MovieDetails() {
  const route = useRoute();
  const movie = route.params as Movie;

  const [isFavorite, setIsFavorite] = useState(false);

  async function toggleFavorite() {
    if (isFavorite) {
      await AsyncStorage.removeItem(`favorite_${movie.imdbID}`);
      setIsFavorite(false);
    } else {
      await AsyncStorage.setItem(`favorite_${movie.imdbID}`, JSON.stringify(movie));
      setIsFavorite(true);
    }
  }

  useEffect(() => {
    AsyncStorage.getItem(`favorite_${movie.imdbID}`).then((fav) => {
      setIsFavorite(!!fav);
    });
  }, []);

  return (
    <>
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.title}>{movie.Title} ({movie.Year})</Text>
          <Image source={{ uri: movie.Poster }} style={styles.poster} resizeMode="contain" />
          <TouchableOpacity
            onPress={toggleFavorite}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              backgroundColor: "rgba(255,255,255,0.7)",
              borderRadius: 20,
              padding: 6,
            }}
          >
            <Text style={{ fontSize: 28 }}>{isFavorite ? "⭐" : "☆"}</Text>
          </TouchableOpacity>
          <Text style={styles.label}>Diretor:</Text>
          <Text style={styles.value}>{movie.Director}</Text>

          <Text style={styles.label}>Atores:</Text>
          <Text style={styles.value}>{movie.Actors}</Text>

          <Text style={styles.label}>Gênero:</Text>
          <Text style={styles.value}>{movie.Genre}</Text>

          <Text style={styles.label}>Classificação:</Text>
          <Text style={styles.value}>{movie.Rated}</Text>

          <Text style={styles.label}>Duração:</Text>
          <Text style={styles.value}>{movie.Runtime}</Text>

          <Text style={styles.label}>Nota IMDb:</Text>
          <Text style={styles.value}>{movie.imdbRating} ({movie.imdbVotes} votos)</Text>

          <Text style={styles.label}>Sinopse:</Text>
          <Text style={styles.plot}>{movie.Plot}</Text>

          <Text style={styles.label}>Prêmios:</Text>
          <Text style={styles.value}>{movie.Awards}</Text>

          <Text style={styles.label}>País:</Text>
          <Text style={styles.value}>{movie.Country}</Text>
        </View>
      </ScrollView>
    </>
  );
}
