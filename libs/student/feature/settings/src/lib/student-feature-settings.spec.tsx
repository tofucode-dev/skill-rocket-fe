import { render } from '@testing-library/react';

import StudentFeatureSettings from './student-feature-settings';

describe('StudentFeatureSettings', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StudentFeatureSettings />);
    expect(baseElement).toBeTruthy();
  });
});
