# GitHub Actions CI Pipeline Lab

A hands-on Continuous Integration (CI) project using a small Node.js application, Jest, and GitHub Actions. This lab demonstrates how an automated workflow runs tests on code changes, detects a failing test, and verifies the fix after it is pushed.

## Project goals

- Configure a GitHub Actions workflow for a Node.js project.
- Install dependencies reproducibly with `npm ci`.
- Run automated tests with Jest.
- Deliberately introduce a test failure and inspect the CI feedback.
- Correct the test, verify it locally, and confirm the workflow passes again.

## Tools and technologies

- Git and GitHub
- GitHub Actions
- Node.js 24
- npm
- Jest
- GitHub Codespaces
- YAML

## Repository structure

```text
github-actions-ci-lab/
├── .github/
│   └── workflows/
│       └── ci.yml
├── app/
│   └── app.js
├── tests/
│   └── app.test.js
├── package.json
├── package-lock.json
└── README.md
```

## CI workflow

The workflow is defined in `.github/workflows/ci.yml`. It runs on pushes to `main` and on pull requests targeting `main`.

The job performs these steps:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies with `npm ci` (using the npm cache).
4. Runs the test suite with `npm test`.

## Experiment 1: Successful test run

The project initially had two Jest tests: one checks the greeting returned for a valid name, and the other checks that an error is thrown when the name is missing.

Run the tests locally with:

```bash
npm test
```

Both tests passed, and the GitHub Actions workflow completed successfully.

![Local Jest test results](<pass test app.jpg>)

![Successful GitHub Actions job](<success Run Automated Tests.jpg>)

![Workflow runs overview](<all workflows.jpg>)

## Experiment 2: Deliberately failing a test

To test the CI pipeline's failure handling, I changed the expected greeting in `tests/app.test.js` without changing the application function.

- **Expected:** `Hello, Agatha! Welcome to our DevOps.`
- **Received:** `Hello, Agatha! Welcome to our CI lab.`

Jest reported an assertion mismatch: one test failed and one passed. The test command exited with code 1, causing the GitHub Actions job to fail.

![Failing test change](<failed test  simulate failing CI.jpg>)

![GitHub Actions test error](<run automated test showing error.jpg>)

## Experiment 3: Fix and recovery

I restored the expected value so it exactly matched the application's actual greeting:

```text
Hello, Agatha! Welcome to our CI lab.
```

I then ran `npm test` locally and confirmed that both tests passed. After committing and pushing the correction, GitHub Actions ran again against the updated commit.

![Restored passing Jest tests](<test app PASS.jpg>)

## What I learned

- How to define a basic CI workflow using a YAML file.
- How GitHub Actions responds to pushes and pull requests.
- How `npm ci` and `npm test` fit into an automated pipeline.
- How to read Jest assertion failures and understand a non-zero exit code.
- How a failing test causes a CI job to fail.
- How to fix the test, verify the change locally, and trigger a new CI run.

## Outcome

The experiment demonstrated both sides of Continuous Integration: the pipeline reports a failure when a test does not match the application's behaviour, and it reports success again after the test is corrected.

**Repository:** [Acnweze/github-actions-ci-lab](https://github.com/Acnweze/github-actions-ci-lab)
