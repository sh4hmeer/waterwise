import { setupServer } from 'msw/node';
const { handlers } = require('./mocks/handlers');

// Set up server to use MSW handlers
const server = setupServer(...handlers);

// Start server before all tests and reset handlers after each test
beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  jest.clearAllMocks();
});
afterAll(() => server.close());
