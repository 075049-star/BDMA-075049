// Reconciliation: stepwise counts for the audit trail
use Retail_Analytics;

// Step A: raw
print("A_raw_total:");
printjson(db.transactions_raw.countDocuments({}));

// Step B: exclusions from raw (overlapping flags possible; report individually)
print("B_cancellations:");
printjson(db.transactions_raw.countDocuments({ $expr: { $regexMatch: { input: { $toString: "$InvoiceNo" }, regex: "^C" } } }));
print("B_bad_debt:");
printjson(db.transactions_raw.countDocuments({ Description: "Adjust bad debt" }));
print("B_non_positive_quantity:");
printjson(db.transactions_raw.countDocuments({ Quantity: { $lte: 0 } }));
print("B_non_positive_price:");
printjson(db.transactions_raw.countDocuments({ UnitPrice: { $lte: 0 } }));

// Step C: sales candidates in clean
print("C_sales_candidates_clean:");
printjson(db.transactions_clean.countDocuments({ isValidSalesCandidate: true }));

// Step D: customer subset
print("D_sales_candidates_with_customer:");
printjson(db.transactions_clean.countDocuments({ isValidSalesCandidate: true, hasCustomerID: true }));
