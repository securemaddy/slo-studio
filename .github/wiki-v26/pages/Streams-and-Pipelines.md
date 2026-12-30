# Streaming and batch pipelines

## Kafka delivery latency

Open **Browse service examples → Kafka streaming**. Measure the time from producer acknowledgement to the completed destination write. Count unique acknowledged IDs whose two-second deadline has elapsed. A missing write after the deadline is late when the source and destination records are complete. Gaps in the source or clock problems need investigation.

At 99.9% over 30 million events, the allowance is 30,000. The baseline already has 14,000 late events.

| Affected traffic in Incident lab | Additional late events | Total late | Over budget |
| ---: | ---: | ---: | ---: |
| 20% | 16,200 | 30,200 | 200 |
| 40% | 32,400 | 46,400 | 16,400 |

Keep other inputs unchanged. Consumer lag can help diagnose the slowdown. The joined timestamps establish the delivery experience.

## EMR / Spark freshness

Choose **EMR / Spark pipeline**. Once an hour, query the latest complete published partition. It passes if its age is at most 75 minutes. The exercise counts a missed check as bad.

Over 30 days there are 720 checks and two failures. At 99.5%, three whole failures fit. Raise the goal to 99.9% and no whole failure fits. Even one missed check breaches that goal.

Decide whether users need timely reports, complete records or both. A successful retry can arrive after a reporting deadline.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
