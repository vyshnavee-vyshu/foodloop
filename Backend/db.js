import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("foodloop", "postgres", "vyshuwws", {
  host: "127.0.0.1", // ✅ FIXED (not localhost)
  dialect: "postgres",
  port: 5432, // ✅ IMPORTANT
  logging: false, // cleaner console
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL Connected ✅");
  } catch (error) {
    console.error("❌ DB Connection Error:");
    console.error(error.message);
  }
};
