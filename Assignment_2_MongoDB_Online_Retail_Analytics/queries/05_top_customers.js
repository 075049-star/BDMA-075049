// Business Problem 2 - Top 10 customers by revenue (sales candidates with CustomerID)
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true, hasCustomerID: true } },
  {
    $group: {
      _id: "$CustomerID",
      total_quantity: { $sum: "$Quantity" },
      total_revenue: { $sum: { $multiply: ["$Quantity", "$UnitPrice"] } },
      invoices: { $addToSet: "$InvoiceNo_normalized" }
    }
  },
  {
    $project: {
      _id: 0,
      customer_id: "$_id",
      total_quantity: 1,
      total_revenue: { $round: ["$total_revenue", 2] },
      total_invoices: { $size: "$invoices" }
    }
  },
  { $sort: { total_revenue: -1 } },
  { $limit: 10 }
]);
