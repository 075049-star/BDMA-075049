# Bundled Dataset

## File
`Online Retail.xlsx`

## Identity
- Dataset: Online Retail
- Provider: UCI Machine Learning Repository
- Dataset ID: 352
- Source: https://archive.ics.uci.edu/dataset/352/online+retail
- Citation: Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5BW33
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0)
- Period: 1 December 2010 to 9 December 2011
- Rows: 541,909 invoice-line records
- Fields: InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country
- Currency: GBP

## Integrity
SHA-256 of this file:

```
43465A06F2CCF7C8B5BD2892BC7DEFB52F97487934FE93B16AE4C3936424676D
```

Verify on Windows:

```powershell
Get-FileHash "data\Online Retail.xlsx" -Algorithm SHA256
```

The hash must match the value above. If it does not, re-download the dataset from the UCI source.

## Record meaning
Each row is one product line on an invoice, not a complete invoice. An invoice can contain many rows, and a customer can have many invoices.

## Usage
See `../scripts/import_notes.md` for importing this file into MongoDB as `Retail_Analytics.transactions_raw`.

## Attribution
If this dataset is redistributed or reused, retain the citation and CC BY 4.0 attribution above.
