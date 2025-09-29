import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function EnterNameScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Your Name</Text>
      <Text style={styles.subtitle}>Please enter your full name</Text>

      <TextInput placeholder="Aman Sharma" style={styles.input} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {fontSize: 22, fontWeight: 'bold', marginBottom: 10},
  subtitle: {color: 'gray', marginBottom: 20},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#7338D2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});
