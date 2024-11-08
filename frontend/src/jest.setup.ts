import { setupServer } from 'msw/node';
const { handlers } = require('./mocks/handlers');
import { TextEncoder, TextDecoder } from 'util';

if (typeof global.TextEncoder === 'undefined') {
  // @ts-ignore to suppress any type errors for compatibility issues
  global.TextEncoder = TextEncoder as any;
}

if (typeof global.TextDecoder === 'undefined') {
  // @ts-ignore to suppress any type errors for compatibility issues
  global.TextDecoder = TextDecoder as any;
}
// Set up server to use MSW handlers
const server = setupServer(...handlers);

// Start server before all tests and reset handlers after each test
beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  jest.clearAllMocks();
});
afterAll(() => server.close());
