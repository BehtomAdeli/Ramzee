module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/backend/tests', '<rootDir>/backend/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/backend/src/$1',
    '^@services/(.*)$': '<rootDir>/backend/src/services/$1',
    '^@models/(.*)$': '<rootDir>/backend/src/models/$1',
    '^@routes/(.*)$': '<rootDir>/backend/src/routes/$1',
    '^@utils/(.*)$': '<rootDir>/backend/src/utils/$1',
    '^@middleware/(.*)$': '<rootDir>/backend/src/middleware/$1',
    '^@controllers/(.*)$': '<rootDir>/backend/src/controllers/$1',
  },
  collectCoverageFrom: [
    'backend/src/**/*.ts',
    '!backend/src/**/*.d.ts',
    '!backend/src/index.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testTimeout: 10000,
  verbose: true,
};
