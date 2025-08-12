import { render } from '@testing-library/react';

import SharedUiProtectedElement from './shared-ui-protected-element';

describe('SharedUiProtectedElement', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiProtectedElement />);
    expect(baseElement).toBeTruthy();
  });
});
