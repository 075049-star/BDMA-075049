// ============================================================
// SmartMartDB - Data creation, insertion, queries & validation
// Database   : SmartMartDB
// Collections: Customers, Products, Orders
// Usage      : mongosh "your-atlas-uri"  ->  load("SmartMartDB.js")
// Safe       : uses upserts by business ID; never drops data.
//              Wrapped in an IIFE so the file can be re-loaded
//              in the same mongosh session without redeclaration.
// ============================================================

(function () {
  const sm = db.getSiblingDB("SmartMartDB");
  for (const n of ["Customers", "Products", "Orders"]) {
    if (!sm.getCollectionNames().includes(n)) sm.createCollection(n);
  }
  const customers = sm.getCollection("Customers");
  const products = sm.getCollection("Products");
  const orders = sm.getCollection("Orders");

  // ----------------------------------------------------------
  // 1. Create / insert data (idempotent upserts by business ID)
  // ----------------------------------------------------------
  customers.bulkWrite([
    { updateOne: { filter: { customerId: 101 }, update: { $set: { customerId: 101, name: "Rahul Sharma", email: "rahul@gmail.com", city: "Delhi", age: 24 } }, upsert: true } },
    { updateOne: { filter: { customerId: 102 }, update: { $set: { customerId: 102, name: "Priya Verma", email: "priya@gmail.com", city: "Mumbai", age: 26 } }, upsert: true } },
    { updateOne: { filter: { customerId: 103 }, update: { $set: { customerId: 103, name: "Aman Singh", email: "aman@gmail.com", city: "Delhi", age: 22 } }, upsert: true } },
    { updateOne: { filter: { customerId: 104 }, update: { $set: { customerId: 104, name: "Neha Gupta", email: "neha@gmail.com", city: "Jaipur", age: 25 } }, upsert: true } },
    { updateOne: { filter: { customerId: 105 }, update: { $set: { customerId: 105, name: "Rohit Kumar", email: "rohit@gmail.com", city: "Bangalore", age: 28 } }, upsert: true } }
  ]);

  products.bulkWrite([
    { updateOne: { filter: { productId: 201 }, update: { $set: { productId: 201, productName: "Laptop", category: "Electronics", price: 55000, stock: 10 } }, upsert: true } },
    { updateOne: { filter: { productId: 202 }, update: { $set: { productId: 202, productName: "Mobile", category: "Electronics", price: 20000, stock: 15 } }, upsert: true } },
    { updateOne: { filter: { productId: 203 }, update: { $set: { productId: 203, productName: "Shoes", category: "Fashion", price: 2500, stock: 20 } }, upsert: true } },
    { updateOne: { filter: { productId: 204 }, update: { $set: { productId: 204, productName: "Watch", category: "Accessories", price: 3000, stock: 12 } }, upsert: true } },
    { updateOne: { filter: { productId: 205 }, update: { $set: { productId: 205, productName: "Headphones", category: "Electronics", price: 1500, stock: 25 } }, upsert: true } }
  ]);

  orders.bulkWrite([
    { updateOne: { filter: { orderId: 301 }, update: { $set: { orderId: 301, customerId: 101, items: [{ productId: 201, quantity: 1, price: 55000 }], orderDate: ISODate("2026-11-10T00:00:00Z"), totalAmount: 55000, status: "Delivered" } }, upsert: true } },
    { updateOne: { filter: { orderId: 302 }, update: { $set: { orderId: 302, customerId: 102, items: [{ productId: 202, quantity: 1, price: 20000 }, { productId: 204, quantity: 1, price: 3000 }], orderDate: ISODate("2026-11-12T00:00:00Z"), totalAmount: 23000, status: "Shipped" } }, upsert: true } },
    { updateOne: { filter: { orderId: 303 }, update: { $set: { orderId: 303, customerId: 103, items: [{ productId: 203, quantity: 2, price: 2500 }], orderDate: ISODate("2026-11-15T00:00:00Z"), totalAmount: 5000, status: "Delivered" } }, upsert: true } },
    { updateOne: { filter: { orderId: 304 }, update: { $set: { orderId: 304, customerId: 104, items: [{ productId: 205, quantity: 1, price: 1500 }], orderDate: ISODate("2026-11-18T00:00:00Z"), totalAmount: 1500, status: "Pending" } }, upsert: true } },
    { updateOne: { filter: { orderId: 305 }, update: { $set: { orderId: 305, customerId: 105, items: [{ productId: 201, quantity: 1, price: 55000 }, { productId: 203, quantity: 1, price: 2500 }], orderDate: ISODate("2026-11-20T00:00:00Z"), totalAmount: 57500, status: "Shipped" } }, upsert: true } }
  ]);

  // ----------------------------------------------------------
  // 2. Counts, filters, projections and sorting
  // ----------------------------------------------------------
  print("== Document counts ==");
  printjson({ Customers: customers.countDocuments({}), Products: products.countDocuments({}), Orders: orders.countDocuments({}) });

  print("== Filters ==");
  print("Customers from Delhi:");
  printjson(customers.find({ city: "Delhi" }).toArray());
  print("Customers older than 24:");
  printjson(customers.find({ age: { $gt: 24 } }).toArray());
  print("Electronics products:");
  printjson(products.find({ category: "Electronics" }).toArray());
  print("Products priced above 5000:");
  printjson(products.find({ price: { $gt: 5000 } }).toArray());
  print("Shipped orders:");
  printjson(orders.find({ status: "Shipped" }).toArray());

  print("== Projection ==");
  print("Customer name and city only:");
  printjson(customers.find({}, { _id: 0, name: 1, city: 1 }).toArray());

  print("== Sorting ==");
  print("Customers by age, highest first:");
  printjson(customers.find({}, { _id: 0, name: 1, age: 1 }).sort({ age: -1 }).toArray());
  print("Orders by totalAmount, highest first (above 10000):");
  printjson(orders.find({ totalAmount: { $gt: 10000 } }).sort({ totalAmount: -1 }).toArray());

  // ----------------------------------------------------------
  // 3. Relationship-aware queries ($lookup)
  // ----------------------------------------------------------
  print("== Orders joined to Customers ==");
  printjson(orders.aggregate([
    { $lookup: { from: "Customers", localField: "customerId", foreignField: "customerId", as: "customerDetails" } },
    { $project: { _id: 0, orderId: 1, customerId: 1, totalAmount: 1, status: 1, customerDetails: 1 } }
  ]).toArray());

  print("== Order line items joined to Products ==");
  printjson(orders.aggregate([
    { $unwind: "$items" },
    { $lookup: { from: "Products", localField: "items.productId", foreignField: "productId", as: "productDetails" } },
    { $project: { _id: 0, orderId: 1, productId: "$items.productId", quantity: "$items.quantity", productDetails: 1 } }
  ]).toArray());

  // ----------------------------------------------------------
  // 4. Aggregations
  // ----------------------------------------------------------
  print("== Total sales ==");
  printjson(orders.aggregate([
    { $group: { _id: null, totalSales: { $sum: "$totalAmount" } } }
  ]).toArray());

  print("== Product category counts ==");
  printjson(products.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]).toArray());

  print("== Order status counts ==");
  printjson(orders.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]).toArray());

  // ----------------------------------------------------------
  // 5. Data-quality validation
  // ----------------------------------------------------------

  // 5.1 Duplicate business IDs and duplicate customer emails
  const duplicateCustomerIds = customers.aggregate([
    { $group: { _id: "$customerId", count: { $sum: 1 } } },
    { $match: { count: { $gt: 1 } } }
  ]).toArray();
  const duplicateProductIds = products.aggregate([
    { $group: { _id: "$productId", count: { $sum: 1 } } },
    { $match: { count: { $gt: 1 } } }
  ]).toArray();
  const duplicateOrderIds = orders.aggregate([
    { $group: { _id: "$orderId", count: { $sum: 1 } } },
    { $match: { count: { $gt: 1 } } }
  ]).toArray();
  const duplicateEmails = customers.aggregate([
    { $group: { _id: "$email", count: { $sum: 1 } } },
    { $match: { count: { $gt: 1 } } }
  ]).toArray();

  // 5.2 Missing required fields (missing values are not valid)
  const missingCustomerFields = customers.countDocuments({ $or: [
    { customerId: { $exists: false } }, { customerId: null },
    { name: { $exists: false } }, { name: null }, { name: "" },
    { email: { $exists: false } }, { email: null }, { email: "" },
    { city: { $exists: false } }, { city: null }, { city: "" },
    { age: { $exists: false } }, { age: null }
  ] });
  const missingProductFields = products.countDocuments({ $or: [
    { productId: { $exists: false } }, { productId: null },
    { productName: { $exists: false } }, { productName: null }, { productName: "" },
    { category: { $exists: false } }, { category: null }, { category: "" },
    { price: { $exists: false } }, { price: null },
    { stock: { $exists: false } }, { stock: null }
  ] });
  const missingOrderFields = orders.countDocuments({ $or: [
    { orderId: { $exists: false } }, { orderId: null },
    { customerId: { $exists: false } }, { customerId: null },
    { items: { $exists: false } }, { items: null }, { items: { $size: 0 } },
    { orderDate: { $exists: false } }, { orderDate: null },
    { totalAmount: { $exists: false } }, { totalAmount: null },
    { status: { $exists: false } }, { status: null }, { status: "" }
  ] });

  // 5.3 Inconsistent data types (orderDate must be a BSON date)
  const customerTypeErrors = customers.countDocuments({ $or: [
    { customerId: { $not: { $type: "number" } } },
    { name: { $not: { $type: "string" } } },
    { email: { $not: { $type: "string" } } },
    { city: { $not: { $type: "string" } } },
    { age: { $not: { $type: "number" } } }
  ] });
  const productTypeErrors = products.countDocuments({ $or: [
    { productId: { $not: { $type: "number" } } },
    { productName: { $not: { $type: "string" } } },
    { category: { $not: { $type: "string" } } },
    { price: { $not: { $type: "number" } } },
    { stock: { $not: { $type: "number" } } }
  ] });
  const orderTypeErrors = orders.countDocuments({ $or: [
    { orderId: { $not: { $type: "number" } } },
    { customerId: { $not: { $type: "number" } } },
    { items: { $not: { $type: "array" } } },
    { orderDate: { $not: { $type: "date" } } },
    { totalAmount: { $not: { $type: "number" } } },
    { status: { $not: { $type: "string" } } }
  ] });

  // 5.4 Invalid numeric ranges
  const customerRangeErrors = customers.countDocuments({ $or: [
    { age: { $lte: 0 } },
    { age: { $gt: 120 } }
  ] });
  const productRangeErrors = products.countDocuments({ $or: [
    { price: { $lte: 0 } },
    { stock: { $lt: 0 } }
  ] });
  const orderRangeErrors = orders.countDocuments({ $or: [
    { totalAmount: { $lte: 0 } },
    { "items.quantity": { $lte: 0 } },
    { "items.price": { $lte: 0 } }
  ] });

  // 5.5 Spelling / category / status variants
  const cityVariants = customers.countDocuments({ city: { $nin: ["Delhi", "Mumbai", "Jaipur", "Bangalore"] } });
  const categoryVariants = products.countDocuments({ category: { $nin: ["Electronics", "Fashion", "Accessories"] } });
  const statusVariants = orders.countDocuments({ status: { $nin: ["Delivered", "Shipped", "Pending"] } });

  // 5.6 Date validity
  const invalidOrderDates = orders.countDocuments({ orderDate: { $not: { $type: "date" } } });

  // 5.7 Broken references
  const brokenCustomerReferences = orders.aggregate([
    { $lookup: { from: "Customers", localField: "customerId", foreignField: "customerId", as: "matchedCustomer" } },
    { $match: { matchedCustomer: { $eq: [] } } }
  ]).toArray();
  const brokenProductReferences = orders.aggregate([
    { $unwind: "$items" },
    { $lookup: { from: "Products", localField: "items.productId", foreignField: "productId", as: "matchedProduct" } },
    { $match: { matchedProduct: { $eq: [] } } }
  ]).toArray();

  // 5.8 Order total must equal sum(quantity x price) for every line item
  const orderTotalMismatches = orders.aggregate([
    { $project: {
        orderId: 1,
        totalAmount: 1,
        computedTotal: { $sum: { $map: { input: "$items", as: "item", in: { $multiply: ["$$item.quantity", "$$item.price"] } } } }
    } },
    { $match: { $expr: { $ne: ["$totalAmount", "$computedTotal"] } } }
  ]).toArray();

  // 5.9 Validation summary (all problem counters should be 0)
  print("== Validation summary (all problem counters must be 0) ==");
  printjson({
    duplicates: {
      customerIds: duplicateCustomerIds.length,
      productIds: duplicateProductIds.length,
      orderIds: duplicateOrderIds.length,
      customerEmails: duplicateEmails.length
    },
    missingRequiredFields: {
      customers: missingCustomerFields,
      products: missingProductFields,
      orders: missingOrderFields
    },
    typeErrors: {
      customers: customerTypeErrors,
      products: productTypeErrors,
      orders: orderTypeErrors
    },
    invalidRanges: {
      customers: customerRangeErrors,
      products: productRangeErrors,
      orders: orderRangeErrors
    },
    vocabularyErrors: {
      cities: cityVariants,
      categories: categoryVariants,
      statuses: statusVariants
    },
    invalidOrderDates: invalidOrderDates,
    brokenReferences: {
      customers: brokenCustomerReferences.length,
      products: brokenProductReferences.length
    },
    orderTotalMismatches: orderTotalMismatches.length
  });

  // 5.10 Detail output for any problem records found
  print("== Problem records (empty arrays = clean) ==");
  printjson({
    duplicateCustomerIds: duplicateCustomerIds,
    duplicateProductIds: duplicateProductIds,
    duplicateOrderIds: duplicateOrderIds,
    duplicateEmails: duplicateEmails,
    brokenCustomerReferences: brokenCustomerReferences,
    brokenProductReferences: brokenProductReferences,
    orderTotalMismatches: orderTotalMismatches
  });

  // ----------------------------------------------------------
  // 6. Query plan example
  // ----------------------------------------------------------
  print("== Explain plan for the Delhi customer filter ==");
  printjson(customers.find({ city: "Delhi" }).explain("executionStats"));

  print("SmartMartDB script completed.");
})();
