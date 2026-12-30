# Replay a checkout incident

Start from **Walk through Checkout → Incident lab → Checkout replay**. Check that the target is 99.9% and the baseline is 250 bad requests in one million. Keep traffic at 10 requests per second with 25% affected and half of those failing.

| Response | Detection | Mitigation | Recovery | Extra failures | Remaining budget |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original replay | 2 min | 8 min | 2.667 min | 850 | −10% |
| Faster response | 1 min | 7 min | 2.667 min | 700 | 5% |

The peak adds 10 × 0.25 × 0.50 = 1.25 failures per second. Ten minutes at peak add 750 failures. During linear recovery, the average rate is half the peak, adding about 100 more. The original total reaches 1,100 failures, or a 99.89% SLI. Saving two minutes avoids 150 failures.

**Try it** — Change only detection first. One minute saved avoids 75 failures, leaving 1,025 total. Is faster detection alone enough?

The lab keeps the denominator fixed and reclassifies previously good requests. Actual traffic, overlapping failures and events leaving a rolling window can change the outcome. Use this exercise to discuss detection and rollback priorities. Release decisions belong to the service owner and the agreed budget policy.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
