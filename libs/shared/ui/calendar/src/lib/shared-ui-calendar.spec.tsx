import { render } from '@testing-library/react';

import SharedUiCalendar from './shared-ui-calendar';

describe('SharedUiCalendar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiCalendar />);
    expect(baseElement).toBeTruthy();
  });
});
