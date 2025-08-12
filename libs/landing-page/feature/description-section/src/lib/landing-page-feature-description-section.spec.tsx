import { render } from '@testing-library/react';

import LandingPageFeatureDescriptionSection from './landing-page-feature-description-section';

describe('LandingPageFeatureDescriptionSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LandingPageFeatureDescriptionSection />);
    expect(baseElement).toBeTruthy();
  });
});
