// Adds custom matchers for asserting on DOM nodes, e.g. toBeInTheDocument()
import '@testing-library/jest-dom/vitest';

// jsdom does not implement these browser features.
window.matchMedia = () => ({
  matches: false,
  addEventListener: () => {},
  removeEventListener: () => {},
});
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.IntersectionObserver = class {
  observe() {}
  disconnect() {}
};
