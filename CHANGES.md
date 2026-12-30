# Studio 2.6 — Guided API design

- Five-step API assistant for first-time service owners, with a reusable measurement specification.
- Explicit no-measurements, illustrative and observed evidence paths; no-data designs remain uncalculated.
- Observed calculations require complete telemetry coverage and a completed UTC day. Evidence confirmation stays manual.
- Show candidate target comparisons without recommending a production target. Label recorded reviews as self-reviewed drafts.
- Migrate previous local drafts; reconfirm historical observed evidence under the new coverage rules.
- Advanced designer, six practice cases and existing JSON schema remain available.

# Studio 2.5 — Guided reliability design

Community update: creator attribution, contributor links, contribution guidelines, code of conduct and governance. Calculation behavior and draft storage are unchanged.

- Guided walkthrough, step-specific instructions and previous/next controls.
- Contextual field examples and data selection guidance; no synthetic measurements prefilled in custom drafts.
- Pizza leads to the Checkout baseline, then simulation.
- Direct JSON backup, explicit custom-draft replacement confirmation and cancel/back navigation.
- Collapsible resources and practice instructions, compact mobile step navigation, named dialog and keyboard focus styling.
- Local v2.4 draft migration; unchanged accounting model and JSON schema.
- Added user journey acceptance coverage.

# Studio 2.4 — Guided entry update

- Added an accessible Home screen with Learn, Design and Experiment starting points.
- Added a clickable eight-step Design path, direct access to the incident lab from Policy, and review from the lab.
- Home and isolated practice preserve the current local draft. Existing project exports and calculation logic are unchanged.
- Extended the usage guide and regression tests for the new navigation.

# Studio 2.4

- Explore six fictional services without replacing a saved draft. Return to the previous objective, tab and page after practice.
- Follow the current numbers through SLI, exact and whole error budgets, SLA comparisons, incident exposure, burn and paired alert windows. The incident lab retains the baseline when the sample is too small.
- Explore six reliability misconceptions. Answer five scenario questions with option-by-option feedback, score review and retries.
- Find JSON validation under Project. Existing Studio 2.x projects remain importable. Version 2.4 uses separate local storage.
- Added regression tests for learning activities, fractional allowances, sparse data and draft preservation, plus mobile and desktop browser checks.

# Studio 2.3.1

Learn with pizza adds an offline illustration and interactive example for SLI, SLO, error budget and SLA. The standalone build embeds the original image. The lesson shares the event budget calculation and leaves project data untouched. Existing 2.3 draft and JSON compatibility are preserved.

# Studio 2.3

- Learn, design and simulate with expandable guidance for measurements, targets, SLAs, alerts, policy and incident scenarios. Compare multiple targets with the same fixed measurement counts.
- SRE-208. Select a UTC end date. The app recommends a complete window and offers custom age bands. A 2020 exercise stays usable and displays historical guidance.
- SRE-209. All policy outcomes are simulations. Source confirmation and review notes are optional. No production release decisions are made.
- SRE-210. New local reviews preserve the objective and policy definition. Edit the target and review again to compare snapshots. Historical review data is separated from active measurements in Markdown.
- Node calculation and simulated interaction tests passed. The browser test is included for desktop and mobile Chromium verification in GitHub Actions.

# Studio 2.2

- SRE-206. Training examples stay labelled and cannot be signed off. A new service and all six real objective types start with empty measurement and contract fields.
- SRE-207. Evidence is bound to the service, journey, SLI definition, window, source, counts and historical values. A changed definition sets previous data aside. Imported data needs reconfirmation.
- Custom objective names survive indicator changes. Each recorded decision retains the approver names and timestamps as they were recorded. Legacy records without a captured signer are marked accordingly.
- The local simulated workflow covers Search API creation, editing, measurement confirmation, agreement, redefinition and export. The browser test also exercises mobile and desktop flows and requires Playwright Chromium.

# SLO Studio 2.1 review record

Independent AI review and local regression tests. This is a planning tool. No third-party certification or production sign-off is implied.

| Case | Reproduce | Expected result |
| --- | --- | --- |
| SRE-201 | Set 0.00001 events/s, 100% affected and failing for 10 minutes | Insufficient data, no firing times or projected decision |
| SRE-201 | Set 99.99%, 0.04 events/s, 100% affected and 5% failing for 10 minutes | No fast page from the short window with less than one expected failure |
| SRE-202 | Change 30 days to 7, restore counts to 1,000,000 and 250 | Comparison paused until the owner confirms the new basis in SLA |
| SRE-203 | Switch Availability to Correctness and back | Separate definitions. The original values return with alignment pending |
| SRE-204 | Try 500/0 and 1,500/1 at 99.9% | Positive fractional budget. Request review unless a conservative pause was selected |
| SRE-204 | Try 1,000/1 and 1,000/2 | At limit and breached respectively. Exhaustion action remains visible even with a blank warning setting |
| SRE-205 | Record agreement and change policy or service journey | Approval returns to pending. A prior decision expires at its configured interval |
| Volume | 6,000 incident requests plus 250 earlier failures | Window volume 6,000 rejected, 6,250 accepted |
| Precision | 1,000,000,001 bad in 1 trillion at 99.9% | Breached by one event |
| Checkout replay | Availability, Incident lab, Checkout replay | 850 additional failures, 99.89% SLI, −10% remaining and fast page estimate at minute 7 |

The local Node suite includes simulated UI handlers and calculations. Browser tests in the repository require Playwright Chromium. No browser pass is claimed in this release.

