import { render } from '@testing-library/react';

import SharedFeatureProtectedRoute from './shared-feature-protected-route';

describe('SharedFeatureProtectedRoute', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedFeatureProtectedRoute />);
    expect(baseElement).toBeTruthy();
  });
});
