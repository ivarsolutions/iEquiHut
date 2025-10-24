import { Image, StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Image
        source={require("./../assets/images/equihut_logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.textContainer}>
        <Text style={styles.title}>EquiHut</Text>
        <Text style={styles.subtitle}>Smarter investing made simple</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12
  },
  logo: {
    width: 56,
    height: 56,
    marginRight: 12
  },
  textContainer: {
    flexDirection: "column"
  },
  title: {
    fontSize: 20,
    fontWeight: "700"
  },
  subtitle: {
    fontSize: 14,
    color: "#666" // adjust based on theme
  }
});
