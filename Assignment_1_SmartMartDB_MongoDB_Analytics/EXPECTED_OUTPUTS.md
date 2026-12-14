# SmartMartDB – Expected Query Outputs

These are the expected results of `SmartMartDB.js` when it is run against the supplied
15-document dataset. The script uses upserts by business ID, so re-running it does not
create duplicates.

## 1. Counts

| Collection | Documents |
|---|---:|
| Customers | 5 |
| Products | 5 |
| Orders | 5 |
| **Total** | **15** |

## 2. Filters

**Customers from Delhi (2)**

| customerId | name | city |
|---:|---|---|
| 101 | Rahul Sharma | Delhi |
| 103 | Aman Singh | Delhi |

**Customers older than 24 (3)**

| customerId | name | age |
|---:|---|---:|
| 102 | Priya Verma | 26 |
| 104 | Neha Gupta | 25 |
| 105 | Rohit Kumar | 28 |

**Electronics products (3)**

| productId | productName | price | stock |
|---:|---|---:|---:|
| 201 | Laptop | 55000 | 10 |
| 202 | Mobile | 20000 | 15 |
| 205 | Headphones | 1500 | 25 |

**Products priced above 5000 (2)**

| productId | productName | price |
|---:|---|---:|
| 201 | Laptop | 55000 |
| 202 | Mobile | 20000 |

**Shipped orders (2)**

| orderId | customerId | totalAmount | status |
|---:|---:|---:|---|
| 302 | 102 | 23000 | Shipped |
| 305 | 105 | 57500 | Shipped |

## 3. Projection

`customers.find({}, {_id:0, name:1, city:1})` returns:

| name | city |
|---|---|
| Rahul Sharma | Delhi |
| Priya Verma | Mumbai |
| Aman Singh | Delhi |
| Neha Gupta | Jaipur |
| Rohit Kumar | Bangalore |

## 4. Sorting

**Customers by age, highest first (5)**

| name | age |
|---|---:|
| Rohit Kumar | 28 |
| Priya Verma | 26 |
| Neha Gupta | 25 |
| Rahul Sharma | 24 |
| Aman Singh | 22 |

**Orders above 10000 by totalAmount, highest first (3)**

| orderId | totalAmount |
|---:|---:|
| 305 | 57500 |
| 301 | 55000 |
| 302 | 23000 |

## 5. Relationship-aware queries

**Orders joined to Customers** – every order receives one matching `customerDetails` array:

| orderId | customer | totalAmount | status |
|---:|---|---:|---|
| 301 | Rahul Sharma | 55000 | Delivered |
| 302 | Priya Verma | 23000 | Shipped |
| 303 | Aman Singh | 5000 | Delivered |
| 304 | Neha Gupta | 1500 | Pending |
| 305 | Rohit Kumar | 57500 | Shipped |

**Order line items joined to Products** – 7 line items are returned, and each one has a
matching `productDetails` array (no empty matches):

| orderId | productId | product | quantity | unit price |
|---:|---:|---|---:|---:|
| 301 | 201 | Laptop | 1 | 55000 |
| 302 | 202 | Mobile | 1 | 20000 |
| 302 | 204 | Watch | 1 | 3000 |
| 303 | 203 | Shoes | 2 | 2500 |
| 304 | 205 | Headphones | 1 | 1500 |
| 305 | 201 | Laptop | 1 | 55000 |
| 305 | 203 | Shoes | 1 | 2500 |

## 6. Aggregations

**Total sales**

```json
[{ "_id": null, "totalSales": 142000 }]
```

**Product category counts**

| category | count |
|---|---:|
| Accessories | 1 |
| Electronics | 3 |
| Fashion | 1 |

**Order status counts**

| status | count |
|---|---:|
| Delivered | 2 |
| Pending | 1 |
| Shipped | 2 |

## 7. Validation summary

All problem counters must be zero:

```json
{
  "duplicates": { "customerIds": 0, "productIds": 0, "orderIds": 0, "customerEmails": 0 },
  "missingRequiredFields": { "customers": 0, "products": 0, "orders": 0 },
  "typeErrors": { "customers": 0, "products": 0, "orders": 0 },
  "invalidRanges": { "customers": 0, "products": 0, "orders": 0 },
  "vocabularyErrors": { "cities": 0, "categories": 0, "statuses": 0 },
  "invalidOrderDates": 0,
  "brokenReferences": { "customers": 0, "products": 0 },
  "orderTotalMismatches": 0
}
```

`Problem records` prints empty arrays for duplicate IDs, duplicate emails, broken
customer references, broken product references and order-total mismatches.

## 8. Explain plan

`customers.find({city:"Delhi"}).explain("executionStats")` shows the winning plan and its
execution statistics. On a fresh database with no supporting index it performs a
collection scan over 5 customer documents and returns 2. Creating an index on `city`
would change the winning plan to an index scan.
