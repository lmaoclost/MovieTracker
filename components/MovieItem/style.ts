import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  movieContainer: {
    backgroundColor: '#353941',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardContainer: {
    position: "relative"
  },
  IsFavoriteStarContainer: {
    position: 'absolute',
    top: -30,
    right: -220,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 20,
    padding: 6,
    zIndex: 2,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 16,
  },
  movieInfo: {
    flex: 1,
  },
  movieTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  movieYear: {
    color: '#CCCCCC',
    fontSize: 14,
    marginTop: 2,
  },
  imdbRating: {
    color: '#CCCCCC',
    fontSize: 14,
    marginTop: 8,
  },
  button: {
    backgroundColor: '#5F85DB',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'flex-start',
    width: "100%",
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  }
});
