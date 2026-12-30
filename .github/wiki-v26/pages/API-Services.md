# API and application services

A shopper sees a stock response quickly, but the warehouse has already sold the last item. What would your current SLI say?

| User concern | Good outcome | Evidence |
| --- | --- | --- |
| Availability | Valid reply to an eligible lookup, including a genuine out-of-stock result | Ingress attempts and final outcomes |
| Latency | Successful reply within 300 ms of ingress, with timeouts counted as bad in this example | Request-level durations with outcome |
| Correctness | Reply agrees with the authoritative stock record at the agreed point in time | Time-aligned comparison with inventory records |

Use **Add objective** for separate goals. For a joint target, require each good attempt to meet every condition. Multiplying independent dashboard percentages can misstate the joint result.

## Compare targets

Use [the guided design](Your-First-SLO) with 100,000 fictional attempts and 100 failures over 28 days.

| Candidate | Allowed failures | Remaining budget |
| --- | ---: | ---: |
| 99% | 1,000 | 90% |
| 99.9% | 100 | 0% |
| 99.95% | 50 | −100% |
| 99.99% | 10 | −900% |

All rows have the same 99.9% SLI. A tighter target changes the allowance. Ask which customer harm would justify the extra engineering effort, then compare with representative history.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
