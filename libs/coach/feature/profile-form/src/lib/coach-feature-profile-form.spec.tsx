import { render } from '@testing-library/react';

import CoachFeatureProfileForm from './coach-feature-profile-form';

describe('CoachFeatureProfileForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachFeatureProfileForm />);
    expect(baseElement).toBeTruthy();
  });
});
