import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors, Radius, Shadow, Spacing } from "../constants/theme";
import { ALL_DEALS } from "../data/mockData";

const FILTERS = ["All", "Ending soon", "Veg", "< ₹100", "Top rated"];

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = ALL_DEALS.filter((item) => {
    const matchQ =
      !query ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(query.toLowerCase());
    const matchF =
      filter === "All"
        ? true
        : filter === "Veg"
          ? item.isVeg
          : filter === "< ₹100"
            ? item.price < 100
            : filter === "Top rated"
              ? item.rating >= 4.5
              : filter === "Ending soon"
                ? item.timerProgress < 0.4
                : true;
    return matchQ && matchF;
  });

  return (
    <View style={styles.root}>
      {/* Search bar */}
      <View style={styles.topBar}>
        <View style={styles.searchWrap}>
          <Text style={{ fontSize: 18, color: Colors.text3, marginRight: 8 }}>
            🔍
          </Text>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search food, restaurants…"
            placeholderTextColor={Colors.text3}
            autoFocus
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Text style={{ fontSize: 18, color: Colors.text3 }}>✕</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {/* Filters */}
        <FlatList
          horizontal
          data={FILTERS}
          keyExtractor={(i) => i}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, filter === item && styles.chipOn]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={[styles.chipTxt, filter === item && styles.chipTxtOn]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Results */}
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingVertical: 4 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 36, marginBottom: 10 }}>🔍</Text>
            <Text style={{ color: Colors.text3, fontSize: 14 }}>
              No results found
            </Text>
            <Text style={{ color: Colors.text3, fontSize: 12, marginTop: 4 }}>
              Try a different term or filter
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.resultRow, Shadow.sm]}
            onPress={() => navigation.navigate("Detail", { item })}
            activeOpacity={0.88}
          >
            <View style={[styles.thumb, { backgroundColor: item.bg }]}>
              <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.restaurant} · {item.distance}
                {item.stock <= 2 ? (
                  <Text style={{ color: Colors.r2 }}>
                    {" "}
                    · Last {item.stock}!
                  </Text>
                ) : null}
              </Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.price}>₹{item.price}</Text>
              <Text style={styles.orig}>₹{item.original}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  topBar: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border2,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 2,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.text1 },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border2,
    backgroundColor: Colors.card,
  },
  chipOn: { backgroundColor: Colors.g0, borderColor: Colors.g0 },
  chipTxt: { fontSize: 12, fontWeight: "500", color: Colors.text2 },
  chipTxtOn: { color: "#fff" },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.card,
    marginVertical: 3,
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text1,
    fontFamily: "Syne_700Bold",
  },
  meta: { fontSize: 11, color: Colors.text3, marginTop: 2 },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.g2,
    fontFamily: "Syne_700Bold",
  },
  orig: {
    fontSize: 11,
    color: Colors.text3,
    textDecorationLine: "line-through",
  },
  empty: { alignItems: "center", paddingTop: 60 },
});
