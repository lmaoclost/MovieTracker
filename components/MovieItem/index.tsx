import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Movie } from "@/@types/movie";
import { handleOpenLink } from "../../utils/handleOpenLink";
import { styles } from "./style";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export function MovieItem({ movie }: { movie: Movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const router = useRouter();

  useEffect(() => {
    AsyncStorage.getItem(`favorite_${movie.imdbID}`).then((fav) => {
      setIsFavorite(!!fav);
    });
  }, []);

  async function toggleFavorite() {
    if (isFavorite) {
      await AsyncStorage.removeItem(`favorite_${movie.imdbID}`);
      setIsFavorite(false);
    } else {
      await AsyncStorage.setItem(`favorite_${movie.imdbID}`, JSON.stringify(movie));
      setIsFavorite(true);
    }
  }

  function handleDetails() {
    router.push({
      pathname: "/movie",
      params: { ...movie }
    });
  }

  return (
    <View style={styles.movieContainer}>
      <View style={{ position: "relative" }}>
        <Image source={{ uri: movie.Poster }} style={styles.poster} resizeMode="cover" />
        <TouchableOpacity
          onPress={toggleFavorite}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            backgroundColor: "rgba(255,255,255,0.7)",
            borderRadius: 20,
            padding: 6,
            zIndex: 2,
          }}
        >
          <Text style={{ fontSize: 24 }}>{isFavorite ? "⭐" : "☆"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{movie.Title}</Text>
        <Text style={styles.movieYear}>{movie.Year}</Text>
        <Text style={styles.imdbRating}>IMDb: {movie.imdbRating}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleOpenLink(`https://www.imdb.com/title/${movie.imdbID}`)}
        >
          <Text style={styles.buttonText}>Ver no IMDb</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleDetails}
        >
          <Text style={styles.buttonText}>Ver detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}