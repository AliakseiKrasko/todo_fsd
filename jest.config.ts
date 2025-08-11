import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config = {
    testEnvironment: 'jest-environment-jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@app/(.*)$': '<rootDir>/src/app/$1',
        '^@shared/(.*)$': '<rootDir>/src/shared/$1',
        '^@entities/(.*)$': '<rootDir>/src/entities/$1',
        '^@features/(.*)$': '<rootDir>/src/features/$1',
        '^@widgets/(.*)$': '<rootDir>/src/widgets/$1',
    },
    testPathIgnorePatterns: ['/node_modules/', '/.next/', '/cypress/'],
    collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/index.{ts,tsx}'],
}
export default createJestConfig(config)