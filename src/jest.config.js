module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/TimezoneDisplay'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@fluentui/react-components$': '<rootDir>/TimezoneDisplay/__mocks__/@fluentui/react-components.ts',
    '^@fluentui/react-icons$': '<rootDir>/TimezoneDisplay/__mocks__/@fluentui/react-icons.ts',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: 'tsconfig.test.json',
    }],
  },
};
