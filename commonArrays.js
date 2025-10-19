let orders = [
  ["Latte", "Tea", "Espresso"], 
  ["Croissant", "Muffin", "Bagel"]
];

console.log(orders[0].length, orders[1].length);         // Number of drinks & pastries
console.log(orders[0][0], orders[1][2], orders[0][1]);   // Access specific items

let cat = 1, idx = 0;
console.log(orders[cat][idx]);                           // Dynamic access

orders[0].forEach(drink => console.log(drink));          // Loop drinks

orders[0].push("Flat White");                            
console.log(orders[0].length, orders[0][3]);            // New drink & updated length