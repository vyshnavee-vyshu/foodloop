import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors, Spacing } from "../constants/theme";

export const SectionHeader = ({ title, action, onAction }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.action}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg || 16,
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text1 || "#000",
  },
  action: {
    fontSize: 12,
    color: Colors.g3 || "green",
  },
});
