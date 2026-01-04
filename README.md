# DemoQA Playwright Test Suite

This project contains automated tests for [demoqa.com](https://demoqa.com) using Playwright and TypeScript.

## Project Structure

```
.
├── tests/
│   ├── smoke/              # Smoke tests (5 tests)
│   │   ├── homepage.spec.ts
│   │   ├── forms-page.spec.ts
│   │   ├── login-page.spec.ts
│   │   ├── elements-page.spec.ts
│   │   └── submit-form-page.spec.ts
│   └── functional/         # Functional tests (10 tests)
│       ├── login.spec.ts
│       ├── form-submission.spec.ts
│       ├── table-operations.spec.ts
│       ├── alerts.spec.ts
│       ├── file-upload.spec.ts
│       └── checkbox-radio.spec.ts
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json           # TypeScript configuration
└── package.json           # Project dependencies
```

## Test Coverage

### Smoke Tests (5 tests)
1. ✅ Open homepage
2. ✅ Navigate to Forms page
3. ✅ Login page loads
4. ✅ Elements page loads
5. ✅ Submit form page loads

### Functional Tests (10 tests)
1. ✅ Successful login
2. ✅ Invalid login error
3. ✅ Submit form with valid data
4. ✅ Required field validation
5. ✅ Add row to table
6. ✅ Delete row from table
7. ✅ Handle alert
8. ✅ Upload file
9. ✅ Checkbox selection
10. ✅ Radio button selection

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run smoke tests only
```bash
npm run test:smoke
```

### Run functional tests only
```bash
npm run test:functional
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run report
```

## Configuration

The project is configured to:
- Test against `https://demoqa.com`
- Run tests in Chromium, Firefox, and WebKit browsers
- Generate HTML reports
- Capture screenshots on failure
- Record videos on failure
- Retry failed tests on CI

## Notes

- Some selectors may need adjustment based on the actual demoqa.com site structure
- Test credentials for login tests may need to be updated
- File paths and element selectors are based on common demoqa.com patterns

## Troubleshooting

If tests fail:
1. Verify the demoqa.com site structure hasn't changed
2. Check if element selectors need updating
3. Ensure network connectivity to demoqa.com
4. Review test reports in the `playwright-report` directory


