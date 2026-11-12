# FinStack: Test Companion demo app

FinStack is a small React and Vite banking app used to demo BrowserStack Test Companion.
It ships with a 10-case Selenium + TestNG suite (Page Object Model) and a Test Management CSV of the same cases.

## Branches

| Branch | What it is |
|---|---|
| `main` (v1) | Baseline bank app with 10 TestNG tests (TC-01..TC-10), all green |
| `feature/instant-transfer` (v2) | Instant transfers with a fee, a $5,000 daily limit, and the Send Money CTA renamed to "Review & Send" |

## Run it

```bash
npm install
npm run serve          # production build on http://localhost:5000
mvn test               # 10 TestNG tests on local Chrome (-Dheadless=false to watch)
mvn test -P browserstack   # same suite on BrowserStack Automate (Windows 11 / Chrome)
```

Demo login: any email and password, or passcode `123456`.

BrowserStack runs use `browserstack.yml` and read `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY` from the environment.
Requires Node 18+, Java 11+ and Maven 3.9+.

## Files

- `src/test/java/com/finstack/pages/`: page objects (LoginPage, DashboardPage, SendMoneyDialog, AccountsPage, TransferDialog, Sidebar, Toast)
- `src/test/java/com/finstack/tests/`: TestNG classes, one `@Test` per test case, `description` starts with the case ID
- `testng.xml`, `pom.xml`, `browserstack.yml`: suite, build and BrowserStack SDK config
- `docs/finstack-test-cases-v1.csv`: the 10 cases, ready for Test Management CSV import
- `scripts/demo-branches.sh <ID> --push`: creates an isolated `demo/<ID>/main` and `demo/<ID>/instant-transfer` pair for each demo run
