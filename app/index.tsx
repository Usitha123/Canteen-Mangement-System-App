import { supabase } from "@/utils/supabase";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

export default function Index() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

  const handleLogin = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      const userId = data.user.id;

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (!profile) {
        Alert.alert("Profile not found");
        return;
      }

      switch (profile.role) {
        case "admin":
          router.replace("/AdminDashboard" as any);
          break;

        case "manager":
          router.replace("/ManagerDashboard" as any);
          break;

        case "teacher":
          router.replace("/TeacherDashboard" as any);
          break;

        case "helper":
          router.replace("/CaregiverDashboard" as any);
          break;

        case "parent":
          router.replace("/ParentDashboard" as any);
          break;

        default:
          Alert.alert("Invalid role");
      }
    } catch (err: any) {
      Alert.alert(t("logoutError"), err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Language Toggle */}
      <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
        <Text style={styles.langToggleText}>
          {i18n.language === "en" ? "සිං" : "EN"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.logo}>🏫 {t("appName")}</Text>
      <Text style={styles.subtitle}>{t("daycareSys")}</Text>

      <TextInput
        placeholder={t("email")}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder={t("password")}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          style={styles.passwordInput}
        />
        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons
            name={showPassword ? "eye" : "eye-off"}
            size={22}
            color="#777"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{t("login")}</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signUpLink}
        onPress={() => router.push("/SignUpScreen" as any)}
      >
        <Text style={styles.signUpText}>
          {t("noAccount")}
          <Text style={styles.signUpHighlight}>{t("signUp")}</Text>
        </Text>
      </TouchableOpacity>

      <Link href={"/about" as any} style={styles.link}>
        {t("openAbout")}
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#fff",
  },

  langToggle: {
    position: "absolute",
    top: 55,
    right: 25,
    backgroundColor: "#4F46E5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 10,
  },
  langToggleText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 15,
  },
  passwordInput: {
    flex: 1,
    padding: 14,
  },
  eyeButton: {
    paddingHorizontal: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  button: {
    backgroundColor: "#4F46E5",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  signUpLink: {
    marginTop: 20,
    alignItems: "center",
  },

  signUpText: {
    fontSize: 14,
    color: "#4B5563",
  },

  signUpHighlight: {
    color: "#4F46E5",
    fontWeight: "bold",
  },

  link: {
    marginTop: 15,
    color: "#4F46E5",
    textAlign: "center",
    textDecorationLine: "underline",
  },
});
