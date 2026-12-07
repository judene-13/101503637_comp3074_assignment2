import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function App() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [tax, setTax] = useState('');

  const [pay, setPay] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [total, setTotal] = useState(0);
  const [taxAmount, setTaxAmount] = useState(0);

  function calculate() {
    let h = Number(hours);
    let r = Number(rate);
    let t = Number(tax);

    if (hours.trim() === '' || rate.trim() === '' || tax.trim() === '') {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!Number.isFinite(h) || !Number.isFinite(r) || !Number.isFinite(t)) {
      Alert.alert('Error', 'Please enter valid numbers');
      return;
    }

    if (h < 0 || r < 0 || t < 0 || t > 100) {
      Alert.alert('Error', 'Please enter valid values');
      return;
    }

    let regularPay = 0;
    let overtimePay = 0;

    if (h <= 40) {
      regularPay = h * r;
    } else {
      regularPay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }

    setPay(regularPay);
    setOvertime(overtimePay);
    setTotal(regularPay + overtimePay);
    setTaxAmount(regularPay * t / 100);
  }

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

      <Button title="Calculate" onPress={calculate} />

      <Text style={styles.result}>Pay: ${pay.toFixed(2)}</Text>
      <Text style={styles.result}>Overtime Pay: ${overtime.toFixed(2)}</Text>
      <Text style={styles.result}>Total Pay: ${total.toFixed(2)}</Text>
      <Text style={styles.result}>Tax: ${taxAmount.toFixed(2)}</Text>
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
  result: {
    fontSize: 18,
    marginTop: 10,
  },
});