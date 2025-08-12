import { render } from '@testing-library/react';

import SharedUiTextField from './shared-ui-text-field';

describe('SharedUiTextField', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiTextField />);
    expect(baseElement).toBeTruthy();
  });
});
