import {
  GAME,
  GAMES_MAP,
  IGameSelectOption
} from '@skill-rocket-fe/shared/types';

export const GAMES_OPTIONS: IGameSelectOption[] = [
  {
    value: GAME.LEAGUE_OF_LEGENDS,
    label: 'League of Legends',
    image: GAMES_MAP[GAME.LEAGUE_OF_LEGENDS].image
  },
  {
    value: GAME.VALORANT,
    label: 'Valorant',
    image: GAMES_MAP[GAME.VALORANT].image
  }
  /*  {
    value: GAME.CSGO,
    label: 'CS:GO',
    image: GAMES_MAP[GAME.CSGO].image
  }*/
];

export const GAME_SELECT_SECTION_HEIGHT = '470px';
