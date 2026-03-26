-- Krishi-link Seed Data
-- Run after schema.sql

USE krishi_link;

-- Insert Admin User (password: admin123)
-- Password hash for 'admin123' using bcrypt
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@krishilink.com', '$2a$10$8K1p/a0dL8FLzHhPxM6fxO5vIvN7fqJm8vHWPqxKVZmLuYp0tYqSi', 'admin');

-- Insert Farmer Users (password: farmer123)
INSERT INTO users (name, email, password, role, phone, address) VALUES
('Ramesh Kumar', 'ramesh@farm.com', '$2a$10$8K1p/a0dL8FLzHhPxM6fxO5vIvN7fqJm8vHWPqxKVZmLuYp0tYqSi', 'farmer', '+91 9876543210', 'Village Greenfield, Punjab'),
('Lakshmi Devi', 'lakshmi@farm.com', '$2a$10$8K1p/a0dL8FLzHhPxM6fxO5vIvN7fqJm8vHWPqxKVZmLuYp0tYqSi', 'farmer', '+91 9876543211', 'Organic Valley, Maharashtra');

-- Insert Categories
INSERT INTO categories (name, description, image) VALUES
('Vegetables', 'Fresh organic vegetables from local farms', '/images/categories/vegetables.jpg'),
('Fruits', 'Seasonal fruits picked at peak ripeness', '/images/categories/fruits.jpg'),
('Grains', 'Whole grains and cereals from sustainable farms', '/images/categories/grains.jpg'),
('Dairy', 'Farm-fresh dairy products', '/images/categories/dairy.jpg'),
('Herbs & Spices', 'Fresh and dried herbs and spices', '/images/categories/herbs.jpg');

-- Insert Products
INSERT INTO products (name, description, price, unit, category_id, farmer_id, image, stock, is_organic, is_featured) VALUES
('Organic Tomatoes', 'Fresh, juicy tomatoes grown without pesticides. Perfect for salads and cooking.', 45.00, 'kg', 1, 2, '/images/products/tomatoes.svg', 100, TRUE, TRUE),
('Fresh Spinach', 'Nutrient-rich spinach leaves, freshly harvested every morning.', 30.00, 'bundle', 1, 2, '/images/products/spinach.svg', 50, TRUE, TRUE),
('Red Onions', 'Premium quality red onions with natural sweetness.', 35.00, 'kg', 1, 2, '/images/products/onions.svg', 200, FALSE, FALSE),
('Farm Fresh Potatoes', 'Locally grown potatoes, perfect for all your cooking needs.', 25.00, 'kg', 1, 3, '/images/products/potatoes.svg', 300, FALSE, TRUE),
('Organic Carrots', 'Sweet and crunchy carrots, rich in vitamins.', 40.00, 'kg', 1, 3, '/images/products/carrots.svg', 80, TRUE, FALSE),
('Fresh Mangoes', 'Alphonso mangoes, the king of fruits. Sweet and aromatic.', 150.00, 'dozen', 2, 2, '/images/products/mangoes.svg', 50, FALSE, TRUE),
('Organic Bananas', 'Naturally ripened bananas from organic farms.', 45.00, 'dozen', 2, 3, '/images/products/bananas.svg', 100, TRUE, TRUE),
('Fresh Apples', 'Crisp and juicy Himalayan apples.', 120.00, 'kg', 2, 2, '/images/products/apples.svg', 60, FALSE, FALSE),
('Basmati Rice', 'Premium aged basmati rice with aromatic fragrance.', 85.00, 'kg', 3, 3, '/images/products/rice.svg', 200, FALSE, TRUE),
('Whole Wheat Flour', 'Stone-ground whole wheat flour, preserving all nutrients.', 50.00, 'kg', 3, 2, '/images/products/wheat-flour.svg', 150, TRUE, FALSE),
('Fresh Milk', 'Farm-fresh cow milk, delivered daily.', 60.00, 'liter', 4, 3, '/images/products/milk.svg', 50, FALSE, TRUE),
('Organic Curd', 'Thick and creamy homemade curd.', 45.00, '500g', 4, 3, '/images/products/curd.svg', 40, TRUE, FALSE),
('Fresh Coriander', 'Aromatic fresh coriander leaves.', 15.00, 'bundle', 5, 2, '/images/products/coriander.svg', 100, TRUE, FALSE),
('Turmeric Powder', 'Pure turmeric powder with high curcumin content.', 180.00, 'kg', 5, 3, '/images/products/turmeric.svg', 30, TRUE, TRUE),
('Green Capsicum', 'Crisp and fresh capsicum harvested from protected farms.', 70.00, 'kg', 1, 2, '/images/products/capsicum.svg', 65, TRUE, FALSE),
('Bottle Gourd', 'Tender bottle gourd ideal for healthy home meals.', 38.00, 'kg', 1, 3, '/images/products/bottle-gourd.svg', 90, FALSE, FALSE),
('Sweet Corn', 'Juicy sweet corn cobs packed with natural sweetness.', 55.00, 'dozen', 1, 2, '/images/products/sweet-corn.svg', 75, FALSE, TRUE),
('Papaya', 'Tree-ripened papaya rich in fiber and vitamins.', 68.00, 'kg', 2, 3, '/images/products/papaya.svg', 85, TRUE, FALSE),
('Pomegranate', 'Ruby-red pomegranates with naturally sweet arils.', 190.00, 'kg', 2, 2, '/images/products/pomegranate.svg', 40, FALSE, TRUE),
('Guava', 'Crunchy guavas sourced from local orchard farms.', 95.00, 'kg', 2, 3, '/images/products/guava.svg', 70, TRUE, FALSE),
('Mustard Oil', 'Cold-pressed mustard oil suitable for daily cooking.', 260.00, 'liter', 3, 2, '/images/products/mustard-oil.svg', 55, TRUE, TRUE),
('Finger Millet Flour', 'Nutritious ragi flour for rotis, porridge, and baking.', 95.00, 'kg', 3, 3, '/images/products/finger-millet.svg', 95, TRUE, FALSE),
('Paneer', 'Fresh cottage cheese made from full-cream milk.', 120.00, '500g', 4, 3, '/images/products/paneer.svg', 35, FALSE, TRUE),
('Farm Butter', 'Traditionally churned butter with rich taste and aroma.', 145.00, '500g', 4, 2, '/images/products/butter.svg', 28, FALSE, FALSE),
('Ginger', 'Aromatic fresh ginger roots for tea and cooking.', 110.00, 'kg', 5, 2, '/images/products/ginger.svg', 60, TRUE, TRUE),
('Cumin Seeds', 'Clean and aromatic cumin seeds from highland farms.', 320.00, 'kg', 5, 3, '/images/products/cumin.svg', 45, TRUE, FALSE);

-- Insert Team Members
INSERT INTO team_members (name, role, image, bio, email, linkedin, order_index) VALUES
('Khushi Shrestha', 'CEO & Co-Founder', 'https://ui-avatars.com/api/?name=Khushi+Shrestha&size=300&background=2d6a4f&color=fff', 'Khushi is passionate about creating sustainable food systems. With expertise in agricultural technology, she founded Krishi-link to bridge the gap between farmers and consumers.', 'khushi@krishilink.com', 'https://linkedin.com/in/khushishrestha', 1),
('Nirjara Chaudhary', 'Head of Operations', 'https://ui-avatars.com/api/?name=Nirjara+Chaudhary&size=300&background=40916c&color=fff', 'Nirjara ensures smooth operations across our supply chain. Her expertise in logistics helps deliver fresh produce from farms to your doorstep efficiently.', 'nirjara@krishilink.com', 'https://linkedin.com/in/nirjarachaudhary', 2),
('Abhi Bikram Basnet', 'Community Relations', 'https://ui-avatars.com/api/?name=Abhi+Basnet&size=300&background=52b788&color=fff', 'Abhi builds and nurtures relationships with farming communities. He works closely with farmers to understand their needs and share their stories.', 'abhi@krishilink.com', 'https://linkedin.com/in/abhibasnet', 3),
('Rosham Babu Lamichhane', 'Farmer Liaison', 'https://ui-avatars.com/api/?name=Rosham+Lamichhane&size=300&background=74c69d&color=fff', 'With deep understanding of farming, Rosham advocates for fair pricing and sustainable practices. He connects farmers directly to consumers.', 'rosham@krishilink.com', 'https://linkedin.com/in/roshamlamichhane', 4);

-- Insert Farmer Stories
INSERT INTO farmer_stories (title, content, farmer_name, farm_name, location, image, is_featured) VALUES
('Elara''s Organic Grapes', 'From a small family farm, Elara has transformed her land into a thriving organic vineyard, providing premium grapes to local markets through FarmDirect. Her journey from traditional farming to organic practices has not only improved soil health but also doubled her income. "Krishi-link gave us direct access to consumers who appreciate quality," she says.', 'Elara', 'Elara''s Vineyard', 'Nashik, Maharashtra', '/images/stories/elara-grapes.jpg', TRUE),
('Ben''s Berry Haven', 'Ben''s passion for sustainable farming shines through his delicious blueberries, cultivated with care and delivered fresh to your table thanks to our partnership. Starting with just half an acre, Ben now manages 5 acres of berry farms. "The fair pricing model helped me expand my farm and support my family," Ben shares.', 'Ben', 'Berry Haven Farm', 'Ooty, Tamil Nadu', '/images/stories/ben-berries.jpg', TRUE),
('Priya''s Organic Revolution', 'Priya converted her family''s conventional farm to fully organic over 3 years. Today, her vegetables are in high demand among health-conscious consumers in the city. "It was a risk, but Krishi-link customers valued our organic produce and paid fair prices," Priya explains.', 'Priya', 'Green Leaf Organics', 'Pune, Maharashtra', '/images/stories/priya-organic.jpg', FALSE),
('Rajan''s Spice Garden', 'Third-generation spice farmer Rajan brings authentic Kerala spices directly to customers. His turmeric and black pepper are known for their exceptional quality and flavor. "My grandfather would be proud to see our spices reaching homes across the country," Rajan smiles.', 'Rajan', 'Heritage Spice Gardens', 'Idukki, Kerala', '/images/stories/rajan-spices.jpg', FALSE);

-- Insert Impact Stats
INSERT INTO impact_stats (label, value, suffix, description, icon, order_index) VALUES
('Farmers Supported', '500', '+', 'Local farmers in our network', 'users', 1),
('Communities Reached', '120', '+', 'Communities served nationwide', 'map-pin', 2),
('Acres Cultivated', '10,000', '+', 'Sustainable farmland', 'leaf', 3),
('Produce Delivered', 'Fresh', 'Daily', 'Farm to table freshness', 'truck', 4);

-- Insert sample contact messages
INSERT INTO contact_messages (name, email, subject, message, is_read) VALUES
('John Doe', 'john@example.com', 'Partnership Inquiry', 'I am interested in partnering with Krishi-link for our restaurant. We need fresh vegetables daily.', FALSE),
('Priya Sharma', 'priya@example.com', 'Becoming a Farmer Partner', 'I have a 10-acre organic farm and would like to join your platform as a seller.', FALSE);

-- Insert newsletter subscribers
INSERT INTO newsletter_subscribers (email) VALUES
('subscriber1@example.com'),
('subscriber2@example.com'),
('subscriber3@example.com');
