import { render } from '@testing-library/react';

import CoachesFeatureLeagueOfLegendsCoach from './coaches-feature-league-of-legends-coach';

describe('CoachesFeatureLeagueOfLegendsCoach', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachesFeatureLeagueOfLegendsCoach />);
    expect(baseElement).toBeTruthy();
  });
});
