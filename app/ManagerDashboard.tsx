import React from "react";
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

export default function ManagerDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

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
            <Text style={styles.welcomeText}>{t("goodDay")}</Text>
            <Text style={styles.userName}>{t("centerManager")}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Text style={styles.langToggleText}>{i18n.language === "en" ? "සිං" : "EN"}</Text>
        </TouchableOpacity>
      </View>

      {/* Role Badge */}
      <View style={styles.badgeContainer}>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>{t("centerDirector")}</Text>
        </View>
      </View>

      {/* Daily Overview */}
      <Text style={styles.sectionTitle}>{t("dailyOps")}</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="calendar" size={28} color="#4F46E5" />
          <Text style={styles.statValue}>94%</Text>
          <Text style={styles.statLabel}>Daily Attendance</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="alert-circle" size={28} color="#EF4444" />
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Staff Alerts</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="cash" size={28} color="#10B981" />
          <Text style={styles.statValue}>$12,400</Text>
          <Text style={styles.statLabel}>Monthly Revenue</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="person-add" size={28} color="#F59E0B" />
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>Pending Approvals</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Child registration form is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#EEF2F6" }]}>
            <Ionicons name="create-outline" size={24} color="#4F46E5" />
          </View>
          <Text style={styles.actionText}>Register Child</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Staff schedule manager is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#E6F4EA" }]}>
            <Ionicons name="time-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>Staff Shifts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Notice announcement broadcaster is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FFFBEB" }]}>
            <Ionicons name="notifications-outline" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>Parent Notices</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Center event planner is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FCE7F3" }]}>
            <Ionicons name="today-outline" size={24} color="#EC4899" />
          </View>
          <Text style={styles.actionText}>Event Calendar</Text>
        </TouchableOpacity>
      </View>

      {/* Pending Approvals */}
      <Text style={styles.sectionTitle}>Pending Registration Approvals</Text>
      <View style={styles.approvalList}>
        <View style={styles.approvalItem}>
          <View style={styles.approvalDetails}>
            <Text style={styles.childName}>Emily Watson</Text>
            <Text style={styles.parentDetail}>Parent: Sarah Watson (Age: 3)</Text>
          </View>
          <View style={styles.approvalActions}>
            <TouchableOpacity
              style={[styles.smallButton, styles.approveBtn]}
              onPress={() => Alert.alert("Approved", "Emily Watson has been approved.")}
            >
              <Text style={styles.approveBtnText}>Approve</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.approvalItem}>
          <View style={styles.approvalDetails}>
            <Text style={styles.childName}>Leo Martinez</Text>
            <Text style={styles.parentDetail}>Parent: Carlos Martinez (Age: 2)</Text>
          </View>
          <View style={styles.approvalActions}>
            <TouchableOpacity
              style={[styles.smallButton, styles.approveBtn]}
              onPress={() => Alert.alert("Approved", "Leo Martinez has been approved.")}
            >
              <Text style={styles.approveBtnText}>Approve</Text>
            </TouchableOpacity>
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
    backgroundColor: "#4F46E5",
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
    color: "#4F46E5",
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
  approvalList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  approvalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  approvalDetails: {
    flex: 1,
  },
  childName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#111827",
  },
  parentDetail: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  approvalActions: {
    marginLeft: 10,
  },
  smallButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  approveBtn: {
    backgroundColor: "#E6F4EA",
  },
  approveBtnText: {
    color: "#10B981",
    fontSize: 12,
    fontWeight: "bold",
  },
});
