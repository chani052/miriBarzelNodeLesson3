import express from 'express';
import cors from 'cors';
import dbConnect from './dal/mongoConnect.js';
import router from './routes/route.js';


await dbConnect();

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use('/dishes', router);

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  console.error(error);
  const status = error.status || 500;

  res.status(status).json({
    error: status === 500 ? 'שגיאה פנימית בשרת' : error.message,
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});