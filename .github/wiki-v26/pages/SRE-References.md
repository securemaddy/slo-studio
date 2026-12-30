# SRE reading guide

Use these sources to check a design assumption. The sample values in Studio are teaching choices. SLO Studio is an independent community project.

| Question | Reading | Exercise |
| --- | --- | --- |
| Which outcome should we count? | [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/) | Write one user-facing outcome and two ways to measure it. Identify what each misses. |
| When should someone be paged? | [Google SRE Workbook — Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) | Compare paired lookbacks against a burst and a sustained failure. |
| What happens after a breach? | [Google SRE Workbook — Example error budget policy](https://sre.google/workbook/error-budget-policy/) | Agree who can grant an exception and what evidence is needed to resume changes. |
| How does overload appear to users? | [LinkedIn Engineering — Hodor](https://www.linkedin.com/blog/engineering/data-management/hodor-detecting-and-addressing-overload-in-linkedin-microservic) | Determine whether rejected requests reach the application logs used in your denominator. |
| How could we implement our SLO in AWS? | [Amazon CloudWatch — Service level objectives](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/omni-monitor-service-reliability-with-slos.html) | Compare the service metric, evaluation period and accounting method with your Studio draft. |

Check [the application source](https://github.com/securemaddy/slo-studio/blob/main/model.js) for Studio-specific rounding, lookback and simulation rules.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
