# Jerome Jarvis - Fix-It Queue

Pick a fix. Start free estimate.

Customer = FREE. Handyman = FREE to look, $20 to unlock.

## What it does
Customer tells Jarvis what is broken. Jarvis gives a FREE competitive estimate before booking.
Handyman sees locked leads for FREE. Handyman pays $20 to unlock customer name, phone, and exact address.
If no handyman takes the job in 2 hours, Jerome Jarvis backup does it.

## How to use - Customer
1. Open index.html
2. Type: My door knob is broken
3. Jarvis shows price. Example: $95 total
4. Type: YES
5. Fill name + phone + address
6. Tap Post Job - FREE

## How to use - Handyman
1. Open universal.html or tap Handyman tab
2. Tap Register Free - Fill name, phone, email, area, skills
3. Look at locked leads - FREE
4. Tap Pay $20 to Unlock Lead - Pays on Stripe
5. Tap I Paid - Unlock Customer - Type your Stripe email
6. Call customer within 2 hours

## Files
- index.html = Customer + Handyman app, full app
- universal.html = Same as index.html, handyman link
- README.md = This file
- .gitignore = Files GitHub should ignore

## Setup
1. Supabase - Run SQL to create 2 tables: jobs and handyman
2. Stripe - Lead fee $20 link is already in code
3. Keys - Paste in index.html and universal.html:
- SUPABASE_URL
- SUPABASE_KEY - anon public key only
- GEMINI_KEY - Leave empty "" for demo, to avoid GitHub secret block

## Prices - Example
- Door Knob Replacement - $95 total
- Leaky Tap Fix - $105 total
- Small Wall Patch - $105 total
- Competitors charge $140 to $165 for same jobs

## Rules
- Customer never pays to get an estimate
- Handyman fee is $20 per lead, non-refundable
- No monthly fee
- Light handyman jobs only
