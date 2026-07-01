import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

test('renders the Alexey landing shell', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /hi, i'm alexey/i }),
  ).toBeInTheDocument();
});

test('renders all primary landing sections', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /ad creative design/i }),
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
  expect(
    screen.getByAltText(/portrait of alexey viazmitinov/i),
  ).toBeInTheDocument();
});

test('toggles the site theme and persists the choice', async () => {
  const user = userEvent.setup();
  render(<App />);

  const toggle = screen.getByRole('button', { name: /switch to light theme/i });
  expect(document.documentElement.dataset.theme).toBe('dark');

  await user.click(toggle);

  expect(document.documentElement.dataset.theme).toBe('light');
  expect(localStorage.getItem('theme')).toBe('light');
  expect(
    screen.getByRole('button', { name: /switch to dark theme/i }),
  ).toBeInTheDocument();
});

test('uses the saved theme on first render', () => {
  localStorage.setItem('theme', 'light');

  render(<App />);

  expect(document.documentElement.dataset.theme).toBe('light');
  expect(
    screen.getByRole('button', { name: /switch to dark theme/i }),
  ).toBeInTheDocument();
});
