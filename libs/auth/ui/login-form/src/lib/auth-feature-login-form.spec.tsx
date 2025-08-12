import { render } from '@testing-library/react';

import AuthFeatureLoginForm from './auth-feature-login-form';

describe('AuthFeatureLoginForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AuthFeatureLoginForm />);
    expect(baseElement).toBeTruthy();
  });
});
