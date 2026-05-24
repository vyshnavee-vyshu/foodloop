import { LinearGradient } from "expo-linear-gradient";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors, Radius, Shadow, Spacing } from "../constants/theme";
import { ORDERS } from "../data/mockData";

const STATUS_STYLE = {
  active: { bg: Colors.a6, color: Colors.a2, label: "Active" },
  done: { bg: Colors.g7, color: Colors.g2, label: "Done" },
  expired: { bg: "#F1EFE8", color: "#888780", label: "Expired" },
};

export default function OrdersScreen({ navigation }) {
  const active = ORDERS.filter((o) => o.status === "active");
  const completed = ORDERS.filter((o) => o.status !== "active");

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[Colors.g0, "#122A12"]} style={styles.header}>
          <Text style={styles.title}>My orders</Text>
          <View style={styles.savingsStrip}>
            <View>
              <Text style={styles.savingsLbl}>Saved this month</Text>
              <Text style={styles.savingsVal}>₹1,240</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.savingsLbl}>Food rescued</Text>
              <Text style={styles.savingsVal}>4.8 kg 🌿</Text>
            </View>
          </View>
          <View style={styles.heroCurve} />
        </LinearGradient>

        {/* Active */}
        <View style={styles.group}>
          <Text style={styles.groupLabel}>Active</Text>
          {active.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() =>
                navigation.navigate("QR", {
                  item: {
                    name: order.name,
                    restaurant: order.restaurant,
                    bg: order.bg,
                    emoji: order.emoji,
                    pickup: "Pickup by 9:15 PM",
                    stock: 2,
                    price: order.price,
                    original: order.price + order.saved,
                    discount: Math.round(
                      (order.saved / (order.price + order.saved)) * 100,
                    ),
                  },
                  qty: 1,
                  total: order.price,
                  saved: order.saved,
                })
              }
            />
          ))}
        </View>

        {/* Past */}
        <View style={styles.group}>
          <Text style={styles.groupLabel}>Past orders</Text>
          {completed.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() =>
                Alert.alert(
                  order.status === "expired"
                    ? "Order expired"
                    : "Order completed ✓",
                  order.status === "expired"
                    ? "Pickup window was missed."
                    : `Completed on ${order.date}. You saved ₹${order.saved}!`,
                )
              }
            />
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function OrderCard({ order, onPress }) {
  const s = STATUS_STYLE[order.status] || STATUS_STYLE.expired;
  return (
    <TouchableOpacity
      style={[styles.card, Shadow.sm]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={styles.cardTop}>
        <View style={[styles.icon, { backgroundColor: order.bg }]}>
          <Text style={{ fontSize: 22 }}>{order.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardName}>{order.name}</Text>
          <Text style={styles.cardSub}>
            {order.restaurant}{" "}
            {order.pickup ? "· " + order.pickup : "· " + order.date}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: s.bg }]}>
          <Text style={[styles.badgeTxt, { color: s.color }]}>{s.label}</Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.footerTxt}>
          #{order.id}{" "}
          {order.saved > 0 ? `· Saved ₹${order.saved}` : "· Pickup missed"}
        </Text>
        <Text style={styles.footerPrice}>₹{order.price}</Text>
      </View>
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
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Syne_700Bold",
    marginBottom: 10,
  },
  savingsStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(82,168,50,0.15)",
    borderWidth: 1,
    borderColor: "rgba(82,168,50,0.3)",
    borderRadius: Radius.lg,
    padding: 12,
  },
  savingsLbl: { fontSize: 11, color: Colors.g6 },
  savingsVal: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.g5,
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
  group: { paddingHorizontal: Spacing.lg, paddingTop: 14, paddingBottom: 4 },
  groupLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text3,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
    marginBottom: 10,
  },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12 },
  icon: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  cardName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,
    fontFamily: "Syne_700Bold",
  },
  cardSub: { fontSize: 11, color: Colors.text3, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeTxt: { fontSize: 11, fontWeight: "600" },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerTxt: { fontSize: 11, color: Colors.text3 },
  footerPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.g2,
    fontFamily: "Syne_700Bold",
  },
});
