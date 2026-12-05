# TestMu AI - Cypress 101 Certification Assignment

## Project Structure
- `package.json` - Project dependencies (`cypress`, `cypress-xpath`, `cypress-axe`, `cypress-plugin-lighthouse`, `lambdatest-cypress-cli`).
- `cypress.config.js` - Cypress E2E configuration with Lighthouse audit tasks, video recording, and failure screenshots enabled.
- `cypress/support/e2e.js` - Imports `cypress-xpath`, `cypress-axe`, and `cypress-plugin-lighthouse`.
- `cypress/e2e/cypress_101.cy.js` - Automated test scenarios covering Drag & Drop Sliders and Input Form Submit (with Samsung Note 9 viewport, accessibility audit, and Lighthouse metrics).
- `lambdatest-config.json` - Parallel execution configuration across Windows 10 (Chrome 128) and macOS Catalina (Edge 126) with network logs, console logs, video, and screenshots enabled.

## Setup & Execution
1. Install dependencies:
   ```bash
   npm install
   ```
2. Update `lambdatest-config.json` with your TestMu AI `username` and `access_key` (or set `LT_USERNAME` and `LT_ACCESS_KEY` environment variables).
3. Run tests in parallel on TestMu AI:
   ```bash
   npx lambdatest-cypress run
   ```
