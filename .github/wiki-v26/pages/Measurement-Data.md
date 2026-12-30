# Choose the right measurement data

| What you have | Guided choice | What to do |
| --- | --- | --- |
| No counts yet | No measurements yet | Save an instrumentation plan. Leave the budget pending. |
| A hypothetical workload | Use fictional counts | Test the consequences of different targets. |
| Historical measurements | I have historical counts | Select a real source, enter matching counts and check complete coverage. |

## Pick the dates

Use the last fully ingested UTC day before today. For example, 28 days ending 29 December 2026 cover 2–29 December inclusive. Query from 2 December at 00:00 UTC up to, but excluding, 30 December at 00:00 UTC. If the final day is still arriving, move the whole window back.

Include busy periods and incidents. Compare several windows with the same definition. Overlapping rolling windows can contain the same incident multiple times.

## Check the counts

1. Use one boundary, scope and retry rule for numerator and denominator. Count failures that never reached the application where the user journey requires it.
2. Reconcile eligible totals with an independent source. Zero eligible traffic yields an undefined event ratio. Missing logs leave the result unknown.
3. In the advanced designer, select **Observed** before entering counts. Set the end date, then choose **Complete** only when supported. Record a query reference and use **Confirm source** after checking it.
4. Changes to the definition, data mode or window can set measurements aside. Recheck coverage after changing the date.

A source confirmation records your assessment. Studio cannot inspect the telemetry. Use aggregate counts and omit credentials, customer identifiers and sensitive URLs.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
