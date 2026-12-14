ASSIGNMENT 2 – MONGODB ONLINE RETAIL ANALYTICS
(Updated: complete field dictionary with type/unit/allowed values, explicit numerator and denominator, and separated observations and assumptions)

Included in this folder:
1. Assignment_2_Online_Retail_Analytics_Report.docx
   Full report: dataset documentation, data quality (with reconciliation), two framed business problems,
   MongoDB aggregation pipelines, results, interpretation, limitations, and screenshot evidence appendix.

2. queries/
   Runnable MongoDB aggregation/query scripts (.js) for Compass or mongosh:
   - 01_build_transactions_clean.js (creates transactions_clean with derived flags)
   - 02–06, 08–12 business/verification pipelines
   - 07 duplicate-group check (all 8 source fields)
   - 13 data quality counts, 14 reconciliation counts
   See queries/README.md.

3. EXPECTED_OUTPUTS.md
   Verified expected results (recomputed from the UCI Online Retail source file) for reconciliation.

4. scripts/import_notes.md
   Notes for importing the UCI Online Retail dataset into MongoDB (Compass/mongoimport).

5. data/
   Online Retail.xlsx — the original UCI dataset file (541,909 rows, 23.7 MB), bundled for reproducibility.
   data/README.md — dataset identity, licence, citation, field list and SHA-256.

6. evidence/
   MongoDB_Compass_Screenshots_Assignment_2.pdf — the original 29-page MongoDB Compass
   screenshot evidence PDF (8.3 MB). Report Appendix C reproduces the 16 screenshots that
   evidence the quality checks and key results; the complete PDF is bundled here for audit.

Dataset (bundled): UCI Online Retail (Dataset ID 352), CC BY 4.0.
Source: https://archive.ics.uci.edu/dataset/352/online+retail
Citation: Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5BW33
Source-file SHA-256 (Online Retail.xlsx): 43465A06F2CCF7C8B5BD2892BC7DEFB52F97487934FE93B16AE4C3936424676D
(Verify the bundled copy matches this hash before comparing outputs.)
Evidence PDF SHA-256 (MongoDB_Compass_Screenshots_Assignment_2.pdf): 027B50B29942B04FD2868F781D3BDD036ED4104DD304762B43C26F9EEA9EDA25

Important notes:
- The raw dataset is included at data/Online Retail.xlsx. No MongoDB dump is included; import steps are in scripts/import_notes.md.
- The evidence PDF is included at evidence/MongoDB_Compass_Screenshots_Assignment_2.pdf. Report Appendix C reproduces the 16 most relevant screenshots; the complete 29-page PDF remains in evidence/ for audit.
- Appendix A lists pipelines A1–A9; each maps to a runnable file in queries/ (A8 = 09_top_products_overall.js, A9 = 10_top_products_excluding_581483.js).
- Duplicate diagnostic counts in this package use grouping by all 8 source fields: 4,879 groups, 5,268 extra rows (see EXPECTED_OUTPUTS.md). Any earlier figures shown in draft screenshots/captions that differ should be treated as superseded unless the grouping method is stated.
- All monetary values are reported in GBP as provided in the dataset (revenue = Quantity × UnitPrice). No costs/profits are included.
