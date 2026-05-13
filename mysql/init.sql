USE foodapp;

CREATE TABLE menu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_makanan VARCHAR(255),
    harga INT,
    gambar TEXT,
    kategori VARCHAR(100)
);

INSERT INTO menu (nama_makanan, harga, gambar, kategori) VALUES

-- BURGER
('Monster Beef Burger', 29000, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', 'burger'),

('Double Smash Burger', 35000, 'https://images.unsplash.com/photo-1550547660-d9450f859349', 'burger'),

('Cheese Lava Burger', 32000, 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9', 'burger'),

('Crispy Chicken Burger', 27000, 'https://images.unsplash.com/photo-1606755962773-d324e0a13086', 'burger'),

('BBQ Monster Burger', 39000, 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5', 'burger'),

-- NOODLES
('Spicy Korean Noodles', 24000, 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841', 'noodles'),

('Chicken Ramen Bowl', 26000, 'https://images.unsplash.com/photo-1557872943-16a5ac26437e', 'noodles'),

('Beef Hot Noodles', 28000, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624', 'noodles'),

-- DRINKS
('Brown Sugar Boba', 18000, 'https://images.unsplash.com/photo-1558857563-b371033873b8', 'drink'),

('Matcha Milk', 17000, 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7', 'drink'),

('Chocolate Milkshake', 22000, 'https://images.unsplash.com/photo-1577805947697-89e18249d767', 'drink'),

('Cola Float', 15000, 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13', 'drink'),

-- DESSERT
('Choco Lava Cake', 25000, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c', 'dessert'),

('Ice Cream Waffle', 23000, 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0', 'dessert'),

('Donut Caramel Box', 21000, 'https://images.unsplash.com/photo-1551024601-bec78aea704b', 'dessert'),

('Strawberry Pancake', 26000, 'https://images.unsplash.com/photo-1528207776546-365bb710ee93', 'dessert');