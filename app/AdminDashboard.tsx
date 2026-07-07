import { supabase } from "@/utils/supabase";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";

export default function AdminDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        {
          text: "No",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            try {
              const { error } = await supabase.auth.signOut();
              if (error) throw error;
              router.replace("/");
            } catch (err: any) {
              Alert.alert("Logout Error", err.message);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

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
            <Text style={styles.welcomeText}>{t("welcomeBack")}</Text>
            <Text style={styles.userName}>{t("admin")}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Text style={styles.langToggleText}>
            {i18n.language === "en" ? "සිං" : "EN"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Role Badge */}
      <View style={styles.badgeContainer}>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>{t("sysAdmin")}</Text>
        </View>
      </View>

      {/* Overview Cards */}
      <Text style={styles.sectionTitle}>{t("sysOverview")}</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="people" size={28} color="#6366F1" />
          <Text style={styles.statValue}>142</Text>
          <Text style={styles.statLabel}>{t("totalChildren")}</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="business" size={28} color="#10B981" />
          <Text style={styles.statValue}>8</Text>
          <Text style={styles.statLabel}>{t("classrooms")}</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="school" size={28} color="#F59E0B" />
          <Text style={styles.statValue}>24</Text>
          <Text style={styles.statLabel}>{t("totalStaff")}</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="shield-checkmark" size={28} color="#EC4899" />
          <Text style={styles.statValue}>100%</Text>
          <Text style={styles.statLabel}>{t("compliance")}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>{t("quickActions")}</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert(t("featureSoon"), t("subConst"))}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#EEF2F6" }]}>
            <Ionicons name="card-outline" size={24} color="#6366F1" />
          </View>
          <Text style={styles.actionText}>{t("subscriptions")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert(t("featureSoon"), t("classConst"))}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#E6F4EA" }]}>
            <Ionicons name="add-circle-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>{t("addClassroom")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert(t("featureSoon"), t("userConst"))}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FFFBEB" }]}>
            <Ionicons name="list-outline" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>{t("manageUsers")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert(t("featureSoon"), t("settingConst"))}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FCE7F3" }]}>
            <Ionicons name="settings-outline" size={24} color="#EC4899" />
          </View>
          <Text style={styles.actionText}>{t("settings")}</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Alerts */}
      <Text style={styles.sectionTitle}>{t("recentAlerts")}</Text>
      <View style={styles.eventList}>
        <View style={styles.eventItem}>
          <Ionicons name="checkmark-circle" size={20} color="#10B981" style={styles.eventIcon} />
          <View style={styles.eventTextContainer}>
            <Text style={styles.eventTitle}>{t("dbBackup")}</Text>
            <Text style={styles.eventTime}>{t("todayAt", { time: "3:00 AM" })}</Text>
          </View>
        </View>
        <View style={styles.eventItem}>
          <Ionicons name="alert-circle" size={20} color="#F59E0B" style={styles.eventIcon} />
          <View style={styles.eventTextContainer}>
            <Text style={styles.eventTitle}>{t("ratioAlert")}</Text>
            <Text style={styles.eventTime}>{t("yesterdayAt", { time: "4:32 PM" })}</Text>
          </View>
        </View>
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
    backgroundColor: "#6366F1",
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
    color: "#6366F1",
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
  eventList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  eventItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  eventIcon: {
    marginRight: 12,
  },
  eventTextContainer: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  eventTime: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },
});
