# Kubernetes platform reliability

Open **Browse service examples → Kubernetes platform**. A developer needs to schedule a workload in every supported zone. The example uses a synthetic deployment probe as a proxy for that experience.

- Every UTC minute, create a test pod in each of three zones.
- A minute is good if all three pods reach Ready before the minute ends. Multiple failing zones still count as one bad minute.
- This exercise treats a missing probe as bad. Monitor the probe runner independently so you can distinguish a broken check from a platform failure.

## Test the boundary

Over 28 days there are 40,320 minutes. A 99.95% target allows 20.16 bad minutes in the calculation, so at most 20 whole minutes can fail.

| Additional failed minutes in Incident lab | Total including the six existing failures | Result |
| ---: | ---: | --- |
| 14 | 20 | Meets the target with no whole failure left |
| 15 | 21 | Breaches the target |

The first row still has about 0.79% of the exact budget. The next failed minute would exceed it. A bad minute can include many successful requests.

**Adapt the exercise** — Use **Design a service** and **Good minutes**. Specify which zones, workload classes and deadlines the probe represents. Compare it with actual developer deployment outcomes before relying on it.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
