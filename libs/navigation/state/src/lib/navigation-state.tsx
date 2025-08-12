import { CaseReducer, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GAME } from '@skill-rocket-fe/shared/types';

export interface INavigationState {
  selectedGame?: GAME;
  selectedContext?: GAME;
}

const initialState: INavigationState = {
  selectedGame: GAME.LEAGUE_OF_LEGENDS,
  selectedContext: undefined
};

type NavigationReducer<ActionPayload> = CaseReducer<
  INavigationState,
  PayloadAction<ActionPayload>
>;

const setSelectedGame: NavigationReducer<GAME> = (state, { payload: game }) => {
  state.selectedGame = game;
  state.selectedContext = game;
};

export const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: { setSelectedGame }
});

export const navigationActions = navigationSlice.actions;
export const navigationReducer = navigationSlice.reducer;
