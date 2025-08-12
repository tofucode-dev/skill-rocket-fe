import { render } from '@testing-library/react';

import StudentFeatureProfileForm from './student-feature-profile-form';

describe('StudentFeatureProfileForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StudentFeatureProfileForm />);
    expect(baseElement).toBeTruthy();
  });
});
