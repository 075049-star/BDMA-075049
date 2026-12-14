// Verify unusual bulk transaction: MEDIUM CERAMIC TOP STORAGE JAR, invoice 541431 (StockCode 23166)
db.transactions_clean.aggregate([
  { $match: { InvoiceNo_normalized: "541431", StockCode: "23166" } },
  {
    $project: {
      InvoiceNo: "$InvoiceNo_normalized",
      StockCode: 1,
      Description: 1,
      Quantity: 1,
      UnitPrice: 1,
      CustomerID: 1,
      Country: 1,
      isValidSalesCandidate: 1,
      line_revenue: { $multiply: ["$Quantity", "$UnitPrice"] }
    }
  }
]);
