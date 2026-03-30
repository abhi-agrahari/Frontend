import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../../api';

export default function SignupScreen() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    height: '',
    weight: '',
    gender: 'Male'
  });
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await api.signup(form);
      Alert.alert('Success', 'Account created! Please login.');
      router.replace('/auth/login');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Something went wrong';
      Alert.alert('Signup Failed', errorMsg);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Track your sprint performance with AI</Text>

      <TextInput 
        style={styles.input} 
        placeholder="Full Name" 
        placeholderTextColor="#aaa" 
        value={form.name} 
        onChangeText={(v) => setForm({...form, name: v})} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        placeholderTextColor="#aaa" 
        value={form.email} 
        onChangeText={(v) => setForm({...form, email: v})} 
        autoCapitalize="none" 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        placeholderTextColor="#aaa" 
        value={form.password} 
        onChangeText={(v) => setForm({...form, password: v})} 
        secureTextEntry={true} 
      />

      <View style={styles.row}>
        <TextInput 
          style={[styles.input, { flex: 1, marginRight: 10 }]} 
          placeholder="Height (cm)" 
          placeholderTextColor="#aaa" 
          value={form.height} 
          onChangeText={(v) => setForm({...form, height: v})} 
          keyboardType="numeric" 
        />
        <TextInput 
          style={[styles.input, { flex: 1 }]} 
          placeholder="Weight (kg)" 
          placeholderTextColor="#aaa" 
          value={form.weight} 
          onChangeText={(v) => setForm({...form, weight: v})} 
          keyboardType="numeric" 
        />
      </View>

      <View style={styles.genderContainer}>
        {['Male', 'Female'].map(g => (
          <TouchableOpacity 
            key={g} 
            style={[styles.genderBtn, form.gender === g && styles.activeGender]} 
            onPress={() => setForm({...form, gender: g})}
          >
            <Text style={[styles.genderText, form.gender === g && styles.activeGenderText]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/auth/login')}>
        <Text style={styles.loginText}>
          Already have an account? <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#000', padding: 30, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#888', marginBottom: 40 },
  input: { backgroundColor: '#1c1c1e', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  row: { flexDirection: 'row', marginBottom: 15 },
  genderContainer: { flexDirection: 'row', marginBottom: 30 },
  genderBtn: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#1c1c1e', alignItems: 'center', marginHorizontal: 5 },
  activeGender: { backgroundColor: '#007AFF' },
  genderText: { color: '#888', fontSize: 16 },
  activeGenderText: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#007AFF', padding: 18, borderRadius: 10, alignItems: 'center', marginBottom: 25 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  loginText: { color: '#fff', textAlign: 'center' }
});
