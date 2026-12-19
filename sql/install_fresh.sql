-- Run from the repository root in a stop-on-error mysql batch, without --force.
-- Claim the name before sourcing the team's unchanged schema and fixtures.
CREATE DATABASE online_shopping CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
source sql/online_shopping.sql
