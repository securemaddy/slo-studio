# SLO Studio v2.6 field guide

[Open SLO Studio](https://securemaddy.github.io/slo-studio/) · [Printable usage guide](https://github.com/securemaddy/slo-studio/blob/main/USER-GUIDE.md) · [Report a problem](https://github.com/securemaddy/slo-studio/issues)

What should someone be able to do with your service, and how often must it work? Start with one user task. The examples here use fictional measurements. You can leave with a measurement plan even if you have no data.

| What would you like to do? | Start here |
| --- | --- |
| Learn the terminology | [Getting started](Getting-Started) · [SLI, SLO, error budget and SLA](Reliability-Basics) |
| Design a service objective | [Your first SLO](Your-First-SLO) · [Choose measurement data](Measurement-Data) |
| Try a service like yours | [APIs](API-Services) · [Kubernetes](Kubernetes-Platforms) · [Kafka and Spark](Streams-and-Pipelines) |
| Explore a failure | [Budget and burn rate](Error-Budgets) · [Replay an incident](Incident-Simulation) |
| Check a proposal | [Design pitfalls](Design-Pitfalls) · [Frequently asked questions](FAQ) |
| Go deeper | [SRE references](SRE-References) · [Contribute](Contributing-to-Studio) · [History and roadmap](Release-History) |

**First exercise** — Open **Walk through Checkout**. Can you explain why 250 failed requests leave 75% of the budget? Check your reasoning in **Show calculation**, then try [the incident replay](Incident-Simulation).

Studio runs in the browser. Your team supplies the evidence and decides which objectives to adopt. Keep a JSON backup before replacing a local draft.
