import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { addMaintenanceLog } from '../store/maintenanceSlice';
import { COLORS, LAB_UNITS } from '../constants/labUnits';

export default function AddMaintenanceModal() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [simulatorName, setSimulatorName] = useState('');
  const [labUnit, setLabUnit] = useState<string>(LAB_UNITS[0]);
  const [issueDesc, setIssueDesc] = useState('');

  const handleSave = async () => {
    if (!simulatorName.trim() || !issueDesc.trim()) {
      Alert.alert('Peringatan', 'Nama perangkat dan deskripsi kendala wajib diisi.');
      return;
    }

    await dispatch(
      addMaintenanceLog({
        simulatorName: simulatorName.trim(),
        labUnit,
        issueDesc: issueDesc.trim(),
        technician: user?.email || 'Teknisi',
      })
    );
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nama Perangkat Simulator</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: Radar ARPA / ECDIS 02"
        value={simulatorName}
        onChangeText={setSimulatorName}
      />

      <Text style={styles.label}>Pilih Unit Laboratorium</Text>
      <View style={styles.unitWrap}>
        {LAB_UNITS.map((unit) => (
          <TouchableOpacity
            key={unit}
            style={[styles.unitChip, labUnit === unit && styles.unitChipActive]}
            onPress={() => setLabUnit(unit)}
          >
            <Text style={[styles.unitText, labUnit === unit && styles.unitTextActive]}>
              {unit}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Kendala / Tindakan Maintenance</Text>
      <TextInput
        style={[styles.input, { height: 110, textAlignVertical: 'top' }]}
        placeholder="Jelaskan kerusakan atau perbaikan yang dilakukan..."
        multiline
        value={issueDesc}
        onChangeText={setIssueDesc}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Simpan ke SQLite</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: COLORS.white },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.textDark, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 12, marginBottom: 16 },
  unitWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  unitChip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: '#E2E8F0' },
  unitChipActive: { backgroundColor: COLORS.primary },
  unitText: { fontSize: 12, color: COLORS.textDark, fontWeight: '600' },
  unitTextActive: { color: COLORS.white },
  saveBtn: { backgroundColor: COLORS.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  saveBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
});