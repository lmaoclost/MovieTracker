// UserRepositories.tsx
import { useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { isFavorited, addFavorite, removeFavorite } from "../../utils/storage";
import IsFavoriteStar from "../../components/IsFavoriteStar";
import { styles } from "../../styles/movie.style";
import { Movie } from "@/@types/movie";

export default function MovieDetails() {
  const route = useRoute();
  const movie = route.params as Movie;

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    async function checkFavorite() {
      const fav = await isFavorited(movie.imdbID);
      setIsFavorite(fav);
    }
    checkFavorite();
  }, [movie.imdbID]);

  async function toggleFavorite() {
    if (isFavorite) {
      await removeFavorite(movie.imdbID);
      setIsFavorite(false);
    } else {
      await addFavorite(movie);
      setIsFavorite(true);
    }
  }

  return (
    <>
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.title}>{movie.Title} ({movie.Year})</Text>
          <Image source={{ uri: movie.Poster }} style={styles.poster} resizeMode="contain" />
          <TouchableOpacity
            style={styles.IsFavoriteStarContainer}
            onPress={toggleFavorite}
          >
            <IsFavoriteStar isFavorite={isFavorite} />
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
