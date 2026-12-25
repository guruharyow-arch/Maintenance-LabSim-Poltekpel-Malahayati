import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { store, RootState, AppDispatch } from '../store';
import { setUser } from '../store/authSlice';
import { auth } from '../services/firebaseConfig';
import { initDB } from '../services/database';
import { COLORS } from '../constants/labUnits';

function RootNavigator() {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [ready, setReady] = useState(false);

  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const bootstrap = async () => {
      await initDB();
      unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          dispatch(setUser({ uid: currentUser.uid, email: currentUser.email }));
        } else {
          dispatch(setUser(null));
        }
        setReady(true);
      });
    };

    bootstrap();
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [dispatch]);

  useEffect(() => {
    if (!ready) return;
    const inLoginScreen = segments[0] === 'login';

    if (!isAuthenticated && !inLoginScreen) {
      router.replace('/login');
    } else if (isAuthenticated && inLoginScreen) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, ready, segments, router]);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="modal"
        options={{ presentation: 'modal', headerShown: true, title: 'Tambah Laporan Maintenance' }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}