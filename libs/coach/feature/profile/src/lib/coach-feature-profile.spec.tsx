import { render } from '@testing-library/react';

import CoachFeatureProfile from './coach-feature-profile';

describe('CoachFeatureProfile', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachFeatureProfile />);
    expect(baseElement).toBeTruthy();
  });
});
