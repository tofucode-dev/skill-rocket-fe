import {
  IStudentProfile,
  IStudentReservation,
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
import { getCoachReservations } from '@skill-rocket-fe/coach/state';
import dayjs from 'dayjs';

export interface IStudentState {
  profile?: IStudentProfile;
  profileLoadingStatus: STATUS;
  reservations: IStudentReservation[];
  reservationsLoadingStatus: STATUS;
}

const initialState: IStudentState = {
  profile: undefined,
  profileLoadingStatus: STATUS.NEW,
  reservations: [],
  reservationsLoadingStatus: STATUS.NEW
};

type StudentReducer<ActionPayload> = CaseReducer<
  IStudentState,
  PayloadAction<ActionPayload>
>;

export const getStudentProfile = createAsyncThunk(
  'student/get-profile',
  async () => {
    try {
      const res = await api.post(`/student/profile`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getStudentReservations = createAsyncThunk(
  'student/reservations',
  async () => {
    try {
      const res = await api.get(`/reservations/student`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<IStudentState>) => {
    builder
      .addCase(getStudentProfile.pending, (state) => {
        state.profileLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getStudentProfile.rejected, (state) => {
        state.profileLoadingStatus = STATUS.ERROR;
      })
      .addCase(getStudentProfile.fulfilled, (state, { payload }) => {
        state.profile = payload;
        state.profileLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getStudentReservations.pending, (state) => {
        state.reservationsLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getStudentReservations.rejected, (state) => {
        state.reservationsLoadingStatus = STATUS.ERROR;
      })
      .addCase(getStudentReservations.fulfilled, (state, { payload }) => {
        state.reservations = payload.map((reservation: any) => ({
          id: reservation.id,
          date: dayjs(reservation.date).format('DD/MM/YYYY HH:mm'),
          status: reservation.status,
          firstname: reservation.coach.firstname,
          lastname: reservation.coach.lastname,
          nickname: reservation.coach.nickname,
          discord: reservation.coach.discord,
          price: reservation.coach.price,
          languages: reservation.coach.languages
        }));
        state.reservationsLoadingStatus = STATUS.SUCCESS;
      });
  }
});

export const studentActions = studentSlice.actions;
export const studentReducer = studentSlice.reducer;
