import { Alert, Pressable, Text, View } from "react-native";

export default function TestScreen() {
  async function testSupabase() {
    try {
      const response = await fetch(
        "https://xznmbftmkkdsrcwrwdblt.supabase.co/rest/v1/",
      );

      const text = await response.text();

      console.log("STATUS:", response.status);
      console.log("TEXT:", text);

      Alert.alert("Success", `Server reachable\nStatus: ${response.status}`);
    } catch (error: any) {
      console.log(error);

      Alert.alert("Error", error?.message || "Cannot reach server");
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#020617",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 42,
          fontWeight: "bold",
          color: "white",
          marginBottom: 40,
        }}
      >
        LEXORA
      </Text>

      <Pressable
        onPress={testSupabase}
        style={({ pressed }) => ({
          backgroundColor: "#2563EB",
          paddingVertical: 16,
          paddingHorizontal: 30,
          borderRadius: 16,
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        })}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "700",
          }}
        >
          🚀 Test Server
        </Text>
      </Pressable>
    </View>
  );
}
