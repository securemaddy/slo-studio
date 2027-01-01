# SLO Studio v2.6 · Guided API reliability design

[**🚀 Launch SLO Studio**](https://securemaddy.github.io/slo-studio/) · [**HTTP Explorer**](https://securemaddy.github.io/slo-studio/http/) · [**Wiki field guide**](https://github.com/securemaddy/slo-studio/wiki/SLO-Studio-Guide) · [**Step-by-step usage guide**](USER-GUIDE.md) · [MIT License](LICENSE) · [Report an issue or suggest an improvement](https://github.com/securemaddy/slo-studio/issues)

SLO Studio is a free, open-source learning and design tool for Site Reliability Engineering (SRE). Explore service level indicators (SLIs), service level objectives (SLOs), error budgets, burn rates and service level agreements (SLAs).

## HTTP Explorer v1.1

- [Budget lab](https://securemaddy.github.io/slo-studio/http/#budget) — classify 404 and 429 outcomes as good, bad or excluded. Compare a status-only indicator with business validation.
- [Retry lab](https://securemaddy.github.io/slo-studio/http/#retries) — compare layered retries with a single retrying layer. The worst case counts attempts for one operation, without forecasting traffic rates.
- [Beyond HTTP](https://securemaddy.github.io/slo-studio/http/#no-response) — account for DNS, connection and client-side failures. Separate attempts from completed user journeys.

[Search HTTP status codes](https://securemaddy.github.io/slo-studio/http/) or open the [504 Gateway Timeout lab](https://securemaddy.github.io/slo-studio/http/504.html). Choose **HTTP Explorer** immediately after **Design review** in the main navigation. You can also open it from Home or Learning resources. It opens separately so your draft and practice session stay in place.

The catalog follows the [IANA registry](https://www.iana.org/assignments/http-status-codes/) as checked on 1 January 2027. It includes temporary, deprecated, unused and obsolete entries, with unassigned numbers and vendor extensions excluded. The guidance describes example SLI decisions. Choose eligibility using your service contract and actual user outcomes. The labs use fictional data and do not modify Studio.

For offline use keep the `http/` folder next to `index.html`. Open `http/index.html` to browse. Edit `http/codes.js` to maintain the registry and explanatory notes, and run `node http/test.mjs` when changing them.

## Open-source community

SLO Studio was created by [Mathavan Sundharamoorthy](https://github.com/securemaddy). It is an independent open-source initiative for the SRE community. Everyone is welcome to use it, improve it, or adapt it for their team under the MIT License.

- [Contribution guidelines](CONTRIBUTING.md) — report issues, propose improvements, and submit pull requests.
- [Code of conduct](CODE_OF_CONDUCT.md) — respectful and constructive participation.
- [Governance](GOVERNANCE.md) — maintainership, review responsibilities and project decisions.
- [Contributors](https://github.com/securemaddy/slo-studio/graphs/contributors) — recognize the people who help the project evolve.

Participation does not require affiliation with the creator or any employer. The project is not an official Google or LinkedIn product.

## Access SLO Studio

**Online:** [https://securemaddy.github.io/slo-studio/](https://securemaddy.github.io/slo-studio/)

Open the link in a modern browser. No installation, account or backend is required.

**Offline:** [Download the source ZIP](https://github.com/securemaddy/slo-studio/archive/refs/heads/main.zip), extract it and open `index.html` in your browser. Node.js and Python are only needed for development and automated tests.

The Home screen offers three starting points.

- **Learn reliability engineering** — pizza analogy, common misconceptions and quiz.
- **Design my SLO** — start the five-step API assistant, or open the advanced designer for any supported service type.
- **Experiment with reliability** — six service examples and an isolated incident lab.

For your first session, follow the [complete eight-step usage guide](USER-GUIDE.md), which includes a worked Checkout API incident. Select **How to use** in the workspace toolbar for the shorter guide. The top navigation lets you jump directly to Designer, Incident lab or Design review. Home preserves the current draft; the resume button returns to it.

Quick start:

1. Select **Learn with pizza** to understand the four reliability concepts.
2. Select **Walk through Checkout** or **Service examples** and choose Checkout API, Kubernetes, Kafka or another practice case.
3. Adjust the SLO target and select **Show calculation** to see the error budget arithmetic.
4. Open **Incident lab** to explore the impact of an outage and different response times.
5. Select **Design a service** to create your own objective, then export JSON or Markdown to retain your work.

Studio uses hypothetical or manually supplied measurements for education, planning and discussion. It does not connect to production telemetry or control deployments.

Design several objectives for one service, compare an SLA, investigate incidents and export a review for the owning team. Everything runs client-side. Open index.html or use a static web server. No runtime dependencies or analytics.

## New: guided API service design

1. Choose **Help me design my first SLO** and describe your service and user journey.
2. Define the eligible attempts, successful outcomes and failures. For latency, set a threshold and boundary.
3. Choose a telemetry source or mark it as not instrumented. Describe verification, exclusions and missing-data handling.
4. Choose no measurements, fictional counts or observed counts. Observed calculations require a completed UTC window and explicitly complete coverage. Explore candidate targets; none is automatically recommended.
5. Review the measurement plan and open it in the advanced designer. Continue with alerting, policy, incident simulation and export.

No-data proposals intentionally have no calculated SLI or error budget. Other service types still use the advanced designer and existing practice examples. Self-reviewed drafts are not production approval. Existing local v2.5 drafts migrate; reconfirm observed evidence with the new coverage checks.

## Start here

- **Learn with pizza** opens the original “Reliability by the slice” illustration and an interactive lesson. Select the illustration to enlarge it. Move the slider or try 2, 3, 5 and 6 late orders. The poster stays fixed at the original three late deliveries. The exercise recalculates the SLI, target status, remaining allowance and credit outcome without changing your project. The 95% promise and remedy are fictional. Exactly 95% meets the promise.
- **Service examples → Checkout API** opens the technical example. From a different service, you can open checkout in a temporary practice session. Training measurements are labelled in the workspace and exports. Renaming a training service keeps it in training mode. Start your own design to save review snapshots.
- **Design a service** starts a new local draft. If a custom draft exists, use the direct JSON backup and explicitly confirm replacement. Choose a first indicator, enter the measurement definition, then set a target and rolling period. Counts, history, evidence and SLA start empty. Alert settings, policy text and incident parameters are editable planning defaults.
- **Project → Validate JSON** opens a saved project in Design review. Imported measurements return to unconfirmed status. Older files may contain illustrative values. Check their origin before reuse. Prior review entries remain available as history.

- **Show calculation** opens the arithmetic for the current objective. Change a value and reopen it to compare. In Incident lab the same button uses the projection whenever the scenario has sufficient data. Otherwise the card and calculation use the baseline.
- **Common myths** explores six misconceptions about targets, success codes, downtime, customer commitments, release policy and recovery.
- **Quiz** offers five scenarios with an explanation of every option. Review questions after scoring or try again. Refreshing the page clears quiz progress.
- **Simulate an incident** takes the selected objective into Incident lab. Try a shorter detection time and compare the budget and modelled alert timing.

## Practice with six services

Select **Service examples** to start a temporary session with fictional data. Export changes before switching examples, reloading or selecting **Return to draft**. Practice never overwrites the active project. Exported practice projects retain the example label.

| Example | Exercise | Expected result with the supplied inputs |
| --- | --- | --- |
| Checkout API | Try Checkout replay and shorten response time | The replay spends 110% of the budget. With 1 minute of detection and 7 minutes of mitigation, it spends 95%. |
| Bank transfers | Increase the target to 99.999% | The allowance falls from 50 transfers to 5. Twelve bad transfers breach it. Investigate each discrepancy regardless of budget. |
| Kubernetes platform | Add 14 failed minutes and then try 15 instead | Six existing failures plus 14 use all 20 whole minutes. One more breaches the 99.95% target. |
| Kafka streaming | Double the affected traffic share from 20% to 40% | The model adds 16,200 and 32,400 late events respectively. |
| EMR / Spark pipeline | Raise the freshness target from 99.5% to 99.9% | At 720 hourly checks, the whole allowance falls from 3 to 0. Sparse traffic limits short-window projections. |
| AI inference | Change the target from 99.5% to 99.9% | Peak burn rises from 40× to 200× at the same 20% bad ratio. Check answer quality separately. |

### Which dates should I use?

Any complete historical window is useful for practice. Under Target, choose the last included day in UTC. Studio shows the inclusive start and end dates. For example, 28 days ending 29 December 2026 span 2–29 December. For a current proposal, prefer the latest complete, representative period with finalised telemetry. Move the end earlier if logs arrive late. Include traffic peaks, quiet periods and incidents. Examine changes in architecture or customer mix.

The default guidance is recent through 7 days, check for changes through 30 days, historical baseline through 90 days and historical analysis thereafter. Edit these project-level cutoffs under Date guidance. They are teaching choices. Leaving dates blank, using old windows or supplying hypothetical counts still permits simulation. Future dates cannot be confirmed as observations.

### Optional evidence and design snapshots

The calculator uses manually entered inputs. Confirm the source only after checking a referenced dashboard or query. Changing the measurement definition, service, journey or period retires old measurements. Switching indicator or method preserves separate drafts. Previous counts may be viewed for reference.

Record draft review stores a local snapshot of the objective, service details, target, period, evidence, alert settings, contract assumptions and policy. Historical records imported from previous versions may have only metadata. The default review reminder is 90 days, separate from measurement age. Editing counts or material settings returns the design to Draft. Simulating different incidents does not change the review. All policy outcomes are exercises. The tool has no live telemetry, identity checks, deployment controls or authority to determine contractual compliance.

## Try the checkout incident

1. Start with Availability. The example counts each valid checkout request once. It records 250 bad events in one million requests over 30 days. A 99.9% target allows 1,000.
2. Open Incident lab. A 10-minute event at 10 requests/s with 25% affected and half of those failing produces 750 extra failures. The SLO holds at its exact boundary.
3. Select Checkout replay. Linear recovery over another 2.667 minutes adds approximately 100 more failures. The SLI falls to 99.89%, budget consumption reaches 110% and the comparable 99.8% example SLA holds.
4. Reduce detection to one minute. Compare how much damage that avoids and whether it prevents a breach. Try a faster mitigation too.
5. Open Design review. Inspect historical misses for Latency and sparse alert evidence for Correctness. In Designer → Alerts → Backtest minute counts, try the sample or paste your own counts.
6. Export Markdown for discussion and JSON for editing. Project → Create new service replaces the one local draft. Export before replacing it. On file URLs, browser storage availability varies. Import Studio 2.x JSON. Reconfirm SLA alignment before comparing. V2.5 uses a separate local draft. When available on the same origin, it reads a v2.4 or v2.3 draft on first launch and leaves the older copy intact. Both exports include review history. JSON also includes inactive drafts. Inspect exports for sensitive details.

## Review changes

See [CHANGES.md](CHANGES.md) for reproducible cases. Studio includes the following planning safeguards.

- Set a minimum event count under Alerts. The default of ten is an editable modelling choice. The incident and the short lookback must each meet it. Each simulated lookback needs at least one expected failure before reporting a threshold crossing. A historical backtest uses actual counts independently of this simulation floor.
- Measurement type and accounting method have separate drafts. New combinations require explicit inputs. Evidence checks catch likely inconsistencies using template comparisons and text heuristics. They cannot verify the underlying signal.
- SLA alignment must be reconfirmed after a measurement boundary changes. Different windows require independent evidence.
- Fractional allowance applies when no whole failure remains but the exact allowance is positive. Policy defaults to review, with an optional conservative pause.

## Measurement assumptions

- Use real telemetry and historical windows with matching scope before adopting any target. Template values, policies, thresholds and commitments are examples. Missing telemetry must be handled outside this planning tool.
- An event ratio counts good eligible outcomes. A good-minute ratio weights each minute equally. Continuous time uses unavailable seconds. All windows here are rolling. No request-to-downtime conversion is implied.
- Whole failures round down. Signed remaining budget uses the unrounded allowance. A positive fractional allowance can still leave no room for another whole failure. Finite display precision may round a ratio at the boundary. Compliance uses scaled integer comparisons.
- The lab holds the denominator fixed and reclassifies good outcomes. It assumes constant traffic during detection and mitigation followed by linear recovery. It estimates peak burn and constant-peak exhaustion, not time to recover the rolling budget. A real recovery forecast requires expiring event history and future traffic. The simulator models one objective at a time. No inference about other indicators or safe release approval follows.
- The sample paging and ticket windows start at 60, 360 and 4320 minutes. Each long window is capped at floor(period minutes × selected budget share) so its burn threshold stays at least 1×. The short window is about one twelfth. This adaptation is specific to Studio. Budget-share estimates assume steady volume. A single sparse outcome can distort alerts.
- Lab signals assume healthy pre-incident lookbacks and constant event rate, evaluated each minute. When incident plus full lookback does not fit the available volume, the result says Check volume. Historical backtesting uses actual ratios over paired complete windows, counts matching minutes before suppression, and marks empty pairs unknown. Provide contiguous rows without missing minutes. Data stays in the dialog.
- Contract comparison requires identical accounting, dates, exclusions and scope. The credit calculator is hypothetical and does not determine eligibility. Review language with responsible stakeholders.
- The automated review is a collection of field and numerical checks. It cannot establish that an indicator is instrumented correctly. Markdown and JSON contain user-entered text. Review before sharing and avoid sensitive data.

## Develop and publish

Edit shell.html, model.js and view.js. Practice cases, explanations and the quiz live in learning.js and learning.css. The lesson uses pizza.html, pizza.css, pizza.js and reliability-by-the-slice.png. The build embeds the original PNG into index.html for offline use. Run `node build.mjs` to regenerate index.html and `node test.mjs` for simulated UI and calculation checks. Node 22+ recommended. For optional browser tests install Playwright for Python, run `python -m playwright install chromium`, then `python browser-test.py`. The included GitHub Actions workflow runs both test suites on pushes and pull requests.

To publish, unpack at repository root including the hidden .github directory. Commit the built index.html to main. Select Settings → Pages → Deploy from a branch → main → /(root). Keep the http/ directory beside index.html for the HTTP Explorer links. [Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). SLO Studio is distributed under the [MIT License](LICENSE).

## Further reading

- [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/)
- [Google SRE Workbook — Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- [Google SRE Workbook — Error budget policy](https://sre.google/workbook/error-budget-policy/)
- [Google SRE Workbook — Canarying releases](https://sre.google/workbook/canarying-releases/)
- [LinkedIn Engineering — Overload handling](https://www.linkedin.com/blog/engineering/infrastructure/hodor-overload-scenarios-and-the-evolution-of-their-detection-a)
- [AWS — Service level objectives](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html)

