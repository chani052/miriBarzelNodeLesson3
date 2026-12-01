import express from 'express';
import service from '../service/service.js';

const router = express.Router();

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve().then(() => handler(req, res, next)).catch(next);
  };
}
const logRequest = (req, res, next) => {
   console.log({
    method: req.method,
    url: req.originalUrl,
    receivedAt: new Date().toISOString()
   });
   next();
};
router.use(logRequest);

router.get('/', asyncHandler(async (req, res) => {
    const category =
      typeof req.query.category === 'string' ? req.query.category : undefined;

    const dishes = await service.getAllDishes(category);
    res.status(200).json(dishes);
  })
);

router.get('/:id', asyncHandler(async (req, res) => {
    const dishId = req.params.id;
    const dish = await service.getDishById(dishId);
    res.status(200).json(dish);
  }
));

router.post('/', asyncHandler(async (req, res) => {
    const dishData = req.body;
    const newDish = await service.createDish(dishData);
    res.status(201).json(newDish);
  })
);

router.put('/:id', asyncHandler(async (req, res) => {
    const dishId = req.params.id;
    const updatedData = req.body;
    const updatedDish = await service.updateDish(dishId, updatedData);
    res.status(200).json(updatedDish);
  }));

router.delete('/:id', asyncHandler(async (req, res) => {
    const dishId = req.params.id;
    await service.deleteDish(dishId);
    res.status(204).send();
  })
);

export default router;