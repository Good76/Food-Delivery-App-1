// REST API backed by SQLite.
const express = require('express');
const cors = require('cors');
const os = require('os');
const { db, getCategories, getRestaurants, getRestaurant, getDish, getDishes } = require('./db');

const app = express();
app.use(cors());

const summary = ({ dishes, ...r }) => ({ ...r, dishesCount: dishes.length });

app.get('/api/categories', (_req, res) => res.json(getCategories()));

// ?category=pizza  &  ?q=rose
app.get('/api/restaurants', (req, res) => {
  const { category, q } = req.query;
  let list = getRestaurants();
  if (category && category !== 'all') list = list.filter((r) => r.categories.includes(category));
  if (q) {
    const s = String(q).toLowerCase();
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
         (r.address || "").toLowerCase().includes(s) ||
        r.cuisines.some((c) => c.toLowerCase().includes(s)) ||
        r.dishes.some((d) => d.name.toLowerCase().includes(s))
    );
  }
  res.json(list.map(summary));
});

app.get('/api/restaurants/:id', (req, res) => {
  const r = getRestaurant(req.params.id);
  if (!r) return res.status(404).json({ error: 'Restaurant not found' });
  res.json(r);
});

// Dish with its composition (ingredients)
app.get('/api/dishes/:id', (req, res) => {
  const dish = getDish(req.params.id);
  if (dish) return res.json(dish);
  res.status(404).json({ error: 'Dish not found' });
});

app.get('/api/dishes', (req, res) => {
  const s = String(req.query.q || '').toLowerCase();
  const all = getDishes();
  res.json(s ? all.filter((d) => d.name.toLowerCase().includes(s)) : all);
});

app.get('/api/health', (_req,res) => res.json({ok:true, database:'SQLite', restaurants:db.prepare('SELECT COUNT(*) AS n FROM restaurants').get().n, dishes:db.prepare('SELECT COUNT(*) AS n FROM dishes').get().n, imports:db.prepare('SELECT source, imported_at, count FROM import_log ORDER BY id DESC LIMIT 10').all()}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API: http://localhost:${PORT}/api/restaurants`);
  for (const list of Object.values(os.networkInterfaces()))
    for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log(`LAN: http://${n.address}:${PORT}`);
});
