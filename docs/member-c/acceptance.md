# Member C acceptance

The current team baseline includes Product CRUD and administrator reports. The database and user module are ready for the course demonstration. [Installation](setup.md) · [English talk and demo](demo.md) · [Verification](validation.md) · [Team handoff](handoff.md)

| Area | Verified outcome |
| --- | --- |
| Installation | MySQL 8.0.46 imported the canonical script and the guarded installer on separate empty instances. The installer stopped on a duplicate database name. No shared installation was changed. |
| Design | Ten principal entities plus order_item give 11 base tables, 64 columns, 11 primary keys, 14 foreign keys, seven additional UNIQUE constraints, twelve CHECKs, seven workload indexes, two views and one trigger. ALTER adds primary keys before nine AUTO_INCREMENT columns. |
| Ownership | Order → Address → User and Complaint → Order Item → Order → Address reconstruct the original owners. B's selected trigger is synchronized. Order–Payment is 1:0..1. |
| Fixtures | All 137 rows, payment totals, complaint timing and all nine baseline reports were checked. Each table has at least ten rows. |
| Accounts | English registration, login, account and sign-out were exercised against real MySQL. Password changes invalidate old sessions. Rejected sign-outs omit account data. |
| Integration | [100 tests](final-test-results.txt) passed with zero skips. B's 50 authoring and contract tests passed separately. Earlier captures have their own [version index](screenshots/README.md). |
| Packaging | The overlay uses team base 95d21c5. The separate Product correction is already in that base. Rebuild from committed bytes using tools/package_member_c.py. |

The course scope includes one CRUD entity. Checkout, payment processing and complaint submission remain optional future work. The installation scripts do not migrate existing data. The group leader owns the combined submission.
