// jest-dom adds custom matchers for asserting on DOM nodes, e.g.
// expect(element).toHaveTextContent(/react/i). The /vitest entry also
// augments Vitest's `expect` with the matcher types.
import '@testing-library/jest-dom/vitest';

// jsdom has no layout, so window.scrollTo is not implemented. The page-change
// handler calls it on every navigation; stub it to a no-op for tests.
window.scrollTo = (() => {}) as typeof window.scrollTo;

// Same for Element.scrollIntoView: the "About" nav button calls it to reach the
// section. Stub it so tests exercise the focus move without a jsdom warning.
Element.prototype.scrollIntoView = () => {};
