import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Movie } from "@/@types/movie";
import { handleOpenLink } from "../../utils/handleOpenLink";
import { isFavorited, addFavorite, removeFavorite } from "../../utils/storage";
import { styles } from "./style";
import IsFavoriteStar from "../IsFavoriteStar";

export function MovieItem({ movie }: { movie: Movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const router = useRouter();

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

  function handleDetails() {
    router.push({
      pathname: "/movie",
      params: { ...movie }
    });
  }

  return (
    <View style={styles.movieContainer}>
      <View style={styles.cardContainer}>
        <Image source={{ uri: movie.Poster }} style={styles.poster} resizeMode="cover" />
        <TouchableOpacity
          onPress={toggleFavorite}
          style={styles.IsFavoriteStarContainer}
        >
          <IsFavoriteStar isFavorite={isFavorite} />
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