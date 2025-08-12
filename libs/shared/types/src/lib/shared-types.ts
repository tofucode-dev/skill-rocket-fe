import { ReactNode } from 'react';
import {
  GAME,
  LOL_RANK,
  LOL_ROLE,
  LOL_SERVER,
  RESERVATION_STATUS,
  ROLE,
  VALORANT_RANK,
  VALORANT_ROLE,
  VALORANT_SERVER
} from './shared-enums';

export interface ICommonProps {
  className?: string;
}

export interface IGameSelectOption {
  value: string;
  label: string;
  image: ReactNode;
}

export interface IGameInfo {
  servers: LOL_SERVER[] | VALORANT_SERVER[];
  roles: LOL_ROLE[] | VALORANT_ROLE[];
  rank: LOL_RANK | VALORANT_RANK;
}

export interface ICoachCardInfo {
  imageUrl: string;
  firstName: string;
  lastName: string;
  nickname: string;
  languages: string[];
  gameInfo: IGameInfo;
  price: number;
  traits: string[];
  game: GAME;
  isFeatured: boolean;
  id: number;
  coachPageId: number;
}

export interface ILoLCoachCardInfo extends ICoachCardInfo {
  rank: LOL_RANK;
  servers: LOL_SERVER[];
  roles: LOL_ROLE[];
}

export interface IValorantCoachCardInfo extends ICoachCardInfo {
  rank: VALORANT_RANK;
  servers: VALORANT_SERVER[];
  roles: VALORANT_ROLE[];
}

export interface IUser {
  id: number;
  username: string;
  email: string;
  roles: ROLE[];
}

export interface ISpotHour {
  spotHourId?: number;
  value: string;
  reserved?: boolean;
  disabled?: boolean;
  active?: boolean;
}

export interface ICoachSpot {
  spotId?: number;
  day: Date;
  hours: ISpotHour[];
}

export interface ISelectedCoachSpot {
  id?: string;
  day: Date;
  hour: string;
  reserved: boolean;
}

export interface ILoLGameInfo {
  rank?: LOL_RANK;
  servers?: LOL_SERVER[];
  roles?: LOL_ROLE[];
}

export interface IValorantGameInfo {
  rank?: VALORANT_RANK;
  servers?: VALORANT_SERVER[];
  roles?: VALORANT_ROLE[];
}

export const ALL_RANKS = { ...LOL_RANK, ...VALORANT_RANK };
export type IAllServers = LOL_SERVER[] | VALORANT_SERVER[];
export type IAllRoles = VALORANT_ROLE[] | LOL_ROLE[];

export interface ICoachProfile {
  firstname: string;
  lastname: string;
  nickname: string;
  languages: string[];
  discord: string;
  price: string;
  profilePictureId?: string;
  traits: string[];
  game: GAME | '';
  gameInfo?: ILoLGameInfo | IValorantGameInfo;
  description: any;
  spots: ISelectedCoachSpot[] | ICoachSpot[];
  isPublic: boolean;
}

export interface ICoachPage extends ICoachCardInfo {
  description: any;
  spots: ICoachSpot[];
  coachId: number;
}

export interface IStudentProfile {
  firstname: string;
  lastname: string;
  nickname: string;
  languages: string[];
  discord: string;
}

export interface IReservationCoachData {
  coachProfileId: number;
  coachId: number;
  firstname: string;
  lastname: string;
  nickname: string;
  discord: string;
  price: number;
  languages: string[];
}

export interface IReservationStudentData {
  studentId: number;
  firstname: string;
  lastname: string;
  nickname: string;
  discord: string;
  languages: string[];
}

export interface IReservation {
  id: number;
  date: Date;
  status: RESERVATION_STATUS;
}

export interface IStudentReservation extends IReservation {
  firstname: string;
  lastname: string;
  nickname: string;
  discord: string;
  price: number;
  languages: string[];
}

export interface ICoachReservation extends IReservation {
  firstname: string;
  lastname: string;
  nickname: string;
  discord: string;
  languages: string[];
}

export interface IUserListItem {
  userId: number;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  roles: ROLE[];
  coachProfileId: number;
  studentProfileId: number;
}

export interface IReservationListItem {
  id: number;
  date: Date;
  status: RESERVATION_STATUS;
  student: IUserListItem;
  coach: IUserListItem;
}
