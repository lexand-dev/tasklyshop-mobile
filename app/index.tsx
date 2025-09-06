import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { theme } from "../theme";
import { ShoppingListItem } from "../components/shopping-list-item";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { getFromStorage, saveToStorage } from "../utils/storage";

const STORAGE_KEY = "shopping_list";

type ShoppingListItem = {
  id: string;
  name: string;
  isCompleted: boolean;
  completedAtTimestamp?: number;
  lastUpdatedTimestamp: number;
};

export default function App() {
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [value, setValue] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const storedList = await getFromStorage(STORAGE_KEY);
      if (storedList) {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setShoppingList(storedList);
      }
    };
    fetchData();
  }, []);

  const addItem = () => {
    if (value) {
      const newItem = {
        id: Math.random().toString(),
        name: value,
        isCompleted: false,
        lastUpdatedTimestamp: Date.now(),
      };
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setShoppingList((prev) => [...prev, newItem]);
      saveToStorage(STORAGE_KEY, shoppingList);
      setValue("");
    }
  };

  const removeItem = (id: string) => {
    const filteredItems = shoppingList.filter((item) => item.id !== id);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShoppingList(filteredItems);
    saveToStorage(STORAGE_KEY, filteredItems);
  };

  const handleToggleComplete = (id: string) => {
    const toggleItem = shoppingList.map((item) => {
      if (item.id === id) {
        if (item.isCompleted) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        return {
          ...item,
          isCompleted: !item.isCompleted,
          completedAtTimestamp: item.completedAtTimestamp
            ? undefined
            : Date.now(),
          lastUpdatedTimestamp: Date.now(),
        };
      }
      return item;
    });
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShoppingList(toggleItem);
    saveToStorage(STORAGE_KEY, toggleItem);
  };

  function orderShoppingList(shoppingList: ShoppingListItem[]) {
    return shoppingList.sort((item1, item2) => {
      if (item1.completedAtTimestamp && item2.completedAtTimestamp) {
        return item2.completedAtTimestamp - item1.completedAtTimestamp;
      }

      if (item1.completedAtTimestamp && !item2.completedAtTimestamp) {
        return 1;
      }

      if (!item1.completedAtTimestamp && item2.completedAtTimestamp) {
        return -1;
      }

      if (!item1.completedAtTimestamp && !item2.completedAtTimestamp) {
        return item2.lastUpdatedTimestamp - item1.lastUpdatedTimestamp;
      }

      return 0;
    });
  }

  return (
    <FlatList
      data={orderShoppingList(shoppingList)}
      style={{ backgroundColor: theme.colorWhite }}
      contentContainerStyle={{ alignItems: "center" }}
      ListHeaderComponent={
        <TextInput
          placeholder="e.g., Coffee"
          value={value}
          style={styles.input}
          onChangeText={setValue}
          returnKeyType="done"
          onSubmitEditing={addItem}
        />
      }
      ListEmptyComponent={
        <Text style={{ marginTop: theme.spacingXXLarge }}>
          Your shopping list is empty.
        </Text>
      }
      renderItem={({ item }) => {
        return (
          <ShoppingListItem
            name={item.name}
            isCompleted={item.isCompleted}
            onDelete={() => removeItem(item.id)}
            onToggleComplete={() => handleToggleComplete(item.id)}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: theme.fontSizeXLarge,
    fontWeight: "bold",
    borderWidth: 2,
    borderColor: theme.colorPrimary,
    padding: theme.spacingMedium,
    borderRadius: 10,
    marginVertical: theme.spacingXXLarge,
  },
  input: {
    width: 340,
    borderWidth: 2,
    borderColor: theme.colorLightGray,
    borderRadius: 24,
    padding: theme.spacingMedium,
    fontSize: theme.fontSizeMedium,
    marginVertical: theme.spacingXLarge,
  },
});
