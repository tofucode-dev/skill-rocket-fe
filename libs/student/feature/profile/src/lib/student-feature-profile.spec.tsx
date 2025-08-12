import { render } from '@testing-library/react';

import StudentFeatureProfile from './student-feature-profile';

describe('StudentFeatureProfile', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StudentFeatureProfile />);
    expect(baseElement).toBeTruthy();
  });
});
