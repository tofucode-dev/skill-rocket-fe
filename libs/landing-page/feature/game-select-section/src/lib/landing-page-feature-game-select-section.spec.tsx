import { render } from '@testing-library/react';

import LandingPageFeatureGameSelectSection from './landing-page-feature-game-select-section';

describe('LandingPageFeatureGameSelectSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LandingPageFeatureGameSelectSection />);
    expect(baseElement).toBeTruthy();
  });
});
