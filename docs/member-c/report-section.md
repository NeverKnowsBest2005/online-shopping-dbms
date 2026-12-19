# Database implementation and user management

## Selected database implementation

The Online Shopping Platform uses the eleven-table 3NF design selected by Member B: User, Category, Product, Address, Order, Order Item, Payment, Favorite, Cart, Complaint and Notice. The physical implementation contains 64 columns, 14 foreign keys, 11 primary keys, 7 additional UNIQUE constraints and 12 CHECK expressions. CREATE TABLE first defines columns; ALTER TABLE adds the primary keys and then enables nine AUTO_INCREMENT identifiers. Seven explicit workload indexes, two views and one immutable-address trigger complete the implementation.

The earlier Order relation stored a buyer determined by its address, and Complaint duplicated the order and permitted author determined by its line. The selected design removes those three attributes. Order ownership is reconstructed through Address.user_id; complaint ownership follows Order Item, Order and Address. Mandatory foreign keys make these joins single-valued. The order summary view retains buyer_id as a derived output and computes totals from line quantity and historical unit_price. Order-Payment has physical cardinality 1:0..1, enforced by UNIQUE(payment.order_id).

Address rows preserve historical ownership and shipping values. Updates to identifiers, ownership or shipping strings are rejected; edits insert a replacement row. Referenced addresses cannot be deleted, while unused ones may be deleted. During integration, the original trigger was found to accept a case-only edit under the case-insensitive collation. Binary string comparisons now enforce byte-exact immutability while permitting no-op updates. The selected model and review DDL match the installed trigger.

All 137 fictional records remain across eleven tables, each with at least ten rows. The projected fixtures preserve every retained INSERT value and reconstruct all original order buyers and complaint relationships. C's fixture probes cover the required query categories, and the unchanged nine reports submitted by E produce identical headers, values and ordering. This integration does not execute a migration against an existing/shared database.

## User management

The user module uses PHP, mysqli and locally bundled Bootstrap. It provides English registration, sign-in, an authenticated account page and sign-out. Prepared statements, salted password hashes, output escaping and CSRF protect input and forms. Password rules consistently require eight Unicode code points and at most 72 UTF-8 bytes; strict phone validation accepts 7-15 digits with an optional leading plus.

Cookie-only sessions use HttpOnly/SameSite, rotate after login and expire after thirty minutes of inactivity. Protected requests recheck current account status and role. Cross-session file-backed throttling uses atomic state replacement and window-bound pending tickets. Database credentials are explicit; public demonstration passwords and demo-origin sessions require explicit demo mode. A password change invalidates earlier sessions on their next protected request. English form validation runs in the browser and on the server.

## Verification and authorization boundary

A newly initialized isolated MySQL 8.0.46/PHP 8.4.28 environment passed 100 tests without failures or skips in 106.748 seconds, including 16 Product and 12 report tests. Tests compared the live schema with a separately imported B review schema, including the exact trigger body. They exercised PK staging, fixtures, FKs, all twelve CHECKs, payment optionality, address update/delete/replacement rules, Unicode input, sessions, request methods, configuration, concurrent throttling and concurrent password changes.

Desktop and mobile browser checks covered registration, a 72-byte password, sign-in and access denial after sign-out. The administrator reached both Products and Reports. The earlier selected-schema screenshots and latest test results are indexed in validation.md.

Removing stored ownership fields does not authorize requests. Any future checkout or complaint flow must verify a checkout address or complaint line against the authenticated user's derived ownership, handle stock/payment/order state in a transaction and insert replacement addresses for edits. C's database/authentication acceptance does not certify these optional workflows or the combined team submission.
