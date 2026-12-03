import { StyleSheet, Text, View } from "react-native";

export default function Page2() {
  return (
    <View style={styles.container}>
      <Text>Écran 2</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
