import { fireEvent, render, screen } from '@testing-library/react';
import MotionSnapshots from './MotionSnapshots';

test('renders motion snapshot play buttons and starts a video on click', () => {
  render(<MotionSnapshots />);

  const playButtons = screen.getAllByRole('button', { name: /play .+ video/i });
  expect(playButtons).toHaveLength(6);

  fireEvent.click(playButtons[0]);

  const video = screen.getByLabelText(/^race day video$/i);
  expect(video).toBeInTheDocument();
  expect(video).toHaveAttribute('autoplay');
  expect(video).toHaveAttribute('playsinline');
});

test('keeps videos off the page until opened and supports sound, wraparound and close', () => {
  const { container } = render(<MotionSnapshots />);
  expect(container.querySelector('video')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /Play Race day/ }));
  const first = screen.getByLabelText('Race day video');
  expect(first).toHaveFocus();
  expect(first).toHaveProperty('muted', true);
  fireEvent.click(screen.getByRole('button', { name: 'Unmute' }));
  expect(first).toHaveProperty('muted', false);
  fireEvent.keyDown(first, { key: 'ArrowLeft' });
  expect(screen.getByLabelText('Growing together video')).toHaveFocus();
  fireEvent.click(screen.getByRole('button', { name: 'Next video' }));
  expect(screen.getByLabelText('Race day video')).toHaveFocus();
  fireEvent.click(screen.getByRole('button', { name: 'Close video' }));
  expect(container.querySelector('video')).toBeNull();
});
