// jest.config.js
module.exports = {
  setupFilesAfterEnv: ['frontend/src/jest.setup.ts'],
  testEnvironment: 'jest-fixed-jsdom',
};
