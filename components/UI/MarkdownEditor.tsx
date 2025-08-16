import { AntDesign, Entypo, FontAwesome } from "@expo/vector-icons";
import React, {
  Dispatch,
  SetStateAction,
  useContext,
  useRef,
  useState,
} from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  TextInputSelectionChangeEventData,
  Alert,
  Modal,
  ScrollView,
  Text,
  SafeAreaView,
} from "react-native";

import { ThemeContext } from "../../contexts/SettingsContexts/ThemeContext";
import {
  CUSTOM_THEME_IMPORT_PREFIX,
  CustomTheme,
} from "../../constants/Themes";

import MaterialToolbarButton from "./MaterialToolbarButton";
import ThemeList from "./Themes/ThemeList";

type MarkdownEditorProps = {
  text: string;
  setText: Dispatch<SetStateAction<string>>;
  placeholder: string;
  showCustomThemeOption?: boolean;
};

const getSelected = (
  text: string,
  selection: React.MutableRefObject<
    TextInputSelectionChangeEventData["selection"]
  >,
) => {
  return text.slice(selection.current.start, selection.current.end);
};

const replaceText = (
  text: string,
  replacement: string,
  selection: React.MutableRefObject<
    TextInputSelectionChangeEventData["selection"]
  >,
) => {
  return (
    text.slice(0, selection.current.start) +
    replacement +
    text.slice(selection.current.end)
  );
};

export default function MarkdownEditor({
  text,
  setText,
  placeholder,
  showCustomThemeOption = false,
}: MarkdownEditorProps) {
  const { theme, currentTheme } = useContext(ThemeContext);
  const [showThemeModal, setShowThemeModal] = useState(false);

  const selection = useRef<TextInputSelectionChangeEventData["selection"]>({
    start: 0,
    end: 0,
  });

  const handleThemeSelect = (customTheme: CustomTheme) => {
    Alert.alert(
      "Attach Theme",
      `Do you want to attach the "${customTheme.name}" theme to your text?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Attach",
          onPress: () => {
            const themeImportString = `\n${CUSTOM_THEME_IMPORT_PREFIX}${JSON.stringify(customTheme)}\n`;
            setText((text) => {
              const newText = replaceText(text, themeImportString, selection);
              return newText;
            });
            setShowThemeModal(false);
          },
        },
      ],
    );
  };

  return (
    <View
      style={[
        styles.markdownEditorContainer,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <TextInput
        style={[
          styles.textInput,
          {
            color: theme.text,
            backgroundColor: theme.tint,
            borderWidth: 1,
            borderColor: theme.divider,
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.verySubtleText}
        multiline
        value={text}
        onChangeText={setText}
        onSelectionChange={({ nativeEvent }) => {
          selection.current = nativeEvent.selection;
        }}
        scrollEnabled={false}
      />
      <View 
        style={[
          styles.bottomBar,
          {
            backgroundColor: theme.tint,
            borderWidth: 1,
            borderColor: theme.divider,
          },
        ]}
      >
        <MaterialToolbarButton
          onPress={() => {
            const selectedText = getSelected(text, selection);
            Alert.prompt("URL", undefined, (url: string) => {
              setText((text) =>
                replaceText(text, `[${selectedText}](${url})`, selection),
              );
            });
          }}
          theme={theme}
        >
          <AntDesign name="link" size={20} color={theme.iconPrimary} />
        </MaterialToolbarButton>
        <MaterialToolbarButton
          onPress={() => {
            const selectedText = getSelected(text, selection);
            setText((text) =>
              replaceText(text, `**${selectedText}**`, selection),
            );
          }}
          theme={theme}
        >
          <FontAwesome name="bold" size={20} color={theme.iconPrimary} />
        </MaterialToolbarButton>
        <MaterialToolbarButton
          onPress={() => {
            const selectedText = getSelected(text, selection);
            setText((text) =>
              replaceText(text, `*${selectedText}*`, selection),
            );
          }}
          theme={theme}
        >
          <FontAwesome name="italic" size={20} color={theme.iconPrimary} />
        </MaterialToolbarButton>
        <MaterialToolbarButton
          onPress={() => {
            if (text === "") {
              // If no text, add a blockquote
              setText("> ");
            } else if (selection.current.start === selection.current.end) {
              // If no text is selected, add to start of current paragraph
              for (let i = selection.current.start; i > 0; i--) {
                if (text.slice(i - 1, i) === "\n") {
                  setText((text) =>
                    replaceText(text, `\n> ${getSelected(text, selection)}`, {
                      current: { start: i - 1, end: i },
                    }),
                  );
                  break;
                }
              }
            } else {
              // If text is selected, quote each line
              setText((text) => {
                const selectedText = getSelected(text, selection);
                return replaceText(
                  text,
                  selectedText
                    .split("\n")
                    .map((line) => `> ${line}`)
                    .join("\n"),
                  selection,
                );
              });
            }
          }}
          theme={theme}
        >
          <Entypo name="quote" size={20} color={theme.iconPrimary} />
        </MaterialToolbarButton>
        <MaterialToolbarButton
          onPress={() => {
            const selectedText = getSelected(text, selection);
            setText((text) =>
              replaceText(text, `~~${selectedText}~~`, selection),
            );
          }}
          theme={theme}
        >
          <FontAwesome
            name="strikethrough"
            size={20}
            color={theme.iconPrimary}
          />
        </MaterialToolbarButton>
        <MaterialToolbarButton
          onPress={() => {
            const selectedText = getSelected(text, selection);
            setText((text) =>
              replaceText(text, `>!${selectedText}!<`, selection),
            );
          }}
          theme={theme}
        >
          <FontAwesome name="eye-slash" size={20} color={theme.iconPrimary} />
        </MaterialToolbarButton>
        {showCustomThemeOption && (
          <MaterialToolbarButton onPress={() => setShowThemeModal(true)} theme={theme}>
            <FontAwesome
              name="paint-brush"
              size={20}
              color={theme.iconPrimary}
            />
          </MaterialToolbarButton>
        )}
      </View>
      <Modal
        visible={showThemeModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowThemeModal(false)}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.background },
            ]}
          >
            <View
              style={[styles.modalHeader, { borderBottomColor: theme.divider }]}
            >
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                Select Custom Theme
              </Text>
              <TouchableOpacity onPress={() => setShowThemeModal(false)}>
                <Text
                  style={[
                    styles.modalExitButton,
                    { color: theme.iconOrTextButton },
                  ]}
                >
                  Exit
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView>
              <ThemeList
                currentTheme={currentTheme}
                onSelect={(_key, customTheme) => handleThemeSelect(customTheme)}
                showCustomOnly={true}
              />
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  markdownEditorContainer: {
    paddingHorizontal: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginVertical: 8,
    minHeight: 120,
    borderRadius: 12,
    textAlignVertical: "top",
  },
  bottomBar: {
    height: 56,
    marginBottom: 8,
    marginHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderRadius: 28,
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "600",
    letterSpacing: -0.5,
  },
  modalExitButton: {
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    padding: 20,
    paddingBottom: 8,
    letterSpacing: -0.3,
  },
});
