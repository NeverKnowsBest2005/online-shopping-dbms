# Address trigger correction approved during C integration

Date: 2026-12-07, Asia/Shanghai. Target: Member B's trg_address_immutable.

## Reproduction and decision

C imported the unmodified B review DDL in an owned disposable schema. With recipient Alex Demo under utf8mb4_unicode_ci, UPDATE address SET recipient='ALEX DEMO' WHERE address_id=1 succeeded and stored the changed bytes:

```text
ALEX DEMO    414C45582044454D4F
```

The collation considers some case/accent/space variants equal. Therefore B's original null-safe comparison did not fully enforce its stated immutable-value rule. The user explicitly chose byte-exact comparisons rather than retaining the original body and documenting the limitation.

## Minimal implementation difference

For recipient, phone, region, street and postal_code, replace:

```sql
NEW.`recipient` <=> OLD.`recipient`
```

with:

```sql
CAST(NEW.`recipient` AS BINARY) <=> CAST(OLD.`recipient` AS BINARY)
```

The numeric identifier/owner comparisons, trigger timing, event, target and error message remain B's definitions. No column, type, collation, FK, UNIQUE, CHECK, index or view contract is changed by this correction.

The initial regression allowed these five substitutions. Following synchronization the test compares both live trigger definitions directly, without replacements. Additional actual UPDATE probes cover ordinary field/owner changes, case, accent and trailing-space variants, no-op updates and replacement insertion.

## B handoff

Completed by B. See [the integrated model and tooling notes](../member-b/C-integration.md).
