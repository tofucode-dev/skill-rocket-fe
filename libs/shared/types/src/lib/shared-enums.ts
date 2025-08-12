export enum GAME {
  LEAGUE_OF_LEGENDS = 'LEAGUE_OF_LEGENDS',
  VALORANT = 'VALORANT'
}

export enum STATUS {
  NEW = 'NEW',
  ONGOING = 'ONGOING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export enum ROLE {
  ADMIN = 'ADMIN',
  USER = 'USER',
  COACH = 'COACH'
}

/*LoL*/
export enum LOL_RANK {
  CHALLENGER = 'CHALLENGER',
  MASTER = 'MASTER',
  GRANDMASTER = 'GRANDMASTER',
  DIAMOND = 'DIAMOND'
}

export enum LOL_SERVER {
  EUW = 'EUW',
  NA = 'NA',
  EUNE = 'EUNE',
  RU = 'RU',
  TR = 'TR',
  OCE = 'OCE',
  BR = 'BR',
  LAS = 'LAS',
  KR = 'KR',
  JP = 'JP'
}

export enum LOL_ROLE {
  SUPPORT = 'SUPPORT',
  MIDLANE = 'MIDLANE',
  TOPLANE = 'TOPLANE',
  JUNGLE = 'JUNGLE',
  MARKSMAN = 'MARKSMAN'
}

/*Valorant*/

export enum VALORANT_RANK {
  RADIANT = 'RADIANT',
  IMMORTAL = 'IMMORTAL',
  ASCENDANT = 'ASCENDANT',
  DIAMOND = 'DIAMOND'
}

export enum VALORANT_SERVER {
  EU = 'EU',
  NA = 'NA',
  BR = 'BR',
  CIS = 'CIS',
  TR = 'TR',
  KR = 'KR',
  LATAM = 'LATAM',
  JP = 'JP',
  OCE = 'OCE',
  SEA = 'SEA',
  MENA = 'MENA'
}

export enum VALORANT_ROLE {
  DUELIST = 'DUELIST',
  CONTROLLER = 'CONTROLLER',
  INITIATOR = 'INITIATOR',
  SENTINEL = 'SENTINEL'
}

export enum RESERVATION_STATUS {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  ONGOING = 'ONGOING',
  CANCELED = 'CANCELED',
  FINISHED = 'FINISHED'
}
