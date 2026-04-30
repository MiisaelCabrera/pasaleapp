import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { getHealth } from "./src/services/api";

export default function App() {
  const [status, setStatus] = useState<string>("loading...");

  useEffect(() => {
    getHealth()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <View style={{ padding: 40 }}>
      <Text>Backend status:</Text>
      <Text>{status}</Text>
    </View>
  );
}
