import React, { useContext, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Comment, PostDetail, submitComment } from "../../api/PostDetail";
import { ModalContext } from "../../contexts/ModalContext";
import { ThemeContext } from "../../contexts/SettingsContexts/ThemeContext";
import { useDraftState } from "../../db/functions/Drafts";
import * as Snudown from "../../external/snudown";
import RenderHtml from "../HTML/RenderHTML";
import MarkdownEditor from "../UI/MarkdownEditor";
import RedditURL from "../../utils/RedditURL";

type NewCommentProps = {
  contentSent: () => void;
  parent: Comment | PostDetail;
};

const DRAFT_PREFIX = "newCommentDraft-";

export default function NewComment({ contentSent, parent }: NewCommentProps) {
  const { theme } = useContext(ThemeContext);
  const { setModal } = useContext(ModalContext);

  const parentViewAvailable = !!parent.html;

  const [text, setText, clearTextDraft] = useDraftState(
    DRAFT_PREFIX + parent.id,
  );
  const [viewMode, setViewMode] = useState<"parent" | "preview">(
    parentViewAvailable ? "parent" : "preview",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    setIsSubmitting(true);
    try {
      const success = await submitComment(parent, text);
      if (success) {
        contentSent();
        setModal(undefined);
        clearTextDraft();
      } else {
        throw new Error(`Failed to submit comment`);
      }
    } catch {
      setIsSubmitting(false);
      Alert.alert(`Failed to submit comment`);
    }
  };

  return (
    <View
      style={[
        styles.newCommentContainer,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <SafeAreaView style={styles.safeContainers}>
        <KeyboardAvoidingView style={styles.safeContainers} behavior="padding">
          <View
            style={[
              styles.topBar,
              {
                borderBottomColor: theme.tint,
              },
            ]}
          >
            <TouchableOpacity
              onPress={() => {
                setIsSubmitting(false);
                setModal(undefined);
              }}
            >
              <Text
                style={[
                  styles.topBarButton,
                  {
                    color: theme.iconOrTextButton,
                  },
                ]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                styles.topBarTitle,
                {
                  color: theme.text,
                },
              ]}
            >
              New Comment
            </Text>
            {isSubmitting ? (
              <ActivityIndicator size="small" color={theme.iconOrTextButton} />
            ) : (
              <TouchableOpacity onPress={() => submit()}>
                <Text
                  style={[
                    styles.topBarButton,
                    {
                      color: theme.iconOrTextButton,
                    },
                  ]}
                >
                  Post
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <MarkdownEditor
              text={text}
              setText={setText}
              placeholder="Write a comment..."
              showCustomThemeOption={new RedditURL(
                parent.link,
              ).supportsSharingThemes()}
            />
            <View
              style={[
                styles.previewTypeContainer,
                {
                  backgroundColor: theme.tint,
                  borderBottomColor: theme.divider,
                },
              ]}
            >
              {parentViewAvailable && (
                <TouchableOpacity onPress={() => setViewMode("parent")}>
                  <Text
                    style={[
                      styles.previewTypeText,
                      {
                        color: theme.text,
                        paddingVertical: parentViewAvailable ? 10 : 0,
                        borderColor:
                          viewMode === "parent"
                            ? theme.iconOrTextButton
                            : theme.tint,
                      },
                    ]}
                  >
                    Parent
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={() => setViewMode("preview")}>
                <Text
                  style={[
                    styles.previewTypeText,
                    {
                      color: theme.text,
                      paddingVertical: 10,
                      borderColor:
                        parentViewAvailable && viewMode === "preview"
                          ? theme.iconOrTextButton
                          : theme.tint,
                    },
                  ]}
                >
                  Preview
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.renderHTMLContainer,
                {
                  backgroundColor: theme.background,
                },
              ]}
            >
              {viewMode === "parent" ? (
                <TextInput
                  style={[styles.parentText, { color: theme.subtleText }]}
                  editable={false}
                  value={parent.text}
                  multiline
                  selectTextOnFocus
                />
              ) : (
                <RenderHtml
                  html={Snudown.markdown(text).replaceAll(/>\s+</g, "><")} // Remove whitespace between tags
                />
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  newCommentContainer: {
    position: "absolute",
    top: 0,
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
    zIndex: 1,
    paddingVertical: 12,
  },
  safeContainers: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 40,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
  },
  topBarTitle: {
    fontSize: 20,
    fontWeight: "600",
    letterSpacing: -0.3,
  },
  topBarButton: {
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  previewTypeContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    marginTop: 8,
    borderBottomWidth: 1,
    marginHorizontal: 16,
    borderRadius: 12,
  },
  previewTypeText: {
    fontSize: 15,
    fontWeight: "500",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderRadius: 20,
    overflow: "hidden",
    textAlign: "center",
    letterSpacing: -0.1,
  },
  renderHTMLContainer: {
    minHeight: 150,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  parentText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
});
