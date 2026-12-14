// Data quality counts (run on transactions_raw or transactions_clean as noted)
use Retail_Analytics;

// Raw totals and missingness
db.transactions_raw.aggregate([{ $count: "total_records" }]);
db.transactions_raw.aggregate([{ $match: { CustomerID: { $in: [null, ""] } } }, { $count: "missing_customer_id" }]);
db.transactions_raw.aggregate([{ $match: { Description: { $in: [null, ""] } } }, { $count: "missing_description" }]);
db.transactions_raw.aggregate([{ $match: { StockCode: { $in: [null, ""] } } }, { $count: "missing_stock_code" }]);
db.transactions_raw.aggregate([{ $match: { Country: { $in: [null, ""] } } }, { $count: "missing_country" }]);
db.transactions_raw.aggregate([{ $match: { $expr: { $regexMatch: { input: { $toString: "$InvoiceNo" }, regex: "^C" } } } }, { $count: "cancellations" }]);
db.transactions_raw.aggregate([{ $match: { Quantity: { $lte: 0 } } }, { $count: "non_positive_quantity" }]);
db.transactions_raw.aggregate([{ $match: { UnitPrice: { $lte: 0 } } }, { $count: "non_positive_price" }]);
db.transactions_raw.aggregate([{ $match: { Description: "Adjust bad debt" } }, { $count: "bad_debt_rows" }]);

// Date parse failures (on clean)
db.transactions_clean.aggregate([{ $match: { InvoiceDate_parsed: null, InvoiceDate: { $nin: [null, ""] } } }, { $count: "date_parse_failures" }]);
