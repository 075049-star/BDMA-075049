# Expected Outputs (from full-source verification)

Verified by recomputing the UCI Online Retail dataset (Online Retail.xlsx, 541,909 rows) on 12 Dec 2026. Use these as the reconciliation reference for MongoDB aggregation results.

## Dataset
- Source: UCI ML Repository (Online Retail, ID 352), CC BY 4.0
- Period (sales candidates, parsed): 2010-12-01 08:26 to 2011-12-09 12:50
- Raw rows: 541,909 (8 fields)
- Source file: `Online Retail.xlsx` (bundled at `data/Online Retail.xlsx`)
- SHA-256 of `Online Retail.xlsx`: `43465A06F2CCF7C8B5BD2892BC7DEFB52F97487934FE93B16AE4C3936424676D`
- SHA-256 of the UCI download `online+retail.zip`: `F5385CBB54BBEBF7196389109C6B0621FAAB0C304E3702548165E71C84AEDE8B`

If your local copy has a different hash, the numbers below may differ. The bundled copy matches the hash above; if it does not match, re-download from https://archive.ics.uci.edu/dataset/352/online+retail.

## Reproduce
1. Import the CSV/XLSX as described in `scripts/import_notes.md`.
2. Run `queries/01_build_transactions_clean.js` to create `transactions_clean`.
3. Run `queries/02_overall_sales.js` through `queries/12_product_jar_concentration.js` for the analysis results.
4. Run `queries/13_data_quality_counts.js` and `queries/14_reconciliation_counts.js` for the quality and reconciliation figures.
5. Compare your output with the tables below.

## Evidence
- `evidence/MongoDB_Compass_Screenshots_Assignment_2.pdf` — original 29-page MongoDB Compass screenshot PDF (8.3 MB).
- SHA-256: `027B50B29942B04FD2868F781D3BDD036ED4104DD304762B43C26F9EEA9EDA25`
- The report's Appendix C reproduces the 16 curated screenshots that evidence the quality checks and key results; the complete 29-page PDF is bundled in evidence/ for audit.

## Quality (raw)
| Check | Count |
|---|---:|
| Total records | 541,909 |
| Missing CustomerID (null/empty) | 135,080 |
| Missing Description (null/empty) | 1,454 |
| Missing StockCode (null/empty) | 0 |
| Missing Country (null/empty) | 0 |
| Cancellations (InvoiceNo starts with `C`) | 9,288 |
| Non-positive Quantity (<= 0) | 10,624 |
| Non-positive UnitPrice (<= 0) | 2,517 |
| Bad debt rows (`Description == "Adjust bad debt"`) | 3 |
| Date parse failures (clean parse of InvoiceDate) | 0 |

## Sales candidates (isValidSalesCandidate = true)
Definition: NOT cancellation AND Quantity > 0 AND UnitPrice > 0 AND Description != "Adjust bad debt".

| Metric | Value |
|---|---:|
| Records | 530,103 |
| Total quantity | 5,588,375 |
| Total revenue (GBP) | 10,655,622.48 |
| Distinct invoices (InvoiceNo_normalized) | 19,959 |

### Top 10 countries by revenue (sales candidates)
| Country | Records | Quantity | Revenue (GBP) | Invoices |
|---|---:|---:|---:|---:|
| United Kingdom | 485,122 | 4,662,389 | 9,014,160.02 | 18,018 |
| Netherlands | 2,359 | 200,361 | 285,446.34 | 94 |
| EIRE | 7,890 | 147,173 | 283,453.96 | 288 |
| Germany | 9,040 | 119,261 | 228,867.14 | 457 |
| France | 8,407 | 112,103 | 209,715.11 | 392 |
| Australia | 1,182 | 83,901 | 138,521.31 | 57 |
| Spain | 2,484 | 27,940 | 61,577.11 | 90 |
| Switzerland | 1,966 | 30,629 | 57,089.90 | 54 |
| Belgium | 2,031 | 23,237 | 41,196.34 | 98 |
| Sweden | 451 | 36,083 | 38,378.33 | 36 |

UK share of sales-candidate revenue: ~84.60% (9,014,160.02 / 10,655,622.48).

## Duplicate check (all 8 source fields identical)
Grouping key: InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country.

| Metric | Value |
|---|---:|
| Duplicate groups (count > 1) | 4,879 |
| Extra duplicate records (sum of count-1) | 5,268 |

This is diagnostic only; do not delete rows without source-level validation.

## Business Problem 2 (sales candidates + hasCustomerID)
| Metric | Value |
|---|---:|
| Identifiable customers | 4,338 |
| Repeat customers (>=2 distinct invoices) | 2,845 |
| One-time customers (1 invoice) | 1,493 |
| Repeat purchase rate | 65.58% |

Frequency segments (distinct invoices per customer): 1 = 1,493; 2–5 = 1,973; 6–10 = 535; 11+ = 337.

### Top 10 customers by revenue
| Rank | CustomerID | Revenue (GBP) | Quantity | Invoices |
|---:|---:|---:|---:|---:|
| 1 | 14646 | 280,206.02 | 196,915 | 73 |
| 2 | 18102 | 259,657.30 | 64,124 | 60 |
| 3 | 17450 | 194,550.79 | 69,993 | 46 |
| 4 | 16446 | 168,472.50 | 80,997 | 2 |
| 5 | 14911 | 143,825.06 | 80,265 | 201 |
| 6 | 12415 | 124,914.53 | 77,374 | 21 |
| 7 | 14156 | 117,379.63 | 57,885 | 55 |
| 8 | 17511 | 91,062.38 | 64,549 | 31 |
| 9 | 16029 | 81,024.84 | 40,208 | 63 |
| 10 | 12346 | 77,183.60 | 74,215 | 1 |

## Notable anomalies (verify with queries)
- Invoice **581483** contains line: StockCode 23843, Description `PAPER CRAFT , LITTLE BIRDIE`, Quantity 80,995, UnitPrice 2.08, CustomerID 16446 (UK), sales-candidate. This single line drove that product’s top revenue in overall ranking.
- Invoice **541431** contains line: StockCode 23166, Description `MEDIUM CERAMIC TOP STORAGE JAR`, Quantity 74,215, UnitPrice 1.04, CustomerID 12346 (UK), sales-candidate. Product totals (sales candidates): 250 records, 78,033 units, £81,700.92 (~94.5% of product revenue from that invoice line).

## Relationship notes (for MongoDB modeling context)
- One invoice (`InvoiceNo` / normalized) has many line items (rows).
- `CustomerID` links line items to a customer when present; missing values prevent customer-level attribution.
- `StockCode` and `Description` are **not strictly one-to-one** in this dataset (multiple descriptions can appear for the same `StockCode` in practice); analyses in this project group product revenue by `Description` as written unless stated otherwise.
- `Country` is recorded per transaction line in this extract.
