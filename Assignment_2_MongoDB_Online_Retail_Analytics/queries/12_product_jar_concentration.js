// Concentration check: MEDIUM CERAMIC TOP STORAGE JAR (sales candidates)
db.transactions_clean.aggregate([
  { $match: { Description: "MEDIUM CERAMIC TOP STORAGE JAR", isValidSalesCandidate: true } },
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
  }
]);
