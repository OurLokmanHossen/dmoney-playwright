# dMoney | UI Automation Testing

An automated UI testing project for the dMoney Portal using Playwright and TypeScript. The project follows the Page Object Model (POM) design pattern to ensure reusable and maintainable test scripts.

**Application:** [dMoney Portal](https://dmoneyportal.roadtocareer.net)  
**Assignment:** UI Automation — SQA Batch 20

## Technology Stack

- **Automation Framework:** Playwright
- **Programming Language:** TypeScript
- **Runtime:** Node.js
- **Design Pattern:** Page Object Model (POM)
- **Email Automation:** Gmail IMAP

## Test Coverage

- User registration and account activation
- Role-based authentication
- Automated OTP verification
- Financial transactions and commission validation
- Balance verification
- Password reset and negative login testing
- Transaction history validation and CSV export
- User logout

## Test Documentation

[View Test Cases — Google Sheets](https://docs.google.com/spreadsheets/d/1AJc7W_WuqpamZpFKAeao4dnYNasYh5N5QdaeKmp0MF4/edit?usp=sharing)

## Test Execution Video

[Watch Full Automation Execution — Google Drive](https://drive.google.com/file/d/1l_VIC8RondpUKJ_YFEYQziZXJzijg5jR/view?usp=sharing)

## Installation & Configuration

Install the required dependencies:

```bash
npm install
npx playwright install
```

Create a `.env` file in the project root:

```env
GMAIL_USER=your_gmail_address
GMAIL_APP_PASSWORD=your_app_password
```

Ensure that the Agent registration email matches the configured Gmail account. Keep environment credentials private.

## Test Execution

**Regression Suite**

```bash
npx playwright test dmoney.spec.ts --headed --project=chromium --workers=1
```

**Smoke Suite**

```bash
npx playwright test smoke.spec.ts --headed --project=chromium --workers=1
```

**HTML Report**

```bash
npx playwright show-report
```

## Execution Results

| Test Suite | Total | Passed | Failed |
|---|---:|---:|---:|
| Regression | 12 | 12 | 0 |
| Smoke | 3 | 3 | 0 |
| **Overall** | **15** | **15** | **0** |

**Overall Pass Rate: 100%**

### Regression Test

![Regression Test Result](screenshots/regression-result.png)

### Smoke Test

![Smoke Test Result](screenshots/smoke-result.png)

## CSV Export

The Agent's transaction history is automatically extracted from the Self Statement and exported in CSV format.

**Output:** `self_statement_YYYY-MM-DD.csv`

## Author

**Md Lokman Hossen**  
Software Quality Assurance