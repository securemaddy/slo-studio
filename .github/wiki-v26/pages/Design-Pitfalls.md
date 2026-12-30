# Review a proposed SLO

Ask the service owner to explain one example that passes and one that fails. Then work through these checks.

| Common mistake | Question to ask | Improvement |
| --- | --- | --- |
| Counting only completed requests | Where did timeouts go? | Count eligible starts and join outcomes. |
| Treating every HTTP 200 as good | Can an empty or incorrect reply still return 200? | Verify the business outcome independently. |
| Averaging daily percentages | Did each day have the same volume? | For an event SLI, divide summed good counts by summed eligible counts. |
| Ignoring a telemetry outage | Who can verify the missing interval? | Flag uncertainty and reconcile with another source. |
| Picking four nines by habit | What does one more failure do at our volume? | Compare whole allowances and historical misses. |
| Treating a global rate as universal | Did one tenant or zone suffer most failures? | Check critical segments alongside the aggregate. |
| Comparing different SLA windows | Are time zones, populations and exclusions identical? | Use independent contract evidence when they differ. |

In **Design review**, follow each finding to its settings. On **Target**, use **Record draft review** to capture a local snapshot. Identify the owner, exceptions, recovery criteria and next review date before adopting a policy.

---

[Guide index](SLO-Studio-Guide) · [Open Studio](https://securemaddy.github.io/slo-studio/)
