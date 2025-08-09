import { View, TouchableOpacity, Text } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import { useNavigation } from "@react-navigation/native";
import { styles } from "./style";

export function GoBackNavbar() {
  const navigation = useNavigation();

  function handleNavigateBack() {
    navigation.goBack();
  }

  return (
    <View style={styles.navBar}>
      <TouchableOpacity onPress={handleNavigateBack} style={styles.button}>
        <Feather name="arrow-left" size={24} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Movie Tracker</Text>

      <View style={{ width: 24 }} />
    </View>
  );
}
