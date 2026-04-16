import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

import CustomerRouter from './routes/customer.route.js';
import MilkRateRouter from './routes/milkRate.route.js';
import MilkInfoRouter from './routes/milkInfo.route.js';

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

app.use('/customers', CustomerRouter);
app.use('/milkrate', MilkRateRouter);
app.use('/milkinfo', MilkInfoRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
