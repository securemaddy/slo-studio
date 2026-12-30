# How to use SLO Studio

## First SLO? Use the API assistant

From Home, choose **Guide me through my first SLO**. Describe the API and the user task, define successes and failures, select or plan the measurement source, choose evidence and an optional candidate target, then review and open the proposal in the advanced designer. A missing measurement source is a valid starting point: choose **No measurements yet** to create a plan without fabricating counts. Choose fictional counts for practice; choose observed counts only for a completed UTC window with explicitly complete coverage. Unknown or incomplete coverage does not count as healthy. A self-reviewed draft is not a production approval. Use the advanced designer for non-API services.



[Launch SLO Studio](https://securemaddy.github.io/slo-studio/) · [Repository README](README.md)

SLO Studio helps SREs, developers, platform engineers and service owners learn how to define reliability objectives and compare trade-offs before applying them to a service. It runs in your browser. All examples are fictional. You can also enter representative historical measurements or hypothetical counts from your own service.

## Choose a starting point

When you open the application, Home offers **Learn reliability engineering**, **Design my SLO** and **Experiment with reliability**.

- New to SRE? Start with Learn with pizza, then select Explore Checkout calculation to inspect the baseline error budget before simulating an incident. Take the quiz when ready.
- Already have a service in mind? Select Design a service or resume your current draft.
- Testing a scenario? Use Browse service examples or Try the incident lab. The latter opens a temporary Checkout API practice session without replacing your draft.

In the workspace, follow the **Design path** from Service details to Define SLI, SLO & budget, SLA, Alerts, Policy, Simulate and Review. The highlighted step shows your current location. Previous and Next step controls describe what you should achieve. Field-level examples are hints, not measured values. You can jump between steps, leave the SLA blank if it does not apply, and return to Home without clearing your work.

On Home, Guided walkthrough introduces the complete design sequence. The Target section explains observed, historical and illustrative inputs. Existing custom drafts can be backed up directly before confirming replacement.

## 1. Learn the four concepts

Select **Learn with pizza**. Move the slider or try the preset numbers of late deliveries.

| Concept | Question it answers | Pizza example |
| --- | --- | --- |
| SLI | What did we actually measure? | Percentage of orders delivered on time |
| SLO | What reliability level do we aim for? | At least 98% delivered on time |
| Error budget | How much failure fits within the target? | Up to two late orders out of 100 |
| SLA | What did we promise customers, including a remedy? | A fictional 95% on-time commitment and credit |

Try three late orders. The SLI is 97%, so the 98% internal target is missed while the 95% promise is met. Try six late orders to see both thresholds missed.

## 2. Explore a worked example

Select **Service examples → Checkout API**, then choose the **Availability** objective. The example supplies a fictional service, measurement definition and baseline.

| Input | Example |
| --- | --- |
| Critical user journey | Successfully complete a purchase |
| Measurement type | Availability |
| Accounting method | Events |
| SLO | 99.9% |
| Rolling period | 30 days |
| Eligible requests | 1,000,000 |
| Bad requests | 250 |
| Optional comparable SLA | 99.8% |

On **Designer → Target**, review the budget card and select **Show calculation**.

| Calculated result | Value |
| --- | ---: |
| Good requests | 999,750 |
| SLI | 99.975% |
| Allowed bad requests | 1,000 |
| Remaining bad requests | 750 |
| Remaining budget | 75% |
| SLO / SLA scenario | Both met |

Change the target to 99.99% to see how a stricter goal reduces the allowance. Restore 99.9% before proceeding. Practice changes are temporary. Select **Return to draft** to restore your original work, or export a copy before leaving the example.

## 3. Design an objective for your service

Select **Design a service**, fill in service name, owner, critical user journey, dependencies and customer impact, then select **Save service**. This replaces the current local draft, so export it first if you need to keep it.

Open **Designer → Measurement**. Name the objective and select a type that matches the user outcome.

| Indicator | When to use it |
| --- | --- |
| Availability | Successful eligible requests or reachable service |
| Latency | Responses completed within a meaningful threshold |
| Correctness | Accurate results, settlement or completed operations |
| Freshness | Data available within an acceptable age |
| Composite | The same attempt must satisfy multiple requirements |
| Custom | A measurable outcome outside the provided types |

Choose the accounting method deliberately.

| Method | Example population |
| --- | --- |
| Events | Eligible calls, jobs, transfers or scheduled checks |
| Good minutes | Each minute satisfying a defined pass condition |
| Continuous time | Elapsed service time, with unavailable seconds |

Write the good-outcome definition, eligible population, telemetry source, evidence method, exclusions and missing-data treatment. Count each eligible outcome once and include applicable failures in the denominator. For latency, make the threshold and treatment of failed requests explicit. For a composite indicator, evaluate the conditions on the same eligible attempt.

Use **Add objective** for other user-facing outcomes. One service may need availability, latency and correctness objectives with distinct targets.

## 4. Set the SLO and measurement window

Open **Target**. Pick a meaningful target based on customer needs, business impact and historical results. Start with a 30-day or 28-day rolling window if appropriate. Enter the eligible and bad counts, or the elapsed unavailable time or bad-minute count as appropriate to the accounting method.

For a current design, choose the last complete UTC day for which the telemetry has arrived. Include peak, quiet and incident periods. Comparable historical windows and synthetic counts also work for exercises. Do not mix dissimilar scopes or observation periods.

If using real data, record a dashboard or query reference and confirm the source only after checking it. Enter a target rationale and an improvement plan where necessary.

Select **Show calculation**. Check the SLI, allowed errors, consumed budget and remaining budget. An event-based budget gives a count, and good-minute and continuous-time budgets represent different time accounting. Do not infer outage duration from request failures without traffic evidence.

## 5. Add the SLA if there is a customer commitment

Open **SLA**. Leave the external target blank when none applies. If an agreement exists, fill in the commitment, scope, calendar, exclusions, source and consequences.

Confirm that the measurement basis matches the SLO before comparing results. If the contractual calendar or exclusions differ, obtain a separate measurement. An SLA scenario in Studio cannot establish legal compliance or service-credit eligibility.

## 6. Explore alerting and release policy

Open **Alerts** to see paired burn-rate windows. The editable budget shares are modelling defaults. A 30-day, 99.9% objective with the example shares illustrates fast page (14.4×), slow page (6×) and ticket (1×). Both windows in a pair must exceed its threshold for a modelled match. Studio adapts windows for other period and budget-share choices.

For event objectives, select **Backtest minute counts**. Try the sample or supply complete, contiguous per-minute eligible and bad counts. Inspect sparse or unknown results and validate the candidate alert with real traffic before implementing it.

Open **Policy**. Describe the actions at low or exhausted budget, permitted exceptions and the conditions for resuming changes. Include service-owner approval, recovery checks, canary evidence and rollback readiness. Studio estimates a policy outcome for discussion.

## 7. Simulate an incident and improve the response

Return to the Checkout API example with its original 99.9% target, 250 bad requests and one million eligible requests. Open **Incident lab → Checkout replay**.

| Incident input | Value |
| --- | ---: |
| Events per second | 10 |
| Affected traffic | 25% |
| Failure rate among affected traffic | 50% |
| Detection | 2 minutes |
| Mitigation | 8 minutes |
| Recovery | Approximately 2.667 minutes |

The projection reclassifies previously good outcomes as failures within the fixed window. It adds approximately 850 failed requests, making 1,100 total bad requests. The projected SLI is 99.89%, and the remaining budget is −10%.

Now reduce detection to one minute and mitigation to seven minutes, leaving the recovery setting unchanged. Additional bad requests fall to approximately 700. Total bad requests fall to 950, leaving 5% of the allowance. Open **Show calculation** to understand the difference. Review the modelled peak burn rate and timing of alert matches when the sample is sufficient.

For good-minute or continuous-time objectives, enter additional failed minutes or unavailable seconds directly.

Treat these outcomes as illustrative scenarios. Constant traffic, linear recovery and a fixed denominator simplify the exercise. Dates when old failures leave a rolling window and future traffic volume are needed to forecast actual budget recovery.

## 8. Review, export and repeat

Open **Design review** to compare objectives, inspect the checks and follow any finding back to its settings. Verify the underlying instrument, historical evidence and agreement terms with owners. Automated checks are prompts for review.

For a custom design, **Target → Mark design as reviewed** creates a local revision snapshot. It does not grant production approval.

Select **Export → Markdown** for review discussions or **Project JSON** for reusing the design. Inspect contents for sensitive information before sharing. Select **Project → Validate JSON** to reopen and review a saved file. Imported evidence requires reconfirmation.

The browser keeps one local project draft when local storage is available. Export it before replacing a service or clearing browser storage. No accounts or external telemetry connections are required.

## Explore further

- Try the bank correctness, Kubernetes good-minute, Kafka latency, EMR/Spark freshness and AI inference examples to learn different accounting and reliability trade-offs.
- Select **Common myths** to avoid frequent errors.
- Take the five-question **Quiz** and review the explanation of each choice.

The goal is to leave with a defensible SLI definition, a justified SLO, an understood error budget, candidate alerts and a proposed response policy for stakeholder discussion. Review the [SRE references and measurement assumptions](README.md#measurement-assumptions) before using the results in a production design.

