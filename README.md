# Playwright Automation Portfolio

A concise Playwright repository showcasing my approach to E2E testing (POM, structuring, and maintainability). This project covers professional automated testing strategies using Playwright with TypeScript, focusing on UI stability and API orchestration.

## Project Methodology

The architecture is designed to demonstrate a scalable and robust test environment. Key technical pillars include:

* **Reliability**: Implementation of `data-test` selectors to mitigate flakiness.
* **Isolation**: Dynamic data handling (CRUD) to ensure independent test execution.
* **Hybrid Workflows**: Synchronization of UI actions with backend validation using `waitForResponse`.

---

## Project Structure

### Core Architecture (POM)
* **Location**: `/PageObjectModel/`
* **Target**: `LoginPage.ts`, `ProductPage.ts`, `CartPage.ts`, `InformationPage.ts`, `OverviewPage.ts`.
* **Concept**: Encapsulation of page-specific locators and business logic into reusable classes.
* **Benefit**: Complete decoupling of test scripts from DOM changes.

### UI Testing Suite
* **Location**: `/tests/1_UI/saucedemo.spec.ts`
* **Target**: SauceDemo E2E User Journeys.
* **Concept**: Functional tests consuming the Page Object Model classes.
* **Benefit**: Optimized execution via `beforeEach` hooks and specialized selectors.

### API & Hybrid Testing Suite
* **Location**: `/tests/2_API/api.spec.ts`
* **Target**: REST APIs (Pizzeria Valentino, Reqres) and Hybrid validation (PracticeExpandTesting).
* **Concept**: Integration tests covering Stateful CRUD flows and UI/API synchronization.
* **Benefit**: Validates backend reliability and data consistency in real-time.

### Data Management
* **Location**: `/tests/3_DATA/users.ts`
* **Target**: Static test credentials and configuration sets.
* **Concept**: Centralized repository for environment-specific data.
* **Benefit**: Enhances maintainability by separating data from test logic.

---

## Tech Stack
* **Framework**: Playwright (TypeScript)
* **Runtime**: Node.js
* **Configuration**: Dotenv for environment variable management.

---

## Getting Started

### 1. Installation
Run the following command to install dependencies:
`npm install`

### 2. Environment Setup
Create a `.env` file in the root directory with the following variables:
EMAIL=your_email
PASSWORD=your_password
REQRES_API_KEY=reqres-free-v1

### 3. Execution

**Run API tests:**
`npx playwright test tests/api/api.spec.ts --project=chromium`

**Run UI tests (Headed):**
`npx playwright test tests/ui/saucelab.spec.ts --project=chromium --headed`

**Show HTML Report:**
`npx playwright show-report`