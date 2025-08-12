import styled from 'styled-components';
import { FC, useEffect } from 'react';
import { Typography } from '@mui/material';
import { GAME, STATUS } from '@skill-rocket-fe/shared/types';
import { SharedUiCoachCard } from '@skill-rocket-fe/shared/ui/coach-card';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  boardDataLoadingStatusSelector,
  boardDataSelector,
  coachesActions,
  getCoachesByGame
} from '@skill-rocket-fe/coaches/state';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface SharedFeatureCoachBoardProps {
  game: GAME;
  backgroundImage: string;
  title: string;
  description: string;
}

const StyledSharedFeatureCoachBoard = styled.div`
  width: 100%;
  padding: 1rem 3rem 2rem 3rem;
  display: flex;
  flex-direction: column;
`;

const Coaches = styled.div`
  flex-wrap: wrap;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;
`;

const Title = styled.div<{ backgroundImage: string }>`
  display: flex;
  width: 100%;
  flex-direction: column;
  padding: 2rem;

  &::after {
    background-image: ${({ backgroundImage }) => backgroundImage};
    position: absolute;
    content: '';
    width: 100%;
    height: 100%;
    opacity: 0.2;
    top: 0;
    right: 0;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    z-index: -1;
  }
`;

export const SharedFeatureCoachBoard: FC<SharedFeatureCoachBoardProps> = ({
  backgroundImage,
  game,
  title,
  description
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const boardData = useSelector(boardDataSelector);
  const boardDataLoadingStatus = useSelector(boardDataLoadingStatusSelector);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCoachesByGame(game));
  }, []);

  const handleCardClick = (id: number) => {
    dispatch(coachesActions.setSelectedCoachId(id));
    navigate(`/coaches/${game.split('_').join('-').toLowerCase()}/${id}`);
  };

  return (
    <StyledSharedFeatureCoachBoard>
      <Title backgroundImage={backgroundImage}>
        <Typography
          sx={{ alignSelf: 'center', marginBottom: '2rem', fontWeight: 600 }}
          variant={'h4'}
        >
          {title}
        </Typography>
        <Typography
          sx={{ alignSelf: 'center', marginBottom: '2rem', fontWeight: 600 }}
          variant={'h6'}
        >
          {description}
        </Typography>
      </Title>
      {boardDataLoadingStatus === STATUS.ONGOING ? (
        <div>loading</div>
      ) : (
        <Coaches>
          {boardData.map((coachInfo, key) => (
            <SharedUiCoachCard
              key={key}
              coachCardInfo={coachInfo}
              onClick={handleCardClick}
            />
          ))}
        </Coaches>
      )}
    </StyledSharedFeatureCoachBoard>
  );
};
