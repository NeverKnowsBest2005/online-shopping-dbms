# Member C database and user module

Start with [the two-and-a-half-minute demonstration](demo.md) and its [read-only queries](demo.sql). Use [the fresh installer](../../sql/install_fresh.sql) from the repository root for a new instance. The fresh-install schema is sql/online_shopping.sql (online_shopping): 11 tables, 64 columns, 14 FKs and 137 fictional fixtures. The English PHP module shares authentication with Products and Reports.

| Material | Location |
| --- | --- |
| Installation and demo mode | [Setup](setup.md) |
| Selected fields, keys, cardinalities and indexes | [Schema](schema.md) |
| Adopted dependencies and request-authorization boundary | [Normalization](normalization.md) |
| Approved binary-comparison correction for B | [Trigger correction](trigger-correction.md) |
| D/E/B/A reuse and remaining work | [Handoff](handoff.md) |
| English report contribution | [Report section](report-section.md) |
| Current result and reproduction | [Validation](validation.md), [raw 100-test output](final-test-results.txt) |
| Acceptance and PR scope | [Acceptance](acceptance.md), [PR summary](PR.md) |
| Review/source checks | [Review](review.md), [source checks](source-checks.txt) |
| Current and dated screenshots | [Screenshot index](screenshots/README.md) |
| Genuine MySQL output | [Inventory](evidence/mysql-selected-inventory.txt), [all metadata](evidence/mysql-all-metadata.txt) |
| Former 67-column acceptance | [Dated history](history/2026-12-03/README.md) |

B's models and E's reports are present in the team repository and preserved. E's complete query results are checked unchanged. D's historical home/admin/data-access code remains behind the temporary route block until it is adapted to the selected model. This C integration supplies a tested schema and authentication module, not a completed shopping transaction system or a shared-database migration.
