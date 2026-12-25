import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { COLORS } from '../../constants/labUnits';

export default function ExploreScreen() {
  const { logs } = useSelector((state: RootState) => state.maintenance);
  const total = logs.length;
  const pending = logs.filter((l) => l.status === 'Pending').length;
  const selesai = logs.filter((l) => l.status === 'Selesai').length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistik Lab. Simulator Kapal</Text>
      <Text style={styles.subtitle}>Poltekpel Malahayati</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total Laporan</Text>
        <Text style={styles.value}>{total}</Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, { flex: 1, backgroundColor: COLORS.pendingBg }]}>
          <Text style={styles.label}>Pending</Text>
          <Text style={[styles.value, { color: COLORS.pendingText }]}>{pending}</Text>
        </View>
        <View style={[styles.card, { flex: 1, backgroundColor: COLORS.doneBg }]}>
          <Text style={styles.label}>Selesai</Text>
          <Text style={[styles.value, { color: COLORS.doneText }]}>{selesai}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.background },
  title: { fontSize: 20, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.textMuted, marginBottom: 20 },
  row: { flexDirection: 'row', gap: 12 },
  card: { backgroundColor: COLORS.white, padding: 20, borderRadius: 12, marginBottom: 12, elevation: 1 },
  label: { fontSize: 14, color: '#475569' },
  value: { fontSize: 32, fontWeight: 'bold', color: COLORS.primary, marginTop: 4 },
});