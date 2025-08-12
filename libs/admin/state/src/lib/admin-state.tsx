import {
  ICoachProfile,
  IStudentProfile,
  IUserListItem,
  STATUS
} from '@skill-rocket-fe/shared/types';
import {
  ActionReducerMapBuilder,
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction
} from '@reduxjs/toolkit';
import { api } from '@skill-rocket-fe/shared/api';
import { sortBy } from 'lodash';
import dayjs from 'dayjs';

export interface IAdminState {
  users: IUserListItem[];
  usersLoadingStatus: STATUS;
  coachProfile?: ICoachProfile;
  coachProfileLoadingStatus: STATUS;
  studentProfile?: IStudentProfile;
  studentProfileLoadingStatus: STATUS;
  reservations: any[];
  reservationsLoadingStatus: STATUS;
}

const initialState: IAdminState = {
  users: [],
  usersLoadingStatus: STATUS.NEW,
  coachProfile: undefined,
  coachProfileLoadingStatus: STATUS.NEW,
  studentProfile: undefined,
  studentProfileLoadingStatus: STATUS.NEW,
  reservations: [],
  reservationsLoadingStatus: STATUS.NEW
};

type AdminReducer<ActionPayload> = CaseReducer<
  IAdminState,
  PayloadAction<ActionPayload>
>;

export const getAllUsers = createAsyncThunk('admin/users', async () => {
  try {
    const res = await api.get(`/admin/users`);
    return res.data;
  } catch (error) {
    console.error(error);
    return error;
  }
});

export const getAllReservations = createAsyncThunk(
  'admin/reservations',
  async () => {
    try {
      const res = await api.get(`/admin/reservations`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getCoachProfile = createAsyncThunk(
  'admin/coach-profile',
  async (id: string) => {
    try {
      const res = await api.get(`/admin/coach/profile/${id}`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getStudentProfile = createAsyncThunk(
  'admin/student-profile',
  async (id: string) => {
    try {
      const res = await api.get(`/admin/student/profile/${id}`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<IAdminState>) => {
    builder
      .addCase(getAllUsers.pending, (state) => {
        state.usersLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getAllUsers.rejected, (state) => {
        state.usersLoadingStatus = STATUS.ERROR;
      })
      .addCase(getAllUsers.fulfilled, (state, { payload }) => {
        state.users = sortBy(payload, ['email', 'username']);
        state.usersLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getCoachProfile.pending, (state) => {
        state.coachProfileLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getCoachProfile.rejected, (state) => {
        state.coachProfileLoadingStatus = STATUS.ERROR;
      })
      .addCase(getCoachProfile.fulfilled, (state, { payload }) => {
        state.coachProfile = payload;
        state.coachProfileLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getStudentProfile.pending, (state) => {
        state.studentProfileLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getStudentProfile.rejected, (state) => {
        state.studentProfileLoadingStatus = STATUS.ERROR;
      })
      .addCase(getStudentProfile.fulfilled, (state, { payload }) => {
        state.studentProfile = payload;
        state.studentProfileLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getAllReservations.pending, (state) => {
        state.reservationsLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getAllReservations.rejected, (state) => {
        state.reservationsLoadingStatus = STATUS.ERROR;
      })
      .addCase(getAllReservations.fulfilled, (state, { payload }) => {
        state.reservations = sortBy(
          payload.map((p: any) => ({
            ...p,
            date: dayjs(p.date).format('DD/MM/YYYY HH:mm')
          })),
          ['date']
        );
        state.reservationsLoadingStatus = STATUS.SUCCESS;
      });
  }
});

export const adminActions = adminSlice.actions;
export const adminReducer = adminSlice.reducer;
