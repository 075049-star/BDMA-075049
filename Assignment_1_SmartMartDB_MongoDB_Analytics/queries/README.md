# Runnable MongoDB queries - SmartMartDB

`SmartMartDB.js` is a single, self-contained `mongosh` script. It creates the three
collections if they do not exist, upserts the 15 synthetic documents by business ID, runs
the query demonstrations, executes the complete validation suite and prints an explain
plan. It never drops a database or collection, and it is wrapped in an IIFE so it can be
loaded more than once in the same session.

## Usage

```bash
mongosh "your-atlas-connection-string"
```

```javascript
load("queries/SmartMartDB.js")
```

Do not commit or share your Atlas connection string.

## Section map

| Script section | What it demonstrates | Expected result |
|---|---|---|
| 1. Create / insert data | Idempotent `bulkWrite` upserts by business ID | Customers 5, Products 5, Orders 5 |
| 2. Counts, filters, projections, sorting | Delhi customers; age > 24; Electronics; price > 5000; Shipped orders; name/city projection; age and totalAmount sorting | See `../EXPECTED_OUTPUTS.md` sections 1-4 |
| 3. Relationship-aware queries | `$lookup` Orders to Customers; `$unwind` + `$lookup` order items to Products | 5 joined orders; 7 joined line items |
| 4. Aggregations | Total sales; product category counts; order status counts | INR 142,000; Electronics 3, Fashion 1, Accessories 1; Delivered 2, Shipped 2, Pending 1 |
| 5. Validation | Duplicate IDs/emails, missing fields, type errors, ranges, vocabulary variants, dates, broken references, order-total arithmetic | Every problem counter = 0 |
| 6. Explain plan | `executionStats` for the Delhi customer filter | Collection scan over 5 customers, 2 returned |

## Notes

- The document counts, sales total and validation counters are verified against the JSON
  dataset supplied in `../data/`.
- `../EXPECTED_OUTPUTS.md` lists the expected output of every query and the full validation
  summary.
- The report (`../Assignment_1_SmartMartDB_Analytics_Report.docx`) explains each query and
  reproduces the key Atlas screenshots; Appendix A lists runnable command extracts with their verified outputs, and the complete 23-page screenshot PDF is in
  `../evidence/`.
