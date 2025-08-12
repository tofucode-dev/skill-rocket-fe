import {
  ICoachProfile,
  ICoachReservation,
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
import dayjs from 'dayjs';

export interface ICoachState {
  profile?: ICoachProfile;
  profileLoadingStatus: STATUS;
  reservations: ICoachReservation[];
  reservationsLoadingStatus: STATUS;
}

const initialState: ICoachState = {
  profile: undefined,
  profileLoadingStatus: STATUS.NEW,
  reservations: [],
  reservationsLoadingStatus: STATUS.NEW
};

type CoachReducer<ActionPayload> = CaseReducer<
  ICoachState,
  PayloadAction<ActionPayload>
>;

export const getCoachProfile = createAsyncThunk(
  'coach/get-profile',
  async () => {
    try {
      const res = await api.post(`/coach/profile`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getCoachReservations = createAsyncThunk(
  'coach/reservations',
  async () => {
    try {
      const res = await api.get(`/reservations/coach`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const coachSlice = createSlice({
  name: 'coach',
  initialState,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<ICoachState>) => {
    builder
      .addCase(getCoachProfile.pending, (state) => {
        state.profileLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getCoachProfile.rejected, (state) => {
        state.profileLoadingStatus = STATUS.ERROR;
      })
      .addCase(getCoachProfile.fulfilled, (state, { payload }) => {
        state.profile = payload;
        state.profileLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getCoachReservations.pending, (state) => {
        state.reservationsLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getCoachReservations.rejected, (state) => {
        state.reservationsLoadingStatus = STATUS.ERROR;
      })
      .addCase(getCoachReservations.fulfilled, (state, { payload }) => {
        state.reservations = payload.map((reservation: any) => ({
          id: reservation.id,
          date: dayjs(reservation.date).format('DD/MM/YYYY HH:mm'),
          status: reservation.status,
          firstname: reservation.student.firstname,
          lastname: reservation.student.lastname,
          nickname: reservation.student.nickname,
          discord: reservation.student.discord,
          languages: reservation.student.languages
        }));
        state.reservationsLoadingStatus = STATUS.SUCCESS;
      });
  }
});

export const coachActions = coachSlice.actions;
export const coachReducer = coachSlice.reducer;
