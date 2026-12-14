// Build transactions_clean from transactions_raw (run in db: Retail_Analytics)
db.transactions_raw.aggregate([
  {
    $addFields: {
      InvoiceNo_normalized: { $toString: "$InvoiceNo" },
      InvoiceDate_parsed: {
        $dateFromString: {
          dateString: "$InvoiceDate",
          format: "%m/%d/%Y %H:%M",
          onError: null,
          onNull: null
        }
      },
      isCancellation: {
        $cond: [{ $regexMatch: { input: { $toString: "$InvoiceNo" }, regex: "^C" } }, true, false]
      },
      isBadDebtAdjustment: {
        $eq: ["$Description", "Adjust bad debt"]
      },
      hasCustomerID: {
        $and: [
          { $ne: ["$CustomerID", null] },
          { $ne: ["$CustomerID", ""] }
        ]
      },
      isPositiveQuantity: { $gt: ["$Quantity", 0] },
      isPositivePrice: { $gt: ["$UnitPrice", 0] }
    }
  },
  {
    $addFields: {
      isValidSalesCandidate: {
        $and: [
          { $not: "$isCancellation" },
          { $gt: ["$Quantity", 0] },
          { $gt: ["$UnitPrice", 0] },
          { $not: "$isBadDebtAdjustment" }
        ]
      }
    }
  },
  { $out: "transactions_clean" }
]);
