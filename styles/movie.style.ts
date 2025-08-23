import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#26282B",
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  IsFavoriteStarContainer: {
    position: "absolute",
    top: 20,
    right: 10,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 20,
    padding: 6,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  poster: {
    width: "100%",
    height: 400,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#353941',
  },
  label: {
    color: '#BBBBBB',
    fontWeight: "600",
    marginTop: 12,
  },
  value: {
    color: 'white',
    fontSize: 16,
  },
  plot: {
    color: 'white',
    fontSize: 16,
    marginTop: 5,
    lineHeight: 22,
  }
});
