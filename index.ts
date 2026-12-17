import "dotenv/config";
import express, { type Express, type Request, type Response } from 'express';
import { connectDB } from './configs/db.config.ts';
import adminRoute from './routes/admins/index.route.ts';
const app: Express = express();
const port = process.env.PORT;

connectDB();
app.use(express.json());

app.use('/api/admin', adminRoute);

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})