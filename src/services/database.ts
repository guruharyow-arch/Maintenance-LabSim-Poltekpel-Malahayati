import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc
} from 'firebase/firestore';
import { auth, db } from './firebaseConfig';

export type MaintenanceStatus = 'Pending' | 'Selesai';

export interface MaintenanceLog {
  id: string;
  uid: string;
  simulator_name: string;
  lab_unit: string;
  issue_desc: string;
  status: MaintenanceStatus;
  technician: string;
  created_at: string;
  created_timestamp: number;
}

const COLLECTION_NAME = 'inspeksi_maintenance_labsim';

export const initDB = async (): Promise<void> => {
  return;
};

export const fetchLogsDB = async (): Promise<MaintenanceLog[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('created_timestamp', 'desc')
    );

    const querySnapshot = await getDocs(q);
    console.log('BERHASIL AMBIL DATA:', querySnapshot.size);

    return querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<MaintenanceLog, 'id'>),
    }));
  } catch (error) {
    console.error('ERROR FIRESTORE:', error);
    return [];
  }
};

export const insertLogDB = async (
  simulatorName: string,
  labUnit: string,
  issueDesc: string,
  technician: string
): Promise<MaintenanceLog> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User belum login.');
  }

  const createdAt = new Date().toLocaleString('id-ID');
  const timestamp = Date.now();

  const newLogData = {
    uid: user.uid,
    simulator_name: simulatorName,
    lab_unit: labUnit,
    issue_desc: issueDesc,
    status: 'Pending' as MaintenanceStatus,
    technician,
    created_at: createdAt,
    created_timestamp: timestamp,
  };

  const docRef = await addDoc(collection(db, COLLECTION_NAME), newLogData);

  return {
    id: docRef.id,
    ...newLogData,
  };
};

export const updateLogStatusDB = async (
  id: string,
  newStatus: MaintenanceStatus
): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, { status: newStatus });
};

export const deleteLogDB = async (id: string): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};