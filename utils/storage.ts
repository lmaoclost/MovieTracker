import AsyncStorage from "@react-native-async-storage/async-storage";
import { Movie } from "@/@types/movie";

const getFavoriteKey = (imdbID: string) => `favorite_${imdbID}`;

export async function isFavorited(imdbID: string): Promise<boolean> {
  const fav = await AsyncStorage.getItem(getFavoriteKey(imdbID));
  return !!fav;
}

export async function addFavorite(movie: Movie): Promise<void> {
  await AsyncStorage.setItem(getFavoriteKey(movie.imdbID), JSON.stringify(movie));
}

export async function removeFavorite(imdbID: string): Promise<void> {
  await AsyncStorage.removeItem(getFavoriteKey(imdbID));
}

export async function getAllFavorites(): Promise<Movie[]> {
  const keys = await AsyncStorage.getAllKeys();
  const favoriteKeys = keys.filter((key) => key.startsWith("favorite_"));
  const favoriteItems = await AsyncStorage.multiGet(favoriteKeys);
  return favoriteItems
    .map(([_, value]) => (value ? JSON.parse(value) : null))
    .filter(Boolean);
}