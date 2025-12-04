import mongoose from "mongoose";
import Product from "./models/Product.js";
import Store from "./models/Store.js";
import "dotenv/config";

const MONGODB_URI = "mongodb://localhost:27017/localEcommerce";

const seedStores = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("🚀 Connected to MongoDB");

        // Check if stores already exist
        const existingBengali = await Store.findOne({ name: "Bengali Bawarchi" });
        const existingNorthEast = await Store.findOne({ name: "North East Kitchen" });

        let bengaliBawarchi, northEastKitchen;

        if (!existingBengali) {
            // Create Bengali Bawarchi store
            bengaliBawarchi = await Store.create({
                name: "Bengali Bawarchi",
                location: "34block",
                category: "Bengali Cuisine",
                rating: 4.5,
                image: "https://i.imgur.com/yOjghbJ.png",
                deliveryTime: "30-40 min",
                isOpen: true,
            });
            console.log("✅ Created Store: Bengali Bawarchi");
        } else {
            bengaliBawarchi = existingBengali;
            console.log("ℹ️ Store already exists: Bengali Bawarchi");
        }

        if (!existingNorthEast) {
            // Create North East Kitchen store
            northEastKitchen = await Store.create({
                name: "North East Kitchen",
                location: "34block",
                category: "North Eastern Cuisine",
                rating: 4.3,
                image: "https://i.imgur.com/yOjghbJ.png",
                deliveryTime: "35-45 min",
                isOpen: true,
            });
            console.log("✅ Created Store: North East Kitchen");
        } else {
            northEastKitchen = existingNorthEast;
            console.log("ℹ️ Store already exists: North East Kitchen");
        }

        // Add products for Bengali Bawarchi
        const bengaliProductsExist = await Product.findOne({ storeId: bengaliBawarchi._id });
        if (!bengaliProductsExist) {
            const bengaliProducts = [
                {
                    storeId: bengaliBawarchi._id,
                    name: "Fish Curry",
                    description: "Traditional Bengali fish curry with mustard sauce",
                    price: 250,
                    image: "https://i.imgur.com/1aD8bXK.png",
                    category: "Bengali",
                    rating: 4.6,
                    isAvailable: true,
                },
                {
                    storeId: bengaliBawarchi._id,
                    name: "Prawn Malai Curry",
                    description: "Creamy prawn curry with coconut milk",
                    price: 320,
                    image: "https://i.imgur.com/1aD8bXK.png",
                    category: "Bengali",
                    rating: 4.7,
                    isAvailable: true,
                },
                {
                    storeId: bengaliBawarchi._id,
                    name: "Mishti Doi",
                    description: "Sweet yogurt dessert",
                    price: 80,
                    image: "https://i.imgur.com/1aD8bXK.png",
                    category: "Bengali",
                    rating: 4.5,
                    isAvailable: true,
                },
            ];
            await Product.insertMany(bengaliProducts);
            console.log("✅ Added products for Bengali Bawarchi");
        } else {
            console.log("ℹ️ Products already exist for Bengali Bawarchi");
        }

        // Add products for North East Kitchen
        const northEastProductsExist = await Product.findOne({ storeId: northEastKitchen._id });
        if (!northEastProductsExist) {
            const northEastProducts = [
                {
                    storeId: northEastKitchen._id,
                    name: "Momos",
                    description: "Steamed dumplings with spicy chutney",
                    price: 120,
                    image: "https://i.imgur.com/ffUDYQC.png",
                    category: "North Eastern",
                    rating: 4.8,
                    isAvailable: true,
                },
                {
                    storeId: northEastKitchen._id,
                    name: "Thukpa",
                    description: "Hot noodle soup with vegetables",
                    price: 150,
                    image: "https://i.imgur.com/ffUDYQC.png",
                    category: "North Eastern",
                    rating: 4.4,
                    isAvailable: true,
                },
                {
                    storeId: northEastKitchen._id,
                    name: "Pork with Bamboo Shoot",
                    description: "Traditional pork curry with bamboo shoots",
                    price: 280,
                    image: "https://i.imgur.com/ffUDYQC.png",
                    category: "North Eastern",
                    rating: 4.6,
                    isAvailable: true,
                },
            ];
            await Product.insertMany(northEastProducts);
            console.log("✅ Added products for North East Kitchen");
        } else {
            console.log("ℹ️ Products already exist for North East Kitchen");
        }

        console.log("\n✅ Seeding completed successfully!");
        mongoose.disconnect();
        console.log("🔌 Disconnected from MongoDB");
    } catch (error) {
        console.error("❌ Error seeding stores:");
        console.error(error);
        mongoose.disconnect();
        process.exit(1);
    }
};

seedStores();
