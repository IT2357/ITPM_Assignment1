# Thanglish Testing Project

This project contains automated tests for the Thanglish application using Playwright.

## Project Structure

- `tests/IT23571020.spec.js`: The main test file containing the test cases.
- `test-results/`: Directory containing test execution results and error contexts.
- `package.json`: Project dependencies and scripts.

## Installation

1. Ensure you have Node.js installed (version 14 or higher recommended).
2. Clone or navigate to the project directory.
3. Install dependencies:
   ```
   npm install
   ```
4. Install Playwright browsers:
   ```
   npx playwright install
   ```

## Execution

Since this is a basic Playwright setup without a configuration file (`playwright.config.js`), Playwright will use its default settings. This means tests will run in headless mode by default, targeting Chromium, Firefox, and WebKit browsers.

To run the tests:
```
npx playwright test
```

This will execute all tests in the `tests/` directory.

To run tests in headed mode (visible browser):
```
npx playwright test --headed
```

To run a specific test file:
```
npx playwright test tests/IT23571020.spec.js
```

To generate a test report after running tests:
```
npx playwright show-report
```

## Notes

- The project uses a basic Playwright setup without a custom configuration file. If you need to customize browser settings, test timeouts, or other options, you can create a `playwright.config.js` file in the root directory.
- Test results are stored in the `test-results/` folder, with each subfolder containing error context for failed tests.