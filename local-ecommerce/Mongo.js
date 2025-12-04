// db.stores.insertMany([
//   { name: "Nand Juice Bar", location: "BH-1 Stalls" },
//   { name: "Fruit Shoot", location: "BH-1 Stalls" },
//   { name: "AB-Juice Bar", location: "BH-1 Stalls" }
// ])

db.stores.insertMany([
  {
    name: "Nand Juice Bar",
    location: "BH-1",
    category: "Fruits & Juices & Shakes",
    rating: 4.5,
    image: "https://i.imgur.com/uDjG8zG.jpeg",
    deliveryTime: "20-25 min",
    isOpen: true
  },
  {
    name: "Local Fresh Mart",
    location: "Park Avenue",
    category: "Supermarket",
    rating: 4.2,
    image: "https://i.imgur.com/0Clfnu7.jpeg",
    deliveryTime: "25-30 min",
    isOpen: true
  },
  {
    name: "Daily Needs Shop",
    location: "Market Road",
    category: "Convenience Store",
    rating: 4.0,
    image: "https://i.imgur.com/FfY8gL7.jpeg",
    deliveryTime: "15-20 min",
    isOpen: false
  }
])
