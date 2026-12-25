import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  LAST_EMAIL: '@poltekpel_last_email',
  LAST_FILTER: '@poltekpel_last_filter',
};

export type FilterStatus = 'Semua' | 'Pending' | 'Selesai';

export const saveLastEmail = async (email: string): Promise<void> => {
  await AsyncStorage.setItem(KEYS.LAST_EMAIL, email);
};

export const getLastEmail = async (): Promise<string | null> => {
  return await AsyncStorage.getItem(KEYS.LAST_EMAIL);
};

export const saveLastFilter = async (filter: FilterStatus): Promise<void> => {
  await AsyncStorage.setItem(KEYS.LAST_FILTER, filter);
};

export const getLastFilter = async (): Promise<FilterStatus> => {
  const saved = await AsyncStorage.getItem(KEYS.LAST_FILTER);
  if (saved === 'Pending' || saved === 'Selesai') return saved;
  return 'Semua';
};