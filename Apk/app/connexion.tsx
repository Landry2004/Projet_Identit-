import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Connexion() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://192.168.1.19:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.token) {
        router.push("/accueil");
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Erreur de connexion");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitre}>Bon retour !</Text>
        <Text style={styles.headerSous}>Connectez-vous à votre compte ID-CI</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.formTitre}>Connexion</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}></Text>
          <TextInput
            style={styles.input}
            placeholder="Adresse email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}></Text>
          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.forgotContainer}>
          <Text style={styles.forgot}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bouton} onPress={handleLogin} activeOpacity={0.8}>
          <Text style={styles.boutonTexte}>Se connecter</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.footer}>
        <Text style={styles.footerTexte}>Pas de compte ? </Text>
        <TouchableOpacity onPress={() => router.push("/inscription")}>
          <Text style={styles.footerLien}>Créer un compte</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FF7E1B" },
  header: {
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 30,
    gap: 8,
  },
  headerTitre: { fontSize: 28, fontWeight: "800", color: "white" },
  headerSous: { fontSize: 13, color: "rgba(255,255,255,0.8)", textAlign: "center", paddingHorizontal: 40 },
  form: {
    flex: 1,
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
    gap: 14,
  },
  formTitre: { fontSize: 20, fontWeight: "700", color: "#333", textAlign: "center", marginBottom: 10 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#f9f9f9",
  },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, paddingVertical: 14, fontSize: 14, color: "#333" },
  forgotContainer: { alignItems: "flex-end" },
  forgot: { color: "#FF7E1B", fontSize: 13 },
  bouton: {
    backgroundColor: "#FF7E1B",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#FF7E1B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  boutonTexte: { color: "white", fontWeight: "700", fontSize: 16 },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 20,
    backgroundColor: "white",
  },
  footerTexte: { color: "#aaa", fontSize: 14 },
  footerLien: { color: "#FF7E1B", fontWeight: "700", fontSize: 14 },
});