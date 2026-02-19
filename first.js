const fs = require('fs')

const restaurant = [];
const images = ['First' , 'second' , 'third' , 'fourth' , 'fifth' , 'sixth' , 'seventh' , 'Eight' , 'nine' , 'tenth'];
const rest_name =[
  "Spice Garden",
  "Urban Tandoor",
  "The Hungry Fork",
  "Royal Biryani House",
  "Green Leaf Café",
  "Midnight Cravings",
  "Ocean Flame",
  "Golden Spoon",
  "Street Feast",
  "The Curry Club",
  "Taste of Punjab",
  "Saffron Delight",
  "The Rustic Plate",
  "Fusion Bites",
  "Grill & Chill",
  "The Food Junction",
  "Café Aroma",
  "Desi Zaika",
  "The Urban Diner",
  "Flavors of India"
];
const foodTypes = [
  "Indian",
  "Chinese",
  "Italian",
  "Mexican",
  "Thai",
  "Japanese",
  "American",
  "Mediterranean",
  "Continental",
  "Fast Food"
];
const Rest_Locations = [
  "C-Scheme",
  "Malviya Nagar",
  "Vaishali Nagar",
  "Mansarovar",
  "MI Road",
  "Raja Park",
  "Bapu Nagar",
  "Tonk Road",
  "Jagatpura",
  "Civil Lines"
];



for(i=0 ; i<100 ; i++){

    const obj = {};
    obj.image = images[Math.floor(Math.random()*10)];
    obj.name = rest_name[Math.floor(Math.random()*20)];
    obj.rating = (Math.random()*5).toFixed(1);
    obj.foodtype = foodTypes[Math.floor(Math.random()*10)];
    obj.price_for_two = Math.floor(Math.random()*2001+500);
    obj.rest_location = Rest_Locations[Math.floor(Math.random()*10)];
    obj.distance = (Math.random()*9+1).toFixed(1);
    obj.offers = Math.floor(Math.random()*26+5);
    obj.alcohol = Math.random() > 0.7;
    obj.rest_open_time = Math.floor(Math.random()*24);
    obj.rest_close_time = (obj.rest_open_time+12)%24;


    restaurant.push(obj);

 
}


const json = JSON.stringify(restaurant, null, 2); // pretty print with 2 spaces
fs.writeFileSync('data.json', json, 'utf8');

console.log('Data saved to data.json');