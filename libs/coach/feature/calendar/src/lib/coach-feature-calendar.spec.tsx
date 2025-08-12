import { render } from '@testing-library/react';

import CoachFeatureCalendar from './coach-feature-calendar';

describe('CoachFeatureCalendar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CoachFeatureCalendar />);
    expect(baseElement).toBeTruthy();
  });
});
