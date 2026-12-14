# Import notes (MongoDB Compass / mongoimport)

This project uses the **UCI Online Retail** dataset, bundled at `../data/Online Retail.xlsx`. To reproduce in MongoDB:

## Option A: MongoDB Compass
1. Create database `Retail_Analytics`.
2. Create collection `transactions_raw`.
3. Import `data/Online Retail.xlsx` (or a CSV export) with headers matching:
   `InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country`
4. Run `queries/01_build_transactions_clean.js` in the Aggregation tab (or `mongosh`) to create `transactions_clean`.
5. Run the remaining query files in `queries/` as needed.

## Option B: CSV + mongoimport (example)
Export the sheet to CSV, then:
```bash
mongoimport --uri "mongodb://localhost:27017" --db Retail_Analytics --collection transactions_raw --type csv --headerline --file "Online Retail.csv"
```
Then run the aggregation scripts in `mongosh` or Compass.

## Field types (practical)
- `Quantity`, `UnitPrice` should be numeric.
- `InvoiceDate` may be imported as string `M/d/yyyy H:mm` (the build pipeline parses it). If imported as date, adjust `InvoiceDate_parsed` logic.
- `CustomerID` may be numeric or string; keep as in source for consistency.

## Notes
- The raw dataset is included at `data/Online Retail.xlsx` (verify its SHA-256 against `data/README.md`).
- Always keep `transactions_raw` unchanged as the audit baseline.
