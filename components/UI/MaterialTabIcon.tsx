import React from "react";
import { View, StyleSheet } from "react-native";
import { Theme } from "../../constants/Themes";

type MaterialTabIconProps = {
  focused: boolean;
  size: number;
  theme: Theme;
  children: React.ReactNode;
};

export default function MaterialTabIcon({
  focused,
  size,
  theme,
  children,
}: MaterialTabIconProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: focused 
            ? `${theme.iconPrimary}15` 
            : "transparent",
          borderRadius: size * 0.6,
          paddingHorizontal: size * 0.3,
          paddingVertical: size * 0.2,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 32,
    minHeight: 32,
  },
});