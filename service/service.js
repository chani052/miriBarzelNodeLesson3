import crud from '../dal/crud/crud.js';

const requiredFields = [
  ['name', 'שם המנה'],
  ['category', 'קטגוריה'],
  ['broughtBy', 'מי מביא'],
];

function createServiceError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validateRequiredFields(dishData) {
  if (!dishData || typeof dishData !== 'object' || Array.isArray(dishData)) {
    throw createServiceError('נתוני המנה אינם תקינים', 400);
  }
  const missingFields = requiredFields
    .filter(([field]) =>
      typeof dishData[field] !== 'string' || dishData[field].trim() === ''
    )
    .map(([, label]) => label);

  if (missingFields.length > 0) {
    throw createServiceError(
      `יש למלא את השדות הבאים: ${missingFields.join(', ')}`,
      400
    );
  }
}

function ensureFound(dish) {
  if (!dish) {
    throw createServiceError('המנה לא נמצאה', 404);
  }

  return dish;
}

async function createDish(dishData) {
  validateRequiredFields(dishData);
  return await crud.createDish(dishData);
}

async function getAllDishes(category) {
  const filter = category ? { category } : {};
  return await crud.getAllDishes(filter);
}

async function getDishById(dishId) {
  const dish = await crud.getDishById(dishId);
  return ensureFound(dish);
}

async function updateDish(dishId, updatedData) {
  validateRequiredFields(updatedData);
  const dish = await crud.updateDish(dishId, updatedData);
  return ensureFound(dish);
}

async function deleteDish(dishId) {
  const dish = await crud.deleteDish(dishId);
  return ensureFound(dish);
}

export default {
  createDish,
  getAllDishes,
  getDishById,
  updateDish,
  deleteDish,
};


