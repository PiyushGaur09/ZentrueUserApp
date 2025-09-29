import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function OtpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>OTP Verification</Text>
      <Text style={styles.subtitle}>
        We have sent a verification code to +91-2536984125
      </Text>

      <View style={styles.otpContainer}>
        {[...Array(6)].map((_, i) => (
          <TextInput
            key={i}
            style={styles.otpBox}
            maxLength={1}
            keyboardType="number-pad"
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Now</Text>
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
  subtitle: {color: 'gray', marginBottom: 30},
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  otpBox: {
    borderBottomWidth: 2,
    borderColor: '#7338D2',
    width: 40,
    fontSize: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#7338D2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});
