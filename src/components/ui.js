import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";

// ── PILL BADGE ──────────────────────────────────────────────
export const PillBadge = ({ label, type = "green", style }) => {
  const configs = {
    green: { bg: Colors.g7, text: Colors.g2 },
    amber: { bg: Colors.a6, text: Colors.a2 },
    red: { bg: Colors.r3, text: Colors.r1 },
    gray: { bg: "#F1EFE8", text: "#888780" },
    active: { bg: Colors.a6, text: Colors.a2 },
    done: { bg: Colors.g7, text: Colors.g2 },
    expired: { bg: "#F1EFE8", text: "#888780" },
  };
  const cfg = configs[type] || configs.green;
  return (
    <View
      style={[
        {
          backgroundColor: cfg.bg,
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: Radius.sm,
        },
        style,
      ]}
    >
      <Text
        style={{
          color: cfg.text,
          fontSize: 11,

          fontWeight: "600",
        }}
      >
        {label}
      </Text>
    </View>
  );
};

// ── TAG ─────────────────────────────────────────────────────
export const Tag = ({ label, icon, type = "green" }) => {
  const configs = {
    green: { bg: Colors.g7, text: Colors.g2 },
    amber: { bg: Colors.a6, text: Colors.a2 },
    red: { bg: Colors.r3, text: Colors.r1 },
  };
  const cfg = configs[type] || configs.green;
  return (
    <View style={[styles.tag, { backgroundColor: cfg.bg }]}>
      {icon && <Text style={{ fontSize: 11 }}>{icon}</Text>}
      <Text style={[styles.tagText, { color: cfg.text }]}>{label}</Text>
    </View>
  );
};

// ── STOCK DOT ────────────────────────────────────────────────
export const StockDot = ({ status }) => {
  const color =
    status === "critical"
      ? Colors.r2
      : status === "low"
        ? Colors.a4
        : Colors.g4;
  return <View style={[styles.stockDot, { backgroundColor: color }]} />;
};

// ── SECTION HEADER ───────────────────────────────────────────
export const SectionHeader = ({ title, action, onAction }) => (
  <View style={styles.sectionHd}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.seeAll}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
);

// ── DIVIDER ──────────────────────────────────────────────────
export const Divider = ({ style }) => <View style={[styles.divider, style]} />;

// ── PRIMARY BUTTON ───────────────────────────────────────────
export const PrimaryButton = ({
  label,
  onPress,
  loading,
  icon,
  color,
  style,
  textStyle,
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.85}
    style={[styles.primaryBtn, { backgroundColor: color || Colors.g3 }, style]}
  >
    {loading ? (
      <ActivityIndicator color="#fff" size="small" />
    ) : (
      <>
        {icon && <Text style={{ fontSize: 16, marginRight: 6 }}>{icon}</Text>}
        <Text style={[styles.primaryBtnText, textStyle]}>{label}</Text>
      </>
    )}
  </TouchableOpacity>
);

// ── GHOST BUTTON ─────────────────────────────────────────────
export const GhostButton = ({ label, onPress, icon, style }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.75}
    style={[styles.ghostBtn, style]}
  >
    {icon && (
      <Text
        style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginRight: 6 }}
      >
        {icon}
      </Text>
    )}
    <Text style={styles.ghostBtnText}>{label}</Text>
  </TouchableOpacity>
);

// ── ICON ACTION BUTTON ───────────────────────────────────────
export const IconAction = ({ icon, onPress, danger }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    style={[styles.iconAction, danger && styles.iconActionDanger]}
  >
    <Text style={{ fontSize: 16, color: danger ? Colors.r1 : Colors.text3 }}>
      {icon}
    </Text>
  </TouchableOpacity>
);

// ── TOGGLE ───────────────────────────────────────────────────
export const Toggle = ({ value, onToggle }) => {
  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={0.8}
      style={[
        styles.toggle,
        { backgroundColor: value ? Colors.g3 : Colors.border2 },
      ]}
    >
      <View
        style={[
          styles.toggleKnob,
          { right: value ? 3 : undefined, left: value ? undefined : 3 },
        ]}
      />
    </TouchableOpacity>
  );
};

// ── BACK CIRCLE ──────────────────────────────────────────────
export const BackCircle = ({ onPress, dark }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={[
      styles.backCircle,
      {
        backgroundColor: dark
          ? "rgba(255,255,255,0.1)"
          : "rgba(255,255,255,0.92)",
      },
    ]}
  >
    <Text style={{ fontSize: 20, color: dark ? "#fff" : Colors.text1 }}>←</Text>
  </TouchableOpacity>
);

// ── CHIP ─────────────────────────────────────────────────────
export const Chip = ({ label, active, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.75}
    style={[styles.chip, active && styles.chipActive]}
  >
    <Text style={[styles.chipText, active && styles.chipTextActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

// ── TIMER BADGE ──────────────────────────────────────────────
export const TimerBadge = ({ label }) => (
  <View style={styles.timerBadge}>
    <Text style={styles.timerBadgeText}>⏱ {label}</Text>
  </View>
);

// ── SAVE BADGE ───────────────────────────────────────────────
export const SaveBadge = ({ label }) => (
  <View style={styles.saveBadge}>
    <Text style={styles.saveBadgeText}>{label}% off</Text>
  </View>
);

const styles = StyleSheet.create({
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
  },
  tagText: { fontSize: 11, fontWeight: "600" },
  stockDot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
  sectionHd: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text1,
  },
  seeAll: {
    fontSize: 12,
    color: Colors.g3,
    fontWeight: "500",
  },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 14 },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  ghostBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  ghostBtnText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 15,
    fontWeight: "500",
  },
  iconAction: {
    width: 32,
    height: 32,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: Colors.border2,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActionDanger: { backgroundColor: Colors.r3, borderColor: Colors.r2 },
  toggle: { width: 38, height: 21, borderRadius: 11, position: "relative" },
  toggleKnob: {
    position: "absolute",
    top: 3,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  backCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border2,
    backgroundColor: Colors.card,
    marginRight: 8,
  },
  chipActive: { backgroundColor: Colors.g0, borderColor: Colors.g0 },
  chipText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.text2,
  },
  chipTextActive: { color: "#fff" },
  timerBadge: {
    backgroundColor: Colors.a6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  timerBadgeText: {
    fontSize: 10,
    color: Colors.a3,
    fontWeight: "600",
  },
  saveBadge: {
    backgroundColor: Colors.g7,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  saveBadgeText: {
    fontSize: 10,
    color: Colors.g2,
    fontWeight: "600",
  },
});
