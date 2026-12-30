
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      return;
    }

    // Integração com autenticação será adicionada posteriormente.
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>WB</Text>
          </View>

          <Text style={styles.brand}>WB CONSÓRCIOS</Text>
          <Text style={styles.subtitle}>
            Gestão inteligente de consórcios
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.welcome}>Bem-vindo de volta</Text>

          <Text style={styles.description}>
            Entre com seus dados para acessar sua conta.
          </Text>

          <Text style={styles.label}>E-mail</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#8793A5"
            />

            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor="#A0A9B7"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Senha</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#8793A5"
            />

            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#A0A9B7"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color="#8793A5"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() => router.push("/(auth)/recuperar")}
          >
            <Text style={styles.forgotText}>
              Esqueceu sua senha?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.85}
            onPress={handleLogin}
          >
            <Text style={styles.loginButtonText}>Entrar</Text>

            <Ionicons
              name="arrow-forward"
              size={20}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              WB Consórcios
            </Text>

            <Text style={styles.footerVersion}>
              Plataforma de gestão comercial
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 26,
    paddingVertical: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 42,
  },

  logo: {
    width: 76,
    height: 76,
    backgroundColor: "#123D70",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },

  logoText: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -1,
  },

  brand: {
    fontSize: 21,
    fontWeight: "800",
    color: "#123D70",
    letterSpacing: 1.2,
  },

  subtitle: {
    fontSize: 13,
    color: "#8490A1",
    marginTop: 7,
  },

  formContainer: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
  },

  welcome: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172B45",
    marginBottom: 9,
  },

  description: {
    fontSize: 14,
    color: "#8490A1",
    lineHeight: 21,
    marginBottom: 30,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#34445B",
    marginBottom: 9,
    marginTop: 17,
  },

  inputContainer: {
    height: 56,
    borderWidth: 1,
    borderColor: "#E1E7EF",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 11,
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: "#172B45",
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 17,
    marginBottom: 27,
  },

  forgotText: {
    color: "#2464A5",
    fontSize: 13,
    fontWeight: "600",
  },

  loginButton: {
    height: 56,
    backgroundColor: "#123D70",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  footer: {
    alignItems: "center",
    marginTop: 48,
  },

  footerText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#53647A",
  },

  footerVersion: {
    fontSize: 11,
    color: "#A0A9B7",
    marginTop: 5,
  },
});
