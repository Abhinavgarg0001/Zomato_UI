const restraunts = [
  {
    "image": "fifth",
    "name": "Café Aroma",
    "rating": "1.3",
    "foodtype": "American",
    "price_for_two": 567,
    "rest_location": "Raja Park",
    "distance": "2.2",
    "offers": 22,
    "alcohol": false,
    "rest_open_time": 10,
    "rest_close_time": 22
  },
  {
    "image": "seventh",
    "name": "The Food Junction",
    "rating": "1.6",
    "foodtype": "American",
    "price_for_two": 1250,
    "rest_location": "Vaishali Nagar",
    "distance": "1.0",
    "offers": 29,
    "alcohol": true,
    "rest_open_time": 11,
    "rest_close_time": 23
  },
  {
    "image": "third",
    "name": "Ocean Flame",
    "rating": "1.2",
    "foodtype": "Fast Food",
    "price_for_two": 896,
    "rest_location": "Bapu Nagar",
    "distance": "5.9",
    "offers": 8,
    "alcohol": false,
    "rest_open_time": 19,
    "rest_close_time": 7
  },
  {
    "image": "fourth",
    "name": "Street Feast",
    "rating": "0.8",
    "foodtype": "Indian",
    "price_for_two": 1860,
    "rest_location": "Raja Park",
    "distance": "3.0",
    "offers": 14,
    "alcohol": false,
    "rest_open_time": 4,
    "rest_close_time": 16
  },
  {
    "image": "sixth",
    "name": "Ocean Flame",
    "rating": "4.3",
    "foodtype": "American",
    "price_for_two": 2444,
    "rest_location": "MI Road",
    "distance": "8.9",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "sixth",
    "name": "Flavors of India",
    "rating": "3.7",
    "foodtype": "Indian",
    "price_for_two": 913,
    "rest_location": "C-Scheme",
    "distance": "4.8",
    "offers": 8,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "tenth",
    "name": "The Urban Diner",
    "rating": "0.4",
    "foodtype": "Fast Food",
    "price_for_two": 2284,
    "rest_location": "Vaishali Nagar",
    "distance": "5.4",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 5,
    "rest_close_time": 17
  },
  {
    "image": "second",
    "name": "Street Feast",
    "rating": "2.3",
    "foodtype": "Mediterranean",
    "price_for_two": 1842,
    "rest_location": "Raja Park",
    "distance": "2.9",
    "offers": 25,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "fourth",
    "name": "Saffron Delight",
    "rating": "4.8",
    "foodtype": "Mediterranean",
    "price_for_two": 542,
    "rest_location": "Tonk Road",
    "distance": "5.5",
    "offers": 14,
    "alcohol": true,
    "rest_open_time": 0,
    "rest_close_time": 12
  },
  {
    "image": "First",
    "name": "Midnight Cravings",
    "rating": "2.6",
    "foodtype": "Fast Food",
    "price_for_two": 872,
    "rest_location": "Mansarovar",
    "distance": "1.1",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 14,
    "rest_close_time": 2
  },
  {
    "image": "First",
    "name": "Flavors of India",
    "rating": "4.9",
    "foodtype": "Fast Food",
    "price_for_two": 929,
    "rest_location": "Mansarovar",
    "distance": "1.0",
    "offers": 5,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "tenth",
    "name": "Café Aroma",
    "rating": "1.0",
    "foodtype": "Thai",
    "price_for_two": 505,
    "rest_location": "Tonk Road",
    "distance": "4.5",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 3,
    "rest_close_time": 15
  },
  {
    "image": "First",
    "name": "The Hungry Fork",
    "rating": "1.2",
    "foodtype": "Mexican",
    "price_for_two": 681,
    "rest_location": "Raja Park",
    "distance": "1.2",
    "offers": 19,
    "alcohol": false,
    "rest_open_time": 5,
    "rest_close_time": 17
  },
  {
    "image": "Eight",
    "name": "Café Aroma",
    "rating": "3.5",
    "foodtype": "Japanese",
    "price_for_two": 615,
    "rest_location": "Tonk Road",
    "distance": "6.7",
    "offers": 26,
    "alcohol": false,
    "rest_open_time": 1,
    "rest_close_time": 13
  },
  {
    "image": "third",
    "name": "Desi Zaika",
    "rating": "3.5",
    "foodtype": "Thai",
    "price_for_two": 883,
    "rest_location": "Malviya Nagar",
    "distance": "9.8",
    "offers": 5,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "second",
    "name": "Taste of Punjab",
    "rating": "1.4",
    "foodtype": "Mexican",
    "price_for_two": 1122,
    "rest_location": "Bapu Nagar",
    "distance": "4.0",
    "offers": 14,
    "alcohol": false,
    "rest_open_time": 16,
    "rest_close_time": 4
  },
  {
    "image": "tenth",
    "name": "The Urban Diner",
    "rating": "1.8",
    "foodtype": "Thai",
    "price_for_two": 909,
    "rest_location": "Raja Park",
    "distance": "8.3",
    "offers": 13,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "fifth",
    "name": "Saffron Delight",
    "rating": "2.6",
    "foodtype": "Thai",
    "price_for_two": 2157,
    "rest_location": "MI Road",
    "distance": "5.7",
    "offers": 5,
    "alcohol": true,
    "rest_open_time": 4,
    "rest_close_time": 16
  },
  {
    "image": "third",
    "name": "Desi Zaika",
    "rating": "0.3",
    "foodtype": "Mexican",
    "price_for_two": 1474,
    "rest_location": "Malviya Nagar",
    "distance": "4.7",
    "offers": 22,
    "alcohol": false,
    "rest_open_time": 18,
    "rest_close_time": 6
  },
  {
    "image": "First",
    "name": "Midnight Cravings",
    "rating": "4.2",
    "foodtype": "Indian",
    "price_for_two": 1895,
    "rest_location": "Mansarovar",
    "distance": "1.1",
    "offers": 16,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "First",
    "name": "Saffron Delight",
    "rating": "0.5",
    "foodtype": "Chinese",
    "price_for_two": 2360,
    "rest_location": "Civil Lines",
    "distance": "7.7",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 19,
    "rest_close_time": 7
  },
  {
    "image": "second",
    "name": "Midnight Cravings",
    "rating": "3.2",
    "foodtype": "Chinese",
    "price_for_two": 1201,
    "rest_location": "Malviya Nagar",
    "distance": "7.3",
    "offers": 29,
    "alcohol": true,
    "rest_open_time": 14,
    "rest_close_time": 2
  },
  {
    "image": "seventh",
    "name": "Café Aroma",
    "rating": "1.3",
    "foodtype": "Fast Food",
    "price_for_two": 2497,
    "rest_location": "Malviya Nagar",
    "distance": "5.4",
    "offers": 23,
    "alcohol": false,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "fifth",
    "name": "Royal Biryani House",
    "rating": "2.8",
    "foodtype": "Japanese",
    "price_for_two": 2072,
    "rest_location": "C-Scheme",
    "distance": "3.8",
    "offers": 6,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "nine",
    "name": "Taste of Punjab",
    "rating": "4.4",
    "foodtype": "American",
    "price_for_two": 2476,
    "rest_location": "Mansarovar",
    "distance": "9.6",
    "offers": 12,
    "alcohol": true,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "second",
    "name": "Royal Biryani House",
    "rating": "3.2",
    "foodtype": "Mediterranean",
    "price_for_two": 1433,
    "rest_location": "Malviya Nagar",
    "distance": "7.6",
    "offers": 22,
    "alcohol": true,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "nine",
    "name": "The Urban Diner",
    "rating": "1.0",
    "foodtype": "Fast Food",
    "price_for_two": 1971,
    "rest_location": "Bapu Nagar",
    "distance": "3.6",
    "offers": 13,
    "alcohol": true,
    "rest_open_time": 23,
    "rest_close_time": 11
  },
  {
    "image": "Eight",
    "name": "Saffron Delight",
    "rating": "0.0",
    "foodtype": "Fast Food",
    "price_for_two": 1998,
    "rest_location": "Vaishali Nagar",
    "distance": "1.1",
    "offers": 23,
    "alcohol": false,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "sixth",
    "name": "Café Aroma",
    "rating": "4.5",
    "foodtype": "Japanese",
    "price_for_two": 2156,
    "rest_location": "Raja Park",
    "distance": "6.6",
    "offers": 15,
    "alcohol": false,
    "rest_open_time": 4,
    "rest_close_time": 16
  },
  {
    "image": "tenth",
    "name": "Taste of Punjab",
    "rating": "2.5",
    "foodtype": "Continental",
    "price_for_two": 2012,
    "rest_location": "Tonk Road",
    "distance": "4.4",
    "offers": 27,
    "alcohol": true,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "seventh",
    "name": "Fusion Bites",
    "rating": "2.2",
    "foodtype": "Mediterranean",
    "price_for_two": 2404,
    "rest_location": "Bapu Nagar",
    "distance": "8.7",
    "offers": 10,
    "alcohol": false,
    "rest_open_time": 2,
    "rest_close_time": 14
  },
  {
    "image": "fifth",
    "name": "Spice Garden",
    "rating": "1.0",
    "foodtype": "Fast Food",
    "price_for_two": 689,
    "rest_location": "Civil Lines",
    "distance": "9.8",
    "offers": 14,
    "alcohol": true,
    "rest_open_time": 21,
    "rest_close_time": 9
  },
  {
    "image": "fifth",
    "name": "Urban Tandoor",
    "rating": "0.5",
    "foodtype": "Chinese",
    "price_for_two": 2425,
    "rest_location": "Bapu Nagar",
    "distance": "2.1",
    "offers": 19,
    "alcohol": true,
    "rest_open_time": 23,
    "rest_close_time": 11
  },
  {
    "image": "fifth",
    "name": "The Rustic Plate",
    "rating": "2.3",
    "foodtype": "Indian",
    "price_for_two": 1494,
    "rest_location": "Tonk Road",
    "distance": "9.8",
    "offers": 16,
    "alcohol": true,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "fourth",
    "name": "Desi Zaika",
    "rating": "4.6",
    "foodtype": "Indian",
    "price_for_two": 2168,
    "rest_location": "Tonk Road",
    "distance": "3.5",
    "offers": 23,
    "alcohol": false,
    "rest_open_time": 0,
    "rest_close_time": 12
  },
  {
    "image": "nine",
    "name": "Saffron Delight",
    "rating": "1.3",
    "foodtype": "Continental",
    "price_for_two": 1198,
    "rest_location": "Civil Lines",
    "distance": "2.7",
    "offers": 22,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "third",
    "name": "Fusion Bites",
    "rating": "0.6",
    "foodtype": "Mediterranean",
    "price_for_two": 2030,
    "rest_location": "Civil Lines",
    "distance": "3.9",
    "offers": 9,
    "alcohol": false,
    "rest_open_time": 15,
    "rest_close_time": 3
  },
  {
    "image": "fifth",
    "name": "Fusion Bites",
    "rating": "1.9",
    "foodtype": "Italian",
    "price_for_two": 2395,
    "rest_location": "Jagatpura",
    "distance": "3.9",
    "offers": 13,
    "alcohol": false,
    "rest_open_time": 10,
    "rest_close_time": 22
  },
  {
    "image": "sixth",
    "name": "The Hungry Fork",
    "rating": "0.7",
    "foodtype": "Japanese",
    "price_for_two": 798,
    "rest_location": "Vaishali Nagar",
    "distance": "5.2",
    "offers": 13,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "Eight",
    "name": "Saffron Delight",
    "rating": "2.7",
    "foodtype": "American",
    "price_for_two": 1380,
    "rest_location": "Jagatpura",
    "distance": "4.8",
    "offers": 27,
    "alcohol": true,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "sixth",
    "name": "The Food Junction",
    "rating": "2.0",
    "foodtype": "Mexican",
    "price_for_two": 991,
    "rest_location": "Vaishali Nagar",
    "distance": "5.9",
    "offers": 18,
    "alcohol": true,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "fifth",
    "name": "Royal Biryani House",
    "rating": "0.7",
    "foodtype": "Mediterranean",
    "price_for_two": 1289,
    "rest_location": "Civil Lines",
    "distance": "8.7",
    "offers": 6,
    "alcohol": true,
    "rest_open_time": 15,
    "rest_close_time": 3
  },
  {
    "image": "seventh",
    "name": "Urban Tandoor",
    "rating": "0.6",
    "foodtype": "Fast Food",
    "price_for_two": 922,
    "rest_location": "Bapu Nagar",
    "distance": "9.5",
    "offers": 10,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "seventh",
    "name": "Spice Garden",
    "rating": "3.2",
    "foodtype": "Mexican",
    "price_for_two": 1150,
    "rest_location": "Raja Park",
    "distance": "5.4",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "nine",
    "name": "Ocean Flame",
    "rating": "3.6",
    "foodtype": "Indian",
    "price_for_two": 2150,
    "rest_location": "Vaishali Nagar",
    "distance": "8.3",
    "offers": 24,
    "alcohol": false,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "seventh",
    "name": "Royal Biryani House",
    "rating": "0.5",
    "foodtype": "Indian",
    "price_for_two": 1775,
    "rest_location": "C-Scheme",
    "distance": "3.7",
    "offers": 6,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "nine",
    "name": "Green Leaf Café",
    "rating": "4.4",
    "foodtype": "Chinese",
    "price_for_two": 1683,
    "rest_location": "Civil Lines",
    "distance": "5.7",
    "offers": 14,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "fifth",
    "name": "Midnight Cravings",
    "rating": "3.7",
    "foodtype": "Japanese",
    "price_for_two": 2381,
    "rest_location": "Malviya Nagar",
    "distance": "3.0",
    "offers": 8,
    "alcohol": true,
    "rest_open_time": 5,
    "rest_close_time": 17
  },
  {
    "image": "tenth",
    "name": "Royal Biryani House",
    "rating": "1.2",
    "foodtype": "Thai",
    "price_for_two": 735,
    "rest_location": "Malviya Nagar",
    "distance": "5.1",
    "offers": 13,
    "alcohol": true,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "sixth",
    "name": "Spice Garden",
    "rating": "4.6",
    "foodtype": "Continental",
    "price_for_two": 945,
    "rest_location": "Vaishali Nagar",
    "distance": "8.8",
    "offers": 21,
    "alcohol": false,
    "rest_open_time": 13,
    "rest_close_time": 1
  },
  {
    "image": "Eight",
    "name": "Taste of Punjab",
    "rating": "0.7",
    "foodtype": "Continental",
    "price_for_two": 743,
    "rest_location": "Civil Lines",
    "distance": "4.1",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "Eight",
    "name": "Saffron Delight",
    "rating": "4.6",
    "foodtype": "Mexican",
    "price_for_two": 2412,
    "rest_location": "Bapu Nagar",
    "distance": "7.0",
    "offers": 18,
    "alcohol": true,
    "rest_open_time": 5,
    "rest_close_time": 17
  },
  {
    "image": "third",
    "name": "Grill & Chill",
    "rating": "3.5",
    "foodtype": "Japanese",
    "price_for_two": 744,
    "rest_location": "Jagatpura",
    "distance": "9.9",
    "offers": 25,
    "alcohol": false,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "fifth",
    "name": "The Rustic Plate",
    "rating": "1.5",
    "foodtype": "Continental",
    "price_for_two": 2479,
    "rest_location": "C-Scheme",
    "distance": "7.8",
    "offers": 27,
    "alcohol": false,
    "rest_open_time": 10,
    "rest_close_time": 22
  },
  {
    "image": "seventh",
    "name": "Fusion Bites",
    "rating": "4.7",
    "foodtype": "Indian",
    "price_for_two": 1438,
    "rest_location": "Vaishali Nagar",
    "distance": "9.1",
    "offers": 5,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "tenth",
    "name": "Street Feast",
    "rating": "0.6",
    "foodtype": "Mediterranean",
    "price_for_two": 1679,
    "rest_location": "Jagatpura",
    "distance": "2.2",
    "offers": 15,
    "alcohol": false,
    "rest_open_time": 14,
    "rest_close_time": 2
  },
  {
    "image": "Eight",
    "name": "The Hungry Fork",
    "rating": "3.3",
    "foodtype": "American",
    "price_for_two": 2072,
    "rest_location": "Vaishali Nagar",
    "distance": "9.9",
    "offers": 26,
    "alcohol": true,
    "rest_open_time": 2,
    "rest_close_time": 14
  },
  {
    "image": "First",
    "name": "Urban Tandoor",
    "rating": "2.9",
    "foodtype": "Chinese",
    "price_for_two": 2498,
    "rest_location": "Civil Lines",
    "distance": "2.2",
    "offers": 13,
    "alcohol": true,
    "rest_open_time": 23,
    "rest_close_time": 11
  },
  {
    "image": "nine",
    "name": "Golden Spoon",
    "rating": "2.5",
    "foodtype": "Italian",
    "price_for_two": 1390,
    "rest_location": "C-Scheme",
    "distance": "4.6",
    "offers": 5,
    "alcohol": false,
    "rest_open_time": 13,
    "rest_close_time": 1
  },
  {
    "image": "nine",
    "name": "The Rustic Plate",
    "rating": "4.3",
    "foodtype": "Thai",
    "price_for_two": 1111,
    "rest_location": "Malviya Nagar",
    "distance": "5.0",
    "offers": 27,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "tenth",
    "name": "Midnight Cravings",
    "rating": "1.6",
    "foodtype": "Indian",
    "price_for_two": 1597,
    "rest_location": "Vaishali Nagar",
    "distance": "7.3",
    "offers": 8,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "sixth",
    "name": "Royal Biryani House",
    "rating": "2.0",
    "foodtype": "Italian",
    "price_for_two": 988,
    "rest_location": "Bapu Nagar",
    "distance": "8.8",
    "offers": 12,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "fifth",
    "name": "Grill & Chill",
    "rating": "2.8",
    "foodtype": "Continental",
    "price_for_two": 1191,
    "rest_location": "Mansarovar",
    "distance": "2.9",
    "offers": 22,
    "alcohol": true,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "Eight",
    "name": "The Curry Club",
    "rating": "2.6",
    "foodtype": "Mediterranean",
    "price_for_two": 2477,
    "rest_location": "Mansarovar",
    "distance": "8.7",
    "offers": 10,
    "alcohol": true,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "second",
    "name": "The Urban Diner",
    "rating": "2.3",
    "foodtype": "Mediterranean",
    "price_for_two": 1965,
    "rest_location": "Tonk Road",
    "distance": "2.6",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 23,
    "rest_close_time": 11
  },
  {
    "image": "second",
    "name": "Fusion Bites",
    "rating": "2.5",
    "foodtype": "Chinese",
    "price_for_two": 2380,
    "rest_location": "Raja Park",
    "distance": "4.6",
    "offers": 28,
    "alcohol": true,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "fifth",
    "name": "Spice Garden",
    "rating": "1.6",
    "foodtype": "Indian",
    "price_for_two": 870,
    "rest_location": "Raja Park",
    "distance": "4.2",
    "offers": 19,
    "alcohol": true,
    "rest_open_time": 5,
    "rest_close_time": 17
  },
  {
    "image": "fifth",
    "name": "Saffron Delight",
    "rating": "3.4",
    "foodtype": "American",
    "price_for_two": 927,
    "rest_location": "Tonk Road",
    "distance": "7.9",
    "offers": 18,
    "alcohol": true,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "fifth",
    "name": "Midnight Cravings",
    "rating": "2.7",
    "foodtype": "Continental",
    "price_for_two": 1113,
    "rest_location": "Raja Park",
    "distance": "7.3",
    "offers": 14,
    "alcohol": false,
    "rest_open_time": 20,
    "rest_close_time": 8
  },
  {
    "image": "second",
    "name": "The Hungry Fork",
    "rating": "0.9",
    "foodtype": "Mediterranean",
    "price_for_two": 2077,
    "rest_location": "Civil Lines",
    "distance": "4.0",
    "offers": 10,
    "alcohol": false,
    "rest_open_time": 15,
    "rest_close_time": 3
  },
  {
    "image": "third",
    "name": "The Rustic Plate",
    "rating": "4.0",
    "foodtype": "American",
    "price_for_two": 2002,
    "rest_location": "Bapu Nagar",
    "distance": "8.6",
    "offers": 8,
    "alcohol": false,
    "rest_open_time": 3,
    "rest_close_time": 15
  },
  {
    "image": "Eight",
    "name": "Café Aroma",
    "rating": "3.2",
    "foodtype": "Italian",
    "price_for_two": 2258,
    "rest_location": "MI Road",
    "distance": "5.1",
    "offers": 13,
    "alcohol": false,
    "rest_open_time": 0,
    "rest_close_time": 12
  },
  {
    "image": "Eight",
    "name": "Taste of Punjab",
    "rating": "3.0",
    "foodtype": "Italian",
    "price_for_two": 1325,
    "rest_location": "Bapu Nagar",
    "distance": "8.6",
    "offers": 21,
    "alcohol": false,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "third",
    "name": "The Urban Diner",
    "rating": "0.6",
    "foodtype": "American",
    "price_for_two": 507,
    "rest_location": "MI Road",
    "distance": "8.7",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 11,
    "rest_close_time": 23
  },
  {
    "image": "tenth",
    "name": "The Food Junction",
    "rating": "1.2",
    "foodtype": "Fast Food",
    "price_for_two": 1883,
    "rest_location": "Tonk Road",
    "distance": "4.5",
    "offers": 7,
    "alcohol": true,
    "rest_open_time": 19,
    "rest_close_time": 7
  },
  {
    "image": "First",
    "name": "The Curry Club",
    "rating": "1.0",
    "foodtype": "Mexican",
    "price_for_two": 762,
    "rest_location": "Malviya Nagar",
    "distance": "4.6",
    "offers": 7,
    "alcohol": true,
    "rest_open_time": 15,
    "rest_close_time": 3
  },
  {
    "image": "sixth",
    "name": "The Food Junction",
    "rating": "3.2",
    "foodtype": "Japanese",
    "price_for_two": 1328,
    "rest_location": "Bapu Nagar",
    "distance": "8.9",
    "offers": 13,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "seventh",
    "name": "The Curry Club",
    "rating": "2.2",
    "foodtype": "American",
    "price_for_two": 1015,
    "rest_location": "MI Road",
    "distance": "5.5",
    "offers": 16,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "second",
    "name": "Flavors of India",
    "rating": "1.1",
    "foodtype": "Fast Food",
    "price_for_two": 2500,
    "rest_location": "Civil Lines",
    "distance": "2.3",
    "offers": 23,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "seventh",
    "name": "The Hungry Fork",
    "rating": "4.6",
    "foodtype": "Italian",
    "price_for_two": 1772,
    "rest_location": "Malviya Nagar",
    "distance": "9.3",
    "offers": 11,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "third",
    "name": "Fusion Bites",
    "rating": "1.6",
    "foodtype": "Mexican",
    "price_for_two": 2240,
    "rest_location": "Malviya Nagar",
    "distance": "8.2",
    "offers": 18,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "nine",
    "name": "Grill & Chill",
    "rating": "3.9",
    "foodtype": "Indian",
    "price_for_two": 1045,
    "rest_location": "Jagatpura",
    "distance": "1.1",
    "offers": 12,
    "alcohol": false,
    "rest_open_time": 14,
    "rest_close_time": 2
  },
  {
    "image": "fifth",
    "name": "Street Feast",
    "rating": "2.2",
    "foodtype": "Japanese",
    "price_for_two": 2418,
    "rest_location": "Vaishali Nagar",
    "distance": "1.3",
    "offers": 30,
    "alcohol": true,
    "rest_open_time": 2,
    "rest_close_time": 14
  },
  {
    "image": "second",
    "name": "Fusion Bites",
    "rating": "4.6",
    "foodtype": "Indian",
    "price_for_two": 1840,
    "rest_location": "Bapu Nagar",
    "distance": "8.1",
    "offers": 29,
    "alcohol": true,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "fourth",
    "name": "The Curry Club",
    "rating": "2.5",
    "foodtype": "Indian",
    "price_for_two": 2220,
    "rest_location": "Vaishali Nagar",
    "distance": "6.9",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 20,
    "rest_close_time": 8
  },
  {
    "image": "tenth",
    "name": "Midnight Cravings",
    "rating": "1.8",
    "foodtype": "Fast Food",
    "price_for_two": 671,
    "rest_location": "Mansarovar",
    "distance": "5.5",
    "offers": 19,
    "alcohol": true,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "fourth",
    "name": "Royal Biryani House",
    "rating": "0.6",
    "foodtype": "Indian",
    "price_for_two": 1980,
    "rest_location": "Tonk Road",
    "distance": "5.4",
    "offers": 24,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "First",
    "name": "The Hungry Fork",
    "rating": "4.5",
    "foodtype": "Italian",
    "price_for_two": 819,
    "rest_location": "Civil Lines",
    "distance": "4.7",
    "offers": 20,
    "alcohol": false,
    "rest_open_time": 13,
    "rest_close_time": 1
  },
  {
    "image": "tenth",
    "name": "Royal Biryani House",
    "rating": "0.0",
    "foodtype": "Japanese",
    "price_for_two": 2084,
    "rest_location": "MI Road",
    "distance": "6.8",
    "offers": 19,
    "alcohol": false,
    "rest_open_time": 6,
    "rest_close_time": 18
  },
  {
    "image": "Eight",
    "name": "Midnight Cravings",
    "rating": "1.1",
    "foodtype": "Thai",
    "price_for_two": 1270,
    "rest_location": "C-Scheme",
    "distance": "8.8",
    "offers": 7,
    "alcohol": true,
    "rest_open_time": 8,
    "rest_close_time": 20
  },
  {
    "image": "nine",
    "name": "The Food Junction",
    "rating": "0.4",
    "foodtype": "Mexican",
    "price_for_two": 519,
    "rest_location": "Civil Lines",
    "distance": "5.8",
    "offers": 10,
    "alcohol": false,
    "rest_open_time": 22,
    "rest_close_time": 10
  },
  {
    "image": "Eight",
    "name": "The Food Junction",
    "rating": "4.3",
    "foodtype": "Mediterranean",
    "price_for_two": 1089,
    "rest_location": "Mansarovar",
    "distance": "8.8",
    "offers": 24,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "tenth",
    "name": "Desi Zaika",
    "rating": "3.2",
    "foodtype": "American",
    "price_for_two": 1691,
    "rest_location": "Civil Lines",
    "distance": "7.0",
    "offers": 14,
    "alcohol": true,
    "rest_open_time": 9,
    "rest_close_time": 21
  },
  {
    "image": "seventh",
    "name": "Saffron Delight",
    "rating": "2.2",
    "foodtype": "Mexican",
    "price_for_two": 1647,
    "rest_location": "C-Scheme",
    "distance": "8.4",
    "offers": 9,
    "alcohol": false,
    "rest_open_time": 3,
    "rest_close_time": 15
  },
  {
    "image": "tenth",
    "name": "The Rustic Plate",
    "rating": "0.7",
    "foodtype": "Thai",
    "price_for_two": 2401,
    "rest_location": "Jagatpura",
    "distance": "6.0",
    "offers": 5,
    "alcohol": false,
    "rest_open_time": 17,
    "rest_close_time": 5
  },
  {
    "image": "fifth",
    "name": "Green Leaf Café",
    "rating": "0.6",
    "foodtype": "Indian",
    "price_for_two": 1931,
    "rest_location": "Civil Lines",
    "distance": "2.8",
    "offers": 28,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "Eight",
    "name": "Green Leaf Café",
    "rating": "1.5",
    "foodtype": "Fast Food",
    "price_for_two": 1273,
    "rest_location": "Jagatpura",
    "distance": "6.6",
    "offers": 19,
    "alcohol": false,
    "rest_open_time": 2,
    "rest_close_time": 14
  },
  {
    "image": "nine",
    "name": "The Curry Club",
    "rating": "3.2",
    "foodtype": "American",
    "price_for_two": 2366,
    "rest_location": "Tonk Road",
    "distance": "5.1",
    "offers": 16,
    "alcohol": true,
    "rest_open_time": 12,
    "rest_close_time": 0
  },
  {
    "image": "fifth",
    "name": "Midnight Cravings",
    "rating": "0.7",
    "foodtype": "Mexican",
    "price_for_two": 1772,
    "rest_location": "Vaishali Nagar",
    "distance": "1.8",
    "offers": 21,
    "alcohol": true,
    "rest_open_time": 7,
    "rest_close_time": 19
  },
  {
    "image": "tenth",
    "name": "Midnight Cravings",
    "rating": "3.7",
    "foodtype": "Chinese",
    "price_for_two": 2051,
    "rest_location": "Mansarovar",
    "distance": "4.9",
    "offers": 16,
    "alcohol": false,
    "rest_open_time": 12,
    "rest_close_time": 0
  }
]

function getrestraunt(restraunts){

  const root = document.getElementById("root");

  restraunts.forEach(restraunt => {
    
 
    // create a card
    // 1) image
    // 2) card content
   //    a)card_header(name and rating)
   //    b)card_footer(food_type and price)
   //    c)ccard_location(restraunt_location and distance)




  // create a card
    const card = document.createElement("div");
    card.classList.add("card");


  // create a image
    const image = document.createElement("img");
    image.src = `Images/${restraunt.image}.jpeg`;
   

  // create card_content
    const card_content = document.createElement("div");
    card_content.classList.add("card-content");


  // create card_header  
    const card_header = document.createElement("div");
    card_header.classList.add("card-header");


    const h3 = document.createElement("h3");
    h3.textContent = restraunt.name;
            

    const rate = document.createElement("span");
    rate.classList.add("rating")
    rate.textContent = "Rating:" + restraunt.rating;


    card_header.appendChild(h3);
    card_header.appendChild(rate);


  
  // create card_footer  
    const card_footer= document.createElement("div");
    card_footer.classList.add("card-footer"); 
    
    const food = document.createElement("span");
    food.textContent = restraunt.foodtype;


    const price = document.createElement("span")
    price.textContent = "₹" + restraunt.price_for_two;


    card_footer.appendChild(food);
    card_footer.appendChild(price);



  
  // create card_location  
    const card_location = document.createElement("div");
    card_location.classList.add("card-location");  


    const address = document.createElement("span");
    address.textContent = restraunt.rest_location;


    const distance = document.createElement("span");
    distance.textContent = restraunt.distance + "km";


    card_location.appendChild(address);
    card_location.appendChild(distance);



    card_content.appendChild(card_header);
    card_content.appendChild(card_footer);
    card_content.appendChild(card_location);



    card.appendChild(image);
    card.appendChild(card_content);


    root.appendChild(card);
  });
}



getrestraunt(restraunts); 



document.getElementById("alcohol").addEventListener("click" , () => {

  document.getElementById("root").innerHTML = ""
  const result = restraunts.filter((obj) => obj.alcohol);
  getrestraunt(result);

})




document.getElementById("rating").addEventListener("click" , () => {

  document.getElementById("root").innerHTML = "";
  const result = restraunts.filter((obj) => obj.rating>4.4);
  getrestraunt(result);

})




document.getElementById("open").addEventListener("click" , () => {

  let now = new Date();
  let hr = now.getHours();

  document.getElementById("root").innerHTML = ""
  const result = restraunts.filter((obj) => {

    if (obj.rest_close_time > obj.rest_open_time) {
        // Normal hours (no midnight crossing)
        return hr >= obj.rest_open_time && hr < obj.rest_close_time;
    } else {
        // Hours cross midnight
        return hr >= obj.rest_open_time || hr < obj.rest_close_time;
    }
  })


  getrestraunt(result);

})




document.getElementById("offers").addEventListener("click" , () => {

  document.getElementById("root").innerHTML = "";
  const result = restraunts.sort((a,b) => b.offers-a.offers);
  getrestraunt(result);


})




document.getElementById("filters").addEventListener("click" , () => {
  document.getElementById("filterPopup").classList.remove("hidden")
})



document.getElementById("closeFilter").addEventListener("click" , () => {
  document.getElementById("filterPopup").classList.add("hidden");
})



document.getElementById("applyFilter").addEventListener("click" , () => {

  const element = document.querySelector('input[name = "filterOption"]:checked');
  const answer = element.value;
  
  if(answer === "rating"){

    restraunts.sort((a,b) => b.rating-a.rating);

  }

  else if(answer === "highLow"){

    restraunts.sort((a,b) => b.price_for_two-a.price_for_two);

  }

  else if(answer === "costLowHigh"){

    restraunts.sort((a,b) => a.price_for_two-b.price_for_two);

  }

  else if(answer === "distance"){

    restraunts.sort((a,b) => a.distance-b.distance);

  }

  document.getElementById("root").innerHTML = "";
  getrestraunt(restraunts);

  
  
  document.getElementById("filterPopup").classList.add("hidden")


})