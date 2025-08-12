import styled, { css } from 'styled-components';
import { FC } from 'react';
import { Card, CardContent, CardMedia, Typography } from '@mui/material';
import {
  GAME,
  ICoachCardInfo,
  LOL_RANK,
  LOL_RANK_MAP,
  VALORANT_RANK,
  VALORANT_RANK_MAP
} from '@skill-rocket-fe/shared/types';
import {
  borderGray,
  cardBackground,
  cardHoverHighlight
} from '@skill-rocket-fe/shared/theme';
import { getEmojiFlag } from 'countries-list';
import { BadgeIcon, FeaturedIcon } from '@skill-rocket-fe/shared/ui/icons';
import { capitalize } from 'lodash';

/* eslint-disable-next-line */
export interface SharedUiCoachCardProps {
  coachCardInfo: ICoachCardInfo;
  cardWidth?: number | string;
  className?: string;
  onClick?: (id: number) => void;
  disableOnHover?: boolean;
  showBorder?: boolean;
}

const cardHeaderHeight = '140';

const CardWrapper = styled.div<{ disableOnHover?: boolean }>`
  position: relative;
  transition: all 250ms;

  border-radius: 8px;
  ${({ disableOnHover }) =>
    !disableOnHover &&
    css`
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 0 15px 5px ${cardHoverHighlight};
        cursor: pointer;
      }
    `}
`;

const StyledCard = styled(Card)<{ $showBorder?: boolean }>`
  &.MuiCard-root {
    border: ${({ $showBorder }) =>
      $showBorder ? `1px solid ${borderGray}` : 'none'};
    background-image: none;
    border-radius: 8px;
    background-color: ${cardBackground};
    max-height: 900px;
    height: 630px;
    position: relative;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 0.5rem;
`;
const Row = styled.div`
  display: flex;
  column-gap: 0.5rem;
  align-items: center;
  row-gap: 0.5rem;
  flex-wrap: wrap;
`;

const TraitsRow = styled.div`
  display: flex;
  column-gap: 0.5rem;
  align-items: center;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
`;

const UserDetailsSection = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  border-bottom: 1px solid ${borderGray};
  padding: 0 1rem;
`;

const TraitsSection = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  row-gap: 1rem;
  justify-content: center;
  padding: 1rem;
  color: ${({ theme }) => theme.palette.text.secondary};
`;

const RankSection = styled.div`
  img {
    padding: 0.5rem;
    height: 100px;
  }
`;

const PriceSection = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 1rem 1.5rem 2rem 1rem;
  margin-top: auto;
`;

const SecondaryTopography = styled(Typography)`
  color: ${({ theme }) => theme.palette.text.secondary};
`;
const ServersSection = styled.div`
  padding: 0 1rem;
`;
const RolesSection = styled.div`
  padding: 0 1rem;
  margin-bottom: 0.5rem;
`;
const FlagContainer = styled.div``;

const StyledPill = styled.div`
  width: fit-content;
  padding: 0.5rem;
  border: 1px solid ${borderGray};
  border-radius: 8px;
  display: flex;
  justify-content: center;
  user-select: none;
  font-weight: bold;
  color: ${({ theme }) => theme.palette.text.secondary};
`;

const StyledCardContent = styled(CardContent)`
  padding: 0;
  height: calc(100% - ${cardHeaderHeight}px);
  display: flex;
  flex-direction: column;
  &:last-child {
    padding: 0;
  }
`;

const FeaturedIconContainer = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: -15px;
  right: -12px;
  & svg {
    transform: scale(2);
  }
`;

const BadgeIconWrapper = styled.div`
  width: 1.5rem;
  display: flex;
`;

export const SharedUiCoachCard: FC<SharedUiCoachCardProps> = ({
  coachCardInfo,
  cardWidth,
  className,
  onClick,
  disableOnHover = false,
  showBorder = false
}) => {
  const getRankImage = (
    rank: LOL_RANK | VALORANT_RANK,
    game: GAME
  ): JSX.Element | null => {
    switch (game) {
      case GAME.LEAGUE_OF_LEGENDS:
        return LOL_RANK_MAP[rank as LOL_RANK].image;
      case GAME.VALORANT:
        return VALORANT_RANK_MAP[rank as VALORANT_RANK].image;
      default:
        return null;
    }
  };

  const handleClick = () => {
    onClick && onClick(coachCardInfo.id);
  };

  const getEmojiFlagWithExceptions = (language: string) => {
    if (language === 'EN') {
      return getEmojiFlag('GB');
    } else {
      return getEmojiFlag(language);
    }
  };

  return (
    <CardWrapper
      disableOnHover={disableOnHover}
      onClick={handleClick}
      className={className}
      style={{
        width: cardWidth ?? 'auto'
      }}
    >
      <StyledCard
        elevation={2}
        sx={{ maxHeight: 500 }}
        $showBorder={showBorder}
      >
        <CardMedia
          component='img'
          alt='coach image'
          height={cardHeaderHeight}
          src={`http://localhost:8080/api/files/${coachCardInfo.imageUrl}`}
        />
        <StyledCardContent>
          <UserDetailsSection>
            <Column>
              <SecondaryTopography variant={'body2'}>
                {coachCardInfo.firstName} {coachCardInfo.lastName}
              </SecondaryTopography>
              <Row>
                <Typography variant={'h5'} sx={{ fontWeight: 'bold' }}>
                  {coachCardInfo.nickname}
                </Typography>
                <Row>
                  {coachCardInfo.languages.map((language, key) => (
                    <FlagContainer key={key}>
                      {getEmojiFlagWithExceptions(language)}
                    </FlagContainer>
                  ))}
                </Row>
              </Row>
            </Column>
            <Column>
              <RankSection>
                {getRankImage(
                  coachCardInfo?.gameInfo?.rank,
                  coachCardInfo.game
                )}
              </RankSection>
            </Column>
          </UserDetailsSection>
          <TraitsSection>
            {coachCardInfo.traits.map((trait, key) => (
              <TraitsRow key={key}>
                <BadgeIconWrapper>
                  <BadgeIcon />
                </BadgeIconWrapper>
                <Typography
                  variant={'body2'}
                  sx={{ fontWeight: 'bold', whiteSpace: 'break-spaces' }}
                >
                  {trait}
                </Typography>
              </TraitsRow>
            ))}
          </TraitsSection>
          <RolesSection>
            <SecondaryTopography
              variant={'body2'}
              sx={{ marginBottom: '0.5rem', fontWeight: 'bold' }}
            >
              Roles:
            </SecondaryTopography>
            <Row>
              {coachCardInfo?.gameInfo?.roles.map((role, key) => (
                <StyledPill key={key}>
                  <SecondaryTopography
                    sx={{
                      fontWeight: 'bold',
                      fontSize: '0.7rem'
                    }}
                  >
                    {capitalize(role)}
                  </SecondaryTopography>
                </StyledPill>
              ))}
            </Row>
          </RolesSection>
          <ServersSection>
            <SecondaryTopography
              variant={'body2'}
              sx={{ marginBottom: '0.5rem', fontWeight: 'bold' }}
            >
              Servers:
            </SecondaryTopography>
            <Row>
              {coachCardInfo?.gameInfo?.servers.map((server, key) => (
                <StyledPill key={key}>
                  <SecondaryTopography
                    sx={{
                      fontWeight: 'bold',
                      fontSize: '0.7rem'
                    }}
                  >
                    {server}
                  </SecondaryTopography>
                </StyledPill>
              ))}
            </Row>
          </ServersSection>
          <PriceSection>
            <Typography variant={'h5'} sx={{ fontWeight: 'bold' }}>
              {coachCardInfo.price} €/h
            </Typography>
          </PriceSection>
        </StyledCardContent>
      </StyledCard>
      {coachCardInfo.isFeatured && (
        <FeaturedIconContainer>
          <FeaturedIcon />
        </FeaturedIconContainer>
      )}
    </CardWrapper>
  );
};
