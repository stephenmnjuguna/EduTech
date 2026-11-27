# Engineering log

## 2026-11-27 · Repair Batch 02

- Replaced the missing homepage preview and temporary commented calls with four directly linked activities. Pathways are starting points a learner can choose in any order.
- Selected deterministic local evaluation so the same input produces an inspectable explanation. Each activity runs in its own form. A changed answer clears prior feedback.
- Kept the course library and staff routes intact. The homepage has its own metadata, lightweight illustration and navigation. The root layout supports key-free rendering. Post-auth can complete the existing no-key redirect on the server.
- Added a separate loading state for dashboard statistics and regression coverage for unavailable data, measured lesson counts, unassessed competencies and unauthorized responses.
- Deferred learner artifacts and independent infrastructure pending identity and access design. The original license and package identifiers continue to apply.

See the [batch handover](REPAIR_BATCH_02_HANDOVER.md) for commands, observed results and open work.
