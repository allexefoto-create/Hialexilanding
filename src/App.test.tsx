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
    screen.getByRole('heading', { name: /performance ad creatives/i }),
  ).toBeInTheDocument();
});

test('renders hero actions', () => {
  render(<App />);
  expect(
    screen.getByRole('link', { name: /watch my work/i }),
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

test('places projects after the hero and keeps navigation and contact intact', () => {
  const { container } = render(<App />);
  const sections = container.querySelectorAll('main > section');
  expect(sections[1]).toHaveAttribute('id', 'projects');
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull();
  }
  expect(screen.queryByText(/get in touch/i)).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'MY CV' })).toHaveTextContent('MY CV ←');
});

test.each([['English', 'ENG'], ['Русский', 'RU']])('My CV waits for a choice and downloads only %s', async (language, code) => {
  render(<App />);
  const downloads: string[] = [];
  const capture = (event: MouseEvent) => {
    if (event.target instanceof HTMLAnchorElement && event.target.hasAttribute('download')) {
      event.preventDefault();
      downloads.push(event.target.pathname);
    }
  };
  document.addEventListener('click', capture);
  try {
    await userEvent.click(screen.getByRole('button', { name: /my cv/i }));
    expect(screen.getByRole('dialog', { name: /choose cv language/i })).toBeVisible();
    expect(downloads).toEqual([]);
    await userEvent.click(screen.getByRole('link', { name: new RegExp(language) }));
    expect(downloads).toEqual([`/Motion_Designer_Viazmitinov_${code}.pdf`]);
    expect(screen.queryByRole('dialog')).toBeNull();
  } finally {
    document.removeEventListener('click', capture);
  }
});

test('offers social profiles and copies each contact independently', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/aliaksei-viazmitsinau-85a14292');
  expect(screen.getByRole('link', { name: 'Telegram' })).toHaveAttribute('href', 'https://t.me/alexprostoo');
  await user.click(screen.getByRole('button', { name: 'Copy email address' }));
  expect(await navigator.clipboard.readText()).toBe('allexefoto@gmail.com');
  expect(screen.getByRole('status')).toHaveTextContent('Email copied!');
  await user.click(screen.getByRole('button', { name: 'Copy phone number' }));
  expect(await navigator.clipboard.readText()).toBe('+375293777990');
  expect(screen.getByRole('status')).toHaveTextContent('Phone number copied!');
});
