// Manual, bounded import. Network requests only on explicit sync command.
const {transaction,putCategory,putRestaurant,putDish,getRestaurants,getDishes,log}=require('./db');
// These complete requests can also be opened directly in a browser.
const OVERPASS_REQUEST_URL = 'https://ovp.dresel.systems/api-as/interpreter?data=%5Bout%3Ajson%5D%5Btimeout%3A25%5D%3Bnwr%5B%22amenity%22~%22%5E%28restaurant%7Ccafe%7Cfast_food%29%24%22%5D%5B%22name%22%5D%28around%3A10000%2C43.2389%2C76.8897%29%3Bout%20center%3B';
const MEAL_SEARCH_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=pizza';
const MAX_RESTAURANTS = 60;

function overpassRequest() {
 const example = new URL(OVERPASS_REQUEST_URL);
 const endpoint = new URL(process.env.OVERPASS_URL || example);
 endpoint.searchParams.delete('data');
 const body = new URLSearchParams({ data: example.searchParams.get('data') });
 return request(endpoint, { method: 'POST', body });
}

function mealSearch(word) {
 const base = process.env.MEALDB_URL?.replace(/\/+$/, '');
 const url = new URL(base ? base + '/search.php' : MEAL_SEARCH_URL);
 url.searchParams.set('s', word);
 return request(url);
}
const groups={burger:'🍔',pizza:'🍕',hotdog:'🌭',sushi:'🍣',noodles:'🍜',salad:'🥗',chicken:'🍗',pasta:'🍝',seafood:'🐟',other:'🍽️'};
function categoryOf(text){text=text.toLowerCase(); for(const [key,re] of [['pizza',/pizza/],['burger',/burger/],['hotdog',/hot.?dog/],['noodles',/noodles?/],['sushi',/sushi|japanese/],['salad',/salad/],['chicken',/chicken/],['pasta',/pasta|italian|spaghetti/],['seafood',/seafood|fish|salmon/]]) if(re.test(text))return key;return 'other';}
async function request(url,options={}){const response=await fetch(url,{...options,signal:AbortSignal.timeout(45000),headers:{'Accept':'application/json','User-Agent':'FoodDeliveryStudentDemo/1.0',...options.headers}});const host = new URL(url).hostname;
 if (!response.ok) throw new Error(`HTTP ${response.status} from ${host}`);
 try {
  return await response.json();
 } catch {
  throw new Error(`Expected JSON from ${host}, received ${response.headers.get('content-type') || 'an unknown response type'}`);
 }}
function parseOsm(payload){if (!Array.isArray(payload?.elements) || payload.remark) {
 const detail = payload?.error || payload?.remark;
 throw new Error(typeof detail === 'string' ? detail : 'Overpass response contains no elements');
 }
 const seen=new Set();return payload.elements.filter(e=>e.tags?.name&&Number.isFinite(e.lat??e.center?.lat)&&Number.isFinite(e.lon??e.center?.lon)).filter(e=>{const key=e.tags.name.toLowerCase()+'|'+(e.lat??e.center.lat).toFixed(4)+'|'+(e.lon??e.center.lon).toFixed(4);if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>a.tags.name.localeCompare(b.tags.name)).slice(0,MAX_RESTAURANTS).map(e=>{const t=e.tags;const cuisines=(t.cuisine||'Not specified').split(';').map(c=>c.replaceAll('_',' '));const categories=[...new Set(cuisines.map(categoryOf))];return {id:`osm-${e.type}-${e.id}`,name:t.name,source:'osm',emoji:groups[categories[0]],color:'#D8F0E0',cuisines,categories,rating:0,freeDelivery:false,deliveryMinutes:0,description:'OpenStreetMap restaurant. Sample menu only; not verified or affiliated. No real orders are sent.',address:[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' ')||t['addr:full']||null,latitude:e.lat??e.center.lat,longitude:e.lon??e.center.lon,phone:t['contact:phone']||t.phone,openingHours:t.opening_hours,website:t['contact:website']||t.website};});}
function parseMeals(payload){if(!Array.isArray(payload.meals))return [];return payload.meals.filter(m=>m.idMeal&&m.strMeal).map(m=>{const category=categoryOf(`${m.strMeal} ${m.strCategory||''}`);const ingredients=[];for(let i=1;i<=20;i++){const name=m[`strIngredient${i}`]?.trim();if(name)ingredients.push({name,measure:m[`strMeasure${i}`]?.trim()||null,icon:'🥄'});}const price={burger:2300,pizza:3500,hotdog:1600,sushi:3200,noodles:2700,salad:1900,chicken:2800,pasta:2900,seafood:3900,other:2500}[category];return {id:`meal-${m.idMeal}`,sourceId:String(m.idMeal),source:'mealdb',name:m.strMeal,category,price,rating:0,emoji:groups[category],image:m.strMealThumb||null,description:`TheMealDB recipe (${m.strArea||'international'}). Demo price and menu, not an actual restaurant offer.`,ingredients};});}
function attachDemoMenus(){const meals=getDishes('mealdb-demo');if(!meals.length)return;for(const r of getRestaurants().filter(r=>r.source==='osm')){const matching=meals.filter(d=>r.categories.includes(d.category));const selected=(matching.length?matching:meals).slice(0,4);putRestaurant({...r,categories:[...new Set([...r.categories,...r.dishes.map(d=>d.category),...selected.map(d=>d.category)])]});for(const d of selected)putDish({...d,id:`${r.id}-${d.id}`,description:'DEMO MENU — recipe from TheMealDB, not supplied by this restaurant. '+d.description},r.id);}}
function saveOsm(restaurants){if(!restaurants.length)throw new Error('No named restaurants found; existing data kept');transaction(()=>{for(const r of restaurants)putRestaurant(r);attachDemoMenus();log('osm',restaurants.length);});}
function saveMeals(meals){if(!meals.length)throw new Error('No recipes found; existing data kept');transaction(()=>{const existing=getDishes('mealdb-demo');putRestaurant({id:'mealdb-demo',name:'TheMealDB Demo Kitchen',source:'mealdb',emoji:'🍽️',color:'#FFF0B8',cuisines:['International recipes'],categories:[...new Set([...existing,...meals].map(m=>m.category))],description:'Fictional training kitchen. Recipes and photos from TheMealDB; all prices are demo KZT values.'});for(const d of meals)putDish(d,'mealdb-demo');attachDemoMenus();log('mealdb',meals.length);});}
async function sync(){let failures=0;try{const payload=await overpassRequest();const rows=parseOsm(payload);saveOsm(rows);console.log(`OSM: ${rows.length} restaurants imported`);}catch(e){failures++;console.error('OSM import failed; saved catalog retained:',e.message);}
try{const meals=new Map();for(const word of ['chicken','pasta','salmon','salad','burger','pizza']){try{const data=await mealSearch(word);for(const m of parseMeals(data).slice(0,6))meals.set(m.id,m);}catch(e){console.warn(`MealDB search ${word}: ${e.message}`);}}saveMeals([...meals.values()]);console.log(`TheMealDB: ${meals.size} recipes imported`);}catch(e){failures++;console.error('MealDB import failed; saved catalog retained:',e.message);}if(failures)process.exitCode=1;}
if(require.main===module)sync();
module.exports={parseOsm,parseMeals,saveOsm,saveMeals};
