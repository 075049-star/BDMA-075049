ASSIGNMENT 1 - SMARTMARTDB: MONGODB BASICS & DATA PREPARATION
(Submission-ready package: report + dataset + evidence + runnable queries)

Included in this folder:

1. Assignment_1_SmartMartDB_Analytics_Report.docx
   Full report: objective, data generation rules, document model and relationships,
   data dictionary, data-quality checks and cleaning log, MongoDB query demonstrations,
   Atlas screenshot evidence and conclusion.

2. data/
   customers.csv / customers.json
   products.csv / products.json
   orders.csv / orders.json
   data/README.md - dataset identity, generation rules, field definitions,
   relationships and SHA-256 checksums.

3. evidence/
   MongoDB_Atlas_Screenshots_Assignment_1.pdf - the original 23-page MongoDB Atlas
   screenshot evidence PDF (6.0 MB).
   data_model_relationships.png - entity/relationship diagram.

4. queries/
   SmartMartDB.js - runnable mongosh script: collection creation, idempotent upserts,
   filters, projections, sorting, counts, $lookup, aggregations, validation and explain.
   queries/README.md - section map and usage notes.

5. EXPECTED_OUTPUTS.md
   Expected output of every query and the full validation summary.

6. cleaning_log.csv
   Verified data-quality record with findings, actions and before/after counts.

Dataset summary (synthetic):
- Database: SmartMartDB
- Collections: Customers (5), Products (5), Orders (5) = 15 documents
- Orders.customerId references Customers.customerId
- Orders.items[].productId references Products.productId
- Order dates: 10-20 November 2026 (synthetic)
- Monetary values: INR

Important notes:
- All data is synthetic; it does not represent real customers or transactions.
- The script uses upserts by business ID, never drops collections and can be re-run safely.
- Report Section 7 reproduces 10 key Atlas screenshots; the complete 23-page PDF is in evidence/.
- No external dataset is used, so no third-party dataset licence applies; the material is
  submitted for academic assessment.

SHA-256 checksums (verify before comparing outputs):
Report DOCX:
9CD8FDDD11F701523435528B3848F9FFFF6A7C0D7448E35FB44E78A98ECF5C42
Evidence PDF:
E43CF82FD8AE80BA31432971BC7D89009A5984339F8ACB6002696A08AA03F1C8
data/customers.csv:
E795A63FD0BF3901E327B25F3201215A04D8213DAB926D92F7635ABAC032CF64
data/customers.json:
A79006852057BD9AC044D20132E98FCCE7AEA48C230A7ECDEF104CF40C7568EF
data/products.csv:
672F4BA2E162D69DAF01CA932FAD2D2D8BB1BB9724265A01B627D0EFD8CBE7F0
data/products.json:
4954BDE0DCBD4F5D56A4D6076A9792B0005BFBA4BF149135579E4419894DAA7B
data/orders.csv:
7D36FB76FD6832D84B160310908113B9D58BDA299360FC7CCA6DE7E36DB1B3DE
data/orders.json:
0A7682B5550ABF9A7D5394528FBFC0EA7BB7D1B43E0AA9851C68F7CC87C52A58
