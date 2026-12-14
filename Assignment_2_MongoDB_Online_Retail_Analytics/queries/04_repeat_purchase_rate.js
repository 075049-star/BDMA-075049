// Business Problem 2 - Repeat purchase rate (sales candidates with CustomerID)
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true, hasCustomerID: true } },
  {
    $group: {
      _id: "$CustomerID",
      invoices: { $addToSet: "$InvoiceNo_normalized" }
    }
  },
  {
    $group: {
      _id: null,
      total_customers: { $sum: 1 },
      repeat_customers: {
        $sum: { $cond: [{ $gte: [{ $size: "$invoices" }, 2] }, 1, 0] }
      }
    }
  },
  {
    $project: {
      _id: 0,
      total_customers: 1,
      repeat_customers: 1,
      one_time_customers: { $subtract: ["$total_customers", "$repeat_customers"] },
      repeat_purchase_rate: {
        $round: [
          { $multiply: [{ $divide: ["$repeat_customers", "$total_customers"] }, 100] },
          2
        ]
      }
    }
  }
]);
