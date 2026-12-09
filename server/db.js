const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const { categories, restaurants } = require('./data');
const file = process.env.DB_PATH || path.join(__dirname, 'db', 'food_delivery.sqlite');
fs.mkdirSync(path.dirname(file), { recursive: true });
const db = new DatabaseSync(file);
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
db.exec('PRAGMA busy_timeout=5000');
function transaction(fn) { db.exec('BEGIN IMMEDIATE'); try { const result=fn(); db.exec('COMMIT'); return result; } catch(e) { db.exec('ROLLBACK'); throw e; } }
const categoryPut = db.prepare('INSERT INTO categories VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, icon=excluded.icon');
const restaurantPut = db.prepare(`INSERT INTO restaurants VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,source=excluded.source,emoji=excluded.emoji,color=excluded.color,cuisines=excluded.cuisines,rating=excluded.rating,free_delivery=excluded.free_delivery,delivery_minutes=excluded.delivery_minutes,description=excluded.description,address=excluded.address,latitude=excluded.latitude,longitude=excluded.longitude,phone=excluded.phone,opening_hours=excluded.opening_hours,website=excluded.website`);
const dishPut = db.prepare(`INSERT INTO dishes VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,category=excluded.category,price=excluded.price,rating=excluded.rating,emoji=excluded.emoji,description=excluded.description,image=excluded.image,source=excluded.source,source_id=excluded.source_id`);
function putCategory(c) { categoryPut.run(c.id,c.name,c.icon); }
function putRestaurant(r) {
 restaurantPut.run(r.id,r.name,r.source||'demo',r.emoji,r.color,JSON.stringify(r.cuisines),r.rating||0,Number(!!r.freeDelivery),r.deliveryMinutes||0,r.description,r.address||null,r.latitude??null,r.longitude??null,r.phone||null,r.openingHours||null,r.website||null);
 db.prepare('DELETE FROM restaurant_categories WHERE restaurant_id=?').run(r.id);
 for(const c of new Set(r.categories)) db.prepare('INSERT INTO restaurant_categories VALUES(?,?)').run(r.id,c);
}
function putDish(d,rid) {
 dishPut.run(d.id,rid,d.name,d.category,d.price,d.rating||0,d.emoji,d.description,d.image||null,d.source||'demo',d.sourceId||null);
 db.prepare('DELETE FROM ingredients WHERE dish_id=?').run(d.id);
 d.ingredients.forEach((i,p)=>db.prepare('INSERT INTO ingredients VALUES(?,?,?,?,?)').run(d.id,p,i.name,i.icon||'🥄',i.measure||null));
}
function migrateDemoCategories() {
 if (db.prepare('PRAGMA user_version').get().user_version >= 1) return;

 const migrateDish = db.prepare(
  "UPDATE dishes SET category=? WHERE id=? AND restaurant_id=? AND source='demo' AND category=?"
 );
 const removeCategory = db.prepare('DELETE FROM restaurant_categories WHERE restaurant_id=? AND category_id=?');
 const addCategory = db.prepare('INSERT OR IGNORE INTO restaurant_categories VALUES(?,?)');
 for (const [restaurantId, dishId, oldDishCategory, oldRestaurantCategory, newCategory] of [
  ['r4', 'd12', 'sushi', 'salad', 'noodles'],
  ['r5', 'd14', 'hotdog', 'hotdog', 'chicken'],
 ]) {
  if (migrateDish.run(newCategory, dishId, restaurantId, oldDishCategory).changes) {
   removeCategory.run(restaurantId, oldRestaurantCategory);
   addCategory.run(restaurantId, newCategory);
  }
 }
 db.exec('PRAGMA user_version = 1');
}
function seed() {
 transaction(()=>{
 for(const c of [...categories,{id:'chicken',name:'Chicken',icon:'🍗'},{id:'pasta',name:'Pasta',icon:'🍝'},{id:'seafood',name:'Seafood',icon:'🐟'},{id:'other',name:'Other',icon:'🍽️'}]) putCategory(c);
 if(!db.prepare('SELECT 1 FROM restaurants WHERE source=? LIMIT 1').get('demo')) for(const r of restaurants) {
  putRestaurant({...r,name:r.name+' (Demo)',description:'Fictional training restaurant. '+r.description});
  for(const d of r.dishes) putDish({...d,price:Math.round(d.price*100),description:'Demo dish. '+d.description},r.id);
 }
 migrateDemoCategories();
 });
}
function getCategories(){return db.prepare('SELECT * FROM categories ORDER BY CASE WHEN id=\'all\' THEN 0 ELSE 1 END, name').all();}
function mapDish(d){return {id:d.id,name:d.name,category:d.category,price:d.price,rating:d.rating,emoji:d.emoji,description:d.description,image:d.image,source:d.source,sourceId:d.source_id,restaurantId:d.restaurant_id,restaurantName:d.restaurant_name,deliveryFee:d.restaurant_source === "demo" && !d.restaurant_free_delivery ? 500 : 0,ingredients:db.prepare('SELECT position AS id,name,icon,measure FROM ingredients WHERE dish_id=? ORDER BY position').all(d.id).map(i=>({...i,id:String(i.id)}))};}
function getDishes(rid){ const sql='SELECT d.*,r.name AS restaurant_name,r.source AS restaurant_source,r.free_delivery AS restaurant_free_delivery FROM dishes d JOIN restaurants r ON r.id=d.restaurant_id';return (rid?db.prepare(sql+' WHERE d.restaurant_id=? ORDER BY d.name').all(rid):db.prepare(sql+' ORDER BY d.name').all()).map(mapDish); }
function getDish(id){const d=db.prepare('SELECT d.*,r.name AS restaurant_name,r.source AS restaurant_source,r.free_delivery AS restaurant_free_delivery FROM dishes d JOIN restaurants r ON r.id=d.restaurant_id WHERE d.id=?').get(id);return d?mapDish(d):null;}
function mapRestaurant(r){return {id:r.id,name:r.name,source:r.source,emoji:r.emoji,color:r.color,cuisines:JSON.parse(r.cuisines),rating:r.rating,freeDelivery:!!r.free_delivery,deliveryMinutes:r.delivery_minutes,description:r.description,address:r.address,latitude:r.latitude,longitude:r.longitude,phone:r.phone,openingHours:r.opening_hours,website:r.website,categories:db.prepare('SELECT category_id FROM restaurant_categories WHERE restaurant_id=?').all(r.id).map(c=>c.category_id),dishes:getDishes(r.id)};}
function getRestaurants(){return db.prepare("SELECT * FROM restaurants ORDER BY CASE source WHEN 'osm' THEN 0 WHEN 'mealdb' THEN 1 ELSE 2 END,name").all().map(mapRestaurant);}
function getRestaurant(id){const r=db.prepare('SELECT * FROM restaurants WHERE id=?').get(id);return r?mapRestaurant(r):null;}
function log(source,count){db.prepare('INSERT INTO import_log(source,imported_at,count) VALUES(?,?,?)').run(source,new Date().toISOString(),count);}
seed();
module.exports={db,transaction,putCategory,putRestaurant,putDish,getCategories,getRestaurants,getRestaurant,getDishes,getDish,log};
