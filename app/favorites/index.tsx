import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Movie } from "@/@types/movie";
import { MovieItem } from "@/components/MovieItem";
import { styles } from "../../styles/favorites.style";

export default function Favorites() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function fetchFavorites() {
      const keys = await AsyncStorage.getAllKeys();
      const favoriteKeys = keys.filter((key) => key.startsWith("favorite_"));
      const favoriteItems = await AsyncStorage.multiGet(favoriteKeys);
      const favoriteMovies = favoriteItems
        .map(([_, value]) => (value ? JSON.parse(value) : null))
        .filter(Boolean);
      setMovies(favoriteMovies);
    }
    fetchFavorites();
  }, []);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          {movies && (
            <FlatList
              data={movies}
              renderItem={({ item }) => <MovieItem movie={item} />}
              keyExtractor={(movie) => movie.imdbID.toString()}
            />
          )}
        </View>
      </View>
    </>
  );
}