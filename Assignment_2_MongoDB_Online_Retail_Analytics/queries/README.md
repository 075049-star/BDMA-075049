# Queries (MongoDB / mongosh)

These pipelines are written for a MongoDB database named `Retail_Analytics` with:
- `transactions_raw` = original imported UCI Online Retail rows (8 fields)
- `transactions_clean` = derived collection created by the `$out` pipeline (adds parsed dates and flags)

Run in MongoDB Compass Aggregation tab or in `mongosh`.

## Files
- `01_build_transactions_clean.js` — build `transactions_clean` with derived fields (includes `$out`)
- `02_overall_sales.js`
- `03_country_sales.js`
- `04_repeat_purchase_rate.js`
- `05_top_customers.js`
- `06_customer_frequency_segments.js`
- `07_duplicate_groups_all_fields.js`
- `08_verify_paper_craft_581483.js`
- `09_top_products_overall.js`
- `10_top_products_excluding_581483.js`
- `11_verify_jar_541431.js`
- `12_product_jar_concentration.js`
- `13_data_quality_counts.js`
- `14_reconciliation_counts.js`

## Mapping to report Appendix A
| Appendix | File |
|---|---|
| A1 Overall sales | `02_overall_sales.js` |
| A2 Country-wise sales | `03_country_sales.js` |
| A3 Repeat purchase rate | `04_repeat_purchase_rate.js` |
| A4 Top 10 customers | `05_top_customers.js` |
| A5 Duplicate-group summary | `07_duplicate_groups_all_fields.js` |
| A6 Verify JAR invoice 541431 | `11_verify_jar_541431.js` |
| A7 Product concentration (JAR) | `12_product_jar_concentration.js` |
| A8 Top products overall | `09_top_products_overall.js` |
| A9 Products excluding invoice 581483 | `10_top_products_excluding_581483.js` |

`06_customer_frequency_segments.js` supports Section 6.3, `08_verify_paper_craft_581483.js` supports the invoice 581483 check, and `13`/`14` produce the quality and reconciliation counts.

Expected result values are in `../EXPECTED_OUTPUTS.md`. Source-file SHA-256 is recorded in the top-level `README.txt`.

> Note: The `$out` stage writes to a collection in the same database by default. Adjust as needed for your environment.