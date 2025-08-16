import { MaterialIcons } from "@expo/vector-icons";
import React, { ReactNode, useContext } from "react";
import {
  TouchableOpacity,
  View,
  StyleSheet,
  Text,
  StyleProp,
  ViewStyle,
} from "react-native";

import SectionTitle from "./SectionTitle";
import { ThemeContext } from "../../contexts/SettingsContexts/ThemeContext";

type ListItem = {
  key: string;
  icon: ReactNode;
  rightIcon?: ReactNode;
  text: string;
  onPress: () => void;
};

type ListProps = {
  items: ListItem[];
  title?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export default function List({ items, title, containerStyle }: ListProps) {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      {title && <SectionTitle text={title} />}
      <View
        style={[
          styles.listContainer,
          {
            backgroundColor: theme.tint,
          },
          containerStyle,
        ]}
      >
        {items.map((item, i) => (
          <TouchableOpacity
            key={item.key}
            onPress={item.onPress}
            activeOpacity={0.6}
            style={[
              styles.itemButtonContainer,
              {
                borderBottomColor:
                  i < items.length - 1 ? theme.divider : "transparent",
              },
            ]}
          >
            <View style={styles.itemButtonSubContainer}>
              <View 
                style={[
                  styles.iconMargin,
                  {
                    backgroundColor: theme.systemModeStyle === "dark" 
                      ? "rgba(34, 130, 254, 0.06)"
                      : "rgba(34, 130, 254, 0.10)",
                  },
                ]}
              >
                {item.icon}
              </View>
              <Text
                style={[
                  styles.itemButtonText,
                  {
                    color: theme.text,
                  },
                ]}
              >
                {item.text}
              </Text>
              {item.rightIcon ?? (
                <MaterialIcons
                  name="keyboard-arrow-right"
                  size={24}
                  color={theme.verySubtleText}
                  style={[
                    styles.iconMargin,
                    { 
                      backgroundColor: "transparent",
                      borderRadius: 0,
                    }
                  ]}
                />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  listTitle: {
    marginTop: 18,
    marginBottom: 12,
    marginHorizontal: 20,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  listContainer: {
    marginHorizontal: 12,
    paddingHorizontal: 0,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  itemButtonContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  itemButtonSubContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  itemButtonText: {
    fontSize: 16,
    flex: 1,
    marginLeft: 12,
    fontWeight: "500",
    letterSpacing: -0.2,
  },
  iconMargin: {
    marginVertical: -100,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
});
