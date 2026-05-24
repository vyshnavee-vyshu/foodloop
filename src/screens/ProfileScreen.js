import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";
import { USER } from "../data/mockData";

export default function ProfileScreen({ navigation }) {
  const [notifs, setNotifs] = useState(true);
  const [location, setLocation] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  function confirm(msg) {
    Alert.alert("FoodLoop", msg);
  }

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient colors={[Colors.g0, "#122A12"]} style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTxt}>{USER.initials}</Text>
          </View>
          <Text style={styles.name}>{USER.fullName}</Text>
          <Text style={styles.sub}>{USER.email}</Text>
          <Text style={styles.sub}>{USER.phone}</Text>
          <View style={styles.statRow}>
            {[
              { v: USER.ordersCount, l: "Orders" },
              { v: USER.saved, l: "Saved" },
              { v: USER.rescued, l: "Rescued" },
              { v: `🌿 ${USER.ecoPoints}`, l: "Eco pts" },
            ].map((s, i) => (
              <View
                key={i}
                style={[
                  styles.statItem,
                  i > 0 && {
                    borderLeftWidth: 1,
                    borderLeftColor: "rgba(255,255,255,0.1)",
                  },
                ]}
              >
                <Text style={styles.statVal}>{s.v}</Text>
                <Text style={styles.statLbl}>{s.l}</Text>
              </View>
            ))}
          </View>
          <View style={styles.heroCurve} />
        </LinearGradient>

        {/* Account */}
        <MenuSection label="Account">
          <MenuItem
            icon="❤️"
            bg={Colors.g7}
            color={Colors.g2}
            label="Saved restaurants"
            onPress={() => confirm("Opening saved restaurants…")}
          />
          <MenuItem
            icon="💳"
            bg={Colors.blueBg}
            color={Colors.blue}
            label="Payment methods"
            onPress={() => confirm("Opening payment methods…")}
          />
          <MenuItem
            icon="📍"
            bg={Colors.a6}
            color={Colors.a2}
            label="Saved addresses"
            onPress={() => confirm("Opening address book…")}
          />
          <MenuItem
            icon="⭐"
            bg={Colors.g7}
            color={Colors.g2}
            label="My reviews"
            onPress={() => confirm("Opening review history…")}
            last
          />
        </MenuSection>

        {/* Preferences */}
        <MenuSection label="Preferences">
          <ToggleItem
            icon="🔔"
            bg={Colors.blueBg}
            color={Colors.blue}
            label="Push notifications"
            value={notifs}
            onToggle={setNotifs}
          />
          <ToggleItem
            icon="📍"
            bg={Colors.g7}
            color={Colors.g2}
            label="Location services"
            value={location}
            onToggle={setLocation}
          />
          <ToggleItem
            icon="🌙"
            bg={Colors.a6}
            color={Colors.a2}
            label="Dark mode"
            value={darkMode}
            onToggle={setDarkMode}
            last
          />
        </MenuSection>

        {/* Partner */}
        <MenuSection label="Partner">
          <MenuItem
            icon="🏪"
            bg={Colors.g7}
            color={Colors.g2}
            label="Switch to restaurant view"
            onPress={() => navigation.navigate("RestaurantDash")}
          />
          <MenuItem
            icon="❓"
            bg={Colors.blueBg}
            color={Colors.blue}
            label="Help & support"
            onPress={() => confirm("Help & support opening…")}
          />
          <MenuItem
            icon="🚪"
            bg={Colors.r3}
            color={Colors.r2}
            label="Sign out"
            labelColor={Colors.r2}
            onPress={() => navigation.replace("Auth")}
            last
          />
        </MenuSection>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function MenuSection({ label, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      <View style={styles.menuCard}>{children}</View>
    </View>
  );
}

function MenuItem({ icon, bg, color, label, labelColor, onPress, last }) {
  return (
    <TouchableOpacity
      style={[styles.menuRow, !last && styles.menuRowBorder]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.menuIcon, { backgroundColor: bg }]}>
        <Text style={{ fontSize: 16, color }}>{icon}</Text>
      </View>
      <Text style={[styles.menuLabel, labelColor && { color: labelColor }]}>
        {label}
      </Text>
      <Text style={{ color: Colors.text3, fontSize: 16 }}>›</Text>
    </TouchableOpacity>
  );
}

function ToggleItem({ icon, bg, color, label, value, onToggle, last }) {
  return (
    <View style={[styles.menuRow, !last && styles.menuRowBorder]}>
      <View style={[styles.menuIcon, { backgroundColor: bg }]}>
        <Text style={{ fontSize: 16, color }}>{icon}</Text>
      </View>
      <Text style={[styles.menuLabel, { flex: 1 }]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: Colors.border2, true: Colors.g3 }}
        thumbColor="#fff"
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface },
  hero: {
    paddingTop: 24,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 36,
    alignItems: "center",
    position: "relative",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: Colors.g3,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarTxt: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Syne_700Bold",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Syne_700Bold",
  },
  sub: { fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 },
  statRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: Radius.lg,
    overflow: "hidden",
    marginTop: 16,
    width: "100%",
  },
  statItem: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  statVal: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Syne_700Bold",
  },
  statLbl: { fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 2 },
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
  section: { paddingHorizontal: Spacing.lg, paddingTop: 16, paddingBottom: 4 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.text3,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 8,
  },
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
    gap: 12,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 13,
  },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { flex: 1, fontSize: 13, color: Colors.text1 },
});
