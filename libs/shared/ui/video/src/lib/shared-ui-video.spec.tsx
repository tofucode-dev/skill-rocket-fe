import { render } from '@testing-library/react';

import SharedUiVideo from './shared-ui-video';

describe('SharedUiVideo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiVideo />);
    expect(baseElement).toBeTruthy();
  });
});
