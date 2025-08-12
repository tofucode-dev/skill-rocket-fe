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
import { STATUS } from '@skill-rocket-fe/shared/types';
import { useParams } from 'react-router-dom';

const StyledCoachesFeatureValorantCoach = styled.div``;

export const CoachesFeatureValorantCoach: FC = () => {
  const dispatch = useDispatch<any>();
  const selectedCoachId = useSelector(selectedCoachIdSelector);
  const coachPageData = useSelector(coachPageDataSelector);
  const coachPageDataLoading = useSelector(coachPageDataLoadingStatusSelector);
  const { id } = useParams();
  const backgroundImage = `url('/assets/valorant-background.jpeg')`;

  useEffect(() => {
    if (id) {
      dispatch(getCoachPageById(id));
    }
  }, [id]);

  return (
    <StyledCoachesFeatureValorantCoach>
      {coachPageData && coachPageDataLoading === STATUS.SUCCESS ? (
        <SharedFeatureCoachPage
          coachPageData={coachPageData}
          backgroundImage={backgroundImage}
        />
      ) : (
        <div>loading</div>
      )}
    </StyledCoachesFeatureValorantCoach>
  );
};
