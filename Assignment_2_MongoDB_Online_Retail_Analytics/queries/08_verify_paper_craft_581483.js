// Verify unusual bulk transaction: PAPER CRAFT, LITTLE BIRDIE on invoice 581483
db.transactions_clean.aggregate([
  {
    $match: {
      InvoiceNo_normalized: "581483"
    }
  },
  {
    $project: {
      InvoiceNo: "$InvoiceNo_normalized",
      StockCode: 1,
      Description: 1,
      Quantity: 1,
      UnitPrice: 1,
      CustomerID: 1,
      Country: 1,
      isValidSalesCandidate: 1
    }
  }
]);
