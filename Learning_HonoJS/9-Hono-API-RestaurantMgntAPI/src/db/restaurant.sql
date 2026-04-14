-- Restaurant Management System Database Schema (Simplified for Training)
-- Database: RestaurantManagement

-- =============================================
-- Users Table
-- =============================================

    CREATE TABLE Users (
        user_id INT IDENTITY(1,1) PRIMARY KEY,
        first_name NVARCHAR(50) NOT NULL,
        last_name NVARCHAR(50) NOT NULL,
        email NVARCHAR(100) UNIQUE NOT NULL,
        phone_number NVARCHAR(15),
        password NVARCHAR(255) NOT NULL,
        user_type NVARCHAR(20) DEFAULT 'customer' CHECK (user_type IN ('customer', 'admin', 'staff')),
        created_at DATETIME2 DEFAULT GETDATE(),
        updated_at DATETIME2 DEFAULT GETDATE()
    );


-- =============================================
-- Restaurant Table
-- =============================================

    CREATE TABLE Restaurants (
        restaurant_id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(100) NOT NULL,
        description NVARCHAR(500),
        address NVARCHAR(200) NOT NULL,
        city NVARCHAR(50) NOT NULL,
        phone_number NVARCHAR(15),
        email NVARCHAR(100),
        opening_time TIME,
        closing_time TIME,
        cuisine_type NVARCHAR(50),
        is_active BIT DEFAULT 1,
        created_at DATETIME2 DEFAULT GETDATE()
    );


-- =============================================
-- Categories Table (for menu items)
-- =============================================

    CREATE TABLE Categories (
        category_id INT IDENTITY(1,1) PRIMARY KEY,
        restaurant_id INT NOT NULL,
        name NVARCHAR(50) NOT NULL,
        description NVARCHAR(255),
        is_active BIT DEFAULT 1,
        created_at DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id) ON DELETE CASCADE
    );


-- =============================================
-- Menu Items Table
-- =============================================

    CREATE TABLE MenuItems (
        menu_item_id INT IDENTITY(1,1) PRIMARY KEY,
        restaurant_id INT NOT NULL,
        category_id INT,
        name NVARCHAR(100) NOT NULL,
        description NVARCHAR(500),
        price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
        menuitem_image_url NVARCHAR(255),
        is_available BIT DEFAULT 1,
        prepared_time INT, -- in minutes
        created_at DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id) ON DELETE CASCADE,
        FOREIGN KEY (category_id) REFERENCES Categories(category_id) ON DELETE NO ACTION
    );


--query to add new columns prepared_time 
--ALTER TABLE MenuItems
--ADD prepared_time INT; -- in minutes


-- =============================================
-- Orders Table
-- =============================================

     CREATE TABLE OrdersTable (
      order_id INT IDENTITY(1,1) PRIMARY KEY,
      restaurant_id INT NOT NULL,
      menu_item_id INT NOT NULL,
      customer_id INT NOT NULL,
      order_type NVARCHAR(20) DEFAULT 'dine_in' CHECK (order_type IN ('dine_in', 'takeaway', 'delivery')),
      status NVARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'completed', 'cancelled')),
      total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
      created_at DATETIME2 DEFAULT GETDATE(),
      FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id) ON DELETE NO ACTION,
      FOREIGN KEY (customer_id) REFERENCES Users(user_id) ON DELETE NO ACTION,
      FOREIGN KEY (menu_item_id)REFERENCES MenuItems(menu_item_id) ON DELETE NO ACTION
  );


-- =============================================
-- Order Items Table
-- =============================================

    -- CREATE TABLE OrderItems (
    --     order_item_id INT IDENTITY(1,1) PRIMARY KEY,
    --     order_id INT NOT NULL,
    --     menu_item_id INT NOT NULL,
    --     quantity INT NOT NULL CHECK (quantity > 0),
    --     unit_price DECIMAL(10,2) NOT NULL,
    --     total_price DECIMAL(10,2) NOT NULL,
    --     created_at DATETIME2 DEFAULT GETDATE(),
    --     FOREIGN KEY (order_id) REFERENCES Orders(order_id) ON DELETE CASCADE,
    --     FOREIGN KEY (menu_item_id) REFERENCES MenuItems(menu_item_id) ON DELETE NO ACTION
    -- );

-- =============================================
-- Sample Data Insertion
-- =============================================

-- Insert sample restaurant
INSERT INTO Restaurants (name, description, address, city, phone_number, email, opening_time, closing_time, cuisine_type)
VALUES ('Mathe Restaurant', 'Authentic Comrade Kenyan cuisine in the heart of Embu', '120 Embu', 'EMbu', '+254712345678', 'info@comraderestaurant.com', '08:00', '22:00', 'Kenyan'),
         ('Savory Bites', 'Delicious meals made with love', '45 Nairobi Rd', 'Nairobi', '+254798765432', 'info@savorybites.com', '09:00', '21:00', 'Continental');


-- Insert sample categories
INSERT INTO Categories (restaurant_id, name, description)
VALUES (1, 'Main Dishes', 'Traditional Kenyan main courses');

INSERT INTO Categories (restaurant_id, name, description)
VALUES (1, 'Beverages', 'Refreshing drinks and traditional beverages');

INSERT INTO Categories (restaurant_id, name, description)
VALUES (1, 'Appetizers', 'Light snacks and starters');

-- Insert sample menu items
INSERT INTO MenuItems (restaurant_id, category_id, name, description, price, menuitem_image_url)
VALUES (1, 1, 'Ugali with Sukuma Wiki', 'Traditional cornmeal with collard greens', 250.00, 'https://images.unsplash.com/photo-1586047068846-e54c38be6b79?w=500&h=400&fit=crop');

INSERT INTO MenuItems (restaurant_id, category_id, name, description, price, menuitem_image_url)
VALUES (1, 1, 'Nyama Choma', 'Grilled beef with traditional spices', 800.00, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=400&fit=crop');

INSERT INTO MenuItems (restaurant_id, category_id, name, description, price, menuitem_image_url)
VALUES (1, 2, 'Tusker Beer', 'Cold local beer', 200.00, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&h=400&fit=crop');

INSERT INTO MenuItems (restaurant_id, category_id, name, description, price, menuitem_image_url)
VALUES (1, 3, 'Samosa', 'Crispy triangular pastry with meat filling', 50.00, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&h=400&fit=crop');


-- Insert sample orders
INSERT INTO Orders (restaurant_id, customer_id, order_type, status, total_amount)
VALUES (1, 1, 'dine_in', 'pending', 0.00);
