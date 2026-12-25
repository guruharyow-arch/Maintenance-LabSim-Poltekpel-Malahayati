import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/labUnits';
import { MaintenanceLog } from '../services/database';

interface MaintenanceCardProps {
  item: MaintenanceLog;
  onToggleStatus: (id: string, currentStatus: 'Pending' | 'Selesai') => void;
  onDelete: (id: string) => void;
}

export default function MaintenanceCard({
  item,
  onToggleStatus,
  onDelete,
}: MaintenanceCardProps) {
  const isDone = item.status === 'Selesai';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{item.simulator_name}</Text>
        <Text style={[styles.badge, isDone ? styles.badgeDone : styles.badgePending]}>
          {item.status}
        </Text>
      </View>

      <Text style={styles.meta}>
        {item.lab_unit} • {item.created_at}
      </Text>
      <Text style={styles.desc}>{item.issue_desc}</Text>
      <Text style={styles.tech}>Teknisi: {item.technician}</Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onToggleStatus(item.id, item.status)}>
          <Text style={styles.actionToggle}>
            {isDone ? 'Buka Kembali' : 'Tandai Selesai'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.actionDelete}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.white, padding: 14, borderRadius: 10, marginBottom: 10, elevation: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, flex: 1, marginRight: 8 },
  badge: { fontSize: 11, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, overflow: 'hidden' },
  badgePending: { backgroundColor: COLORS.pendingBg, color: COLORS.pendingText },
  badgeDone: { backgroundColor: COLORS.doneBg, color: COLORS.doneText },
  meta: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  desc: { fontSize: 14, color: '#334155', marginVertical: 8 },
  tech: { fontSize: 11, color: COLORS.textMuted, marginBottom: 8 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: '#F1F5F9', paddingTop: 8 },
  actionToggle: { color: COLORS.primary, fontWeight: '600' },
  actionDelete: { color: COLORS.danger, fontWeight: '600' },
});