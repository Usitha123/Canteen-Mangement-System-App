import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "@/utils/supabase";
import { useTranslation } from "react-i18next";

type Kid = {
  id: string;
  name: string;
  age: string;
  status: "Checked In" | "Checked Out";
};

export default function TeacherDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

  const [kids, setKids] = useState<Kid[]>([
    { id: "1", name: "Liam Johnson", age: "3yo", status: "Checked In" },
    { id: "2", name: "Olivia Smith", age: "4yo", status: "Checked In" },
    { id: "3", name: "Noah Williams", age: "3yo", status: "Checked Out" },
    { id: "4", name: "Ava Brown", age: "4yo", status: "Checked In" },
    { id: "5", name: "Lucas Davis", age: "3yo", status: "Checked Out" },
  ]);

  const handleLogout = () => {
    Alert.alert(
      t("confirmLogout"),
      t("areYouSureLogout"),
      [
        { text: t("no"), style: "cancel" },
        { text: t("yes"),
          onPress: async () => {
            try {
              const { error } = await supabase.auth.signOut();
              if (error) throw error;
              router.replace("/");
            } catch (err: any) {
              Alert.alert(t("logoutError"), err.message);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const toggleStatus = (id: string) => {
    setKids((prevKids) =>
      prevKids.map((kid) => {
        if (kid.id === id) {
          const nextStatus = kid.status === "Checked In" ? "Checked Out" : "Checked In";
          Alert.alert("Attendance Updated", `${kid.name} has been status marked: ${nextStatus}`);
          return { ...kid, status: nextStatus };
        }
        return kid;
      })
    );
  };

  const checkedInCount = kids.filter((k) => k.status === "Checked In").length;

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={handleLogout} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.welcomeText}>{t("goodMorning")}</Text>
            <Text style={styles.userName}>{t("teacherName")}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Text style={styles.langToggleText}>{i18n.language === "en" ? "සිං" : "EN"}</Text>
        </TouchableOpacity>
      </View>

      {/* Role Badge */}
      <View style={styles.badgeContainer}>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>Preschool Educator</Text>
        </View>
      </View>

      {/* Classroom Status */}
      <Text style={styles.sectionTitle}>Classroom Status</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="people" size={28} color="#8B5CF6" />
          <Text style={styles.statValue}>{checkedInCount}/{kids.length}</Text>
          <Text style={styles.statLabel}>Kids Present</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="time" size={28} color="#3B82F6" />
          <Text style={styles.statValue}>3:00 PM</Text>
          <Text style={styles.statLabel}>Next Activity (Story)</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Log Daily Activity</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Activity: Log Meal interface is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#EEF2F6" }]}>
            <Ionicons name="restaurant-outline" size={24} color="#8B5CF6" />
          </View>
          <Text style={styles.actionText}>Log Meal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Activity: Log Nap interface is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#E6F4EA" }]}>
            <Ionicons name="moon-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>Log Nap</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Activity: Log Potty interface is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FFFBEB" }]}>
            <Ionicons name="water-outline" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>Log Potty</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Curriculum planner is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FCE7F3" }]}>
            <Ionicons name="book-outline" size={24} color="#EC4899" />
          </View>
          <Text style={styles.actionText}>Curriculum</Text>
        </TouchableOpacity>
      </View>

      {/* Classroom Roster */}
      <Text style={styles.sectionTitle}>Classroom Roster</Text>
      <View style={styles.rosterCard}>
        {kids.map((item) => (
          <View key={item.id} style={styles.rosterItem}>
            <View style={styles.rosterDetails}>
              <Text style={styles.childName}>{item.name}</Text>
              <Text style={styles.childAge}>{item.age}</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.statusBtn,
                item.status === "Checked In" ? styles.checkedInBtn : styles.checkedOutBtn,
              ]}
              onPress={() => toggleStatus(item.id)}
            >
              <Text
                style={[
                  styles.statusBtnText,
                  item.status === "Checked In" ? styles.checkedInText : styles.checkedOutText,
                ]}
              >
                {item.status}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  content: {
    padding: 20,
    paddingTop: 15,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: "#6B7280",
  },
  userName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },
  logoutButton: {
    backgroundColor: "#FEE2E2",
    padding: 10,
    borderRadius: 50,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#EEF2F6",
  },
  langToggle: {
    backgroundColor: "#8B5CF6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  langToggleText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  badgeContainer: {
    flexDirection: "row",
    marginBottom: 25,
  },
  roleBadge: {
    backgroundColor: "#EEF2F6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  roleBadgeText: {
    color: "#8B5CF6",
    fontSize: 12,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 15,
    marginTop: 10,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  rosterCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  rosterItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  rosterDetails: {
    flex: 1,
  },
  childName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#111827",
  },
  childAge: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  statusBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  checkedInBtn: {
    backgroundColor: "#E6F4EA",
  },
  checkedInText: {
    color: "#10B981",
  },
  checkedOutBtn: {
    backgroundColor: "#FEE2E2",
  },
  checkedOutText: {
    color: "#EF4444",
  },
  statusBtnText: {
    fontSize: 12,
    fontWeight: "bold",
  },
});
