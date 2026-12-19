# Engineering review after team integration

Keep the current PHP, mysqli and MySQL implementation. The shared authentication gate already supplies identity and refreshed roles to the two protected modules. The selected 3NF model supports the required joins. Replacing the framework or changing the schema would add migration work without improving the course demonstration.

| Boundary | Resolution or remaining limit |
| --- | --- |
| Existing or partial database | Use the CLI installer with stop-on-error. The canonical script alone permits an existing database. DDL can leave partial state after a later error. |
| Password rotation and automatic rehash | Compare the old stored hash byte for byte during updates, record the new credential version and reject stale sessions. Login requires successful session rotation. |
| Identity and method checks | Reject malformed identity responses before a test mutation. Restrict profile reads to GET and HEAD. Invalid logout submissions render no private account data. |
| Input and localization | Reject NUL and line breaks in passwords, avoid stripping username controls, avoid silent password truncation and give English feedback on the account forms. Native prompts on other modules can still depend on browser language. |
| Data integrity | The trigger protects Address updates. FKs alone cannot prevent an authorized SQL writer from reassigning an order address or changing a historical line. Cross-table totals, category cycles, nonblank payment references, stock transitions and immutable finalized lines require application rules in any future checkout implementation. A line total may exceed DECIMAL(12,2) payment capacity. Reject out-of-range totals before committing. |
| Operational scope | Per-IP file locking is appropriate for this single-host course demo. Shared networks can share a limit. Use separate session storage per installation. No load or multi-host certification is implied. |

See [current validation](validation.md) for the real runs and earlier failures.

## Earlier review through PR #6


The earlier full authentication/database audit is preserved under history/2026-12-03/review.md. This follow-up is scoped to the merged B checklist and existing team contributions.

| Review point | Resolution / evidence |
| --- | --- |
| Selected schema differs from deployed fresh-install SQL | Remove three fields and dependent constraints; exact live B metadata comparison confirms the selected types, defaults, key/action definitions, CHECKs and workload indexes. |
| Ownership copies disappear | Preserve every fixture and reconstruct all twelve order buyers and ten complaint order/author pairs through required parent joins. The summary view retains derived buyer_id. |
| Old tests assume stored buyer/composite FKs | Adapt those probes while retaining every original method; do not claim an FK authenticates a request. |
| B trigger's collation equality permits changed bytes | Reproduced an accepted case-only UPDATE on the original body; user approved five binary string comparisons. Ordinary/case/accent/space changes, no-op and replacement behavior are regression tested. B synchronization remains explicit. |
| E compatibility after schema projection | Execute E's unchanged batch and compare complete headers/rows/order with its committed baseline; also inspect the existing receipt page in the browser. |
| Earlier 54-test evidence is stale for this schema | Archive it as dated history, run 62 tests on a new real instance and add current screenshots/transcripts. |
| Old packaging base would collect teammates' files | Use the B/E-integrated base and an explicit C snapshot allowlist; verify a separate follow-up patch and protect B/E/D files. |
| Existing installations may contain real data | Supply a fresh-install script and migration prerequisites; do not reset or migrate any shared installation. |

Current validation: 62 tests passed without skips, full PHP/JS/Python checks and actual browser evidence. The previous user/auth security mechanisms and CSS remain unchanged. Scope boundaries and remaining B/D work are recorded in acceptance.md and handoff.md.

A fresh read-only final review found no blocking or Important issue. It independently compared the 125 literal fixture rows across ten tables, the unchanged payment-generating SELECT, both views, the five approved trigger substitutions and package scope. Its Minor installation-privilege finding was checked against the official MySQL manual and corrected in setup/root README: a qualified DBA may be required under binary logging; the Web account receives no SUPER privilege. The reviewer did not run mutating tests; the main implementer ran the actual 62-test and archive/patch checks.

Final runner follow-up: the Windows monitor could leave a serving child alive after failure. An intermediate cross-connection SQL shutdown approach was rejected in review and was never committed or published. The final implementation uses Windows --no-monitor and stops only owned Popen handles, including first-identity-query failure. Three actual lifecycle scenarios closed all ports; a read-only re-review found no blocking issue. The business SQL/auth/UI and the recorded 62-test result remain unchanged.
