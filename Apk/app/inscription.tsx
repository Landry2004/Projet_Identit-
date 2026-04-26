import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Inscription() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleRegister = async () => {
    if (!agree) { alert("Acceptez les conditions d'utilisation"); return; }
    try {
      const response = await fetch("http://192.168.1.19:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
     if (response.ok) {
  router.replace("/accueil");
} else {
        alert(data.message);
      }
    } catch (err) {
      alert("Erreur d'inscription");
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitre}>Rejoignez-nous</Text>
        <Text style={styles.headerSous}>Créez votre compte ID-CI et sécurisez vos documents</Text>
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <Text style={styles.formTitre}>Créer un compte</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}></Text>
          <TextInput
            style={styles.input}
            placeholder="Nom complet"
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
          />
        </View>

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

        <TouchableOpacity style={styles.termsContainer} onPress={() => setAgree(!agree)}>
          <View style={[styles.checkbox, agree && styles.checkboxChecked]}>
            {agree && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsTexte}>J'accepte les conditions d'utilisation</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bouton} onPress={handleRegister} activeOpacity={0.8}>
          <Text style={styles.boutonTexte}>Créer mon compte</Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerTexte}>Déjà un compte ? </Text>
        <TouchableOpacity onPress={() => router.push("/connexion")}>
          <Text style={styles.footerLien}>Se connecter</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FF7E1B" },
  header: {
    alignItems: "center",
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 40,
    gap: 8,
  },
  headerTitre: { fontSize: 28, fontWeight: "800", color: "white" },
  headerSous: { fontSize: 13, color: "rgba(255,255,255,0.8)", textAlign: "center" },
  form: {
    flex: 1,
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
  },
  formTitre: { fontSize: 20, fontWeight: "700", color: "#333", textAlign: "center", marginBottom: 20 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#f9f9f9",
    marginBottom: 14,
  },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, paddingVertical: 14, fontSize: 14, color: "#333" },
  termsContainer: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 20 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#FF7E1B",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: { backgroundColor: "#FF7E1B" },
  checkmark: { color: "white", fontSize: 13, fontWeight: "700" },
  termsTexte: { color: "#555", fontSize: 14 },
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