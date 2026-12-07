import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [tax, setTax] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pay Calculator</Text>

      <Text>Hours Worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
      />

      <Text>Hourly Rate</Text>
      <TextInput
        style={styles.input}
        value={rate}
        onChangeText={setRate}
        keyboardType="numeric"
      />

      <Text>Tax Rate (%)</Text>
      <TextInput
        style={styles.input}
        value={tax}
        onChangeText={setTax}
        keyboardType="numeric"
      />

      <Button title="Calculate" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
  },
});