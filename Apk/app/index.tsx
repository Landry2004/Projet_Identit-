import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts, Poppins_700Bold, Poppins_500Medium } from "@expo-google-fonts/poppins";

export default function Accueil() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_500Medium,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.top}>
        {/* Logo */}
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Titre */}
        <Text style={styles.titre}>
          STOCKEZ ET{"\n"}
          <Text style={{ color: "#FF7E1B" }}>SÉCURISEZ</Text> VOS{"\n"}
          DOCUMENTS
        </Text>
      </View>

      {/* Image */}
      <View style={styles.middle}>
        <Image
          source={require("../assets/security.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Boutons */}
      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.boutonPrimaire}
          activeOpacity={0.85}
          onPress={() => router.push("/inscription")}
        >
          <Text style={styles.boutonPrimaireTexte}>
            CRÉER UN COMPTE
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.boutonSecondaire}
          activeOpacity={0.85}
          onPress={() => router.push("/connexion")}
        >
          <Text style={styles.boutonSecondaireTexte}>
            Déjà un compte ?{" "}
            <Text style={styles.boutonSecondaireLien}>
              Se connecter
            </Text>
          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6ED",
    paddingHorizontal: 24,
  },

  top: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  logo: {
    width: 170,
    height: 170,
    marginTop: 23,
  },

  titre: {
    color: "#000000",
    fontSize: 28,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    lineHeight: 36,
    letterSpacing: 1,
  },

  middle: {
    flex: 1.2,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 230,
    marginTop: 25,
  },

  bottom: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 30,
    gap: 14,
  },

  boutonPrimaire: {
    backgroundColor: "#FF7E1B",
    width: "100%",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#FF7E1B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  boutonPrimaireTexte: {
    color: "#ffffff",
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    letterSpacing: 1.2,
  },

  boutonSecondaire: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FF7E1B",
    backgroundColor: "rgba(255,255,255,0.6)",
  },

  boutonSecondaireTexte: {
    color: "#333",
    fontSize: 14,
    fontFamily: "Poppins_500Medium",
  },

  boutonSecondaireLien: {
    color: "#FF7E1B",
    fontFamily: "Poppins_700Bold",
    textDecorationLine: "underline",
  },
});