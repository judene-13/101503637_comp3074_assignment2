import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Main');
  const [menu, setMenu] = useState(false);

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

  function openScreen(name) {
    setScreen(name);
    setMenu(false);
  }

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => setMenu(!menu)}>
        <Text style={styles.menuButton}>☰</Text>
      </TouchableOpacity>

      {screen === 'Main' ? (
        <View>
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
      ) : (
        <View>
          <Text style={styles.title}>About</Text>
          <Text style={styles.result}>Name: Judene Brown</Text>
          <Text style={styles.result}>Student ID: 101503637</Text>
          <Text style={styles.result}>COMP3074</Text>

          <Button
            title="Back to Main"
            onPress={() => openScreen('Main')}
          />
        </View>
      )}

      {menu && (
        <View style={styles.drawer}>
          <Text style={styles.title}>Menu</Text>

          <TouchableOpacity onPress={() => openScreen('Main')}>
            <Text style={styles.menuItem}>Main</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => openScreen('About')}>
            <Text style={styles.menuItem}>About</Text>
          </TouchableOpacity>

          <Button title="Close" onPress={() => setMenu(false)} />
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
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
    marginBottom: 5,
  },
  menuButton: {
    fontSize: 30,
    marginBottom: 15,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 220,
    backgroundColor: '#eeeeee',
    padding: 20,
    paddingTop: 60,
    elevation: 5,
  },
  menuItem: {
    fontSize: 20,
    marginBottom: 25,
  },
});