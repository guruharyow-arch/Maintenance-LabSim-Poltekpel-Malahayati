import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  MaintenanceLog,
  MaintenanceStatus,
  deleteLogDB,
  fetchLogsDB,
  insertLogDB,
  updateLogStatusDB,
} from '../services/database';

interface MaintenanceState {
  logs: MaintenanceLog[];
  loading: boolean;
}

const initialState: MaintenanceState = {
  logs: [],
  loading: false,
};

export const loadMaintenanceLogs = createAsyncThunk(
  'maintenance/loadLogs',
  async () => {
    return await fetchLogsDB();
  }
);

export const addMaintenanceLog = createAsyncThunk(
  'maintenance/addLog',
  async (payload: {
    simulatorName: string;
    labUnit: string;
    issueDesc: string;
    technician: string;
  }) => {
    return await insertLogDB(
      payload.simulatorName,
      payload.labUnit,
      payload.issueDesc,
      payload.technician
    );
  }
);

export const toggleLogStatus = createAsyncThunk(
  'maintenance/toggleStatus',
  async (payload: { id: string; currentStatus: MaintenanceStatus }) => {
    const newStatus: MaintenanceStatus =
      payload.currentStatus === 'Pending' ? 'Selesai' : 'Pending';
    await updateLogStatusDB(payload.id, newStatus);
    return { id: payload.id, newStatus };
  }
);

export const removeMaintenanceLog = createAsyncThunk(
  'maintenance/removeLog',
  async (id: string) => {
    await deleteLogDB(id);
    return id;
  }
);

const maintenanceSlice = createSlice({
  name: 'maintenance',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadMaintenanceLogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadMaintenanceLogs.fulfilled, (state, action) => {
        state.logs = action.payload;
        state.loading = false;
      })
      .addCase(addMaintenanceLog.fulfilled, (state, action) => {
        state.logs.unshift(action.payload);
      })
      .addCase(toggleLogStatus.fulfilled, (state, action) => {
        const item = state.logs.find((log) => log.id === action.payload.id);
        if (item) item.status = action.payload.newStatus;
      })
      .addCase(removeMaintenanceLog.fulfilled, (state, action) => {
        state.logs = state.logs.filter((log) => log.id !== action.payload);
      });
  },
});

export default maintenanceSlice.reducer;