const _jsxFileName = "app\\(tabs)\\profile.tsx"; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { api } from '../../api';

export default function ProfileScreen() {
  const [profile, setProfile] = useState({ name: '', height: '', weight: '', gender: '' });
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resp = await api.getProfile();
        setProfile({
          name: resp.data.name,
          height: (_nullishCoalesce(resp.data.height, () => ( ''))).toString(),
          weight: (_nullishCoalesce(resp.data.weight, () => ( ''))).toString(),
          gender: _nullishCoalesce(resp.data.gender, () => ( ''))
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await api.updateProfile(profile);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (err) {
      Alert.alert('Update Failed', 'There was an error updating your profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace('/auth/login');
  };

  return (
    React.createElement(ScrollView, { style: styles.container, contentContainerStyle: { padding: 25 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 47}}
      , React.createElement(Text, { style: styles.title, __self: this, __source: {fileName: _jsxFileName, lineNumber: 48}}, "Athlete Profile" )

      , React.createElement(View, { style: styles.section, __self: this, __source: {fileName: _jsxFileName, lineNumber: 50}}
        , React.createElement(Text, { style: styles.label, __self: this, __source: {fileName: _jsxFileName, lineNumber: 51}}, "Full Name" )
        , React.createElement(TextInput, { 
          style: styles.input, 
          value: profile.name, 
          onChangeText: (v) => setProfile({...profile, name: v}), 
          placeholderTextColor: "#666", __self: this, __source: {fileName: _jsxFileName, lineNumber: 52}} 
        )

        , React.createElement(View, { style: styles.row, __self: this, __source: {fileName: _jsxFileName, lineNumber: 59}}
           , React.createElement(View, { style: { flex: 1, marginRight: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 60}}
              , React.createElement(Text, { style: styles.label, __self: this, __source: {fileName: _jsxFileName, lineNumber: 61}}, "Height (cm)" )
              , React.createElement(TextInput, { 
                style: styles.input, 
                value: profile.height, 
                onChangeText: (v) => setProfile({...profile, height: v}), 
                keyboardType: "numeric", __self: this, __source: {fileName: _jsxFileName, lineNumber: 62}}
              )
           )
           , React.createElement(View, { style: { flex: 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 69}}
              , React.createElement(Text, { style: styles.label, __self: this, __source: {fileName: _jsxFileName, lineNumber: 70}}, "Weight (kg)" )
              , React.createElement(TextInput, { 
                style: styles.input, 
                value: profile.weight, 
                onChangeText: (v) => setProfile({...profile, weight: v}), 
                keyboardType: "numeric", __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}
              )
           )
        )

        , React.createElement(Text, { style: styles.label, __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}, "Gender")
        , React.createElement(View, { style: styles.genderContainer, __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}
          , ['Male', 'Female'].map(g => (
            React.createElement(TouchableOpacity, { key: g, style: [styles.genderBtn, profile.gender === g && styles.activeGender], onPress: () => setProfile({...profile, gender: g}), __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}}
              , React.createElement(Text, { style: [styles.genderText, profile.gender === g && styles.activeGenderText], __self: this, __source: {fileName: _jsxFileName, lineNumber: 84}}, g)
            )
          ))
        )
      )

      , React.createElement(TouchableOpacity, { style: styles.saveBtn, onPress: handleUpdate, disabled: saving, __self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}
        , React.createElement(Text, { style: styles.saveBtnText, __self: this, __source: {fileName: _jsxFileName, lineNumber: 91}}, saving ? 'Saving...' : 'UPDATE PROFILE')
      )

      , React.createElement(TouchableOpacity, { style: styles.logoutBtn, onPress: handleLogout, __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}
        , React.createElement(Text, { style: styles.logoutBtnText, __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}, "LOGOUT")
      )
    )
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginTop: 60, marginBottom: 40 },
  section: { backgroundColor: '#1c1c1e', padding: 20, borderRadius: 20, marginBottom: 30 },
  label: { color: '#007AFF', fontSize: 13, fontWeight: 'bold', marginBottom: 8, marginLeft: 5 },
  input: { backgroundColor: '#2c2c2e', color: '#fff', padding: 15, borderRadius: 12, marginBottom: 20, fontSize: 16 },
  row: { flexDirection: 'row', marginBottom: 10 },
  genderContainer: { flexDirection: 'row', marginTop: 5 },
  genderBtn: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#2c2c2e', alignItems: 'center', marginHorizontal: 5 },
  activeGender: { backgroundColor: '#007AFF' },
  genderText: { color: '#888', fontSize: 16 },
  activeGenderText: { color: '#fff', fontWeight: 'bold' },
  saveBtn: { backgroundColor: '#007AFF', padding: 18, borderRadius: 15, alignItems: 'center', marginBottom: 20 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  logoutBtn: { borderWidth: 1, borderColor: '#ff3b30', padding: 15, borderRadius: 15, alignItems: 'center' },
  logoutBtnText: { color: '#ff3b30', fontWeight: 'bold' }
});
