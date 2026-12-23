import '@testing-library/jest-dom';

// jsdom has no layout or native modal implementation.
if (!window.ResizeObserver) {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
}
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
}
