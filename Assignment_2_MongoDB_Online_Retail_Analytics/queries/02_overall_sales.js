// Business Problem 1 - Overall sales performance (sales candidates)
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true } },
  {
    $group: {
      _id: null,
      total_sales_records: { $sum: 1 },
      total_quantity_sold: { $sum: "$Quantity" },
      total_revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      invoices: { $addToSet: "$InvoiceNo_normalized" },
      first_transaction: { $min: "$InvoiceDate_parsed" },
      last_transaction: { $max: "$InvoiceDate_parsed" }
    }
  },
  {
    $project: {
      _id: 0,
      total_sales_records: 1,
      total_quantity_sold: 1,
      total_revenue: { $round: ["$total_revenue", 2] },
      total_invoices: { $size: "$invoices" },
      first_transaction: 1,
      last_transaction: 1
    }
  }
]);
