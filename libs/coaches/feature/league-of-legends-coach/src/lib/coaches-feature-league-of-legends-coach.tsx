import styled from 'styled-components';
import { FC, useEffect } from 'react';
import { SharedFeatureCoachPage } from '@skill-rocket-fe/shared/feature/coach-page';
import { useDispatch, useSelector } from 'react-redux';
import {
  coachPageDataLoadingStatusSelector,
  coachPageDataSelector,
  getCoachPageById,
  selectedCoachIdSelector
} from '@skill-rocket-fe/coaches/state';
import { useParams } from 'react-router-dom';

const StyledCoachesFeatureLeagueOfLegendsCoach = styled.div``;

export const CoachesFeatureLeagueOfLegendsCoach: FC = () => {
  const dispatch = useDispatch<any>();
  const selectedCoachId = useSelector(selectedCoachIdSelector);
  const coachPageData = useSelector(coachPageDataSelector);
  const coachPageDataLoading = useSelector(coachPageDataLoadingStatusSelector);
  const { id } = useParams();
  const backgroundImage = `url('/assets/lol-board-background.jpeg')`;

  useEffect(() => {
    if (id) {
      dispatch(getCoachPageById(id));
    }
  }, [id]);

  return (
    <StyledCoachesFeatureLeagueOfLegendsCoach>
      {coachPageData && (
        <SharedFeatureCoachPage
          coachPageData={coachPageData}
          backgroundImage={backgroundImage}
        />
      )}
    </StyledCoachesFeatureLeagueOfLegendsCoach>
  );
};
