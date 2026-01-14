import React, { useMemo, useState } from "react";
import { StyleSheet, Text, View, TextInput } from "react-native";

type HrLimits = { lower: number; upper: number };

export default function App(): React.JSX.Element {
  const [ageText, setAgeText] = useState<string>("");

  const { lower, upper } = useMemo<HrLimits>(() => {
    const normalized = ageText.replace(",", ".").trim();
    const age = Number.parseFloat(normalized);

    if (!Number.isFinite(age)) return { lower: 0, upper: 0 };

    const maxHr = 220 - age;
    return {
      lower: maxHr * 0.65,
      upper: maxHr * 0.85,
    };
  }, [ageText]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>

      <Text style={styles.paragraph}>Enter your age:</Text>

      <TextInput
        style={styles.input}
        value={ageText}
        onChangeText={setAgeText}
        keyboardType="numeric"
        placeholder="e.g. 20"
      />

      <Text style={styles.result}>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text style={styles.result}>Upper limit: {upper.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ecf0f1",
    padding: 8,
  },
  title: {
    margin: 30,
    fontSize: 30,
    textAlign: "center",
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    alignSelf: "center",
    width: 140,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "white",
    fontSize: 18,
  },
  result: {
    marginTop: 10,
    fontSize: 16,
    textAlign: "center",
  },
});
