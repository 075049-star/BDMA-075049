// Duplicate check: group by all 8 source fields (diagnostic only; do not auto-delete)
db.transactions_raw.aggregate([
  {
    $group: {
      _id: {
        InvoiceNo: "$InvoiceNo",
        StockCode: "$StockCode",
        Description: "$Description",
        Quantity: "$Quantity",
        InvoiceDate: "$InvoiceDate",
        UnitPrice: "$UnitPrice",
        CustomerID: "$CustomerID",
        Country: "$Country"
      },
      count: { $sum: 1 }
    }
  },
  { $match: { count: { $gt: 1 } } },
  {
    $group: {
      _id: null,
      duplicate_groups: { $sum: 1 },
      extra_duplicate_records: { $sum: { $subtract: ["$count", 1] } }
    }
  }
]);
