// Sensitivity: top products excluding invoice 581483 (PAPER CRAFT anomaly context)
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true, InvoiceNo_normalized: { $ne: "581483" } } },
  {
    $group: {
      _id: "$Description",
      total_quantity: { $sum: "$Quantity" },
      total_revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      records: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      description: "$_id",
      total_quantity: 1,
      total_revenue: { $round: ["$total_revenue", 2] },
      records: 1
    }
  },
  { $sort: { total_revenue: -1 } },
  { $limit: 10 }
]);
