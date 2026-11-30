# How KrayaSetu decides which maintenance jobs share a possession

*Draft post — publish to dev.to, Hashnode or GitHub Discussions, then link it from the portfolio.*

---

Indian Railways has to close track to fix it. Every closure — a *possession* — costs
capacity on a corridor, so the useful question is not "when can we fix this?" but
"which of these forty jobs can be fixed during the same closure?"

KrayaSetu answers that with a constraint program. Here is the shape of it.

## 1. Candidate bundles, not raw requests

Fifty fracture repairs spread along a corridor are not fifty independent decisions.
DBSCAN over chainage groups neighbouring defects, and NetworkX gives me the corridor
graph so "same line, adjacent sections" is a graph query rather than a string
comparison. The output is a smaller set of *candidate bundles*, each with a duration
estimate and a set of sections it occupies.

Doing this before the solver matters: it shrinks the search space by an order of
magnitude, and it lets the estimate — a P80 duration from an XGBoost regressor, not
an optimistic average — be attached to something the solver can actually schedule.

## 2. Five-minute slots

Time is discretised into five-minute intervals, because that is the resolution
railway planning actually uses. Finer slots multiply variables for no operational
gain; coarser slots make the schedule lie about travel time.

## 3. The constraints

For each candidate bundle, the model enforces:

- one possession window per bundle, spanning its slots;
- no two bundles occupying the same block section in the same slot;
- crew and plant capacity, counted per slot rather than per day;
- precedence between jobs that must happen in order;
- travel legs between successive jobs assigned to the same crew;
- headway around train movements, since the corridor is not closed for the whole day.

Feasibility is the solver's job. Nothing upstream is allowed to declare a plan legal —
the ML estimates feed parameters, not verdicts.

## 4. A two-pass objective

The objective is lexicographic, not weighted. Pass one maximises scheduled criticality;
pass two optimises the rest. The reason is that a weighted sum forces me to state what
a safety-critical repair is worth in the same units as an hour of delay, and then
silently trades one against the other. Two passes keep the priority explicit and
reviewable.

## 5. When it doesn't finish

Eight seconds, eight workers, seed 42. If CP-SAT hits the limit or proves infeasibility,
a greedy heuristic produces a plan and the response records
`FALLBACK_HEURISTIC` — the dashboard shows that in a banner, because an operator
deserves to know which engine wrote the schedule in front of them. Work that is dropped
comes back with reason codes for the constraint that excluded it, which is the part
controllers actually use: it turns "not scheduled" into an argument they can have.

## What I'd change

The contract between the Python engine and the TypeScript dashboard is hand-mirrored
(`contracts.ts` ↔ Pydantic). It works and it caught real drift, but generating one from
the other would delete the whole category of bug. Next time: schema first, codegen
second, UI third.

---

The full system, dashboard screenshot and the decisions behind it:
**[KrayaSetu case study](https://jatinchoudhary-07.github.io/jatin-portfolio/krayasetu.html)**
