import AsyncStorage from "@react-native-async-storage/async-storage";

export const getFromStorage = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Error reading value from storage", e);
  }
}

export const saveToStorage = async (key: string, value: object)=> {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error("Error saving value to storage", e);
    }
}