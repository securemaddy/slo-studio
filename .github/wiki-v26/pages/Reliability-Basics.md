# SLI, SLO, error budget and SLA

Imagine a pizza shop that delivers 97 of 100 orders on time over 30 days. Each eligible delivery gets one vote.

| Term | What it means | Pizza example |
| --- | --- | --- |
| Service level indicator (SLI) | The measured proportion of good outcomes | 97 on time out of 100, or 97% |
| Service level objective (SLO) | The target over a defined window | At least 98% on time over 30 days |
| Error budget | The amount of failure the target allows | Two late deliveries. Three late deliveries consume 150% of the budget |
| Service level agreement (SLA) | A customer agreement specifying commitments and consequences | A fictional credit applies below 95% on time |

With three late orders, the shop missed its internal objective and still met the customer promise. Five late orders meet the promise exactly. Six trigger the fictional credit.

**Translate the example** — Replace orders with valid stock requests and on-time deliveries with successful replies. Decide how to count timeouts, retries and incorrect replies before choosing a percentage.

For a real SLA, check the agreed dates, exclusions, scope, measurement method and remedy. A rolling internal result cannot by itself establish a calendar-month credit.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
