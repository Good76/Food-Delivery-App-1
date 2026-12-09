// Local data: ONLY restaurants and dish composition (ingredients).
const ING = {
  cheese: { name: 'Cheese', icon: '🧀' },
  tomato: { name: 'Tomato', icon: '🍅' },
  onion: { name: 'Onion', icon: '🧅' },
  pepper: { name: 'Pepper', icon: '🌶️' },
  mushroom: { name: 'Mushroom', icon: '🍄' },
  lettuce: { name: 'Lettuce', icon: '🥬' },
  beef: { name: 'Beef', icon: '🥩' },
  chicken: { name: 'Chicken', icon: '🍗' },
  bacon: { name: 'Bacon', icon: '🥓' },
  egg: { name: 'Egg', icon: '🥚' },
  bread: { name: 'Bun', icon: '🍞' },
  potato: { name: 'Potato', icon: '🥔' },
  shrimp: { name: 'Shrimp', icon: '🍤' },
  rice: { name: 'Rice', icon: '🍚' },
  fish: { name: 'Salmon', icon: '🐟' },
  avocado: { name: 'Avocado', icon: '🥑' },
  corn: { name: 'Corn', icon: '🌽' },
  olive: { name: 'Olives', icon: '🫒' },
  noodles: { name: 'Noodles', icon: '🍜' },
  garlic: { name: 'Garlic', icon: '🧄' },
};
const ings = (...keys) => keys.map((k) => ({ id: k, ...ING[k] }));

const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'burger', name: 'Burger', icon: '🍔' },
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'hotdog', name: 'Hot Dog', icon: '🌭' },
  { id: 'sushi', name: 'Sushi', icon: '🍣' },
  { id: 'salad', name: 'Salad', icon: '🥗' },
  { id: 'noodles', name: 'Noodles', icon: '🍜' },
];

const restaurants = [
  {
    id: 'r1', name: 'Rose Garden Restaurant', emoji: '🥗', color: '#FFE2C8',
    cuisines: ['Burger', 'Salad', 'Pasta'], rating: 4.7, freeDelivery: true, deliveryMinutes: 20,
    description: 'Cozy place with homemade dishes and fresh salads.',
    categories: ['burger', 'salad'],
    dishes: [
      { id: 'd1', name: 'Burger Bistro', category: 'burger', price: 40, rating: 4.6, emoji: '🍔', description: 'Juicy beef patty, crisp lettuce and our signature sauce.', ingredients: ings('bread', 'beef', 'cheese', 'lettuce', 'tomato', 'onion') },
      { id: 'd2', name: 'Smokin’ Burger', category: 'burger', price: 60, rating: 4.4, emoji: '🍔', description: 'Burger with bacon and smoky barbecue sauce.', ingredients: ings('bread', 'beef', 'bacon', 'cheese', 'onion') },
      { id: 'd3', name: 'Green Garden Salad', category: 'salad', price: 28, rating: 4.8, emoji: '🥗', description: 'Light salad with avocado, olives and cherry tomatoes.', ingredients: ings('lettuce', 'avocado', 'tomato', 'olive', 'corn') },
    ],
  },
  {
    id: 'r2', name: 'Spicy Restaurant', emoji: '🍔', color: '#FFD9D0',
    cuisines: ['Burger', 'Hot Dog', 'Pizza'], rating: 4.5, freeDelivery: false, deliveryMinutes: 25,
    description: 'Spicy burgers and pizza for every taste. Your best choice for a quick bite.',
    categories: ['burger', 'pizza', 'hotdog'],
    dishes: [
      { id: 'd4', name: 'Burger Ferguson', category: 'burger', price: 40, rating: 4.5, emoji: '🍔', description: 'Classic cheeseburger with spicy jalapeno.', ingredients: ings('bread', 'beef', 'cheese', 'pepper', 'lettuce') },
      { id: 'd5', name: 'Rockin’ Burgers', category: 'burger', price: 50, rating: 4.7, emoji: '🍔', description: 'Double patty, bacon and pickled onion.', ingredients: ings('bread', 'beef', 'bacon', 'onion', 'cheese') },
      { id: 'd6', name: 'Pizza Calzone European', category: 'pizza', price: 64, rating: 4.7, emoji: '🍕', description: 'Folded pizza with mozzarella, mushrooms and European-style tomatoes.', ingredients: ings('cheese', 'tomato', 'mushroom', 'onion', 'pepper', 'olive') },
      { id: 'd7', name: 'Hot Dog Chicago', category: 'hotdog', price: 22, rating: 4.3, emoji: '🌭', description: 'Sausage in a soft bun with mustard and relish.', ingredients: ings('bread', 'beef', 'onion', 'tomato', 'pepper') },
    ],
  },
  {
    id: 'r3', name: 'Tasty Treat Gallery', emoji: '🍕', color: '#FFF0B8',
    cuisines: ['Pizza', 'Pasta'], rating: 4.6, freeDelivery: true, deliveryMinutes: 30,
    description: 'Thin-crust pizza from a wood-fired oven.',
    categories: ['pizza'],
    dishes: [
      { id: 'd8', name: 'Pizza Margherita', category: 'pizza', price: 32, rating: 4.6, emoji: '🍕', description: 'Tomato sauce, mozzarella and fresh basil.', ingredients: ings('cheese', 'tomato', 'garlic') },
      { id: 'd9', name: 'Pizza Pepperoni', category: 'pizza', price: 38, rating: 4.8, emoji: '🍕', description: 'Pepperoni, cheese and hot chili pepper.', ingredients: ings('cheese', 'bacon', 'pepper', 'tomato', 'onion') },
      { id: 'd10', name: 'Pizza Funghi', category: 'pizza', price: 36, rating: 4.4, emoji: '🍕', description: 'Wild mushrooms, cheese and garlic butter.', ingredients: ings('cheese', 'mushroom', 'garlic', 'olive') },
    ],
  },
  {
    id: 'r4', name: 'Uttora Coffee House', emoji: '🍣', color: '#D8F0E0',
    cuisines: ['Sushi', 'Noodles', 'Rice'], rating: 4.8, freeDelivery: true, deliveryMinutes: 35,
    description: 'Japanese kitchen: rolls, poke and wok noodles.',
    categories: ['sushi', 'noodles'],
    dishes: [
      { id: 'd11', name: 'Salmon Roll Set', category: 'sushi', price: 55, rating: 4.9, emoji: '🍣', description: 'Set of 8 rolls with salmon and avocado.', ingredients: ings('rice', 'fish', 'avocado', 'egg') },
      { id: 'd12', name: 'Shrimp Wok Noodles', category: 'noodles', price: 42, rating: 4.5, emoji: '🍜', description: 'Wok noodles with shrimp, vegetables and garlic.', ingredients: ings('noodles', 'shrimp', 'garlic', 'pepper', 'onion') },
    ],
  },
  {
    id: 'r5', name: 'Chicken King', emoji: '🍗', color: '#E4DAFF',
    cuisines: ['Chicken', 'Fries'], rating: 4.2, freeDelivery: false, deliveryMinutes: 18,
    description: 'Crispy chicken and golden fries.',
    categories: ['burger', 'chicken'],
    dishes: [
      { id: 'd13', name: 'Crispy Chicken Burger', category: 'burger', price: 34, rating: 4.4, emoji: '🍔', description: 'Crispy chicken fillet, lettuce and cheese sauce.', ingredients: ings('bread', 'chicken', 'cheese', 'lettuce') },
      { id: 'd14', name: 'Chicken Wings Box', category: 'chicken', price: 30, rating: 4.3, emoji: '🍗', description: 'Wings in spicy marinade with fries.', ingredients: ings('chicken', 'pepper', 'potato', 'garlic') },
    ],
  },
];

module.exports = { categories, restaurants };
