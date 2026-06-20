import { render, screen } from '@testing-library/react';
import ServicesSection from './ServicesSection';

test('renders three numbered service rows', () => {
  render(<ServicesSection />);
  expect(screen.getByText('01')).toBeInTheDocument();
  expect(screen.getByText(/brand motion/i)).toBeInTheDocument();
  expect(screen.getByText(/product visuals/i)).toBeInTheDocument();
  expect(screen.getByText(/social content/i)).toBeInTheDocument();
});
