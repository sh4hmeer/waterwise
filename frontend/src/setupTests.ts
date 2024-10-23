import '@testing-library/jest-dom';
/*
How to run the unit tests:

cd to frontend directory
run the command: npm test

*/
class ResizeObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;
