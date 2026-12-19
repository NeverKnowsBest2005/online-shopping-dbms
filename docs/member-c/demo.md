# Member C | Database and user management

**Target time** 2 minutes 30 seconds including clicks. Only read the quoted paragraphs aloud.

Before the presentation, select the initialized course database and open [demo.sql](demo.sql) in a MySQL client. Run the two read-only statements once and keep the results visible. Check that the demo products still have their original names. A [recorded client run](evidence/demo-output.txt) shows the expected data. Open the sign-in page in a separate browser tab. Choose a new username for each rehearsal. Use fictional details and a disposable password. Leave the optional email blank.

## 0:00–0:25 | Show the first result

> I built the MySQL database and the user module for our online shopping platform. Our design has ten main entities. We added one more table for order items, so the database has eleven tables. Here you can see eleven primary keys and fourteen foreign keys.

## 0:25–0:55 | Point to the two rows for order 1

> Why do we need an extra table? Look at order number one. The customer bought a wireless mouse and a USB-C cable together. Both rows have the same order ID. Each row keeps its own quantity and price at checkout. The total for the whole order is 149.80. If the seller changes the price tomorrow, this receipt stays the same.

## 0:55–1:35 | Click Create account and register

> Now I’ll create a customer account. I enter a username, a password and a phone number. Email is optional. The server checks the input and stores a password hash. The new account gets the customer role automatically.

Wait for **Registration successful** and switch to the sign-in fields.

## 1:35–2:00 | Sign in with the new account

> I’ll sign in with the account I just created. My username appears at the top, and my role is Customer. I can open Products. The Reports page is reserved for administrators.

## 2:00–2:30 | Click Sign out and request account.php again

> I’ll sign out and try to open the same account page again. The application sends me back to sign-in because my session has ended. That completes the database and user demonstration. I’ll now hand over to my teammate for product management.

If time is short, skip the sentence about the seller and the Reports page. If a username is taken, choose a new suffix. Never repeat the installation during the talk.
