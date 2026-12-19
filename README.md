# Online Shopping Platform · DBMS Course Project

Shenzhen University database systems course project. Member C's UI, current schema comments and report materials are in English. Product is the team's CRUD entity.

## Current implementation

Member C's database and user module were integrated through [PR #1](https://github.com/Rowanne112/online-shopping-dbms/pull/1). The current database script is **[sql/online_shopping.sql](sql/online_shopping.sql)** and the database name is `online_shopping`.

- Selected 3NF schema from Member B: 11 tables, 64 columns, 14 foreign keys, 11 primary keys, 7 additional UNIQUE constraints and 12 CHECKs. Tables: User, Category, Product, Address, Order, Order Item, Payment, Favorite, Cart, Complaint and Notice.
- Primary keys added with `ALTER TABLE`, followed by `AUTO_INCREMENT`, unique/foreign keys and domain constraints; seven explicit workload indexes, two views and one immutable-address trigger.
- At least ten fictional rows per table, 137 seed rows in total, with fixture coverage for the nine query categories.
- English registration, sign-in, protected account page and CSRF-protected sign-out; prepared statements, password hashing, session controls and cross-session login throttling.

Sign in to open **Your account**. Customers and administrators can use [Products](web/product.php) for the course CRUD demonstration. Administrators can also open [Reports](web/queries.php) for the nine SQL queries. See [Product acceptance](docs/d-acceptance-and-integration.md) and [report examples](docs/member-e/README.md).

The course demonstration uses these routes. `home.php`, `admin.php` and `includes/db_functions.php` retain the historical campus-trade implementation. Their entry routes are temporarily redirected by `auth_check.php` until D adapts their SQL and UI. See the [integration handoff](docs/member-c/handoff.md) before removing that marked block; keep the authentication checks.

## Requirements

| Component | Requirement |
| --- | --- |
| Database | MySQL **8.0.31+**, InnoDB and utf8mb4; native `INTERSECT`/`EXCEPT` are used by fixture checks |
| Backend | PHP **8.1+** with mysqli/mysqlnd |
| Frontend | HTML, CSS, JavaScript and locally bundled Bootstrap 5.3.3 |
| Test runner | Python **3.9+**, plus local MySQL server/client and PHP executables |

Actual acceptance used MySQL 8.0.46, PHP 8.4.28 and Python 3.13. The minimum versions were not separately executed. Bootstrap's [MIT license](web/assets/bootstrap.LICENSE) is included.

## Local setup

Run these commands from the repository root. Detailed environment and integration instructions are in [Member C setup](docs/member-c/setup.md).

### 1. Import the current schema

Use a schema-administration connection with DDL/TRIGGER privileges on a new development database:

```powershell
mysql -u YOUR_SCHEMA_ADMIN -p --default-character-set=utf8mb4 --execute="source sql/install_fresh.sql"
```


Run from the repository root with the MySQL command-line client in batch mode. The [fresh installer](sql/install_fresh.sql) creates the database first and loads the canonical [schema and fixtures](sql/online_shopping.sql). If the database name already exists, even for an empty schema, stop at error 1007. Do not pre-create it or use `--force`. The underlying team script uses `IF NOT EXISTS` and can add tables to an unrelated schema. Run it directly only on a verified new instance.

If binary logging is enabled and log_bin_trust_function_creators=0, a schema account with only database-level DDL/TRIGGER privileges may still encounter error 1419 when creating the trigger. Have an appropriately privileged DBA perform installation; do not grant SUPER to the Web application account or change global trust settings as part of the quickstart. See [MySQL stored-program binary logging](https://dev.mysql.com/doc/refman/8.0/en/stored-programs-logging.html). Inspect partial DDL state after an error before retrying.

The installer targets `online_shopping`. MySQL DDL implicitly commits, so inspect partial state after an interrupted import. `sql/campus_trade.sql` is historical reference and must not be imported for this setup.

### 2. Supply explicit application credentials

Create a dedicated MySQL application account with `SELECT`, `INSERT`, `UPDATE` and `DELETE` privileges on `online_shopping.*`, then copy the configuration example:

```powershell
Copy-Item web/includes/db_config.local.example.php web/includes/db_config.local.php
```

Edit the ignored `db_config.local.php` with that account's real local credentials. The example's username/password are placeholders. Do not edit or commit credentials in the shared `db_config.php`. Alternatively set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in the PHP process environment; environment variables take precedence.

There is no implicit root/empty-password connection. Missing configuration returns a generic 503 response. Production mode also rejects root or an empty database password.

### 3. Start the local course demonstration

```powershell
$env:APP_ENV = 'demo'
New-Item -ItemType Directory -Force .local/sessions | Out-Null
$env:LOGIN_RATE_LIMIT_DIR = Join-Path (Get-Location) '.local/login-rate-limit'
php -d session.save_path=.local/sessions -d display_errors=0 -S 127.0.0.1:8088 -t web
```

Open **http://127.0.0.1:8088/index.php**. Successful sign-in opens `account.php`. Configure the same credentials, mode and private storage when using Apache/phpStudy or another PHP SAPI. PHP's built-in server is for local demonstration only.

Public fictional course accounts require `APP_ENV` to be exactly `demo`:

| Username | Password | State |
| --- | --- | --- |
| `admin` | `admin123` | Active administrator |
| `user1` through `user10` | `u1pass123` | Active customers |
| `frozen` | `Frozen123!` | Frozen; sign-in rejected |

Any other or unset `APP_ENV` uses production behavior, which blocks known public demo passwords and demo-origin sessions. New ordinary registrations work in production mode with proper database credentials. The seed data and public accounts are for coursework, not deployment; keep sessions and rate-limit files outside the web root and use HTTPS for deployment.

For a short live walkthrough see [Member C’s English script](docs/member-c/demo.md) and [read-only demo SQL](docs/member-c/demo.sql). Run the database queries before registering a new account if you plan to compare the seed counts.

## Verification and evidence

The original 24-test baseline and expanded 54-test suite passed before PR #1 on the former schema. They are historical evidence. The current suite covers the selected model, address immutability, account sessions, Product CRUD, report results and test isolation. Desktop/mobile browser checks covered registration, new-account sign-in and access interception after sign-out.

- [Acceptance checklist](docs/member-c/acceptance.md), [raw test output](docs/member-c/final-test-results.txt) and [reproduction/safety details](docs/member-c/validation.md).
- [Screenshot index](docs/member-c/screenshots/README.md) and [recorded MySQL evidence](docs/member-c/evidence/mysql-identity-and-counts.txt). MySQL screenshots transparently display genuine recorded CLI output in a browser.
- `tools/verify_member_c.py` creates a **new owned MySQL instance** and disposable schema before running mutating tests. Use the documented runner with a new instance directory and free nondefault ports; do not point the tests at a shared database or run them directly against the team installation.

## Modeling and team integration

Order–Payment is **1:0..1**: every payment belongs to one order, while an order may have no payment row. All seed orders currently have one payment row. An optional future checkout workflow should create the order header, lines and a pending payment in one transaction.

B's selected 3NF contract is now implemented: Order.buyer_id and Complaint.order_id/complainant_id are removed. Derive buyers through Order -> Address -> User, and complaint ownership through Order Item -> Order -> Address. All Address attributes are immutable on UPDATE; edits insert replacement rows. Any checkout or complaint extension must verify ownership for each request. [B’s selected PDM and review DDL now match the byte-exact trigger](docs/member-c/trigger-correction.md). See the [normalization analysis](docs/member-c/normalization.md) and [schema dictionary](docs/member-c/schema.md).

| Member | Assigned work / next integration step |
| --- | --- |
| A | Requirements and combined English report; reuse the [Member C report materials](docs/member-c/report-section.md) |
| B | Selected 3NF models and byte-exact address trigger synchronized |
| C | Database and user module; [deliverables and handoff](docs/member-c/README.md) |
| D / group leader | Product CRUD merged, presentation and final integration |
| E | Nine reports and edge-case tests integrated, results checked against the committed baseline |

The historical [reuse guide](docs/reuse-guide.md) describes the original scaffold and migration tasks; it is not the current installation guide. B's model files and E's query demonstration are now present; their ownership remains unchanged. The group leader coordinates the final English report and presentation.

## Repository layout

```text
sql/install_fresh.sql                Guarded entry for new MySQL installations
sql/online_shopping.sql              Current eleven-table schema and seed data
sql/campus_trade.sql                 Historical reference only
web/index.php                        English registration and sign-in
web/account.php                      Protected account landing page
web/logout.php                       Sign-out confirmation and POST action
web/product.php                      Product CRUD
web/queries.php                      Administrator reports
web/includes/                        Shared DB, auth, session and rate-limit helpers
web/assets/                          Current user UI and bundled Bootstrap
web/home.php, web/admin.php           Historical pages behind the route guard
web/includes/db_functions.php        Historical data-access code
tests/                               Database, HTTP, input, concurrency and safety checks
tools/                               Isolated runner, evidence export and C packaging
docs/member-c/                       Setup, schema, report materials, evidence and handoff
CONTRIBUTING.md                      Team branch and PR rules
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) before contributing. Work on a personal/topic branch, keep changes within the agreed scope and merge through a PR. Do not push directly to `main` or commit private configuration/runtime files. The group leader coordinates shared-file updates and the final combined submission.
