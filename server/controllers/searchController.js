// import Product from "../models/Product.js";
// import Store from "../models/Store.js";
// import mongoose from "mongoose";

// export const search = async (req, res) => {
//   try {
//     const q = req.query.q || ""; // search text
//     const location = req.query.location; // optional text
//     const minPrice = parseFloat(req.query.minPrice) || 0;
//     const maxPrice = parseFloat(req.query.maxPrice) || 1e9;
//     const minRating = parseFloat(req.query.rating) || 0;
//     const page = parseInt(req.query.page) || 1;
//     const pageSize = parseInt(req.query.pageSize) || 20;

//     const matchStage = {
//       $match: {
//         isAvailable: true,
//         price: { $gte: minPrice, $lte: maxPrice }
//       }
//     };

//     // If q provided use text search
//     if (q.trim()) {
//       matchStage.$match.$text = { $search: q };
//     }

//     const pipeline = [
//       matchStage,
//       // attach store info
//       {
//         $lookup: {
//           from: "stores",
//           localField: "storeId",
//           foreignField: "_id",
//           as: "store"
//         }
//       },
//       { $unwind: "$store" },
//       // optional: filter stores by location / rating
//       { $match: {
//           "store.rating": { $gte: minRating },
//           ...(location ? { "store.location": { $regex: location, $options: "i" } } : {})
//       } },
//       // project only fields needed
//       {
//         $project: {
//           name: 1, price: 1, image: 1, category: 1, rating: 1,
//           "store._id": 1, "store.name": 1, "store.location": 1, "store.rating": 1, "store.image": 1
//         }
//       },
//       // pagination
//       { $skip: (page - 1) * pageSize },
//       { $limit: pageSize }
//     ];

//     const results = await Product.aggregate(pipeline);
//     res.json({ results, page, pageSize });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Search failed" });
//   }
// };
import Product from "../models/Product.js";

export const search = async (req, res) => {
  try {
    const q = req.query.q || "";
    const location = req.query.location || "";
    const minPrice = parseFloat(req.query.minPrice) || 0;
    const maxPrice = parseFloat(req.query.maxPrice) || 999999;
    const minRating = parseFloat(req.query.rating) || 0;

    console.log("🔍 Search params:", { q, location, minPrice, maxPrice, minRating });

    const matchStage = {
      isAvailable: true,
      price: { $gte: minPrice, $lte: maxPrice }
    };

    if (q.trim()) {
      matchStage.$text = { $search: q };
    }

    // Build store match conditions
    const storeMatchStage = {
      "store.rating": { $gte: minRating }
    };

    // Add location filter if provided
    if (location.trim()) {
      storeMatchStage["store.location"] = { $regex: location, $options: "i" };
      console.log("📍 Location filter applied:", location);
    }

    const results = await Product.aggregate([
      { $match: matchStage },

      {
        $lookup: {
          from: "stores",
          localField: "storeId",
          foreignField: "_id",
          as: "store"
        }
      },
      { $unwind: "$store" },

      // Filter by store rating and location
      { $match: storeMatchStage },

      // Sort by creation date (newest first)
      { $sort: { createdAt: -1 } },

      {
        $project: {
          name: 1, price: 1, image: 1, rating: 1,
          category: 1, createdAt: 1,
          "store._id": 1,
          "store.name": 1,
          "store.location": 1,
          "store.rating": 1
        }
      }
    ]);

    console.log(`✅ Found ${results.length} products`);
    results.forEach(p => console.log(`  - ${p.name} | ${p.store.name} | ${p.store.location}`));

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
};
