// jest.config.js
module.exports = {
  setupFilesAfterEnv: ['frontend/src/jest.setup.js'],
  testEnvironment: 'jest-fixed-jsdom',
};
