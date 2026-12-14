# SmartMartDB dataset (synthetic)

## Identity

- Database: `SmartMartDB`
- Source: created for the Assignment 1 academic exercise; no external or public dataset
  was used.
- Licence: not applicable (original synthetic data, submitted for academic assessment).
- Period: order dates run from 10 November 2026 to 20 November 2026 (synthetic dates).
- Record meaning:
  - one Customers document = one customer;
  - one Products document = one catalogue product;
  - one Orders document = one customer order, with its line items embedded in `items`.

## Generation rules

Five records per collection; unique numeric business IDs; consistent field names and
types; non-empty required fields; positive ages, prices and quantities; controlled
product categories and order statuses; `orderDate` stored as a BSON date; each order total
equals the sum of quantity x price across its line items.

## Collections and counts

| Collection | Documents | Business key |
|---|---:|---|
| Customers | 5 | `customerId` |
| Products | 5 | `productId` |
| Orders | 5 | `orderId` |
| **Total** | **15** | |

## Field dictionary

| Collection | Field | Type | Meaning | Rule |
|---|---|---|---|---|
| Customers | customerId | Number | Unique customer ID | Unique positive integer; required |
| Customers | name | String | Customer name | Non-empty; required |
| Customers | email | String | Customer email | Unique; required |
| Customers | city | String | Customer city | Delhi, Mumbai, Jaipur or Bangalore; required |
| Customers | age | Number | Age in years | Positive number; required |
| Products | productId | Number | Unique product ID | Unique positive integer; required |
| Products | productName | String | Product name | Non-empty; required |
| Products | category | String | Product category | Electronics, Fashion or Accessories; required |
| Products | price | Number | Price in INR | Positive number; required |
| Products | stock | Number | Units in stock | Zero or positive integer; required |
| Orders | orderId | Number | Unique order ID | Unique positive integer; required |
| Orders | customerId | Number | Customer reference | Must exist in Customers; required |
| Orders | items | Array | Embedded order lines | Non-empty; each line has productId, quantity and price |
| Orders | items[].productId | Number | Product reference | Must exist in Products |
| Orders | items[].quantity | Number | Units ordered | Positive integer |
| Orders | items[].price | Number | Unit price in INR | Positive number |
| Orders | orderDate | Date | Order date | Valid BSON date; required |
| Orders | totalAmount | Number | Order total in INR | Equals sum(quantity x price); required |
| Orders | status | String | Order status | Delivered, Shipped or Pending; required |

## Relationships

- `Orders.customerId` references `Customers.customerId` (one customer can have many orders).
- `Orders.items[].productId` references `Products.productId` (one product can appear in many
  order lines).
- `items` is embedded inside Orders because line items are read as part of the order.
  Customer and product master data stay in separate collections to avoid duplication.

## Files

| File | Content |
|---|---|
| `customers.csv` / `customers.json` | 5 customer records |
| `products.csv` / `products.json` | 5 product records |
| `orders.csv` / `orders.json` | 5 order records with embedded items |

The CSV and JSON copies contain the same records. JSON is the canonical form for MongoDB
import; CSV is provided for spreadsheet review.

## SHA-256 checksums

```
customers.csv   E795A63FD0BF3901E327B25F3201215A04D8213DAB926D92F7635ABAC032CF64
customers.json  A79006852057BD9AC044D20132E98FCCE7AEA48C230A7ECDEF104CF40C7568EF
products.csv    672F4BA2E162D69DAF01CA932FAD2D2D8BB1BB9724265A01B627D0EFD8CBE7F0
products.json   4954BDE0DCBD4F5D56A4D6076A9792B0005BFBA4BF149135579E4419894DAA7B
orders.csv      7D36FB76FD6832D84B160310908113B9D58BDA299360FC7CCA6DE7E36DB1B3DE
orders.json     0A7682B5550ABF9A7D5394528FBFC0EA7BB7D1B43E0AA9851C68F7CC87C52A58
```

## Notes

- All records are synthetic; no real customer, product or transaction data is included.
- Monetary values are in Indian rupees (INR).
- The dataset is already clean; `../cleaning_log.csv` records the checks and confirms that
  no corrections were required.
