import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter</Text>
      <Text style={styles.count}>{count}</Text>

      <TouchableOpacity onPress={() => setCount(count + 1)} style={styles.btn}>
        <Text>Increase</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setCount(count - 1)} style={styles.btn}>
        <Text>Decrease</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24 },
  count: { fontSize: 40, margin: 20 },
  btn: {
    backgroundColor: "#5126ec",
    padding: 10,
    margin: 5,
  },
});