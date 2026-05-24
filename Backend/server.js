import express from "express";
import { connectDB, sequelize } from "./db.js";
import { Deal } from "./models/Deal.js";

const app = express();
app.use(express.json());

const startServer = async () => {
  try {
    // Connect DB
    await connectDB();

    // Sync tables
    await sequelize.sync();

    // Insert sample data ONLY if empty
    const count = await Deal.count();
    if (count === 0) {
      await Deal.bulkCreate([
        {
          name: "Pizza Combo",
          restaurant: "Dominos",
          price: 120,
          original: 300,
          discount: 60,
          rating: 4.5,
          distance: "1.2 km",
          emoji: "pizza",
        },
        {
          name: "Burger Meal",
          restaurant: "KFC",
          price: 99,
          original: 250,
          discount: 50,
          rating: 4.2,
          distance: "0.8 km",
          emoji: "burger",
        },
      ]);
      console.log("Sample deals added ✅");
    }

    // API route
    app.get("/deals", async (req, res) => {
      const deals = await Deal.findAll();
      res.json(deals);
    });

    // Start server
    app.listen(5000, () => {
      console.log("Server running on port 5000 🚀");
    });
  } catch (error) {
    console.error("Server error:", error);
  }
};

startServer();
