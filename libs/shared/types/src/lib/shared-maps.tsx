import { GAME, LOL_RANK, VALORANT_RANK } from './shared-enums';

export const GAMES_MAP = {
  [GAME.VALORANT]: {
    label: 'Valorant',
    image: <img src={'/assets/valorant.png'} alt='Valorant' />,
    background: 'http://localhost:8080/api/files/valorant_background'
  },
  [GAME.LEAGUE_OF_LEGENDS]: {
    label: 'League of Legends',
    image: <img src={'/assets/lol.png'} alt='LoL' />,
    background: 'http://localhost:8080/api/files/lol_background'
  }
};

export const LOL_RANK_MAP = {
  [LOL_RANK.DIAMOND]: {
    image: <img src={'/assets/ranks/lol/diamond.png'} alt={'lol-diamond'} />
  },
  [LOL_RANK.MASTER]: {
    image: <img src={'/assets/ranks/lol/master.png'} alt={'lol-master'} />
  },
  [LOL_RANK.GRANDMASTER]: {
    image: (
      <img src={'/assets/ranks/lol/grandmaster.png'} alt={'lol-grandmaster'} />
    )
  },
  [LOL_RANK.CHALLENGER]: {
    image: (
      <img src={'/assets/ranks/lol/challenger.png'} alt={'lol-challenger'} />
    )
  }
};

export const VALORANT_RANK_MAP = {
  [VALORANT_RANK.DIAMOND]: {
    image: (
      <img
        src={'/assets/ranks/valorant/v-diamond.png'}
        alt={'valorant-diamond'}
      />
    )
  },
  [VALORANT_RANK.ASCENDANT]: {
    image: (
      <img
        src={'/assets/ranks/valorant/ascendant.png'}
        alt={'valorant-master'}
      />
    )
  },
  [VALORANT_RANK.RADIANT]: {
    image: (
      <img
        src={'/assets/ranks/valorant/radiant.png'}
        alt={'valorant-grandmaster'}
      />
    )
  },
  [VALORANT_RANK.IMMORTAL]: {
    image: (
      <img
        src={'/assets/ranks/valorant/immortal.png'}
        alt={'valorant-immortal'}
      />
    )
  }
};

export const ALL_RANKS_MAP = { ...VALORANT_RANK_MAP, ...LOL_RANK_MAP };
