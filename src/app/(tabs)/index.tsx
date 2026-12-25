import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import MaintenanceCard from '../../components/MaintenanceCard';
import { COLORS } from '../../constants/labUnits';
import { auth } from '../../services/firebaseConfig';
import { FilterStatus, getLastFilter, saveLastFilter } from '../../services/storage';
import { AppDispatch, RootState } from '../../store';
import { logoutUser } from '../../store/authSlice';
import {
  loadMaintenanceLogs,
  removeMaintenanceLog,
  toggleLogStatus,
} from '../../store/maintenanceSlice';

export default function DashboardScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { logs } = useSelector((state: RootState) => state.maintenance);
  const [filter, setFilter] = useState<FilterStatus>('Semua');

  useEffect(() => {
    dispatch(loadMaintenanceLogs());
    getLastFilter().then(setFilter);
  }, [dispatch]);

  const handleFilterChange = (status: FilterStatus) => {
    setFilter(status);
    saveLastFilter(status);
  };

  const handleLogout = async () => {
    await signOut(auth);
    dispatch(logoutUser());
  };

  const filteredLogs = logs.filter((item) =>
    filter === 'Semua' ? true : item.status === filter
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.techText}>Teknisi: {user?.email}</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/modal')}>
        <Text style={styles.addBtnText}>+ Catat Maintenance Baru</Text>
      </TouchableOpacity>

      <View style={styles.filterRow}>
        {(['Semua', 'Pending', 'Selesai'] as FilterStatus[]).map((status) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterBtn, filter === status && styles.filterBtnActive]}
            onPress={() => handleFilterChange(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredLogs}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada laporan maintenance.</Text>}
        renderItem={({ item }) => (
          <MaintenanceCard
            item={item}
            onToggleStatus={(id, currentStatus) =>
              dispatch(toggleLogStatus({ id, currentStatus }))
            }
            onDelete={(id) => dispatch(removeMaintenanceLog(id))}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  techText: { fontSize: 13, color: COLORS.textMuted },
  logoutBtn: { backgroundColor: COLORS.danger, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  logoutText: { color: COLORS.white, fontSize: 12, fontWeight: 'bold' },
  addBtn: { backgroundColor: COLORS.primary, padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  addBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 15 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  filterBtn: { flex: 1, padding: 8, borderRadius: 6, backgroundColor: '#E2E8F0', alignItems: 'center' },
  filterBtnActive: { backgroundColor: COLORS.primary },
  filterText: { color: COLORS.textDark, fontWeight: '600' },
  filterTextActive: { color: COLORS.white },
  empty: { textAlign: 'center', color: COLORS.textMuted, marginTop: 32 },
});