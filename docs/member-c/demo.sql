-- Read-only. Select the initialized course database in the client first.
SELECT DATABASE() AS selected_database,
       (SELECT COUNT(*) FROM information_schema.tables
        WHERE table_schema = DATABASE() AND table_type = 'BASE TABLE') AS base_tables,
       (SELECT COUNT(*) FROM information_schema.table_constraints
        WHERE constraint_schema = DATABASE() AND constraint_type = 'PRIMARY KEY') AS primary_keys,
       (SELECT COUNT(*) FROM information_schema.table_constraints
        WHERE constraint_schema = DATABASE() AND constraint_type = 'FOREIGN KEY') AS foreign_keys;

-- Two lines share the same order. The final column is the total for the whole order.
SELECT oi.order_id, p.title, oi.quantity, oi.unit_price AS checkout_price,
       v.amount AS order_total
FROM order_item AS oi
JOIN product AS p ON p.product_id = oi.product_id
JOIN v_order_summary AS v ON v.order_id = oi.order_id
WHERE oi.order_id = 1
ORDER BY oi.order_item_id;
