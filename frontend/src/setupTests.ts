import '@testing-library/jest-dom';
import { setupServer } from 'msw/node';
const { handlers } = require('./mocks/handlers');
// import { TextEncoder, TextDecoder } from 'util';
// global.TextEncoder = TextEncoder;
import { TextEncoder, TextDecoder } from 'util';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Object.assign(global, { TextDecoder, TextEncoder });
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

// Set up server to use MSW handlers
const server = setupServer(...handlers);

// Start server before all tests and reset handlers after each test
beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  jest.clearAllMocks();
});
afterAll(() => server.close());
