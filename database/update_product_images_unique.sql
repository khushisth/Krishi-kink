-- Update existing product records to use unique image assets
-- Run this if your database was already seeded before the SVG image update.

USE krishi_link;

UPDATE products SET image = '/images/products/tomatoes.svg' WHERE name = 'Organic Tomatoes';
UPDATE products SET image = '/images/products/spinach.svg' WHERE name = 'Fresh Spinach';
UPDATE products SET image = '/images/products/onions.svg' WHERE name = 'Red Onions';
UPDATE products SET image = '/images/products/potatoes.svg' WHERE name = 'Farm Fresh Potatoes';
UPDATE products SET image = '/images/products/carrots.svg' WHERE name = 'Organic Carrots';
UPDATE products SET image = '/images/products/mangoes.svg' WHERE name = 'Fresh Mangoes';
UPDATE products SET image = '/images/products/bananas.svg' WHERE name = 'Organic Bananas';
UPDATE products SET image = '/images/products/apples.svg' WHERE name = 'Fresh Apples';
UPDATE products SET image = '/images/products/rice.svg' WHERE name = 'Basmati Rice';
UPDATE products SET image = '/images/products/wheat-flour.svg' WHERE name = 'Whole Wheat Flour';
UPDATE products SET image = '/images/products/milk.svg' WHERE name = 'Fresh Milk';
UPDATE products SET image = '/images/products/curd.svg' WHERE name = 'Organic Curd';
UPDATE products SET image = '/images/products/coriander.svg' WHERE name = 'Fresh Coriander';
UPDATE products SET image = '/images/products/turmeric.svg' WHERE name = 'Turmeric Powder';
UPDATE products SET image = '/images/products/capsicum.svg' WHERE name = 'Green Capsicum';
UPDATE products SET image = '/images/products/bottle-gourd.svg' WHERE name = 'Bottle Gourd';
UPDATE products SET image = '/images/products/sweet-corn.svg' WHERE name = 'Sweet Corn';
UPDATE products SET image = '/images/products/papaya.svg' WHERE name = 'Papaya';
UPDATE products SET image = '/images/products/pomegranate.svg' WHERE name = 'Pomegranate';
UPDATE products SET image = '/images/products/guava.svg' WHERE name = 'Guava';
UPDATE products SET image = '/images/products/mustard-oil.svg' WHERE name = 'Mustard Oil';
UPDATE products SET image = '/images/products/finger-millet.svg' WHERE name = 'Finger Millet Flour';
UPDATE products SET image = '/images/products/paneer.svg' WHERE name = 'Paneer';
UPDATE products SET image = '/images/products/butter.svg' WHERE name = 'Farm Butter';
UPDATE products SET image = '/images/products/ginger.svg' WHERE name = 'Ginger';
UPDATE products SET image = '/images/products/cumin.svg' WHERE name = 'Cumin Seeds';
