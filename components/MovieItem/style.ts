import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  movieContainer: {
    backgroundColor: '#1C1C1E',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 8,
    backgroundColor: '#333',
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
    backgroundColor: '#31CF67',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
