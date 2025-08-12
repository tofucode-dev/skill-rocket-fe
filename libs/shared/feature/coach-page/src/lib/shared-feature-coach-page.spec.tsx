import { render } from '@testing-library/react';

import SharedFeatureCoachPage from './shared-feature-coach-page';

describe('SharedFeatureCoachPage', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedFeatureCoachPage />);
    expect(baseElement).toBeTruthy();
  });
});
