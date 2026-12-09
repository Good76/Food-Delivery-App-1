PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS categories (id TEXT PRIMARY KEY, name TEXT NOT NULL, icon TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS restaurants (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, source TEXT NOT NULL, emoji TEXT NOT NULL, color TEXT NOT NULL,
 cuisines TEXT NOT NULL, rating REAL NOT NULL, free_delivery INTEGER NOT NULL, delivery_minutes INTEGER NOT NULL,
 description TEXT NOT NULL, address TEXT, latitude REAL, longitude REAL, phone TEXT, opening_hours TEXT, website TEXT
);
CREATE TABLE IF NOT EXISTS restaurant_categories (
 restaurant_id TEXT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
 category_id TEXT NOT NULL REFERENCES categories(id), PRIMARY KEY(restaurant_id,category_id)
);
CREATE TABLE IF NOT EXISTS dishes (
 id TEXT PRIMARY KEY, restaurant_id TEXT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
 name TEXT NOT NULL, category TEXT NOT NULL REFERENCES categories(id), price INTEGER NOT NULL CHECK(price>=0),
 rating REAL NOT NULL, emoji TEXT NOT NULL, description TEXT NOT NULL, image TEXT, source TEXT NOT NULL, source_id TEXT
);
CREATE TABLE IF NOT EXISTS ingredients (
 dish_id TEXT NOT NULL REFERENCES dishes(id) ON DELETE CASCADE, position INTEGER NOT NULL,
 name TEXT NOT NULL, icon TEXT NOT NULL, measure TEXT, PRIMARY KEY(dish_id,position)
);
CREATE TABLE IF NOT EXISTS import_log (id INTEGER PRIMARY KEY, source TEXT NOT NULL, imported_at TEXT NOT NULL, count INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_dishes_restaurant ON dishes(restaurant_id);
