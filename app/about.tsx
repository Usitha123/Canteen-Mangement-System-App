import { supabase } from "@/utils/supabase";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

type User = {
  id: number;
  name: string;
};

export default function About() {
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

  const fetchUsers = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("test")
      .select("id, name");

    if (error) {
      console.log("Supabase Error:", error.message);
    } else {
      setUsers(data || []);
      console.log("Data:", data);
    }

    setLoading(false);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#fff",
      }}
      edges={["top", "bottom"]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              padding: 8,
              borderRadius: 20,
              backgroundColor: "#F3F4F6",
              marginRight: 15,
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "#111827" }}>
            {t("usersFromSupabase")}
          </Text>
        </View>

        <TouchableOpacity
          style={{
            backgroundColor: "#4F46E5",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
          }}
          onPress={toggleLanguage}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 12 }}>
            {i18n.language === "en" ? "සිං" : "EN"}
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                padding: 12,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: "#E5E7EB",
                borderRadius: 8,
              }}
            >
              <Text>ID: {item.id}</Text>
              <Text>Name: {item.name}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={{ textAlign: "center", color: "#6B7280" }}>
              {t("noData")}
            </Text>
          }
        />
      )}

      <Button title={t("refreshData")} onPress={fetchUsers} />
    </SafeAreaView>
  );
}

export const options = {
  headerShown: false,
};