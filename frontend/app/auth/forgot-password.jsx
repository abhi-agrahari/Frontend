import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../../api';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleReset = async () => {
    try {
      const response = await api.forgot_password({ email });
      Alert.alert('Reset Link Sent', response.data.message);
      if(response.status === 200) {
        router.replace('/auth/login');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        Alert.alert('Error', err.response.data.message);
      } else {
        Alert.alert('Error', 'Please check your email address');
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>Enter your email to receive a recovery link.</Text>

      <TextInput
        style={styles.input}
        placeholder="Type Email here"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Send Link</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', padding: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#888', marginBottom: 40 },
  input: {
    backgroundColor: '#1c1c1e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
    fontSize: 16
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  backText: { color: '#888', textAlign: 'center' }
});
