import { render } from '@testing-library/react';

import LandingPageFeatureFeaturedCoachesSection from './landing-page-feature-featured-coaches-section';

describe('LandingPageFeatureFeaturedCoachesSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <LandingPageFeatureFeaturedCoachesSection />
    );
    expect(baseElement).toBeTruthy();
  });
});
