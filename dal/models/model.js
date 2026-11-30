import mongoose from 'mongoose';

const dishSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'שם המנה הוא שדה חובה'] },
    category: { type: String, required: [true, 'קטגוריה היא שדה חובה'] },
    broughtBy: { type: String, required: [true, 'שם המביא הוא שדה חובה'] },
    servings: { type: Number, default: 1 },
  },
  { timestamps: true }
);

const Dish = mongoose.model('Dish', dishSchema);

export default Dish;