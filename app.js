import express from "express";
import connectDB from "./db/connet.js";
import dotenv from "dotenv";
const app = express();
const port = process.env.PORT || 3000;
dotenv.config({'path': './.env'});


// Middleware to parse JSON requests
app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hello World!');
}
);

//middleware set up routes
import productsRouter from './routes/products.js';
app.use('/api/products', productsRouter);






const start = async () => {
  try {
    await connectDB();
    const server = app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });

    server.on("error", (err) => {
      console.error("Failed to start server:", err);
    });
  } catch (err) {
    console.error("Unexpected error:", err);
  }
};

start();