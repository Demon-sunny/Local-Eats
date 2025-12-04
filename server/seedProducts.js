import mongoose from "mongoose";
import Product from "./models/Product.js";
import Store from "./models/Store.js";
import "dotenv/config";

const MONGODB_URI = "mongodb://localhost:27017/localEcommerce";

const seedProducts = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("🚀 Connected to MongoDB");

        // Find a store to associate products with
        let store = await Store.findOne();
        if (!store) {
            console.log("⚠️ No store found. Creating a dummy store...");
            store = await Store.create({
                name: "Tasty Bites",
                email: "store@example.com",
                password: "password123", // In a real app, this should be hashed
                image: "https://i.imgur.com/yOjghbJ.png",
                rating: 4.5,
                deliveryTime: "30-40 min",
                location: "Downtown",
                ownerId: new mongoose.Types.ObjectId(), // Dummy owner ID
            });
            console.log("✅ Dummy Store Created:", store.name);
        }

        const products = [
            // Pizzas
            {
                storeId: store._id,
                name: "Margherita Pizza",
                description: "Classic delight with 100% real mozzarella cheese.",
                price: 299,
                image: "https://i.imgur.com/1aD8bXK.png",
                category: "Pizzas",
                rating: 4.5,
                isAvailable: true,
            },
            {
                storeId: store._id,
                name: "Farmhouse Pizza",
                description: "Delightful combination of onion, capsicum, tomato & grilled mushroom.",
                price: 399,
                image: "https://i.imgur.com/1aD8bXK.png",
                category: "Pizzas",
                rating: 4.7,
                isAvailable: true,
            },
            {
                storeId: store._id,
                name: "Peppy Paneer Pizza",
                description: "Chunky paneer with crisp capsicum and spicy red pepper.",
                price: 459,
                image: "https://i.imgur.com/1aD8bXK.png",
                category: "Pizzas",
                rating: 4.6,
                isAvailable: true,
            },
            // Rolls
            {
                storeId: store._id,
                name: "Veggie Roll",
                description: "Crispy roll stuffed with fresh vegetables and sauces.",
                price: 120,
                image: "https://i.imgur.com/ffUDYQC.png",
                category: "Rolls",
                rating: 4.2,
                isAvailable: true,
            },
            {
                storeId: store._id,
                name: "Paneer Tikka Roll",
                description: "Spicy paneer tikka wrapped in a soft paratha.",
                price: 180,
                image: "https://i.imgur.com/ffUDYQC.png",
                category: "Rolls",
                rating: 4.8,
                isAvailable: true,
            },
            {
                storeId: store._id,
                name: "Egg Roll",
                description: "Classic egg roll with onions and tangy sauces.",
                price: 140,
                image: "https://i.imgur.com/ffUDYQC.png",
                category: "Rolls",
                rating: 4.4,
                isAvailable: true,
            },
        ];

        await Product.insertMany(products);
        console.log("✅ Products Seeded Successfully!");

        mongoose.disconnect();
        console.log("🔌 Disconnected from MongoDB");
    } catch (error) {
        console.error("❌ Error seeding products:", error);
        mongoose.disconnect();
    }
};

seedProducts();
