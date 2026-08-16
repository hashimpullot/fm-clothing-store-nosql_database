
// ============================================================
// FM CLOTHING STORE - MONGODB NOSQL DATABASE
// ============================================================
// File: fm_clothing_store_nosql.js
// Purpose: Complete database creation with collections and data
// Database: MongoDB
// ============================================================

// ============================================================
// SWITCH TO DATABASE
// ============================================================

use fm_clothing_store;

// ============================================================
// DROP EXISTING COLLECTIONS (Clean start)
// ============================================================

db.customers.drop();
db.employees.drop();
db.categories.drop();
db.orders.drop();
db.order_items.drop();
db.reviews.drop();
db.payments.drop();
db.stores.drop();
db.products.drop();

// ============================================================
// CREATE AND POPULATE CUSTOMERS COLLECTION
// ============================================================

db.customers.insertMany([
    {
        "user_id": "C001",
        "name": "John Doe",
        "email": "johndoe@example.com",
        "role": "Customer",
        "password_hash": "hashed_password01",
        "contact_number": "+447700900001",
        "address": {
            "street": "123 Main Street",
            "city": "Portsmouth",
            "zip": "PO1 2AB"
        },
        "registration_date": ISODate("2023-01-15")
    },
    {
        "user_id": "C002",
        "name": "Jane Smith",
        "email": "janesmith@example.com",
        "role": "Customer",
        "password_hash": "hashed_password02",
        "contact_number": "+447700900002",
        "address": {
            "street": "456 Oak Avenue",
            "city": "Southampton",
            "zip": "SO15 2AB"
        },
        "registration_date": ISODate("2023-02-20")
    },
    {
        "user_id": "C003",
        "name": "Emily Brown",
        "email": "emilybrown@example.com",
        "role": "Customer",
        "password_hash": "hashed_password03",
        "contact_number": "+447700900003",
        "address": {
            "street": "789 Elm Street",
            "city": "Portsmouth",
            "zip": "PO4 8AB"
        },
        "registration_date": ISODate("2023-03-10")
    },
    {
        "user_id": "C004",
        "name": "Michael Johnson",
        "email": "michaeljohnson@example.com",
        "role": "Customer",
        "password_hash": "hashed_password04",
        "contact_number": "+447700900004",
        "address": {
            "street": "101 Pine Road",
            "city": "Chichester",
            "zip": "PO19 2AB"
        },
        "registration_date": ISODate("2023-04-05")
    },
    {
        "user_id": "C005",
        "name": "Sarah Taylor",
        "email": "sarahtaylor@example.com",
        "role": "Customer",
        "password_hash": "hashed_password05",
        "contact_number": "+447700900005",
        "address": {
            "street": "202 Maple Drive",
            "city": "Fareham",
            "zip": "PO14 2AB"
        },
        "registration_date": ISODate("2023-05-12")
    },
    {
        "user_id": "C006",
        "name": "Thomas Lewis",
        "email": "thomaslewis@example.com",
        "role": "Customer",
        "password_hash": "hashed_password06",
        "contact_number": "+447700900006",
        "address": {
            "street": "303 Birch Boulevard",
            "city": "Portsmouth",
            "zip": "PO5 8AB"
        },
        "registration_date": ISODate("2023-06-18")
    },
    {
        "user_id": "C007",
        "name": "Linda Robinson",
        "email": "lindarobinson@example.com",
        "role": "Customer",
        "password_hash": "hashed_password07",
        "contact_number": "+447700900007",
        "address": {
            "street": "404 Cedar Lane",
            "city": "Gosport",
            "zip": "PO12 2AB"
        },
        "registration_date": ISODate("2023-07-22")
    },
    {
        "user_id": "C008",
        "name": "Robert Wilson",
        "email": "robertwilson@example.com",
        "role": "Customer",
        "password_hash": "hashed_password08",
        "contact_number": "+447700900008",
        "address": {
            "street": "505 Spruce Road",
            "city": "Southampton",
            "zip": "SO14 2AB"
        },
        "registration_date": ISODate("2023-08-14")
    },
    {
        "user_id": "C009",
        "name": "Karen Moore",
        "email": "karenmoore@example.com",
        "role": "Customer",
        "password_hash": "hashed_password09",
        "contact_number": "+447700900009",
        "address": {
            "street": "606 Ash Street",
            "city": "Portsmouth",
            "zip": "PO2 8AB"
        },
        "registration_date": ISODate("2023-09-01")
    },
    {
        "user_id": "C010",
        "name": "James Anderson",
        "email": "jamesanderson@example.com",
        "role": "Customer",
        "password_hash": "hashed_password10",
        "contact_number": "+447700900010",
        "address": {
            "street": "707 Willow Way",
            "city": "Fareham",
            "zip": "PO15 2AB"
        },
        "registration_date": ISODate("2023-10-08")
    },
    {
        "user_id": "C011",
        "name": "Patricia Thomas",
        "email": "patriciathomas@example.com",
        "role": "Customer",
        "password_hash": "hashed_password11",
        "contact_number": "+447700900011",
        "address": {
            "street": "808 Fir Lane",
            "city": "Chichester",
            "zip": "PO18 2AB"
        },
        "registration_date": ISODate("2023-11-05")
    },
    {
        "user_id": "C012",
        "name": "Christopher Martin",
        "email": "christophermartin@example.com",
        "role": "Customer",
        "password_hash": "hashed_password12",
        "contact_number": "+447700900012",
        "address": {
            "street": "909 Poplar Drive",
            "city": "Portsmouth",
            "zip": "PO3 8AB"
        },
        "registration_date": ISODate("2023-12-01")
    }
]);

// ============================================================
// CREATE AND POPULATE EMPLOYEES COLLECTION
// ============================================================

db.employees.insertMany([
    {
        "employee_id": "E001",
        "name": "Alice Green",
        "email": "alicegreen@example.com",
        "role": "Sales Associate",
        "hire_date": ISODate("2023-05-01"),
        "salary": 25000,
        "branch": "Portsmouth",
        "contact_number": "+447700900021"
    },
    {
        "employee_id": "E002",
        "name": "Bob Brown",
        "email": "bobbrown@example.com",
        "role": "Manager",
        "hire_date": ISODate("2023-03-10"),
        "salary": 35000,
        "branch": "Chichester",
        "contact_number": "+447700900022"
    },
    {
        "employee_id": "E003",
        "name": "Carol White",
        "email": "carolwhite@example.com",
        "role": "Cashier",
        "hire_date": ISODate("2023-06-15"),
        "salary": 22000,
        "branch": "Portsmouth",
        "contact_number": "+447700900023"
    },
    {
        "employee_id": "E004",
        "name": "David Johnson",
        "email": "davidjohnson@example.com",
        "role": "Inventory Specialist",
        "hire_date": ISODate("2023-04-25"),
        "salary": 28000,
        "branch": "Gosport",
        "contact_number": "+447700900024"
    },
    {
        "employee_id": "E005",
        "name": "Emma Clark",
        "email": "emmaclark@example.com",
        "role": "Store Manager",
        "hire_date": ISODate("2023-02-18"),
        "salary": 40000,
        "branch": "Havant",
        "contact_number": "+447700900025"
    }
]);

// ============================================================
// CREATE AND POPULATE CATEGORIES COLLECTION
// ============================================================

db.categories.insertMany([
    { "category_id": "CAT001", "category_name": "T-Shirts" },
    { "category_id": "CAT002", "category_name": "Jeans" },
    { "category_id": "CAT003", "category_name": "Dresses" },
    { "category_id": "CAT004", "category_name": "Jackets" },
    { "category_id": "CAT005", "category_name": "Shoes" },
    { "category_id": "CAT006", "category_name": "Accessories" },
    { "category_id": "CAT007", "category_name": "Sweaters" }
]);

// ============================================================
// CREATE AND POPULATE STORES COLLECTION
// ============================================================

db.stores.insertMany([
    {
        "store_id": "ST001",
        "store_name": "FM Fashion Central",
        "location": "123 Main St, New York, NY 10001"
    },
    {
        "store_id": "ST002",
        "store_name": "FM Outlet Mall",
        "location": "456 Oak Ave, Los Angeles, CA 90001"
    },
    {
        "store_id": "ST003",
        "store_name": "FM Boutique",
        "location": "789 Elm St, Chicago, IL 60601"
    },
    {
        "store_id": "ST004",
        "store_name": "FM Plaza",
        "location": "202 Maple Dr, Houston, TX 77001"
    },
    {
        "store_id": "ST005",
        "store_name": "FM Square",
        "location": "505 Walnut St, Philadelphia, PA 19101"
    }
]);

// ============================================================
// CREATE AND POPULATE PRODUCTS COLLECTION
// ============================================================

db.products.insertMany([
    {
        "product_id": "P001",
        "name": "Classic White Tee",
        "description": "Classic cotton white t-shirt",
        "price": 19.99,
        "size": "M",
        "composition": "100% Cotton",
        "category_id": "CAT001",
        "stock_quantity": 50
    },
    {
        "product_id": "P002",
        "name": "Graphic Print Tee",
        "description": "Graphic print cotton t-shirt",
        "price": 24.99,
        "size": "L",
        "composition": "100% Cotton",
        "category_id": "CAT001",
        "stock_quantity": 30
    },
    {
        "product_id": "P003",
        "name": "Striped Polo Shirt",
        "description": "Striped polo shirt",
        "price": 29.99,
        "size": "M",
        "composition": "95% Cotton, 5% Elastane",
        "category_id": "CAT001",
        "stock_quantity": 25
    },
    {
        "product_id": "P004",
        "name": "Denim Jacket",
        "description": "Classic denim jacket",
        "price": 89.99,
        "size": "L",
        "composition": "100% Cotton Denim",
        "category_id": "CAT004",
        "stock_quantity": 15
    },
    {
        "product_id": "P005",
        "name": "Leather Biker Jacket",
        "description": "Genuine leather biker jacket",
        "price": 149.99,
        "size": "XL",
        "composition": "100% Leather",
        "category_id": "CAT004",
        "stock_quantity": 10
    },
    {
        "product_id": "P006",
        "name": "Maxi Sundress",
        "description": "Flowing maxi sundress",
        "price": 79.99,
        "size": "S",
        "composition": "100% Viscose",
        "category_id": "CAT003",
        "stock_quantity": 20
    },
    {
        "product_id": "P007",
        "name": "Wrap Midi Dress",
        "description": "Elegant wrap midi dress",
        "price": 99.99,
        "size": "M",
        "composition": "95% Polyester, 5% Elastane",
        "category_id": "CAT003",
        "stock_quantity": 15
    },
    {
        "product_id": "P008",
        "name": "Canvas Sneakers",
        "description": "Comfortable canvas sneakers",
        "price": 59.99,
        "size": "9",
        "composition": "Canvas upper, Rubber sole",
        "category_id": "CAT005",
        "stock_quantity": 30
    },
    {
        "product_id": "P009",
        "name": "Silver Hoop Earrings",
        "description": "Sterling silver hoop earrings",
        "price": 34.99,
        "size": "One Size",
        "composition": "925 Sterling Silver",
        "category_id": "CAT006",
        "stock_quantity": 40
    },
    {
        "product_id": "P010",
        "name": "Leather Belt",
        "description": "Genuine leather belt",
        "price": 39.99,
        "size": "32",
        "composition": "100% Leather",
        "category_id": "CAT006",
        "stock_quantity": 25
    }
]);

// ============================================================
// CREATE AND POPULATE ORDERS COLLECTION
// ============================================================

db.orders.insertMany([
    {
        "order_id": "ORD001",
        "customer_id": "C001",
        "store_id": "ST001",
        "order_date": ISODate("2023-11-10"),
        "total_amount": 119.97,
        "shipping_address": {
            "street": "123 Main Street",
            "city": "Portsmouth",
            "zip": "PO1 2AB"
        },
        "order_status": "Delivered"
    },
    {
        "order_id": "ORD002",
        "customer_id": "C003",
        "store_id": "ST002",
        "order_date": ISODate("2023-11-15"),
        "total_amount": 149.99,
        "shipping_address": {
            "street": "789 Elm Street",
            "city": "Portsmouth",
            "zip": "PO4 8AB"
        },
        "order_status": "Shipped"
    },
    {
        "order_id": "ORD003",
        "customer_id": "C005",
        "store_id": "ST003",
        "order_date": ISODate("2023-11-20"),
        "total_amount": 129.99,
        "shipping_address": {
            "street": "202 Maple Drive",
            "city": "Fareham",
            "zip": "PO14 2AB"
        },
        "order_status": "Delivered"
    },
    {
        "order_id": "ORD004",
        "customer_id": "C002",
        "store_id": "ST004",
        "order_date": ISODate("2023-11-25"),
        "total_amount": 109.99,
        "shipping_address": {
            "street": "456 Oak Avenue",
            "city": "Southampton",
            "zip": "SO15 2AB"
        },
        "order_status": "Processing"
    },
    {
        "order_id": "ORD005",
        "customer_id": "C006",
        "store_id": "ST005",
        "order_date": ISODate("2023-12-01"),
        "total_amount": 129.99,
        "shipping_address": {
            "street": "303 Birch Boulevard",
            "city": "Portsmouth",
            "zip": "PO5 8AB"
        },
        "order_status": "Shipped"
    },
    {
        "order_id": "ORD006",
        "customer_id": "C004",
        "store_id": "ST001",
        "order_date": ISODate("2023-12-05"),
        "total_amount": 89.99,
        "shipping_address": {
            "street": "101 Pine Road",
            "city": "Chichester",
            "zip": "PO19 2AB"
        },
        "order_status": "Delivered"
    },
    {
        "order_id": "ORD007",
        "customer_id": "C007",
        "store_id": "ST002",
        "order_date": ISODate("2023-12-10"),
        "total_amount": 99.98,
        "shipping_address": {
            "street": "404 Cedar Lane",
            "city": "Gosport",
            "zip": "PO12 2AB"
        },
        "order_status": "Processing"
    }
]);

// ============================================================
// CREATE AND POPULATE ORDER_ITEMS COLLECTION
// ============================================================

db.order_items.insertMany([
    {
        "order_item_id": "OI001",
        "order_id": "ORD001",
        "product_id": "P001",
        "quantity": 2,
        "price": 19.99
    },
    {
        "order_item_id": "OI002",
        "order_id": "ORD001",
        "product_id": "P003",
        "quantity": 1,
        "price": 29.99
    },
    {
        "order_item_id": "OI003",
        "order_id": "ORD002",
        "product_id": "P005",
        "quantity": 1,
        "price": 149.99
    },
    {
        "order_item_id": "OI004",
        "order_id": "ORD003",
        "product_id": "P006",
        "quantity": 1,
        "price": 79.99
    },
    {
        "order_item_id": "OI005",
        "order_id": "ORD003",
        "product_id": "P009",
        "quantity": 1,
        "price": 34.99
    },
    {
        "order_item_id": "OI006",
        "order_id": "ORD004",
        "product_id": "P002",
        "quantity": 1,
        "price": 24.99
    },
    {
        "order_item_id": "OI007",
        "order_id": "ORD004",
        "product_id": "P008",
        "quantity": 1,
        "price": 59.99
    },
    {
        "order_item_id": "OI008",
        "order_id": "ORD005",
        "product_id": "P007",
        "quantity": 1,
        "price": 99.99
    },
    {
        "order_item_id": "OI009",
        "order_id": "ORD005",
        "product_id": "P010",
        "quantity": 1,
        "price": 39.99
    },
    {
        "order_item_id": "OI010",
        "order_id": "ORD006",
        "product_id": "P004",
        "quantity": 1,
        "price": 89.99
    },
    {
        "order_item_id": "OI011",
        "order_id": "ORD007",
        "product_id": "P001",
        "quantity": 1,
        "price": 19.99
    },
    {
        "order_item_id": "OI012",
        "order_id": "ORD007",
        "product_id": "P002",
        "quantity": 1,
        "price": 24.99
    }
]);

// ============================================================
// CREATE AND POPULATE REVIEWS COLLECTION
// ============================================================

db.reviews.insertMany([
    {
        "review_id": "R001",
        "product_id": "P001",
        "customer_id": "C001",
        "rating": 5,
        "review_text": "Great quality t-shirt, fits perfectly!",
        "review_date": ISODate("2023-11-12")
    },
    {
        "review_id": "R002",
        "product_id": "P003",
        "customer_id": "C002",
        "rating": 4,
        "review_text": "Nice polo shirt, good material.",
        "review_date": ISODate("2023-11-18")
    },
    {
        "review_id": "R003",
        "product_id": "P005",
        "customer_id": "C003",
        "rating": 5,
        "review_text": "Amazing leather jacket, worth every penny!",
        "review_date": ISODate("2023-11-20")
    },
    {
        "review_id": "R004",
        "product_id": "P006",
        "customer_id": "C004",
        "rating": 3,
        "review_text": "Nice dress but color slightly different.",
        "review_date": ISODate("2023-11-22")
    },
    {
        "review_id": "R005",
        "product_id": "P009",
        "customer_id": "C005",
        "rating": 5,
        "review_text": "Beautiful earrings, love them!",
        "review_date": ISODate("2023-11-25")
    },
    {
        "review_id": "R006",
        "product_id": "P002",
        "customer_id": "C006",
        "rating": 4,
        "review_text": "Cool design, good quality.",
        "review_date": ISODate("2023-12-02")
    },
    {
        "review_id": "R007",
        "product_id": "P008",
        "customer_id": "C007",
        "rating": 4,
        "review_text": "Comfortable shoes, good for daily wear.",
        "review_date": ISODate("2023-12-05")
    },
    {
        "review_id": "R008",
        "product_id": "P007",
        "customer_id": "C008",
        "rating": 5,
        "review_text": "Elegant dress, perfect for events.",
        "review_date": ISODate("2023-12-08")
    }
]);

// ============================================================
// CREATE AND POPULATE PAYMENTS COLLECTION
// ============================================================

db.payments.insertMany([
    {
        "payment_id": "PAY001",
        "order_id": "ORD001",
        "amount": 119.97,
        "payment_date": ISODate("2023-11-10"),
        "payment_method": "Credit Card",
        "status": "Completed"
    },
    {
        "payment_id": "PAY002",
        "order_id": "ORD002",
        "amount": 149.99,
        "payment_date": ISODate("2023-11-15"),
        "payment_method": "PayPal",
        "status": "Completed"
    },
    {
        "payment_id": "PAY003",
        "order_id": "ORD003",
        "amount": 129.99,
        "payment_date": ISODate("2023-11-20"),
        "payment_method": "Debit Card",
        "status": "Completed"
    },
    {
        "payment_id": "PAY004",
        "order_id": "ORD004",
        "amount": 109.99,
        "payment_date": ISODate("2023-11-25"),
        "payment_method": "Credit Card",
        "status": "Pending"
    },
    {
        "payment_id": "PAY005",
        "order_id": "ORD005",
        "amount": 129.99,
        "payment_date": ISODate("2023-12-01"),
        "payment_method": "PayPal",
        "status": "Completed"
    },
    {
        "payment_id": "PAY006",
        "order_id": "ORD006",
        "amount": 89.99,
        "payment_date": ISODate("2023-12-05"),
        "payment_method": "Debit Card",
        "status": "Completed"
    },
    {
        "payment_id": "PAY007",
        "order_id": "ORD007",
        "amount": 99.98,
        "payment_date": ISODate("2023-12-10"),
        "payment_method": "Credit Card",
        "status": "Pending"
    }
]);

// ============================================================
// CREATE INDEXES FOR PERFORMANCE
// ============================================================

// Index for faster product lookups in order_items
db.order_items.createIndex({ "product_id": 1 });

// Index for faster customer lookups in orders
db.orders.createIndex({ "customer_id": 1 });

// Index for faster product lookups in reviews
db.reviews.createIndex({ "product_id": 1 });

// Index for faster order lookups in payments
db.payments.createIndex({ "order_id": 1 });

// Index for faster order date sorting
db.orders.createIndex({ "order_date": -1 });

// ============================================================
// VERIFICATION
// ============================================================

print("============================================================");
print("FM CLOTHING STORE - MONGODB DATABASE SETUP COMPLETE");
print("============================================================");
print("Collections created:");
print("  - customers: " + db.customers.count() + " records");
print("  - employees: " + db.employees.count() + " records");
print("  - categories: " + db.categories.count() + " records");
print("  - stores: " + db.stores.count() + " records");
print("  - products: " + db.products.count() + " records");
print("  - orders: " + db.orders.count() + " records");
print("  - order_items: " + db.order_items.count() + " records");
print("  - reviews: " + db.reviews.count() + " records");
print("  - payments: " + db.payments.count() + " records");
print("============================================================");
print("Database ready for queries!");
print("============================================================");