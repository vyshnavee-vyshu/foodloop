import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { SectionHeader } from "../components/shared";
import { Colors, Radius, Shadow, Spacing } from "../constants/theme";
import { FLASH_DEALS, NEARBY_DEALS, USER } from "../data/mockData";

const { width } = Dimensions.get("window");

const CHIPS = [
  "All",
  "🥖 Bakery",
  "🍽️ Meals",
  "🍰 Desserts",
  "☕ Drinks",
  "🥦 Veg only",
];

export default function HomeScreen() {
  const router = useRouter(); // ✅ correct place
  const [activeChip, setActiveChip] = useState("All");

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero header */}
        <LinearGradient colors={[Colors.g0, "#122A12"]} style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroGreeting}>
                Good evening, {USER.name} 👋
              </Text>
              <View style={styles.locRow}>
                <Text style={styles.locTxt}>📍 {USER.location} · </Text>
                <Text
                  style={[
                    styles.locTxt,
                    { color: Colors.g5, fontWeight: "600" },
                  ]}
                >
                  42 deals
                </Text>
                <Text style={styles.locTxt}> nearby</Text>
              </View>
            </View>

            {/* 🔔 Notifications */}
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => router.push("/notifications")}
            >
              <Text style={{ fontSize: 20 }}>🔔</Text>
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>

          {/* 🔍 SEARCH */}
          <TouchableOpacity
            style={styles.searchPill}
            onPress={() => router.push("/explore")} // ✅ FIXED
            activeOpacity={0.8}
          >
            <Text
              style={{
                fontSize: 16,
                color: "rgba(255,255,255,0.45)",
                marginRight: 8,
              }}
            >
              🔍
            </Text>
            <Text style={styles.searchTxt}>Search food, restaurants…</Text>
          </TouchableOpacity>

          <View style={styles.heroBottom} />
        </LinearGradient>

        {/* CHIPS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={{
            paddingHorizontal: Spacing.lg,
            gap: 8,
            paddingVertical: 8,
          }}
        >
          {CHIPS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, activeChip === c && styles.chipOn]}
              onPress={() => setActiveChip(c)}
            >
              <Text
                style={[styles.chipTxt, activeChip === c && styles.chipTxtOn]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ⚡ FLASH DEALS */}
        <SectionHeader
          title="⚡ Flash deals"
          action="See all"
          onAction={() => router.push("/explore")} // ✅ FIXED
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: Spacing.lg,
            gap: 14,
            paddingBottom: 4,
          }}
        >
          {FLASH_DEALS.map((item) => (
            <FlashCard
              key={item.id}
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/deal/[id]",
                  params: { id: item.id },
                })
              }
            />
          ))}
        </ScrollView>

        {/* 📍 NEARBY DEALS */}
        <SectionHeader
          title="Nearby deals"
          action="View map"
          onAction={() => {}}
          style={{ marginTop: 8 }}
        />

        {NEARBY_DEALS.map((item) => (
          <ListCard
            key={item.id}
            item={item}
            onPress={() =>
              router.push({
                pathname: "/deal/[id]",
                params: { id: item.id },
              })
            }
          />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

/* ================= COMPONENTS ================= */

function FlashCard({ item, onPress }) {
  const urgentColor = item.timerProgress < 0.3 ? Colors.r2 : Colors.a3;

  return (
    <TouchableOpacity
      style={[styles.flashCard, Shadow.sm]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={[styles.flashImg, { backgroundColor: item.bg }]}>
        <Text style={{ fontSize: 52 }}>{item.emoji}</Text>
        <View style={styles.timerChip}>
          <Text style={[styles.timerTxt, { color: urgentColor }]}>
            ⏱ {item.timer}
          </Text>
        </View>
      </View>

      <View style={styles.flashBody}>
        <Text style={styles.flashName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.flashRest} numberOfLines={1}>
          🏪 {item.restaurant}
        </Text>

        <View style={styles.prRow}>
          <View
            style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}
          >
            <Text style={styles.priceNew}>₹{item.price}</Text>
            <Text style={styles.priceOld}>₹{item.original}</Text>
          </View>

          <View style={styles.saveBadge}>
            <Text style={styles.saveTxt}>{item.discount}% off</Text>
          </View>
        </View>

        <Text
          style={[
            styles.stockTxt,
            { color: item.stock <= 2 ? Colors.r2 : Colors.a2 },
          ]}
        >
          {item.stock <= 2
            ? `🔴 Only ${item.stock} left!`
            : `🟡 ${item.stock} remaining`}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function ListCard({ item, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.listCard, Shadow.sm]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={[styles.listThumb, { backgroundColor: item.bg }]}>
        <Text style={{ fontSize: 26 }}>{item.emoji}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.listName} numberOfLines={1}>
          {item.name}
        </Text>

        <View style={{ flexDirection: "row", marginTop: 2 }}>
          <Text style={styles.listMeta}>
            🏪 {item.restaurant} · {item.distance}
          </Text>
        </View>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.priceNew}>₹{item.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

/* styles unchanged */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  hero: {
    paddingTop: 16,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 32,
    position: "relative",
  },
  heroTop: { flexDirection: "row", alignItems: "flex-start", marginBottom: 6 },
  heroGreeting: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",

    letterSpacing: -0.3,
  },
  locRow: { flexDirection: "row", marginTop: 3, alignItems: "center" },
  locTxt: { fontSize: 12, color: "rgba(255,255,255,0.55)" },
  notifBtn: {
    width: 38,
    height: 38,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.r2,
    borderWidth: 1.5,
    borderColor: Colors.g0,
  },
  searchPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: Radius.lg,
    padding: 12,
    marginTop: 14,
  },
  searchTxt: { fontSize: 14, color: "rgba(255,255,255,0.45)" },
  heroBottom: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 28,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  chipsScroll: { backgroundColor: Colors.surface },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border2,
    backgroundColor: Colors.card,
  },
  chipOn: { backgroundColor: Colors.g0, borderColor: Colors.g0 },
  chipTxt: { fontSize: 13, fontWeight: "500", color: Colors.text2 },
  chipTxtOn: { color: "#fff" },
  flashCard: {
    width: 200,
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  flashImg: {
    height: 110,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  timerChip: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: Colors.a6,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  timerTxt: { fontSize: 10, fontWeight: "700" },
  flashBody: { padding: 12 },
  flashName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,

    marginBottom: 2,
  },
  flashRest: { fontSize: 11, color: Colors.text3, marginBottom: 7 },
  prRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priceNew: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.g2,
  },
  priceOld: {
    fontSize: 11,
    color: Colors.text3,
    textDecorationLine: "line-through",
  },
  saveBadge: {
    backgroundColor: Colors.g7,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  saveTxt: { fontSize: 10, color: Colors.g2, fontWeight: "600" },
  stockTxt: { fontSize: 11, fontWeight: "500", marginTop: 6 },
  listCard: {
    marginHorizontal: Spacing.lg,
    marginVertical: 6,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
  },
  listThumb: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  listName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,
  },
  listMeta: { fontSize: 11, color: Colors.text3 },
  timerChipSm: {
    backgroundColor: Colors.a6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  timerTxtSm: { fontSize: 10, color: Colors.a2, fontWeight: "600" },
});
