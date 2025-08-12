import { render } from '@testing-library/react';

import CoachesFeatureRouting from './coaches-feature-routing';

describe('CoachesFeatureRouting', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachesFeatureRouting />);
    expect(baseElement).toBeTruthy();
  });
});
