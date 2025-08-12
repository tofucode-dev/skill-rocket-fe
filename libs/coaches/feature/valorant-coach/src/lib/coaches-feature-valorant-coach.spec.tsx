import { render } from '@testing-library/react';

import CoachesFeatureValorantCoach from './coaches-feature-valorant-coach';

describe('CoachesFeatureValorantCoach', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachesFeatureValorantCoach />);
    expect(baseElement).toBeTruthy();
  });
});
