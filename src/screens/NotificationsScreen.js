import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { NOTIFICATIONS } from "../data/mockData";
import { Colors, Radius, Shadow, Spacing } from "../theme";

export default function NotificationsScreen({ navigation }) {
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  function markRead(id) {
    setNotifs((n) =>
      n.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  }

  const newNotifs = notifs.filter((n) => n.unread);
  const oldNotifs = notifs.filter((n) => !n.unread);

  return (
    <View style={styles.root}>
      <LinearGradient colors={[Colors.g0, "#122A12"]} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backCircle}
            onPress={() => navigation.goBack()}
          >
            <Text style={{ color: "#fff", fontSize: 18 }}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Notifications</Text>
          {newNotifs.length > 0 && (
            <TouchableOpacity
              onPress={() =>
                setNotifs((n) => n.map((i) => ({ ...i, unread: false })))
              }
            >
              <Text
                style={{ color: Colors.g5, fontSize: 12, fontWeight: "500" }}
              >
                Mark all read
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.heroCurve} />
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 8 }}>
        {newNotifs.length > 0 && (
          <>
            <Text style={styles.groupLabel}>New</Text>
            {newNotifs.map((n) => (
              <NotifCard key={n.id} notif={n} onPress={() => markRead(n.id)} />
            ))}
          </>
        )}
        {oldNotifs.length > 0 && (
          <>
            <Text style={styles.groupLabel}>Earlier</Text>
            {oldNotifs.map((n) => (
              <NotifCard key={n.id} notif={n} onPress={() => {}} />
            ))}
          </>
        )}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function NotifCard({ notif, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, notif.unread && styles.cardUnread, Shadow.sm]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={[styles.icon, { backgroundColor: notif.bg }]}>
        <Text style={{ fontSize: 18 }}>{notif.icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{notif.title}</Text>
        <Text style={styles.cardBody}>{notif.body}</Text>
        <Text style={styles.cardTime}>{notif.time}</Text>
      </View>
      {notif.unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  header: {
    paddingTop: 16,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 32,
    position: "relative",
  },
  headerTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  backCircle: {
    width: 34,
    height: 34,
    borderRadius: Radius.md,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Syne_700Bold",
  },
  heroCurve: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 24,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  groupLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text3,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    paddingHorizontal: Spacing.lg,
    marginBottom: 8,
    marginTop: 4,
  },
  card: {
    marginHorizontal: Spacing.lg,
    marginBottom: 8,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  cardUnread: { borderColor: Colors.g6, backgroundColor: "#FAFFFA" },
  icon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,
    fontFamily: "Syne_700Bold",
    marginBottom: 3,
  },
  cardBody: { fontSize: 12, color: Colors.text2, lineHeight: 17 },
  cardTime: { fontSize: 10, color: Colors.text3, marginTop: 5 },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.g4,
    marginTop: 6,
  },
});
