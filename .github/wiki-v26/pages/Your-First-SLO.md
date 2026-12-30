# Design your first SLO

From [Home](https://securemaddy.github.io/slo-studio/), select **Help me design my first SLO**. Try these answers for a fictional service.

1. **Describe your API.** The Inventory API lets a shopper check stock before checkout. An unavailable lookup prevents the shopper from deciding whether to order.
2. **Choose the outcome.** Select **Successful service responses**. Count every valid production lookup at the gateway once per attempt. A valid in-stock or out-of-stock reply is good. Count timeouts, server failures and overload rejections as bad.
3. **Plan measurement.** Choose gateway logs. Join request starts to final outcomes by request ID, exclude tagged load tests, and compare the total with an independent ingress counter. An unresolved telemetry gap means coverage is uncertain.
4. **Explore a target.** Choose **Use fictional counts** and load 100,000 attempts with 100 bad. Try 99.9% over 28 days. The result should say **At limit**. If you lack data and just want a plan, choose **No measurements yet** and leave the target blank.
5. **Review your draft.** Check the population and failure rule. Choose **Open draft in designer**. Back up an existing project if prompted. Add a rationale, discuss alert ownership and export Markdown for review.

A candidate objective for this exercise is “Over each rolling 28-day window, at least 99.9% of eligible inventory lookups return a valid stock response.” Check correctness against a separate inventory record if the business needs a guarantee about stock accuracy.

**Before adopting it** — Ask which customers could be hidden by the overall rate and which historical windows would have missed the target.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
