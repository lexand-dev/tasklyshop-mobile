import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import { theme } from "../theme";

interface ShoppingListItemProps {
  name: string;
  isCompleted: boolean;
  onDelete: () => void;
  onToggleComplete: () => void;
}

export const ShoppingListItem = ({
  name,
  isCompleted,
  onDelete,
  onToggleComplete,
}: ShoppingListItemProps) => {
  const deleteItem = () => {
    Alert.alert(
      "Delete Item",
      `Are you sure you want to delete this ${name}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => onDelete(),
          style: "destructive",
        },
      ]
    );
  };
  return (
    <Pressable
      onPress={onToggleComplete}
      style={[styles.listItem, isCompleted && styles.listItemCompleted]}
    >
      <View style={styles.textIconContainer}>
        <Entypo
          name={isCompleted ? "check" : "circle"}
          size={24}
          color={isCompleted ? theme.colorGray : theme.colorPrimary}
        />
        <Text
          numberOfLines={1}
          style={[styles.text, isCompleted && styles.textCompleted]}
        >
          {name}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.button, isCompleted && styles.buttonDisabled]}
        onPress={deleteItem}
      >
        <Entypo
          name="trash"
          size={20}
          color={isCompleted ? theme.colorGray : theme.colorRed}
        />
      </TouchableOpacity>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  listItem: {
    width: 340,
    paddingVertical: theme.spacingSmall,
    paddingHorizontal: theme.spacingMedium,
    borderWidth: 1,
    borderColor: theme.colorLightGray,
    borderRadius: 10,
    marginBottom: theme.spacingMedium,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: {
    width: 220,
    fontSize: theme.fontSizeMedium,
    marginLeft: theme.spacingSmall,
  },
  button: {
    backgroundColor: theme.colorWhite,
    padding: theme.spacingSmall,
    borderWidth: 1,
    borderColor: theme.colorRed,
    borderRadius: 5,
  },
  buttonDisabled: {
    opacity: 0.5,
    borderColor: theme.colorGray,
    backgroundColor: theme.colorLightGray,
  },
  listItemCompleted: {
    backgroundColor: theme.colorLightGray,
    borderColor: theme.colorGray,
    opacity: 0.7,
  },
  textIconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  textCompleted: {
    textDecorationLine: "line-through",
    color: theme.colorGray,
  },
});
