import { useContext } from "react";
import { StyleSheet, Text } from "react-native";

import { ThemeContext } from "../../contexts/SettingsContexts/ThemeContext";

export default function SectionTitle({ text }: { text: string }) {
  const { theme } = useContext(ThemeContext);

  return (
    <Text
      style={[
        styles.title,
        {
          color: theme.subtleText,
        },
      ]}
    >
      {text.toUpperCase()}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 18,
    marginBottom: 12,
    marginHorizontal: 20,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
});
