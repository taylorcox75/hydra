import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Theme } from "../../constants/Themes";

type MaterialToolbarButtonProps = {
  onPress: () => void;
  theme: Theme;
  children: React.ReactNode;
};

export default function MaterialToolbarButton({
  onPress,
  theme,
  children,
}: MaterialToolbarButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: theme.background,
          borderColor: theme.divider,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});