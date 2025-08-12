import styled from 'styled-components';
import { FC } from 'react';
import { Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectedContextSelector } from '@skill-rocket-fe/navigation/state';
import { GAME } from '@skill-rocket-fe/shared/types';
import ValorantTileImage1 from './tile-images/valorant1.jpeg';
import ValorantTileImage2 from './tile-images/valorant2.jpeg';
import ValorantTileImage3 from './tile-images/valorant3.jpeg';
import LeagueOfLegendsTileImage1 from './tile-images/lol1.jpeg';
import LeagueOfLegendsTileImage2 from './tile-images/lol2.jpeg';
import LeagueOfLegendsTileImage3 from './tile-images/lol3.jpeg';
import GeneralTileImage1 from './tile-images/general1.jpeg';
import GeneralTileImage2 from './tile-images/general2.jpeg';
import GeneralTileImage3 from './tile-images/general3.jpeg';

import { useTranslation } from 'react-i18next';

export interface IDescriptionTile {
  image: string;
  description: string;
  title: string;
}

/* eslint-disable-next-line */
export interface LandingPageFeatureDescriptionSectionProps {}

const StyledLandingPageFeatureDescriptionSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 3rem 3rem;
  row-gap: 3rem;
`;

const TileContainer = styled.div`
  display: flex;
  column-gap: 3rem;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  row-gap: 3rem;
  &:nth-of-type(odd) {
    flex-direction: row-reverse;
  }
`;

const TileImageContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 4px;
  overflow: hidden;
`;

const TileImage = styled.img`
  width: 100%;
  height: 100%;
`;

const TileText = styled.div`
  width: 100%;
`;

const TileDescription = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`;

export const LandingPageFeatureDescriptionSection: FC<
  LandingPageFeatureDescriptionSectionProps
> = () => {
  const { t } = useTranslation();
  const selectedContext = useSelector(selectedContextSelector);

  const tiles = (): IDescriptionTile[] => {
    switch (selectedContext) {
      case GAME.LEAGUE_OF_LEGENDS:
        return [
          {
            image: LeagueOfLegendsTileImage1,
            title: t('landingPage.descriptions.lolTitle1'),
            description: t('landingPage.descriptions.lolDescription1')
          },
          {
            image: LeagueOfLegendsTileImage2,
            title: t('landingPage.descriptions.lolTitle2'),
            description: t('landingPage.descriptions.lolDescription2')
          },
          {
            image: LeagueOfLegendsTileImage3,
            title: t('landingPage.descriptions.lolTitle3'),
            description: t('landingPage.descriptions.lolDescription3')
          }
        ];
      case GAME.VALORANT:
        return [
          {
            image: ValorantTileImage1,
            title: t('landingPage.descriptions.valorantTitle1'),
            description: t('landingPage.descriptions.valorantDescription1')
          },
          {
            image: ValorantTileImage2,
            title: t('landingPage.descriptions.valorantTitle2'),
            description: t('landingPage.descriptions.valorantDescription2')
          },
          {
            image: ValorantTileImage3,
            title: t('landingPage.descriptions.valorantTitle3'),
            description: t('landingPage.descriptions.valorantDescription3')
          }
        ];
      default:
        return [
          {
            image: GeneralTileImage1,
            title: t('landingPage.descriptions.generalTitle1'),
            description: t('landingPage.descriptions.generalDescription1')
          },
          {
            image: GeneralTileImage2,
            title: t('landingPage.descriptions.generalTitle2'),
            description: t('landingPage.descriptions.generalDescription2')
          },
          {
            image: GeneralTileImage3,
            title: t('landingPage.descriptions.generalTitle3'),
            description: t('landingPage.descriptions.generalDescription3')
          }
        ];
    }
  };

  return (
    <StyledLandingPageFeatureDescriptionSection>
      {tiles().map((tile, index) => (
        <TileContainer key={`description-tile-container-${index}`}>
          <TileImageContainer>
            <TileImage src={tile.image} alt={tile.title} />
          </TileImageContainer>
          <TileText>
            <Typography
              fontWeight={800}
              variant={'h5'}
              sx={{ marginBottom: '1rem' }}
            >
              {tile.title}
            </Typography>
            <TileDescription
              variant={'body2'}
              fontWeight={'bold'}
              sx={{ lineHeight: '2rem' }}
            >
              {tile.description}
            </TileDescription>
          </TileText>
        </TileContainer>
      ))}
    </StyledLandingPageFeatureDescriptionSection>
  );
};
