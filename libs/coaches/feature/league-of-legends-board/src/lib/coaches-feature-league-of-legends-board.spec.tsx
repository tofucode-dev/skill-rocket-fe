import { render } from '@testing-library/react';

import CoachesFeatureLeagueOfLegendsBoard from './coaches-feature-league-of-legends-board';

describe('CoachesFeatureLeagueOfLegendsBoard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachesFeatureLeagueOfLegendsBoard />);
    expect(baseElement).toBeTruthy();
  });
});
