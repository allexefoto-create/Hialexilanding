import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Alexi landing shell', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /hi, i'm alexi/i }),
  ).toBeInTheDocument();
});

test('renders all primary landing sections', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /brand motion/i }),
  ).toBeInTheDocument();
});

test('renders hero actions', () => {
  render(<App />);
  expect(
    screen.getByRole('link', { name: /view projects/i }),
  ).toBeInTheDocument();
});

test('keeps snapshots section visible in the page', () => {
  render(<App />);
  expect(screen.getByText(/motion snapshots/i)).toBeInTheDocument();
});

test('renders the hero portrait inside a framed profile card', () => {
  render(<App />);
  expect(screen.getByTestId('hero-portrait-frame')).toBeInTheDocument();
  expect(screen.getByAltText(/portrait of alexi prosto/i)).toBeInTheDocument();
});
