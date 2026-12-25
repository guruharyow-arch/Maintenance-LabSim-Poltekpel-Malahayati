import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
import { getLastEmail, saveLastEmail } from '../services/storage';
import { COLORS } from '../constants/labUnits';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    getLastEmail().then((saved) => {
      if (saved) setEmail(saved);
    });
  }, []);

  const handleAuth = async (isRegister: boolean) => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Peringatan', 'Email dan password wajib diisi.');
      return;
    }
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      await saveLastEmail(email.trim());
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Terjadi kesalahan autentikasi.';
      Alert.alert('Gagal', message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lab. Simulator Kapal</Text>
      <Text style={styles.subtitle}>Poltekpel Malahayati — Maintenance</Text>

      <TextInput
        style={styles.input}
        placeholder="Email Teknisi"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btnPrimary} onPress={() => handleAuth(false)}>
        <Text style={styles.btnText}>Masuk</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnSecondary} onPress={() => handleAuth(true)}>
        <Text style={styles.btnSecondaryText}>Daftar Akun Teknisi Baru</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: COLORS.background },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.primary, textAlign: 'center' },
  subtitle: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginBottom: 32 },
  input: { backgroundColor: COLORS.white, padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  btnPrimary: { backgroundColor: COLORS.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  btnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
  btnSecondary: { padding: 14, alignItems: 'center', marginTop: 8 },
  btnSecondaryText: { color: COLORS.primary, fontWeight: '600' },
});