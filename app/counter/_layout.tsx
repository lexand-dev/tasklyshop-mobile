import { Link, Stack } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import { Pressable } from "react-native";

export default function CounterLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Counter",
          animation: "slide_from_right",
          headerRight: () => (
            <Link href="/counter/history" asChild>
              <Pressable hitSlop={20}>
                <Entypo name="back-in-time" size={32} color="black" />
              </Pressable>
            </Link>
          ),
        }}
      />
    </Stack>
  );
}
