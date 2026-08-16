# FM Clothing Store NoSQL Database

A MongoDB NoSQL database system for FM Clothing Store e-commerce platform.

---

## About

This is a complete NoSQL database project for FM Clothing Store using MongoDB. It handles e-commerce operations including customers, products, orders, payments, employees, stores, categories, order items, and reviews.

---

## What's Inside

- 9 MongoDB Collections
- Customer Records with Embedded Addresses
- Product Catalog with Categories
- Order Management with Payment Tracking
- Employee Records
- Store Information
- Review System
- 5 Analytical Queries
- Query Results

---

## Collections

| Collection | Purpose |
|------------|---------|
| customers | Customer information with embedded addresses |
| employees | Staff records and roles |
| categories | Product categories |
| orders | Customer orders with shipping details |
| order_items | Individual items within each order |
| reviews | Customer product reviews and ratings |
| payments | Payment transactions and methods |
| stores | Store locations and details |
| products | Product catalog with pricing and stock |

---

## Quick Start

### Prerequisites
- MongoDB (version 4.0 or higher)
- MongoDB Compass (optional)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/fm-clothing-store-nosql-database.git
cd fm-clothing-store-nosql-database

# 2. Start MongoDB
mongod

# 3. Connect to MongoDB
mongo

# 4. Switch to database
use fm_clothing_store

# 5. Run the script
load("fm_clothing_store_nosql.js")