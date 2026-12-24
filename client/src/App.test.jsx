import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

vi.mock('socket.io-client', () => ({ io: () => ({ on: vi.fn() }) }));

test('renders the chat login on startup', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Chat App' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Enter Chat' })).toBeTruthy();
});
