# Error budgets and burn rates

Open **Walk through Checkout → Show calculation**. The 30-day example has 1,000,000 eligible requests, 250 bad requests and a 99.9% target.

| Calculation | Result |
| --- | ---: |
| Good requests divided by eligible requests | 999,750 / 1,000,000 = 99.975% |
| Allowed bad fraction | 1 − 0.999 = 0.001 |
| Exact error allowance | 1,000,000 × 0.001 = 1,000 requests |
| Budget consumed | 250 / 1,000 = 25% |
| Budget remaining | 75%, or 750 requests |

For discrete events or minutes, round the allowance down when asking how many whole failures fit. Use the exact allowance for the remaining percentage. Negative remaining budget means the allowance was exceeded.

## How quickly are we spending it?

Burn rate is the bad fraction over the chosen lookback divided by the allowed bad fraction. At a 99.9% SLO, a recent 1% bad rate burns at 10×. At 1× sustained over the entire objective window, the service would use the full budget.

Choose **Alerts**. The 30-day example pairs 1 hour with 5 minutes at 14.4×, 6 hours with 30 minutes at 6×, and 3 days with 6 hours at 1×. Both lookbacks in a pair must exceed the threshold. Studio adjusts these examples for different periods and settings.

Use **Backtest minute counts** to inspect actual contiguous minute totals. Empty windows can be unknown. Check low-traffic behavior before choosing a paging threshold. A traffic-weighted budget cannot be translated directly into minutes of downtime.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
