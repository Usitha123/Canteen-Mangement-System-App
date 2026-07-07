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

type Task = {
  id: string;
  title: string;
  time: string;
  done: boolean;
};

export default function CaregiverDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "en" ? "si" : "en");
  };

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: t("taskSanitize"), time: "8:30 AM", done: true },
    { id: "2", title: t("taskSnacks"), time: "10:00 AM", done: true },
    { id: "3", title: t("taskRestroom"), time: "11:30 AM", done: false },
    { id: "4", title: t("taskLunch"), time: "12:15 PM", done: false },
    { id: "5", title: t("taskTables"), time: "1:00 PM", done: false },
  ]);

  const handleLogout = () => {
    Alert.alert(
      t("confirmLogout"),
      t("areYouSureLogout"),
      [
        {
          text: t("no"),
          style: "cancel",
        },
        {
          text: t("yes"),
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

  const toggleTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          const nextState = !task.done;
          return { ...task, done: nextState };
        }
        return task;
      })
    );
  };

  const completedCount = tasks.filter((t) => t.done).length;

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
            <Text style={styles.welcomeText}>{t("helloCaregiver")}</Text>
            <Text style={styles.userName}>Ms. Clara Higgins</Text>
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
          <Text style={styles.roleBadgeText}>{t("assistingCaregiver")}</Text>
        </View>
      </View>

      {/* Today's Shift & Progress */}
      <Text style={styles.sectionTitle}>{t("shiftSummary")}</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Ionicons name="time" size={28} color="#D97706" />
          <Text style={styles.statValue}>8:00 AM - 4:00 PM</Text>
          <Text style={styles.statLabel}>{t("activeShift")}</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkbox" size={28} color="#10B981" />
          <Text style={styles.statValue}>{completedCount}/{tasks.length}</Text>
          <Text style={styles.statLabel}>{t("tasksDone")}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Support Actions</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Incident Logged", "Incident report form has been initiated.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FEE2E2" }]}>
            <Ionicons name="warning-outline" size={24} color="#EF4444" />
          </View>
          <Text style={styles.actionText}>Report Incident</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Request Sent", "Support alert has been sent to the Manager.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#FFFBEB" }]}>
            <Ionicons name="help-buoy-outline" size={24} color="#F59E0B" />
          </View>
          <Text style={styles.actionText}>Request Support</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Care plans database is under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#E6F4EA" }]}>
            <Ionicons name="heart-outline" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>Care Plans</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => Alert.alert("Feature Coming Soon", "Sanitation checklist details are under construction.")}
        >
          <View style={[styles.iconWrapper, { backgroundColor: "#EEF2F6" }]}>
            <Ionicons name="shield-outline" size={24} color="#3B82F6" />
          </View>
          <Text style={styles.actionText}>Checklist Details</Text>
        </TouchableOpacity>
      </View>

      {/* Checklist */}
      <Text style={styles.sectionTitle}>{t("assignedTasks")}</Text>
      <View style={styles.checklistCard}>
        {tasks.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.checkItem}
            onPress={() => toggleTask(item.id)}
          >
            <Ionicons
              name={item.done ? "checkbox" : "square-outline"}
              size={24}
              color={item.done ? "#10B981" : "#D1D5DB"}
              style={styles.checkIcon}
            />
            <View style={styles.checkDetails}>
              <Text
                style={[
                  styles.checkTitle,
                  item.done && styles.checkTitleCompleted,
                ]}
              >
                {item.title}
              </Text>
              <Text style={styles.checkTime}>{item.time}</Text>
            </View>
          </TouchableOpacity>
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
    backgroundColor: "#3B82F6",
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
    color: "#D97706",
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
  checklistCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  checkIcon: {
    marginRight: 15,
  },
  checkDetails: {
    flex: 1,
  },
  checkTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
  checkTitleCompleted: {
    color: "#9CA3AF",
    textDecorationLine: "line-through",
  },
  checkTime: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },
});
