# Contributing to SLO Studio

Welcome! SLO Studio is an independent, MIT-licensed initiative to make SLI, SLO, error budget and SLA design accessible to the SRE community. Users and contributors from any organization are welcome.

## Ways to help

- Report a bug, especially an incorrect calculation or misleading reliability assumption.
- Improve the user experience, accessibility, documentation, examples or tests.
- Propose a feature that supports learning and defensible reliability design.

Open an [issue](https://github.com/securemaddy/slo-studio/issues) before starting substantial changes so maintainers and other contributors can discuss scope. For small fixes, a pull request is fine.

## Submit a change

1. Fork the repository and create a descriptive branch.
2. Edit source files rather than editing only the generated `index.html`. Keep changes focused.
3. Rebuild and test:

   ```sh
   node build.mjs
   node test.mjs
   python -m pip install playwright
   python -m playwright install chromium
   python browser-test.py
   python user-journey-test.py
   ```

   Node.js 22+ and Python 3.12 are used in CI. Do not commit test screenshots or generated local artifacts other than the required rebuilt `index.html`.
4. Open a pull request against `main`. Describe the problem, change, assumptions and test evidence. Include screenshots for visible changes, using synthetic data only.
5. Respond to review feedback. A maintainer will decide when the change is ready to merge.

## Reliability design standards

- Distinguish measured SLIs, targets, error budgets and contractual SLAs; document measurement scope, units, window boundaries and rounding.
- Reference credible primary sources for changes to calculations and guidance. Add regression cases for boundaries, zero traffic, missing data and sparse observations where relevant.
- Use clearly labeled fictional or synthetic examples. Never commit customer data, credentials, confidential telemetry, proprietary material or employer-owned code without permission.
- Preserve browser-local operation, existing project compatibility and accessibility. Discuss changes that would introduce telemetry, external services or data collection first.
- Keep the educational scope explicit: the tool does not authorize production releases, guarantee availability or determine contractual compliance.

By contributing, you agree to make your contribution available under the repository's [MIT License](LICENSE) and confirm you have the right to submit it. Please review the [code of conduct](CODE_OF_CONDUCT.md) and [governance](GOVERNANCE.md). Contributions are credited through Git history and the repository's [contributors page](https://github.com/securemaddy/slo-studio/graphs/contributors).
