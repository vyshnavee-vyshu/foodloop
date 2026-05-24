import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

export const Deal = sequelize.define("Deal", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  restaurant: {
    type: DataTypes.STRING,
  },
  price: {
    type: DataTypes.INTEGER,
  },
  original: {
    type: DataTypes.INTEGER,
  },
  discount: {
    type: DataTypes.INTEGER,
  },
  rating: {
    type: DataTypes.FLOAT,
  },
  distance: {
    type: DataTypes.STRING,
  },
  emoji: {
    type: DataTypes.STRING,
  },
});
