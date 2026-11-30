import Dish from '../models/model.js';

async function createDish(dishData) {
  try {
    const dish = new Dish(dishData);
    await dish.save();
    return dish;
  } catch (error) {
    throw new Error(`Error creating dish: ${error.message}`);
  }
}

async function getAllDishes(filter = {}) {
  try {
    const dishes = await Dish.find(filter);
    return dishes;
  } catch (error) {
    throw new Error(`Error retrieving dishes: ${error.message}`);
  }
}

async function getDishById(dishId) {
  try {
    return await Dish.findById(dishId);
  } catch (error) {
    throw new Error(`Error retrieving dish: ${error.message}`);
  }
}

async function updateDish(dishId, updatedData) {
  try {
    return await Dish.findByIdAndUpdate(dishId, updatedData, {
      new: true,
      runValidators: true,
    });
  } catch (error) {
    throw new Error(`Error updating dish: ${error.message}`);
  }
}

async function deleteDish(dishId) {
  try {
    return await Dish.findByIdAndDelete(dishId);
  } catch (error) {
    throw new Error(`Error deleting dish: ${error.message}`);
  }
}

export default {
    createDish,
    getAllDishes,
    getDishById,
    updateDish,
    deleteDish,
};