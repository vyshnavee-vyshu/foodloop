import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { INCOMING_ORDERS, LISTINGS, RESTAURANT } from "../../data/mockData";
import { Colors, Radius, Shadow, Spacing } from "../../theme";

export default function RestaurantDashScreen({ navigation }) {
  const [listings, setListings] = useState(LISTINGS);
  const [orders, setOrders] = useState(INCOMING_ORDERS);

  function acceptOrder(id) {
    setOrders((o) => o.filter((x) => x.id !== id));
    Alert.alert("✓ Order accepted!");
  }
  function rejectOrder(id) {
    setOrders((o) => o.filter((x) => x.id !== id));
    Alert.alert("Order rejected");
  }
  function deleteListing(id) {
    Alert.alert("Remove listing?", "This listing will be removed.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => setListings((l) => l.filter((x) => x.id !== id)),
      },
    ]);
  }

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient colors={[Colors.g0, "#122A12"]} style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroName}>{RESTAURANT.name}</Text>
              <Text style={styles.heroLoc}>{RESTAURANT.location}</Text>
            </View>
            <TouchableOpacity
              style={styles.switchChip}
              onPress={() => navigation.replace("Main")}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>👤 User view</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.metricsGrid}>
            {[
              { v: RESTAURANT.revenue, l: "Revenue today", tag: "↑ 12%" },
              { v: RESTAURANT.rescued, l: "Items rescued", tag: "↑ 5 items" },
              { v: RESTAURANT.orders, l: "Orders today", tag: null },
              { v: `★ ${RESTAURANT.rating}`, l: "Avg rating", tag: null },
            ].map((m, i) => (
              <View key={i} style={styles.metric}>
                <Text style={styles.metricVal}>{m.v}</Text>
                <Text style={styles.metricLbl}>{m.l}</Text>
                {m.tag ? (
                  <View style={styles.metricTag}>
                    <Text style={{ fontSize: 10, color: Colors.g5 }}>
                      {m.tag}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
          <View style={styles.heroCurve} />
        </LinearGradient>

        {/* Active listings */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Active listings</Text>
          <TouchableOpacity
            style={styles.addFab}
            onPress={() => navigation.navigate("AddListing")}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 14,
                fontWeight: "600",
              }}
            >
              + Add item
            </Text>
          </TouchableOpacity>
        </View>
        {listings.length === 0 && (
          <Text
            style={{
              color: Colors.text3,
              textAlign: "center",
              padding: 20,
              fontSize: 13,
            }}
          >
            No active listings. Add one!
          </Text>
        )}
        {listings.map((l) => (
          <View key={l.id} style={[styles.listingRow, Shadow.sm]}>
            <View style={[styles.listingIcon, { backgroundColor: l.bg }]}>
              <Text style={{ fontSize: 22 }}>{l.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.listingName}>{l.name}</Text>
              <Text style={styles.listingMeta}>
                {l.stock} left · ₹{l.price} · Ends {l.closes}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <TouchableOpacity
                style={styles.iconAction}
                onPress={() =>
                  Alert.alert("Edit listing", "Opening edit form…")
                }
              >
                <Text style={{ fontSize: 15 }}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.iconAction, styles.iconActionDel]}
                onPress={() => deleteListing(l.id)}
              >
                <Text style={{ fontSize: 15 }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Incoming orders */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            Incoming orders {orders.length > 0 ? `(${orders.length})` : ""}
          </Text>
        </View>
        {orders.length === 0 && (
          <Text
            style={{
              color: Colors.text3,
              textAlign: "center",
              padding: 20,
              fontSize: 13,
            }}
          >
            No pending orders.
          </Text>
        )}
        {orders.map((o) => (
          <View key={o.id} style={[styles.orderRow, Shadow.sm]}>
            <View style={styles.orderIcon}>
              <Text style={{ fontSize: 20 }}>{o.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.orderName}>
                {o.name} — {o.customer}
              </Text>
              <Text style={styles.orderMeta}>
                Pickup by {o.pickup} · #{o.id} · ₹{o.price}
              </Text>
            </View>
            <View style={{ flexDirection: "column", gap: 6 }}>
              <TouchableOpacity
                style={[styles.accBtn, styles.accBtnA]}
                onPress={() => acceptOrder(o.id)}
              >
                <Text style={{ fontSize: 16, color: Colors.g2 }}>✓</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.accBtn, styles.accBtnR]}
                onPress={() => rejectOrder(o.id)}
              >
                <Text style={{ fontSize: 16, color: Colors.r1 }}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Settings */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Settings</Text>
        </View>
        <View
          style={[
            styles.menuCard,
            { marginHorizontal: Spacing.lg, marginBottom: 28 },
          ]}
        >
          {[
            { icon: "🛒", label: "Accept new orders" },
            { icon: "⚡", label: "Flash deal alerts" },
            { icon: "📊", label: "View revenue report" },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.menuRow, i < 2 && styles.menuRowBorder]}
              onPress={() => Alert.alert("FoodLoop", `${item.label} tapped`)}
            >
              <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: 13,
                  color: Colors.text1,
                  marginLeft: 12,
                }}
              >
                {item.label}
              </Text>
              <Text style={{ color: Colors.text3, fontSize: 16 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  hero: {
    paddingTop: 16,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 36,
    position: "relative",
  },
  heroTop: { flexDirection: "row", alignItems: "flex-start", marginBottom: 16 },
  heroName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  heroLoc: { fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 },
  switchChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
  },
  metricsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  metric: {
    width: "47%",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: Radius.lg,
    padding: 14,
  },
  metricVal: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  metricLbl: { fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 3 },
  metricTag: {
    backgroundColor: "rgba(82,168,50,0.2)",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginTop: 4,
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
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    paddingBottom: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text1,
  },
  addFab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.g3,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.lg,
  },
  listingRow: {
    marginHorizontal: Spacing.lg,
    marginBottom: 8,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  listingIcon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  listingName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,
  },
  listingMeta: { fontSize: 11, color: Colors.text3, marginTop: 2 },
  iconAction: {
    width: 32,
    height: 32,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: Colors.border2,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActionDel: { borderColor: Colors.r2 },
  orderRow: {
    marginHorizontal: Spacing.lg,
    marginBottom: 8,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  orderIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  orderName: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.text1,
  },
  orderMeta: { fontSize: 10, color: Colors.text3, marginTop: 2 },
  accBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  accBtnA: { backgroundColor: Colors.g7 },
  accBtnR: { backgroundColor: Colors.r3 },
  menuCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: 13,
  },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
});
