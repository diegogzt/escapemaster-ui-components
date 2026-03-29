import '@testing-library/jest-dom';
import { vi } from 'vitest';

window.matchMedia = vi.fn().mockImplementation((query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

window.requestAnimationFrame = vi.fn((cb) => {
  cb(1);
  return 1;
});

window.cancelAnimationFrame = vi.fn();