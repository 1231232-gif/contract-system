// Mock the SpeedInsights component before imports
jest.mock('@vercel/speed-insights/react', () => ({
  SpeedInsights: () => null
}));

import { render, screen } from '@testing-library/react';
import App from './App';

test('renders contract management system', () => {
  render(<App />);
  const titleElement = screen.getByText(/合同台账管理系统/i);
  expect(titleElement).toBeInTheDocument();
});
