import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function AuthScreen() {
  const [tab, setTab] = useState("signup");
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* LOGO */}
      <Text style={styles.logo}>FoodLoop</Text>
      <Text style={styles.subtitle}>
        Rescue surplus food · Save money · Fight waste
      </Text>

      {/* TOGGLE */}
      <View style={styles.toggle}>
        <TouchableOpacity
          style={[styles.toggleBtn, tab === "login" && styles.activeBtn]}
          onPress={() => setTab("login")}
        >
          <Text style={styles.toggleText}>Sign in</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleBtn, tab === "signup" && styles.activeBtn]}
          onPress={() => setTab("signup")}
        >
          <Text style={styles.toggleText}>Create account</Text>
        </TouchableOpacity>
      </View>

      {/* FORM */}
      {tab === "signup" && (
        <>
          <Text style={styles.label}>FULL NAME</Text>
          <TextInput
            style={styles.input}
            placeholder="Vyshnavee"
            placeholderTextColor="#aaa"
          />
        </>
      )}

      <Text style={styles.label}>MOBILE NUMBER</Text>
      <TextInput
        style={styles.input}
        placeholder="9876543210"
        placeholderTextColor="#aaa"
      />

      <Text style={styles.label}>PASSWORD</Text>
      <TextInput
        style={styles.input}
        placeholder="Min 8 characters"
        secureTextEntry
        placeholderTextColor="#aaa"
      />

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.mainBtn}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.mainBtnText}>
          {tab === "login" ? "Sign in" : "Create account"}
        </Text>
      </TouchableOpacity>

      {/* EXTRA */}
      {tab === "login" && (
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryText}>Send OTP instead</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.bottomText}>
        {tab === "login"
          ? "Don't have an account? "
          : "Already have an account? "}
        <Text
          style={{ color: "#7CFC00" }}
          onPress={() => setTab(tab === "login" ? "signup" : "login")}
        >
          {tab === "login" ? "Create one" : "Sign in"}
        </Text>
      </Text>

      <TouchableOpacity style={styles.partnerBtn}>
        <Text style={styles.partnerText}>Open as restaurant partner</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0b2d0b",
    padding: 20,
    justifyContent: "center",
  },
  logo: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    color: "#ccc",
    marginBottom: 20,
  },
  toggle: {
    flexDirection: "row",
    backgroundColor: "#1a3d1a",
    borderRadius: 10,
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    padding: 12,
    alignItems: "center",
  },
  activeBtn: {
    backgroundColor: "#7CFC00",
    borderRadius: 10,
  },
  toggleText: {
    color: "#fff",
  },
  label: {
    color: "#ccc",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#1a3d1a",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  mainBtn: {
    backgroundColor: "#7CFC00",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  mainBtnText: {
    color: "#000",
    fontWeight: "bold",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  secondaryText: {
    color: "#fff",
    textAlign: "center",
  },
  bottomText: {
    color: "#ccc",
    marginTop: 15,
    textAlign: "center",
  },
  partnerBtn: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  partnerText: {
    color: "#fff",
    textAlign: "center",
  },
});
