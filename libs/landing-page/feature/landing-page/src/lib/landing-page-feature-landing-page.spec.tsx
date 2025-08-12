import { render } from '@testing-library/react';

import LandingPageFeatureLandingPage from './landing-page-feature-landing-page';

describe('LandingPageFeatureLandingPage', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LandingPageFeatureLandingPage />);
    expect(baseElement).toBeTruthy();
  });
});
