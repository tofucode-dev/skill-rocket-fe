import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authReducer, IAuthState } from '@skill-rocket-fe/auth/state';
import { userReducer, IUserState } from '@skill-rocket-fe/user/state';
import { coachReducer, ICoachState } from '@skill-rocket-fe/coach/state';
import {
  navigationReducer,
  INavigationState
} from '@skill-rocket-fe/navigation/state';
import { coachesReducer, ICoachesState } from '@skill-rocket-fe/coaches/state';
import { IStudentState, studentReducer } from '@skill-rocket-fe/student/state';
import { adminReducer, IAdminState } from '@skill-rocket-fe/admin/state';
import { IPopupsState, popupsReducer } from '@skill-rocket-fe/popups/state';

export interface IState {
  auth: IAuthState;
  user: IUserState;
  coach: ICoachState;
  student: IStudentState;
  coaches: ICoachesState;
  navigation: INavigationState;
  admin: IAdminState;
  popups: IPopupsState;
}

const rootReducer = combineReducers<IState>({
  auth: authReducer,
  user: userReducer,
  coach: coachReducer,
  student: studentReducer,
  coaches: coachesReducer,
  navigation: navigationReducer,
  admin: adminReducer,
  popups: popupsReducer
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});
