// Business Problem 2 - Customer purchase frequency segments
db.transactions_clean.aggregate([
  { $match: { isValidSalesCandidate: true, hasCustomerID: true } },
  {
    $group: {
      _id: "$CustomerID",
      invoice_count: { $addToSet: "$InvoiceNo_normalized" }
    }
  },
  {
    $addFields: {
      distinct_invoices: { $size: "$invoice_count" }
    }
  },
  {
    $bucket: {
      groupBy: "$distinct_invoices",
      boundaries: [1, 2, 6, 11, 100000],
      default: "11+",
      output: { customers: { $sum: 1 } }
    }
  }
]);
