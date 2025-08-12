import styled from 'styled-components';
import { Trans, useTranslation } from 'react-i18next';
import { SharedUiSelect } from '@skill-rocket-fe/shared/ui/select';
import {
  GAME_SELECT_SECTION_HEIGHT,
  GAMES_OPTIONS
} from '@skill-rocket-fe/shared/constants';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { fontWhite } from '@skill-rocket-fe/shared/theme';
import { FC } from 'react';
import { GAME } from '@skill-rocket-fe/shared/types';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface LandingPageFeatureGameSelectSectionProps {
  selectedGame: GAME;
  onGameChange: (game: GAME) => void;
}

const StyledLandingPageFeatureGameSelectSection = styled.div`
  height: ${GAME_SELECT_SECTION_HEIGHT};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Title = styled.div`
  font-size: 50px;
  color: ${fontWhite};
`;
const SelectWrapper = styled.div`
  width: 300px;
  margin-top: 1rem;
`;
const ButtonWrapper = styled.div`
  margin-top: 1rem;
  width: 420px;
`;

export const LandingPageFeatureGameSelectSection: FC<
  LandingPageFeatureGameSelectSectionProps
> = ({ selectedGame, onGameChange }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleGameChange = (game: string) => {
    onGameChange(GAME[game as keyof typeof GAME]);
  };

  const handleLetsGo = () => {
    switch (selectedGame) {
      case GAME.LEAGUE_OF_LEGENDS:
        navigate('/coaches/league-of-legends');
        break;
      case GAME.VALORANT:
        navigate('/coaches/valorant');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <StyledLandingPageFeatureGameSelectSection>
      <Title>
        <Trans
          tOptions={{ interpolation: { escapeValue: false } }}
          i18nKey={'landingPage.title'}
          components={{ bold: <strong /> }}
        />
      </Title>
      <SelectWrapper>
        <SharedUiSelect
          options={GAMES_OPTIONS.map(({ value, label }) => ({
            value,
            label
          }))}
          value={selectedGame}
          onChange={(game) => handleGameChange(game as string)}
        />
      </SelectWrapper>
      <ButtonWrapper>
        <SharedUiButton
          onClick={handleLetsGo}
          size='large'
          color='primary'
          variant='contained'
          label={t('landingPage.letsGo')}
          fullWidth
        />
      </ButtonWrapper>
    </StyledLandingPageFeatureGameSelectSection>
  );
};
