import { render } from '@testing-library/react';

import AuthFeatureRegisterForm from './auth-feature-register-form';

describe('AuthFeatureRegisterForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AuthFeatureRegisterForm />);
    expect(baseElement).toBeTruthy();
  });
});
