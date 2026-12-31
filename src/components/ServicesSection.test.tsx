import { render, screen } from '@testing-library/react';
import ServicesSection from './ServicesSection';

test('renders three numbered service rows', () => {
  render(<ServicesSection />);
  expect(screen.getByText('01')).toBeInTheDocument();
  expect(screen.getByText(/performance ad creatives/i)).toBeInTheDocument();
  expect(screen.getByText(/creative concept development/i)).toBeInTheDocument();
  expect(screen.getByText(/ai-powered production/i)).toBeInTheDocument();
});
