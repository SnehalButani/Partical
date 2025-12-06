import 'dotenv/config';
import './configs/database.config.js';

import express from 'express';
import cors from "cors";
import productRoutes from './routes/product.routes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "*"
}));

app.use((err, req, res, next) =>{
    const statusCode = res.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message,
    });
})

app.use("/api/products", productRoutes);


app.get("/", (req, res) => {
    res.send("Server is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});