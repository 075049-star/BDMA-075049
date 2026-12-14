// Top products by revenue (sales candidates) - overall
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true } },
  {
    $group: {
      _id: "$Description",
      total_quantity: { $sum: "$Quantity" },
      total_revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      records: { $sum: 1 },
      invoices: { $addToSet: "$InvoiceNo_normalized" }
    }
  },
  {
    $project: {
      _id: 0,
      description: "$_id",
      total_quantity: 1,
      total_revenue: { $round: ["$total_revenue", 2] },
      records: 1,
      distinct_invoices: { $size: "$invoices" }
    }
  },
  { $sort: { total_revenue: -1 } },
  { $limit: 12 }
]);
