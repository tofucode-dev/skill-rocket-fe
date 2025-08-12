import { render } from '@testing-library/react';

import SharedUiCoachCard from './shared-ui-coach-card';

describe('SharedUiCoachCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUiCoachCard />);
    expect(baseElement).toBeTruthy();
  });
});
