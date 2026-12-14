// Business Problem 1 - Country-wise sales (top 10 by revenue)
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true } },
  {
    $group: {
      _id: "$Country",
      total_records: { $sum: 1 },
      total_quantity: { $sum: "$Quantity" },
      total_revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      invoices: { $addToSet: "$InvoiceNo_normalized" }
    }
  },
  {
    $project: {
      _id: 0,
      country: "$_id",
      total_records: 1,
      total_quantity: 1,
      total_revenue: { $round: ["$total_revenue", 2] },
      total_invoices: { $size: "$invoices" }
    }
  },
  { $sort: { total_revenue: -1 } },
  { $limit: 10 }
]);
