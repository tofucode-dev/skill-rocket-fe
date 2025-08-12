import { render } from '@testing-library/react';

import LandingPageFeatureBackgroundVideo from './landing-page-feature-background-video';

describe('LandingPageFeatureBackgroundVideo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LandingPageFeatureBackgroundVideo />);
    expect(baseElement).toBeTruthy();
  });
});
