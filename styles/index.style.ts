import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#131016",
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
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
    backgroundColor: '#333',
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
