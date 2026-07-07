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

export default function ParentDashboard() {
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
            <Text style={styles.welcomeText}>{t("helloParent")}</Text>
            <Text style={styles.userName}>Sarah Watson</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
          <Text style={styles.langToggleText}>{i18n.language === "en" ? "සිං" : "EN"}</Text>
        </TouchableOpacity>
      </View>

      {/* Role Badge */}
      <View style={styles.badgeContainer}>
        <View style={styles.roleBadge}>
          <Text style={styles.roleBadgeText}>{"Liam's Mother (Preschool A)"}</Text>
        </View>
      </View>

      {/* Child Current Status */}
      <Text style={styles.sectionTitle}>{"Liam's Status Today"}</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="location" size={28} color="#EC4899" />
          <Text style={styles.statValue}>Checked In</Text>
          <Text style={styles.statLabel}>Current Status</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="cafe" size={28} color="#8B5CF6" />
          <Text style={styles.statValue}>Snack Time</Text>
          <Text style={styles.statLabel}>Next Scheduled Activity</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Parent Actions</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("QR Code", "QR code presented for check-in / check-out scanning.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FCE7F3" }]}>
            <Ionicons name="qr-code-outline" size={24} color="#EC4899" />
          </View>
          <Text style={styles.actionText}>Check-in QR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Live stream access is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#EEF2F6" }]}>
            <Ionicons name="videocam-outline" size={24} color="#3B82F6" />
          </View>
          <Text style={styles.actionText}>Camera Feed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Absence Reported", "Liam's absence notification has been sent.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FFFBEB" }]}>
            <Ionicons name="calendar-outline" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>Report Absence</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Payment Portal", "Redirecting to child fee payments portal.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#E6F4EA" }]}>
            <Ionicons name="card-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>Pay Invoice</Text>
        </TouchableOpacity>
      </View>

      {/* Real-time Timeline */}
      <Text style={styles.sectionTitle}>Real-time Activity Timeline</Text>
      <View style={styles.timelineCard}>
        <View style={styles.timelineItem}>
          <View style={styles.timelineIconWrapper}>
            <Ionicons name="moon" size={18} color="#3B82F6" />
          </View>
          <View style={styles.timelineContent}>
            <Text style={styles.timelineTitle}>Nap Time Started</Text>
            <Text style={styles.timelineDesc}>Liam went to sleep soundly on his cot.</Text>
            <Text style={styles.timelineTime}>1:45 PM</Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.timelineIconWrapper}>
            <Ionicons name="restaurant" size={18} color="#10B981" />
          </View>
          <View style={styles.timelineContent}>
            <Text style={styles.timelineTitle}>Finished Lunch</Text>
            <Text style={styles.timelineDesc}>Ate 100% of his turkey wrap and fruit bowl.</Text>
            <Text style={styles.timelineTime}>1:15 PM</Text>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.timelineIconWrapper}>
            <Ionicons name="sunny" size={18} color="#F59E0B" />
          </View>
          <View style={styles.timelineContent}>
            <Text style={styles.timelineTitle}>Outdoor Play Activity</Text>
            <Text style={styles.timelineDesc}>Played soccer and built sandcastles with friends.</Text>
            <Text style={styles.timelineTime}>11:30 AM</Text>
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
    backgroundColor: "#EC4899",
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
    color: "#EC4899",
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
    fontSize: 18,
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
  timelineCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 20,
  },
  timelineIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingBottom: 15,
  },
  timelineTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#111827",
  },
  timelineDesc: {
    fontSize: 13,
    color: "#4B5563",
    marginTop: 4,
  },
  timelineTime: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 6,
  },
});
