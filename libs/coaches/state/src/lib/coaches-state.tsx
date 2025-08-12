import {
  GAME,
  ICoachCardInfo,
  ICoachPage,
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
import { orderBy } from 'lodash';

export interface ICoachesState {
  boardData: ICoachCardInfo[];
  boardDataLoadingStatus: STATUS;
  featuredCoaches: ICoachCardInfo[];
  featuredCoachesLoadingStatus: STATUS;
  coachPageData?: ICoachPage;
  coachPageDataLoadingStatus: STATUS;
  selectedCoachId?: string;
}

const initialState: ICoachesState = {
  boardData: [],
  boardDataLoadingStatus: STATUS.NEW,
  featuredCoaches: [],
  featuredCoachesLoadingStatus: STATUS.NEW,
  coachPageData: undefined,
  coachPageDataLoadingStatus: STATUS.NEW,
  selectedCoachId: undefined
};

type CoachesReducer<ActionPayload> = CaseReducer<
  ICoachesState,
  PayloadAction<ActionPayload>
>;

export const getCoachesByGame = createAsyncThunk(
  'coaches/get-coaches-by-game',
  async (game: GAME) => {
    try {
      const res = await api.get(`/public/coaches/${game}`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getFeaturedCoachesByGame = createAsyncThunk(
  'coaches/get-featured-coaches-by-game',
  async (game: GAME) => {
    try {
      const res = await api.get(`/public/featured-coaches/${game}`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

export const getCoachPageById = createAsyncThunk(
  'coaches/get-coach-page-by-id',
  async (id: string) => {
    try {
      const res = await api.get(`/public/coach/${id}`);
      return res.data;
    } catch (error) {
      console.error(error);
      return error;
    }
  }
);

const setSelectedCoachId: CoachesReducer<number> = (state, { payload: id }) => {
  state.selectedCoachId = `${id}`;
};

export const coachesSlice = createSlice({
  name: 'coaches',
  initialState,
  reducers: { setSelectedCoachId },
  extraReducers: (builder: ActionReducerMapBuilder<ICoachesState>) => {
    builder
      .addCase(getCoachesByGame.pending, (state) => {
        state.boardDataLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getCoachesByGame.rejected, (state) => {
        state.boardDataLoadingStatus = STATUS.ERROR;
      })
      .addCase(getCoachesByGame.fulfilled, (state, { payload }) => {
        state.boardData = orderBy(payload, ['isFeatured'], ['desc']);
        state.boardDataLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getFeaturedCoachesByGame.pending, (state) => {
        state.featuredCoachesLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getFeaturedCoachesByGame.rejected, (state) => {
        state.featuredCoachesLoadingStatus = STATUS.ERROR;
      })
      .addCase(getFeaturedCoachesByGame.fulfilled, (state, { payload }) => {
        state.featuredCoaches = payload;
        state.featuredCoachesLoadingStatus = STATUS.SUCCESS;
      })
      .addCase(getCoachPageById.pending, (state) => {
        state.coachPageDataLoadingStatus = STATUS.ONGOING;
      })
      .addCase(getCoachPageById.rejected, (state) => {
        state.coachPageDataLoadingStatus = STATUS.ERROR;
      })
      .addCase(getCoachPageById.fulfilled, (state, { payload }) => {
        state.coachPageData = payload;
        state.coachPageDataLoadingStatus = STATUS.SUCCESS;
      });
  }
});

export const coachesActions = coachesSlice.actions;
export const coachesReducer = coachesSlice.reducer;
